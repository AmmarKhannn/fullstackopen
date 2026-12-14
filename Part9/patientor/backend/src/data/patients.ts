import type { Patient } from '../types.ts';
const patients: Patient[] = [
  {id:'d2773336-f723-11e9-8f0b-362b9e155667',name:'John McClane',ssn:'090786-122X',dateOfBirth:'1986-07-09',gender:'male',occupation:'New york city cop',entries:[
    {id:'e1',type:'HealthCheck',date:'2024-02-01',specialist:'Dr. Smith',description:'Annual health check',healthCheckRating:0,diagnosisCodes:['I10']},
    {id:'e2',type:'Hospital',date:'2024-03-12',specialist:'Dr. House',description:'Wrist injury after an accident',diagnosisCodes:['S62.5'],discharge:{date:'2024-03-15',criteria:'Discharged in stable condition'}},
  ]},
  {id:'d2773598-f723-11e9-8f0b-362b9e155667',name:'Jane Doe',ssn:'010190-123A',dateOfBirth:'1990-01-01',gender:'female',occupation:'Teacher',entries:[
    {id:'e3',type:'OccupationalHealthcare',date:'2024-05-20',specialist:'Dr. Brown',description:'Workplace health assessment',employerName:'Helsinki School',sickLeave:{startDate:'2024-05-20',endDate:'2024-05-22'},diagnosisCodes:['Z57.1']},
  ]},
  {id:'d2773772-f723-11e9-8f0b-362b9e155667',name:'Alex Smith',ssn:'020292-456B',dateOfBirth:'1992-02-02',gender:'other',occupation:'Software developer',entries:[]},
];
export default patients;
