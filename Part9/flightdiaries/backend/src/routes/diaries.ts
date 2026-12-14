import express, { type Request, type Response, type NextFunction } from 'express';
import { z } from 'zod';
import diaryService from '../services/diaryService.ts';
import { NewEntrySchema, type NewDiaryEntry, type DiaryEntry, type NonSensitiveDiaryEntry } from '../types.ts';
const router = express.Router();
const validateNewEntry = (req: Request, _res: Response, next: NextFunction): void => {
  try { NewEntrySchema.parse(req.body); next(); } catch (error: unknown) { next(error); }
};
router.get('/', (_req, res: Response<NonSensitiveDiaryEntry[]>) => res.json(diaryService.getNonSensitiveEntries()));
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) { res.status(400).json({ error:'malformatted id' }); return; }
  const entry = diaryService.findById(id);
  if (!entry) { res.sendStatus(404); return; }
  res.json(entry);
});
router.post('/', validateNewEntry, (req: Request<unknown, unknown, NewDiaryEntry>, res: Response<DiaryEntry>) => {
  const entry = diaryService.addDiary(req.body);
  res.status(201).json(entry);
});
router.use((error: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (error instanceof z.ZodError) { res.status(400).json({ error:error.issues }); return; }
  next(error);
});
export default router;
