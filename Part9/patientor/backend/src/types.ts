import { z } from 'zod';

export const Gender = { Male:'male', Female:'female', Other:'other' } as const;
export type Gender = typeof Gender[keyof typeof Gender];
export const HealthCheckRating = { Healthy:0, LowRisk:1, HighRisk:2, CriticalRisk:3 } as const;
export type HealthCheckRating = typeof HealthCheckRating[keyof typeof HealthCheckRating];

export interface Diagnosis { code: string; name: string; latin?: string; }
export interface BaseEntry { id: string; description: string; date: string; specialist: string; diagnosisCodes?: Array<Diagnosis['code']>; }
export interface HospitalEntry extends BaseEntry { type:'Hospital'; discharge:{ date:string; criteria:string }; }
export interface OccupationalHealthcareEntry extends BaseEntry { type:'OccupationalHealthcare'; employerName:string; sickLeave?:{ startDate:string; endDate:string }; }
export interface HealthCheckEntry extends BaseEntry { type:'HealthCheck'; healthCheckRating:HealthCheckRating; }
export type Entry = HospitalEntry | OccupationalHealthcareEntry | HealthCheckEntry;
export interface Patient { id:string; name:string; ssn:string; occupation:string; gender:Gender; dateOfBirth:string; entries:Entry[]; }
export type NonSensitivePatient = Omit<Patient,'ssn'>;

const diagnosisCode = z.string().min(1);
const baseEntry = {
  description:z.string().min(1),
  date:z.iso.date(),
  specialist:z.string().min(1),
  diagnosisCodes:z.array(diagnosisCode).optional(),
};
export const NewEntrySchema = z.discriminatedUnion('type', [
  z.object({...baseEntry,type:z.literal('HealthCheck'),healthCheckRating:z.union([z.literal(0),z.literal(1),z.literal(2),z.literal(3)])}),
  z.object({...baseEntry,type:z.literal('Hospital'),discharge:z.object({date:z.iso.date(),criteria:z.string().min(1)})}),
  z.object({...baseEntry,type:z.literal('OccupationalHealthcare'),employerName:z.string().min(1),sickLeave:z.object({startDate:z.iso.date(),endDate:z.iso.date()}).optional()}),
]);
export type NewEntry = z.infer<typeof NewEntrySchema>;

export const NewPatientSchema = z.object({
  name:z.string().min(2),
  ssn:z.string().min(3),
  dateOfBirth:z.iso.date(),
  occupation:z.string().min(2),
  gender:z.enum(Gender),
});
export type NewPatient = z.infer<typeof NewPatientSchema>;
