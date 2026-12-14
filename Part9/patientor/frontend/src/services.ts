import axios from 'axios';
import type {Diagnosis,Patient,NewPatient,NewEntry,Entry} from './types';
const base='http://localhost:3001/api';
const getPatients=async():Promise<Patient[]> => (await axios.get<Patient[]>(`${base}/patients`)).data;
const getPatient=async(id:string):Promise<Patient> => (await axios.get<Patient>(`${base}/patients/${id}`)).data;
const getDiagnoses=async():Promise<Diagnosis[]> => (await axios.get<Diagnosis[]>(`${base}/diagnoses`)).data;
const createPatient=async(patient:NewPatient):Promise<Patient> => (await axios.post<Patient>(`${base}/patients`,patient)).data;
const createEntry=async(id:string,entry:NewEntry):Promise<Entry> => (await axios.post<Entry>(`${base}/patients/${id}/entries`,entry)).data;
export default {getPatients,getPatient,getDiagnoses,createPatient,createEntry};
