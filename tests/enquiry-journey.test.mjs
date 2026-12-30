import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { caseEnquiries, commissions, enquiryFor } from '../src/data/enquiry.js';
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
test('case study invitations identify known services and reach the studio inbox',()=>{
  for(const [slug,[id]] of Object.entries(caseEnquiries)){
    assert.ok(Object.hasOwn(commissions,id));
    assert.ok(page('work/'+slug).includes('href="'+enquiryFor(id)+'"'));
  }
  assert.ok(page('').includes('Ask for an estimate'));
});
