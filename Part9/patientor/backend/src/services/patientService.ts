import { v4 as uuid } from 'uuid';
import patients from '../data/patients.ts';
import type { Entry, NewEntry, NewPatient, Patient, NonSensitivePatient } from '../types.ts';
const getPatients = (): NonSensitivePatient[] => patients.map(({ssn:_ssn,...rest}) => rest);
const getPatient = (id:string): Patient | undefined => patients.find((patient) => patient.id===id);
const addPatient = (input:NewPatient): Patient => {
  const patient:Patient = {id:uuid(),...input,entries:[]};
  patients.push(patient);
  return patient;
};
const addEntry = (patientId:string,input:NewEntry): Entry | undefined => {
  const patient = patients.find((item) => item.id===patientId);
  if (!patient) return undefined;
  const entry = {...input,id:uuid()} as Entry;
  patient.entries.push(entry);
  return entry;
};
export default {getPatients,getPatient,addPatient,addEntry};
