import express, { type Request, type Response, type NextFunction } from 'express';
import { z } from 'zod';
import patientService from '../services/patientService.ts';
import { NewPatientSchema, NewEntrySchema, type NewPatient, type NewEntry } from '../types.ts';
const router = express.Router();
const validatePatient = (req:Request,_res:Response,next:NextFunction):void => { try { NewPatientSchema.parse(req.body); next(); } catch(error:unknown) { next(error); } };
const validateEntry = (req:Request,_res:Response,next:NextFunction):void => { try { NewEntrySchema.parse(req.body); next(); } catch(error:unknown) { next(error); } };

router.get('/', (_req,res) => res.json(patientService.getPatients()));
router.get('/:id', (req,res) => {
  const patient = patientService.getPatient(req.params.id);
  if (!patient) { res.sendStatus(404); return; }
  res.json(patient);
});
router.post('/', validatePatient, (req:Request<unknown,unknown,NewPatient>,res:Response) => {
  const created = patientService.addPatient(req.body);
  res.status(201).json(created);
});
router.post('/:id/entries', validateEntry, (req:Request<{id:string},unknown,NewEntry>,res:Response) => {
  const entry = patientService.addEntry(req.params.id,req.body);
  if (!entry) { res.status(404).json({error:'Patient not found'}); return; }
  res.status(201).json(entry);
});
router.use((error:unknown,_req:Request,res:Response,next:NextFunction) => {
  if (error instanceof z.ZodError) { res.status(400).json({error:error.issues}); return; }
  next(error);
});
export default router;
