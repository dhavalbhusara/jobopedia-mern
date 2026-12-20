const test=require('node:test');
const assert=require('node:assert/strict');
const express=require('express');
const fs=require('node:fs');
const {router,schema,sitemap}=require('./searchPages');
const j={_id:'123456789012345678901234',slug:'engineer',category:'private',title:'Engineer & Analyst',department:'Example',
  state:'Gujarat',description:'### Overview\n**Example** </script> & details',applyUrl:'https://example.org/apply',lastDate:'2099-01-01',
  verifiedPosting:{approved:true,datePosted:'2026-01-01',region:'Gujarat'}};
const held={...j,_id:'6af877451c18349dfd694340',slug:'held-test'};
const old={...j,_id:'223456789012345678901234',lastDate:'2000-01-01'};
test('publication evidence and expiry',()=>{
  assert.equal(schema(j).jobLocation.address.addressCountry,'IN');
  for(const change of [{verifiedPosting:null},{applyUrl:'https://to.indeed.com/abc'},{lastDate:'2026-02-31'},{applyUrl:'https://jobopedia.in'},{applyUrl:'https://example.org/careers'},old])
    assert.equal(schema({...j,...change}),null);
  assert.equal(schema(held),null);
  assert.equal(schema({...j,reviewHold:true}),null);
  const xml=sitemap([j,j,old,held]);
  assert.ok(!xml.includes(held._id));
  assert.equal(xml.split(j._id).length,2);
  assert.ok(!xml.includes(old._id)&&!xml.includes('?view'));
});
test('preview public pages without starting production services',async t=>{
  const shell=fs.readFileSync(process.env.SEO_TEMPLATE || require('path').join(__dirname,'../../client/index.html'),'utf8');
  const model={find:()=>({sort(){return this},lean:()=>[j,old,held]}),
    findOne:q=>({lean:()=>[j,old,held].find(x=>q._id===x._id||q.slug===x.slug)})};
  const app=express().use(router(model,async()=>shell));
  const server=app.listen(0,'127.0.0.1');t.after(()=>server.close());
  await new Promise(resolve=>server.once('listening',resolve));
  const get=p=>fetch('http://127.0.0.1:'+server.address().port+p,{redirect:'manual'});
  const html=await (await get('/job/'+j._id)).text();
  assert.equal(html.match(/rel="canonical"/g).length,1);
  assert.ok(html.includes('href="https://jobopedia.in/job/'+j._id+'"'));
  assert.ok(html.includes('Engineer &amp; Analyst')&&html.includes('type="module"'));
  assert.match(html, /<h3>Overview<\/h3><p><strong>Example<\/strong> &lt;\/script&gt; &amp; details<\/p>/);
  const json=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(json['@type'],'JobPosting');
  assert.equal((await get('/job/'+old._id)).status,410);
  assert.equal((await get('/job/missing')).status,404);
  const holdResponse=await get('/job/'+held._id);
  assert.equal(holdResponse.status,404);
  assert.equal(holdResponse.headers.get('x-robots-tag'),'noindex');
  assert.equal((await get('/job/held-test')).status,404);
  assert.equal((await get('/job/engineer')).status,308);
  assert.equal((await get('/legacy?view=govt-jobs')).headers.get('location'),'https://jobopedia.in/govt');
  const list=await (await get('/section/private')).text();
  assert.ok(list.includes('/job/'+j._id)&&!list.includes(old._id)&&!list.includes(held._id)&&!list.includes('JobPosting'));
  assert.match((await get('/sitemap.xml')).headers.get('content-type'),/xml/);
  assert.match(await (await get('/section/about')).text(),/How to verify a private-sector job/);
});

test('reviewed employer and role override display labels, withdrawal removes markup',()=>{
  const verifiedPosting={...j.verifiedPosting,role:'Engineer',employer:'Example Ltd',city:'Surat'};
  const data=schema({...j,verifiedPosting});
  assert.equal(data.title,'Engineer');
  assert.equal(data.hiringOrganization.name,'Example Ltd');
  assert.equal(data.jobLocation.address.addressLocality,'Surat');
  assert.equal(schema({...j,verifiedPosting:{...verifiedPosting,approved:false}}),null);
});

test('date-only deadlines expire after midnight in India', () => {
  const { todayIST, isExpired } = require('../utils/jobExpiry');
  const job = { lastDate: '2026-12-05' };
  assert.equal(isExpired(job, todayIST(Date.parse('2026-12-05T18:29:59Z'))), false);
  assert.equal(isExpired(job, todayIST(Date.parse('2026-12-05T18:30:00Z'))), true);
  assert.equal(isExpired({lastDate:'2026-02-30'}, '2026-12-05'), false);
  assert.equal(isExpired({lastDate:''}, '2026-12-05'), false);
});

test('upload auto-approval requires a confirmed single-location vacancy with source details', () => {
  const { autoApprovePosting } = require('./searchPages');
  const job = {...j, states:['Gujarat'], workCity:'Surat', noticePublicationDate:'2026-01-01', notificationUrl:'https://example.org/notice'};
  assert.equal(autoApprovePosting(job,true)?.city,'Surat');
  assert.equal(autoApprovePosting(job,false),null);
  for (const fields of [{workCity:''},{states:['All India']},{states:['Gujarat','Delhi']},{noticePublicationDate:undefined},{notificationUrl:''},{lastDate:'2000-01-01'}]) {
    assert.equal(autoApprovePosting({...job,...fields},true),null);
  }
});
