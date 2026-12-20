const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const fs = require('node:fs');
const path = require('node:path');
const Job = require('../models/Job');
const { router } = require('./searchPages');
const api = require('./jobs');
const rows = [
  {_id:'6b1bf7aa23939d9b3e11642e',title:'Designer (Application status unverified)',slug:'unverified-designer',category:'private',description:'Some details'},
  {_id:'6b1bf7aa23939d9b3e11642d',title:'Graphic Designer',category:'private',description:'Research lead. The application link may be closed or unavailable. Check the employer.'},
  {_id:'123456789012345678901234',title:'Engineer',department:'Employer',category:'private',description:'Role-specific guidance',lastDate:'',applyUrl:'https://example.org/apply'},
  {_id:'6b1565deec5b4552e0603e4b',title:'Technician Trainee',department:'RCF',category:'govt',description:'Vacancy breakdown',lastDate:'2099-12-21',notificationUrl:'https://example.org/notice'}
];
function matches(row, query) {
  return Object.entries(query).every(([key,val]) => key === '$or' ? val.some(q => matches(row,q)) :
    val instanceof RegExp ? val.test(row[key] || '') :
    val && typeof val === 'object' ? row[key] !== val.$ne : row[key] === val);
}
function projected(row, fields) {
  if (!row || !fields) return row;
  return Object.fromEntries(['_id', ...fields.split(' ')].filter(k => k in row).map(k => [k,row[k]]));
}

test('editorial leads stay out of SSR, public API, sitemap and legacy destination', async (t) => {
  const model = {
    find: (q, f) => ({ sort(){return this}, lean: async () => rows.filter(row=>matches(row,q)).map(row=>projected(row,f)) }),
    findOne: (q,f) => ({ lean: async () => projected(rows.find(row=>matches(row,q)),f) })
  };
  t.mock.method(Job,'find',model.find);
  t.mock.method(Job,'findOne',model.findOne);
  t.mock.method(Job,'findById',id=>model.findOne({_id:id}));
  const template = fs.readFileSync(path.join(__dirname,'../../client/index.html'),'utf8');
  const srv = express().use('/api/jobs',api).use(router(model,async()=>template)).listen(0,'127.0.0.1');
  t.after(()=>srv.close());
  await new Promise(resolve=>srv.once('listening',resolve));
  const get = (p, opts={})=>fetch('http://127.0.0.1:' + srv.address().port + p,opts);
  for (const [route, retained] of [['/section/private',rows[2]],['/section/govt',rows[3]],['/sitemap.xml',rows[2]],['/api/jobs',rows[3]]]) {
    const res = await get(route);
    assert.equal(res.status,200,route);
    const body = await res.text();
    for (const row of rows.slice(0,2)) assert.ok(!body.includes(row._id),route);
    assert.ok(body.includes(retained._id),route);
  }
  for (const row of rows.slice(0,2)) {
    const detail = await get('/job/'+row._id);
    assert.equal(detail.status,404);
    assert.equal(detail.headers.get('x-robots-tag'),'noindex');
    const apiDetail = await get('/api/jobs/'+row._id);
    assert.equal(apiDetail.status,404);
    assert.equal(apiDetail.headers.get('cache-control'),'no-store');
  }
  assert.equal((await get('/api/jobs/unverified-designer')).status,404);
  assert.equal((await get('/api/jobs/graphic-designer')).status,404);
  assert.equal((await get('/api/jobs/'+rows[2]._id)).status,200);
  const legacy = await get('/legacy?jobId='+rows[0]._id,{redirect:'manual'});
  assert.equal(legacy.status,308);
  assert.equal((await get(new URL(legacy.headers.get('location')).pathname)).status,404);
  assert.equal((await get('/job/'+rows[3]._id)).status,200);
});
