import {useEffect,useState,type FormEvent} from 'react';
import {BrowserRouter,Link,Route,Routes,useNavigate,useParams} from 'react-router-dom';
import axios from 'axios';
import api from './services';
import type {Diagnosis,Patient,NewPatient,NewEntry,Entry,HealthCheckEntry,HospitalEntry,OccupationalHealthcareEntry} from './types';
import {HealthCheckRating} from './types';

const PatientDetails = ({patient,diagnoses,onAddEntry}:{patient:Patient;diagnoses:Diagnosis[];onAddEntry:(entry:NewEntry)=>Promise<void>}) => {
  const [kind,setKind]=useState<'HealthCheck'|'Hospital'|'OccupationalHealthcare'>('HealthCheck');
  const [date,setDate]=useState(new Date().toISOString().slice(0,10));
  const [description,setDescription]=useState('');
  const [specialist,setSpecialist]=useState('');
  const [codes,setCodes]=useState<string[]>([]);
  const [rating,setRating]=useState(0);
  const [employer,setEmployer]=useState('');
  const [dischargeDate,setDischargeDate]=useState('');
  const [criteria,setCriteria]=useState('');
  const [sickStart,setSickStart]=useState('');
  const [sickEnd,setSickEnd]=useState('');
  const [error,setError]=useState('');
  const submit=async(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();setError('');
    let entry:NewEntry;
    const base={date,description,specialist,diagnosisCodes:codes.length?codes:undefined};
    if(kind==='HealthCheck') entry={...base,type:'HealthCheck',healthCheckRating:rating as 0|1|2|3} as Omit<HealthCheckEntry,'id'>;
    else if(kind==='Hospital') entry={...base,type:'Hospital',discharge:{date:dischargeDate,criteria}} as Omit<HospitalEntry,'id'>;
    else entry={...base,type:'OccupationalHealthcare',employerName:employer,...(sickStart&&sickEnd?{sickLeave:{startDate:sickStart,endDate:sickEnd}}:{})} as Omit<OccupationalHealthcareEntry,'id'>;
    try{await onAddEntry(entry);}catch(err:unknown){if(axios.isAxiosError(err)){setError(JSON.stringify(err.response?.data?.error??'Could not add entry'));}else setError('Could not add entry');}
  };
  return <section className="card"><h2>{patient.name}</h2><p><b>Gender:</b> {patient.gender}</p><p><b>Date of birth:</b> {patient.dateOfBirth}</p><p><b>Occupation:</b> {patient.occupation}</p>
    <h3>Entries</h3>{patient.entries.map((entry)=><EntryCard key={entry.id} entry={entry} diagnoses={diagnoses}/>)}
    <h3>Add medical entry</h3>{error&&<p role="alert" className="error">{error}</p>}
    <form onSubmit={submit} className="form">
      <label>Entry type<select value={kind} onChange={e=>setKind(e.target.value as typeof kind)}><option value="HealthCheck">Health check</option><option value="Hospital">Hospital</option><option value="OccupationalHealthcare">Occupational healthcare</option></select></label>
      <label>Date<input type="date" value={date} onChange={e=>setDate(e.target.value)} required/></label>
      <label>Description<input value={description} onChange={e=>setDescription(e.target.value)} required/></label>
      <label>Specialist<input value={specialist} onChange={e=>setSpecialist(e.target.value)} required/></label>
      <label>Diagnosis codes<select multiple value={codes} onChange={e=>setCodes(Array.from(e.target.selectedOptions).map(o=>o.value))}>{diagnoses.map(d=><option key={d.code} value={d.code}>{d.code} — {d.name}</option>)}</select></label>
      {kind==='HealthCheck'&&<label>Health rating<select value={rating} onChange={e=>setRating(Number(e.target.value))}>{Object.entries(HealthCheckRating).map(([label,value])=><option key={label} value={value}>{label} ({value})</option>)}</select></label>}
      {kind==='Hospital'&&<><label>Discharge date<input type="date" value={dischargeDate} onChange={e=>setDischargeDate(e.target.value)} required/></label><label>Discharge criteria<input value={criteria} onChange={e=>setCriteria(e.target.value)} required/></label></>}
      {kind==='OccupationalHealthcare'&&<><label>Employer name<input value={employer} onChange={e=>setEmployer(e.target.value)} required/></label><label>Sick leave start<input type="date" value={sickStart} onChange={e=>setSickStart(e.target.value)}/></label><label>Sick leave end<input type="date" value={sickEnd} onChange={e=>setSickEnd(e.target.value)}/></label></>}
      <button type="submit">Add entry</button>
    </form>
  </section>;
};

const EntryCard=({entry,diagnoses}:{entry:Entry;diagnoses:Diagnosis[]})=>{
  const assertNever=(value:never):never=>{throw new Error(`Unhandled entry ${JSON.stringify(value)}`);};
  const details=()=>{switch(entry.type){
    case 'HealthCheck':return <p>Health check rating: {entry.healthCheckRating}</p>;
    case 'Hospital':return <p>Discharge: {entry.discharge.date} — {entry.discharge.criteria}</p>;
    case 'OccupationalHealthcare':return <p>Employer: {entry.employerName}{entry.sickLeave&&` · Sick leave ${entry.sickLeave.startDate} to ${entry.sickLeave.endDate}`}</p>;
    default:return assertNever(entry);
  }};
  return <article className="entry"><strong>{entry.date} · {entry.type}</strong><p>{entry.description}</p><p>Specialist: {entry.specialist}</p>{details()}<ul>{entry.diagnosisCodes?.map(code=><li key={code}>{code}: {diagnoses.find(d=>d.code===code)?.name??'Unknown diagnosis'}</li>)}</ul></article>;
};

const PatientPage=({diagnoses,onRefresh}:{diagnoses:Diagnosis[];onRefresh:()=>Promise<void>})=>{
  const {id=''}=useParams();const navigate=useNavigate();const [patient,setPatient]=useState<Patient|null>(null);const [error,setError]=useState('');
  useEffect(()=>{api.getPatient(id).then(setPatient).catch(()=>setError('Patient not found'));},[id]);
  const add=async(entry:NewEntry)=>{await api.createEntry(id,entry);const updated=await api.getPatient(id);setPatient(updated);await onRefresh();};
  if(error)return <p role="alert">{error}</p>;if(!patient)return <p>Loading patient…</p>;
  return <><button className="secondary" onClick={()=>navigate('/')}>← Back to patients</button><PatientDetails patient={patient} diagnoses={diagnoses} onAddEntry={add}/></>;
};

const PatientList=({patients,onCreate}:{patients:Patient[];onCreate:(p:NewPatient)=>Promise<void>})=>{
  const [show,setShow]=useState(false);const [name,setName]=useState('');const [ssn,setSsn]=useState('');const [dob,setDob]=useState('');const [gender,setGender]=useState<'male'|'female'|'other'>('other');const [occupation,setOccupation]=useState('');const [error,setError]=useState('');
  const submit=async(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();setError('');try{await onCreate({name,ssn,dateOfBirth:dob,gender,occupation});setName('');setSsn('');setDob('');setOccupation('');setShow(false);}catch{setError('Could not create patient. Check all fields.');}};
  return <section className="card"><div className="section-head"><h2>Patients</h2><button onClick={()=>setShow(!show)}>{show?'Cancel':'Add new patient'}</button></div>
    {show&&<form className="form" onSubmit={submit}>{error&&<p role="alert" className="error">{error}</p>}<label>Name<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>SSN<input value={ssn} onChange={e=>setSsn(e.target.value)} required/></label><label>Date of birth<input type="date" value={dob} onChange={e=>setDob(e.target.value)} required/></label><label>Gender<select value={gender} onChange={e=>setGender(e.target.value as typeof gender)}><option value="female">Female</option><option value="male">Male</option><option value="other">Other</option></select></label><label>Occupation<input value={occupation} onChange={e=>setOccupation(e.target.value)} required/></label><button type="submit">Save patient</button></form>}
    <div className="table-wrap"><table><thead><tr><th>Name</th><th>Gender</th><th>Occupation</th></tr></thead><tbody>{patients.map(p=><tr key={p.id}><td><Link to={`/patients/${p.id}`}>{p.name}</Link></td><td>{p.gender}</td><td>{p.occupation}</td></tr>)}</tbody></table></div>
  </section>;
};

const App=()=>{
  const [patients,setPatients]=useState<Patient[]>([]);const [diagnoses,setDiagnoses]=useState<Diagnosis[]>([]);const [error,setError]=useState('');
  const refresh=async()=>{const list=await api.getPatients();setPatients(list);};
  useEffect(()=>{Promise.all([api.getPatients(),api.getDiagnoses()]).then(([p,d])=>{setPatients(p);setDiagnoses(d);}).catch(()=>setError('Cannot connect to Patientor backend. Start patientor/backend first.'));},[]);
  const create=async(patient:NewPatient)=>{await api.createPatient(patient);await refresh();};
  return <BrowserRouter><div className="app"><header className="top"><div><p className="eyebrow">MEDICAL RECORDS</p><h1>Patientor</h1></div><span>TypeScript · Full Stack Open</span></header>{error&&<p role="alert" className="error">{error}</p>}<Routes><Route path="/" element={<PatientList patients={patients} onCreate={create}/>}/><Route path="/patients/:id" element={<PatientPage diagnoses={diagnoses} onRefresh={refresh}/>}/><Route path="/患者/:id" element={<PatientPage diagnoses={diagnoses} onRefresh={refresh}/>}/><Route path="*" element={<p>Page not found</p>}/></Routes></div></BrowserRouter>;
};
export default App;
