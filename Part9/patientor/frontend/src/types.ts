export type Gender = 'male'|'female'|'other';
export interface Diagnosis {code:string;name:string;latin?:string;}
export const HealthCheckRating = {Healthy:0,LowRisk:1,HighRisk:2,CriticalRisk:3} as const;
export type HealthCheckRating = typeof HealthCheckRating[keyof typeof HealthCheckRating];
export interface BaseEntry {id:string;description:string;date:string;specialist:string;diagnosisCodes?:string[];}
export interface HealthCheckEntry extends BaseEntry {type:'HealthCheck';healthCheckRating:HealthCheckRating;}
export interface HospitalEntry extends BaseEntry {type:'Hospital';discharge:{date:string;criteria:string;};}
export interface OccupationalHealthcareEntry extends BaseEntry {type:'OccupationalHealthcare';employerName:string;sickLeave?:{startDate:string;endDate:string;};}
export type Entry = HealthCheckEntry|HospitalEntry|OccupationalHealthcareEntry;
export interface Patient {id:string;name:string;ssn?:string;dateOfBirth:string;gender:Gender;occupation:string;entries:Entry[];}
export type NewPatient = Omit<Patient,'id'|'entries'>;
export type NewEntry = Omit<Entry,'id'>;
