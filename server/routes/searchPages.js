// Public search pages. Never call the list API here: it can trigger a cleanup.
const express = require('express');
const Job = require('../models/Job');
const { publishableListing } = require('../utils/publicListingReview');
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
const publicContent = {
  about: '<h2>How Jobopedia presents vacancies</h2><p>Jobopedia is an independent job information site covering government vacancies, private sector roles and internships in India. Listings summarize available information and link to the application source when available. The recruiting organization is responsible for applications and selection.</p><h2>How to check a job posting before you apply</h2><ol><li>Find the advertisement number, post code and any corrigendum on the recruiting body’s website. Each role may have a different deadline.</li><li>Check the cutoff time and time zone, including separate registration, payment and upload deadlines.</li><li>Confirm the employer links to the application domain before uploading documents or sending a fee.</li><li>Keep the final acknowledgement and application number.</li></ol><p>If the notice and listing differ, follow the employer notice. Use our <a href="/contact">contact page</a> to report an expired link, incorrect deadline or suspicious recruitment offer.</p><h2>How to verify a private-sector job</h2><p>Search the employer&#39;s careers website for the title, city and any requisition ID. A general careers homepage does not establish that a specific job is open. If you cannot find the exact role, treat its vacancy count, deadline and salary as unconfirmed.</p><p>Use the application link or recruiting email published by the employer. Do not pay a recruiter for an interview or send an OTP, financial details or identity scans to get shortlisted.</p>',
  contact: '<h2>Report a correction or contact Jobopedia</h2><p>Email <a href="mailto:jobopedia.careers@gmail.com">jobopedia.careers@gmail.com</a>. Include the Jobopedia listing URL, the detail that needs correction and a link to the employer notice if available. For a broken application link, tell us where the link takes you.</p><p>For application status, exam dates or selection results, contact the recruiting organization. Avoid sending passwords, identity documents, or payment information when reporting an issue.</p>',
  'privacy-policy': '<h2>Information used on Jobopedia</h2><p>Browsing job listings is available without creating an account. Account, resume and contact features use the information you enter to provide those services. The website uses browser storage and cookies for features such as sign-in and preferences. Jobopedia starts its optional traffic measurement only when you allow Analytics, and loads its Google advertising tag only when you allow Advertising. You can change either choice through Cookie Preferences.</p><h2 id="cookie-policy-section">Advertising and cookie settings</h2><p>See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from partner sites</a>. Manage Google ad personalization through <a href="https://myadcenter.google.com/">My Ad Center</a>. For privacy questions, email <a href="mailto:jobopedia.careers@gmail.com">jobopedia.careers@gmail.com</a>. The full privacy policy and site controls are available when the page finishes loading.</p>',
  preparation: '<h2>Build a study plan from the notification</h2><ol><li>Download the recruiting body’s notice and mark the exam stages, sections, duration and any negative marking.</li><li>Take a short practice test across the listed sections. Record whether each mistake came from a knowledge gap, a calculation error or time pressure.</li><li>Study one weak topic at a time, then repeat a mixed timed set. Track accuracy and unanswered questions between attempts.</li></ol><p>Use Jobopedia’s <a href="/mock-tests">mock tests</a> for practice and confirm the current syllabus in the recruiting body’s official notice.</p>',
  'mock-tests': '<h2>Use timed practice to diagnose mistakes</h2><p>Choose a mock test that matches your target examination. Confirm the official duration and penalty for wrong answers first. Try a timed attempt without notes, then review wrong and skipped answers separately. Repeat a practice set after revising the topics that caused most mistakes.</p><p>These practice resources help you prepare. Refer to the recruiting body for official exam rules, dates and scoring. See the <a href="/preparation">exam preparation guide</a> for a study plan.</p>'
};
const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
// Listings are plain text with optional lightweight editorial headings and emphasis.
function roleOverview(value) {
  return String(value || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line => {
    const heading = /^#{1,6}\s+(.+)$/.exec(line);
    const body = esc(heading ? heading[1] : line).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return heading ? '<h3>' + body + '</h3>' : '<p>' + body + '</p>';
  }).join('') || '<p>No detailed role overview is available. Check the recruiting notice.</p>';
}
const path = j => '/job/' + encodeURIComponent(String(j._id));
const { todayIST: today, validDay, isExpired: expired } = require('../utils/jobExpiry');
function applyLink(j) {
  try {
    const u = new URL(j.applyUrl);
    if (['https:','http:'].includes(u.protocol) && !u.username && !u.password &&
        !/^(www\.)?jobopedia\.in$/i.test(u.hostname)) return u.href;
  } catch {}
  return '';
}
function isJobBoardLink(value) {
  try {
    const host = new URL(value).hostname.toLowerCase();
    return ['indeed.com','indeed.co.in','linkedin.com','apna.co','naukri.com','foundit.in','internshala.com','glassdoor.com','workindia.in','freshersworld.com'].some(domain => host === domain || host.endsWith('.' + domain));
  } catch { return false; }
}

function isGeneralCareersLink(value) {
  try {
    const u = new URL(value);
    if (u.search || u.hash) return false;
    const p = u.pathname.replace(/\/+$/, '').toLowerCase();
    return /^(?:\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?(?:careers?|jobs?|vacancies|recruitment|joblist|recruitmentlogin|index\.html?))?$/.test(p);
  } catch { return false; }
}
// Only emit markup after an editor verifies the original posting, employer,
// physical location and deadline. Import timestamps are not publication dates.
function schema(job) {
  const j = publishableListing(job);
  const v = j?.verifiedPosting;
  if (!v?.approved || !validDay(v.datePosted) || v.datePosted > today() ||
      !validDay(j.lastDate) || expired(j) || !v.region || !j.department ||
      !j.description || !j.title || !applyLink(j) || (isGeneralCareersLink(applyLink(j)) || isJobBoardLink(applyLink(j)))) return null;
  return {'@context':'https://schema.org','@type':'JobPosting',title:v.role || j.title,
    description:'<p>'+esc(j.description)+'</p>',datePosted:v.datePosted,
    validThrough:j.lastDate+'T23:59:59+05:30',url:origin+path(j),
    hiringOrganization:{'@type':'Organization',name:v.employer || j.department},
    jobLocation:{'@type':'Place',address:{'@type':'PostalAddress',
      addressCountry:'IN',addressRegion:v.region,...(v.city?{addressLocality:v.city}:{})}}};
}
function autoApprovePosting(job, confirmed) {
  if (confirmed !== true || job.reviewHold || job.states?.length !== 1) return null;
  const region = job.states[0];
  if (!region || /[,/]|all india|pan india|multiple|remote|hybrid|central|nationwide|across india/i.test(region)) return null;
  if (!job.workCity || !applyLink({applyUrl:job.notificationUrl}) || !job.lastDate ||
      job.noticePublicationDate > job.lastDate) return null;
  const posting = {
    approved: true, role: job.title, employer: job.department,
    datePosted: job.noticePublicationDate, region, city: job.workCity
  };
  return schema({...job, verifiedPosting:posting}) ? posting : null;
}
function sitemap(jobs) {
  const urls=['/',...Object.keys(pages).map(k=>'/'+k),...jobs.map(publishableListing).filter(j=>j&&!expired(j)).map(path)];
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
    res.set('Cache-Control','no-store');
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
    const candidates = await model.find({'verifiedPosting.approved':true,reviewHold:{$ne:true}},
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
    res.type('application/xml').send(sitemap(await model.find({reviewHold:{$ne:true}},'_id title description lastDate reviewHold').lean()));
  }));
  r.get('/section/:key',handle(async(req,res)=>{
    const k=req.params.key;
    if (!Object.hasOwn(pages,k)) return gone(res,404);
    const [title,category]=pages[k];
    const intro=category?'Browse current openings, eligibility requirements and application deadlines.':
      ({about:'Learn about Jobopedia and its career resources.',contact:'Get in touch with the Jobopedia team.',
        preparation:'Explore exam subjects and preparation guides.', 'mock-tests':'Practise timed questions for recruitment exams.',
        'privacy-policy':'Read how Jobopedia handles personal information and cookies.'})[k];
    const list=category?(await model.find({category,reviewHold:{$ne:true}},'title department description lastDate reviewHold').sort({createdAt:-1}).lean()).map(publishableListing).filter(j=>j&&!expired(j)):[];
    const links=list.map(j=>'<li><a href="'+path(j)+'">'+esc(j.title)+' — '+esc(j.department)+'</a></li>').join('');
    res.send(render(await shell(),'/'+k,title,title+'. '+intro,'<p>'+intro+'</p>'+(category ? (links ? '<ul>'+links+'</ul>' : '<p>No open listings are available in this category.</p>') : publicContent[k])));
  }));
  r.get('/job/:id',handle(async(req,res)=>{
    const id=req.params.id;
    const filter=/^[a-f\d]{24}$/i.test(id)?{_id:id}:{slug:id};
    const j=publishableListing(await model.findOne(filter,'title department state qualification description lastDate applyUrl category verifiedPosting eligibility selectionProcess notificationUrl vacancies ageLimit deadlineTimeIST reviewHold').lean());
    if (!j) return gone(res,404);
    if (expired(j)) return gone(res,410);
    if (id!==String(j._id)) return res.redirect(308,origin+path(j));
    const data=schema(j), webApply=applyLink(j);
    const emailMatch = typeof j.applyUrl === 'string' && /^mailto:([a-z0-9._+\-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+)(?:\?[^\r\n]*)?$/i.exec(j.applyUrl.trim());
    const apply = webApply || (emailMatch ? 'mailto:' + emailMatch[1] : '');
    const detail=[j.state,j.qualification,j.lastDate?(j.walkInTimeIST?'Walk-in on ':'Apply by ')+j.lastDate:''].filter(Boolean).join(' · ');
    const section=({govt:'govt',private:'private',internship:'internships'})[j.category]||'govt';
    const fields = [
      ['Hiring organization', j.department], ['Location', j.state], ['Qualification', j.qualification],
      ['Eligibility', j.eligibility], ['Age criteria', j.ageLimit], ['Selection process', j.selectionProcess],
      [j.walkInTimeIST?'Walk-in interview':'Application deadline', [j.lastDate,(j.walkInTimeIST || j.deadlineTimeIST) && (j.walkInTimeIST || j.deadlineTimeIST)+' IST'].filter(Boolean).join(' at ')],
      ['Walk-in venue', j.walkInVenue]
    ].filter(([,value]) => value);
    const facts = '<dl>'+fields.map(([label,value]) =>
      '<dt><strong>'+esc(label)+'</strong></dt><dd>'+esc(value)+'</dd>').join('')+'</dl>';
    const notice = applyLink({applyUrl:j.notificationUrl});
    const generalApply=isGeneralCareersLink(apply);
    const generalNotice=isGeneralCareersLink(notice);
    const updates=(j.correctionLinks || []).map(x=>'<li><a href="'+esc(x.url)+'">'+esc(x.label)+'</a></li>').join('');
    const body='<h2>Role overview</h2>'+roleOverview(j.description)+'<h2>Eligibility and selection</h2>'+facts+
      '<h2>How to apply</h2>'+(j.walkInTimeIST?'<p>This is a walk-in interview, not an online application. Confirm reporting instructions in the recruiting notice.</p>':'<p>Check the application deadline and required documents in the recruiting notice before submitting.</p>')+
      (notice && notice!==apply ? '<p><a href="'+esc(notice)+'">'+(generalNotice?'Employer careers':'Recruitment notice')+'</a></p>' : '')+
      (data?'<p>'+esc([data.title,data.hiringOrganization.name,data.datePosted,j.verifiedPosting.city,j.verifiedPosting.region].filter(Boolean).join(' · '))+'</p>':'')+
      (apply?'<p><a href="'+esc(apply)+'">'+(emailMatch?'Apply by email':isJobBoardLink(apply)?'View listing on external job board':generalApply?'Search employer careers (not a direct application)':'Application details')+'</a></p>':'')+
      (updates ? '<h3>Official corrections</h3><ul>'+updates+'</ul>' : '')+
      '<a href="/'+section+'">'+esc(pages[section][0])+'</a>';
    res.send(render(await shell(),path(j),j.title+' — '+j.department,
      [j.title,j.department,detail,j.description].join('. '),body,data));
  }));
  return r;
}
module.exports={router,render,schema,sitemap,autoApprovePosting};
