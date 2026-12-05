// Public search pages. Never call the list API here: it can trigger a cleanup.
const express = require('express');
const Job = require('../models/Job');
const origin = 'https://jobopedia.in';
const pages = {
  govt: ['Government jobs in India', 'govt'],
  private: ['Private sector jobs in India', 'private'],
  internships: ['Internships in India', 'internship'],
  preparation: ['Exam preparation and syllabus'],
  'mock-tests': ['Online mock tests'],
  about: ['About Jobopedia'], contact: ['Contact Jobopedia'],
  'privacy-policy': ['Privacy policy']
};
const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const path = j => '/job/' + encodeURIComponent(String(j._id));
const today = () => new Date(Date.now()+19800000).toISOString().slice(0,10);
function validDay(d) {
  return /^\d{4}-\d\d-\d\d$/.test(d) && Number.isFinite(Date.parse(d)) &&
    new Date(d).toISOString().slice(0,10) === d;
}
const expired = j => validDay(j.lastDate) && j.lastDate < today();
function applyLink(j) {
  try {
    const u = new URL(j.applyUrl);
    if (['https:','http:'].includes(u.protocol) && !u.username && !u.password &&
        !/^(www\.)?jobopedia\.in$/i.test(u.hostname)) return u.href;
  } catch {}
  return '';
}
// Only emit markup after an editor verifies the original posting, employer,
// physical location and deadline. Import timestamps are not publication dates.
function schema(j) {
  const v = j.verifiedPosting;
  if (!v?.approved || !validDay(v.datePosted) || v.datePosted > today() ||
      !validDay(j.lastDate) || expired(j) || !v.region || !j.department ||
      !j.description || !j.title || !applyLink(j)) return null;
  return {'@context':'https://schema.org','@type':'JobPosting',title:v.role || j.title,
    description:'<p>'+esc(j.description)+'</p>',datePosted:v.datePosted,
    validThrough:j.lastDate+'T23:59:59+05:30',url:origin+path(j),
    hiringOrganization:{'@type':'Organization',name:v.employer || j.department},
    jobLocation:{'@type':'Place',address:{'@type':'PostalAddress',
      addressCountry:'IN',addressRegion:v.region,...(v.city?{addressLocality:v.city}:{})}}};
}
function sitemap(jobs) {
  const urls=['/',...Object.keys(pages).map(k=>'/'+k),...jobs.filter(j=>!expired(j)).map(path)];
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    [...new Set(urls)].map(p=>'<url><loc>'+esc(origin+p)+'</loc></url>').join('\n')+'\n</urlset>';
}
function render(shell, route, title, description, body, data) {
  if (!shell.includes('<div id="root">') || !shell.includes('</head>')) throw Error('Missing app template');
  const url=origin+route, t=esc(title+' | Jobopedia'), d=esc(description.replace(/\s+/g,' ').slice(0,165));
  const head=['<title>'+t+'</title>','<meta name="description" content="'+d+'">',
    '<link rel="canonical" href="'+esc(url)+'">','<meta property="og:url" content="'+esc(url)+'">',
    ...['title','description'].flatMap(k=>['og','twitter'].map(prefix=>
      '<meta '+(prefix==='og'?'property':'name')+'="'+prefix+':'+k+'" content="'+(k==='title'?t:d)+'">')),
    data?'<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>':''].join('\n');
  return shell.replace(/<title>[\s\S]*?<\/title>|<link rel="canonical"[^>]*>|<meta (?:property|name)="(?:description|og:url|(?:og|twitter):(?:title|description))"[^>]*>|<script type="application\/ld\+json">[\s\S]*?<\/script>/gi,'')
    .replace('</head>',()=>head+'\n</head>')
    .replace(/<div id="root">[\s\S]*?<\/noscript>/,()=>'<div id="root"><main style="max-width:65rem;margin:auto;padding:2rem"><a href="/">Jobopedia</a><h1>'+esc(title)+'</h1>'+body+'</main></div>');
}
let cached;
async function template() {
  if (cached?.until>Date.now()) return cached.html;
  const response=await fetch(origin+'/index.html',{signal:AbortSignal.timeout(6000),redirect:'error'});
  if (!response.ok) throw Error('Template unavailable');
  const html=await response.text();
  if (!html.includes('</noscript>') || !html.includes('<div id="root">')) throw Error('Unexpected template');
  cached={html,until:Date.now()+60000};
  return html;
}
function router(model=Job, shell=template) {
  const r=express.Router();
  const gone=(res,status)=>res.status(status).set('X-Robots-Tag','noindex').send(
    '<p>This listing is unavailable.</p><a href="/govt">Government jobs</a> · <a href="/private">Private jobs</a>');
  const handle=fn=>async(req,res)=>{
    res.set('Cache-Control','public, max-age=0, s-maxage=120');
    try { await fn(req,res); } catch {
      res.status(503).set({'Retry-After':'120','Cache-Control':'no-store'}).send('Please try again shortly.');
    }
  };
  r.get('/legacy', (req,res)=>{
    const id=req.query.job || req.query.jobId;
    if (typeof id==='string' && /^[a-z0-9_-]+$/i.test(id)) return res.redirect(308,origin+'/job/'+encodeURIComponent(id));
    const key=String(req.query.view || '').replace(/^(govt|private)-jobs$/,'$1');
    if (Object.hasOwn(pages,key)) return res.redirect(308,origin+'/'+key);
    return gone(res,404);
  });
  r.get('/indexing-feed', handle(async(req,res)=>{
    res.set('Cache-Control','no-store');
    const candidates = await model.find({'verifiedPosting.approved':true},
      'title department description lastDate applyUrl verifiedPosting updatedAt').lean();
    const active = candidates.filter(schema);
    const history = await model.db.collection('jobIndexingHistory').find({}, {projection:{_id:1}}).toArray();
    const activeIds = new Set(active.map(job=>String(job._id)));
    res.json({
      active: active.map(job=>({id:String(job._id),updatedAt:job.updatedAt})),
      previous: history.map(job=>String(job._id)).filter(id=>!activeIds.has(id))
    });
  }));
  r.get('/sitemap.xml',handle(async(req,res)=>{
    res.type('application/xml').send(sitemap(await model.find({},'_id lastDate').lean()));
  }));
  r.get('/section/:key',handle(async(req,res)=>{
    const k=req.params.key;
    if (!Object.hasOwn(pages,k)) return gone(res,404);
    const [title,category]=pages[k];
    const intro=category?'Browse current openings, eligibility requirements and application deadlines.':
      ({about:'Learn about Jobopedia and its career resources.',contact:'Get in touch with the Jobopedia team.',
        preparation:'Explore exam subjects and preparation guides.', 'mock-tests':'Practise timed questions for recruitment exams.',
        'privacy-policy':'Read how Jobopedia handles personal information and cookies.'})[k];
    const list=category?(await model.find({category},'title department lastDate').sort({createdAt:-1}).lean()).filter(j=>!expired(j)):[];
    const links=list.map(j=>'<li><a href="'+path(j)+'">'+esc(j.title)+' — '+esc(j.department)+'</a></li>').join('');
    res.send(render(await shell(),'/'+k,title,title+'. '+intro,'<p>'+intro+'</p><ul>'+links+'</ul>'));
  }));
  r.get('/job/:id',handle(async(req,res)=>{
    const id=req.params.id;
    const filter=/^[a-f\d]{24}$/i.test(id)?{_id:id}:{slug:id};
    const j=await model.findOne(filter,'title department state qualification description lastDate applyUrl category verifiedPosting').lean();
    if (!j) return gone(res,404);
    if (expired(j)) return gone(res,410);
    if (id!==String(j._id)) return res.redirect(308,origin+path(j));
    const data=schema(j), apply=applyLink(j);
    const detail=[j.state,j.qualification,j.lastDate?'Apply by '+j.lastDate:''].filter(Boolean).join(' · ');
    const section=({govt:'govt',private:'private',internship:'internships'})[j.category]||'govt';
    const body='<p>'+esc(detail)+'</p><p>'+esc(j.description)+'</p>'+
      (data?'<p>'+esc([data.title,data.hiringOrganization.name,data.datePosted,j.verifiedPosting.city,j.verifiedPosting.region].filter(Boolean).join(' · '))+'</p>':'')+
      (apply?'<p><a href="'+esc(apply)+'">Application details</a></p>':'')+
      '<a href="/'+section+'">'+esc(pages[section][0])+'</a>';
    res.send(render(await shell(),path(j),j.title+' — '+j.department,
      [j.title,j.department,detail,j.description].join('. '),body,data));
  }));
  return r;
}
module.exports={router,render,schema,sitemap};
