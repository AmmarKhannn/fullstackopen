import {test,expect} from '@playwright/test';
test('ping and hello endpoints respond',async({request})=>{
  expect((await request.get('/ping')).status()).toBe(200);
  expect(await (await request.get('/hello')).text()).toBe('Hello Full Stack!');
});
test('BMI endpoint validates and calculates',async({request})=>{
  const response=await request.get('/bmi?height=180&weight=72');
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({height:180,weight:72,bmi:'Normal range'});
  expect((await request.get('/bmi?height=x&weight=72')).status()).toBe(400);
});
test('exercise endpoint returns expected statistics',async({request})=>{
  const response=await request.post('/exercises',{data:{daily_exercises:[1,0,2,0,3,0,2.5],target:2.5}});
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({periodLength:7,trainingDays:4,target:2.5,rating:1});
});
