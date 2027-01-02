import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { caseEnquiries, commissions, enquiryContext, enquiryFor } from '../src/data/enquiry.js';
import { caseStudies } from '../src/data/edition.js';
import { walkthroughs } from '../src/data/walkthroughs.js';
import { serviceDetails } from '../src/data/service-details.js';

const page=path=>readFileSync(join('dist', path, 'index.html'),'utf8');

test('a service quote keeps the project type and has enough context for a first message',()=>{
  const form=page('contact');
  const services=page('services');
  for (const {id,edition} of serviceDetails) {
    const project=commissions[id];
    const link='href="'+enquiryFor(id)+'"';
    const detail=page('services/'+id);
    assert.ok(detail.includes(project.cost));
    assert.ok(detail.includes(link));
    assert.ok(services.includes('value="'+id+'"'));
    assert.ok(form.includes('>'+project.type.replaceAll('&','&amp;')+'</option>'));
    if (edition) assert.ok(page('editions/'+edition.slug).includes(link));
  }
  assert.match(form,/Project \(optional\)/);
  assert.match(form,/aria-describedby="message-hint"/);
  assert.match(form,/See an example enquiry/);
});
test('case study invitations preserve a known service and the right project prompt',()=>{
  for(const {id:slug} of caseStudies){
    const {service:id, prompt}=caseEnquiries[slug];
    assert.ok(Object.hasOwn(commissions,id));
    const url=enquiryFor(id,slug);
    assert.ok(page('work/'+slug).includes('href="'+url.replace('&','&amp;')+'"'));
    const selection=enquiryContext(url.slice(url.indexOf('?')));
    assert.equal(selection.type,commissions[id].type);
    assert.equal(selection.prompt,prompt || commissions[id].prompt);
  }
  assert.ok(page('').includes('Ask for an estimate'));
  assert.match(page(''),/service=web-design-mohali&amp;project=site-review/);
  assert.match(page('services'),/value="site-review"/);
});
test('Petvet leads with a website and makes the 3D enquiry a separate choice',()=>{
  const project=page('work/petvet');
  const main=project.indexOf('service=web-design-mohali&amp;project=petvet');
  assert.ok(main>0 && main<project.indexOf('service=3d-websites&amp;project=petvet-art'));
  assert.match(enquiryContext('?service=web-design-mohali&project=petvet').prompt,/areas.*booking/);
  assert.equal(enquiryContext('?service=3d-websites&project=petvet-art').type,'3D & motion');
  assert.notEqual(enquiryContext('?service=web-design-mohali&project=site-review').prompt,commissions['web-design-mohali'].prompt);
});
test('each digital project has four distinct screens, both image sizes and an accessible zoom control',()=>{
  for(const {id,hero,study,videoDemo} of caseStudies){
    const html=page('work/'+id);
    if(videoDemo){
      assert.match(html, /<video[^>]+preload="none"/);
      assert.doesNotMatch(html, /<video[^>]+autoplay/);
      assert.match(html, /\/projects\/safe-ride-demo\.mp4/);
      assert.ok(statSync('dist/projects/safe-ride-demo.mp4').size>1000);
      assert.match(html, /not a measured model accuracy rate/);
      continue;
    }
    if(study){
      assert.ok(!html.includes('visit-stage'));
      continue;
    }
    const {views}=walkthroughs[id];
    assert.equal(views.length,4,id);
    assert.equal(new Set(views.map(v=>v.key)).size,4,id);
    assert.ok(html.includes('aria-haspopup="dialog"'));
    assert.ok(html.includes('/projects/'+hero+'-mobile.webp'));
    assert.ok(html.includes('id="project-screens"'));
    for(const {key,label,copy,alt} of views){
      assert.ok(html.includes(label) && copy && alt,id+' '+label);
      for(const suffix of ['','-small']){
        const path='dist/projects/'+hero+'-'+key+suffix+'.webp';
        assert.ok(statSync(path).size>1000,path);
      }
    }
  }
  assert.ok(page('work/digithrive').includes('Demo data'));
  assert.ok(page('work/misterlove').includes('Founder project'));
});
test('unknown and mismatched links cannot supply questions or form values',()=>{
  assert.equal(enquiryContext('?service=constructor'),null);
  assert.equal(enquiryContext('?project=petvet'),null);
  for(const project of ['__proto__','petvet','example.com']){
    assert.equal(enquiryContext('?service=branding&project='+project),commissions.branding);
  }
});
test('required enquiry fields precede optional details and the postal address',()=>{
  const contact=page('contact');
  const offsets=['name','email','message','type','budget','business-address'].map(id=>contact.indexOf('id="'+id+'"'));
  assert.ok(offsets.every((offset,i)=>offset>0 && (!i || offset>offsets[i-1])));
  assert.equal((contact.match(/id="business-address"/g)||[]).length,1);
});
