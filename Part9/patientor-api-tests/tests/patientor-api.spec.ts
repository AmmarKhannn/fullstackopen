import {test,expect} from '@playwright/test';
test('Patientor API exposes ping, patients and diagnoses',async({request})=>{
  expect((await request.get('/api/ping')).status()).toBe(200);
  const patients=await (await request.get('/api/patients')).json();
  expect(Array.isArray(patients)).toBeTruthy();
  expect(patients[0]).not.toHaveProperty('ssn');
  expect((await request.get('/api/diagnoses')).status()).toBe(200);
});
test('patient detail contains entries and supports adding an entry',async({request})=>{
  const patients=await (await request.get('/api/patients')).json();
  const id=patients[0].id;
  const detail=await (await request.get(`/api/patients/${id}`)).json();
  expect(Array.isArray(detail.entries)).toBeTruthy();
  const response=await request.post(`/api/patients/${id}/entries`,{data:{
    type:'HealthCheck',date:'2025-01-01',description:'API test checkup',specialist:'Dr Test',healthCheckRating:1
  }});
  expect(response.status()).toBe(201);
});
test('patient creation rejects malformed input',async({request})=>{
  expect((await request.post('/api/patients',{data:{name:'x'}})).status()).toBe(400);
});
