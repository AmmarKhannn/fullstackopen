import express, { type Request, type Response } from 'express';
import { calculateBmi } from '../bmiCalculator.ts';
import { calculateExercises } from '../exerciseCalculator.ts';

const app = express();
app.use(express.json());
const PORT = 3000;

interface ExerciseBody {
  daily_exercises: unknown;
  target: unknown;
}

app.get('/ping', (_req, res) => res.send('pong'));
app.get('/hello', (_req, res) => res.send('Hello Full Stack!'));

app.get('/bmi', (req: Request, res: Response) => {
  const height = Number(req.query.height);
  const weight = Number(req.query.weight);
  if (!req.query.height || !req.query.weight || !Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || weight <= 0) {
    res.status(400).send({ error: 'malformatted parameters' });
    return;
  }
  try {
    res.json({ weight, height, bmi: calculateBmi(height, weight) });
  } catch {
    res.status(400).send({ error: 'malformatted parameters' });
  }
});

app.post('/exercises', (req: Request<unknown, unknown, ExerciseBody>, res: Response) => {
  const body: unknown = req.body;
  if (typeof body !== 'object' || body === null || !('daily_exercises' in body) || !('target' in body)) {
    res.status(400).send({ error: 'parameters missing' });
    return;
  }
  const candidate = body as Record<string, unknown>;
  if (!Array.isArray(candidate.daily_exercises) || candidate.daily_exercises.length === 0 ||
      candidate.daily_exercises.some((value) => typeof value !== 'number' || !Number.isFinite(value) || value < 0) ||
      typeof candidate.target !== 'number' || !Number.isFinite(candidate.target) || candidate.target <= 0) {
    res.status(400).send({ error: 'malformatted parameters' });
    return;
  }
  res.json(calculateExercises(candidate.daily_exercises as number[], candidate.target));
});

app.listen(PORT, () => console.log(`Health app running on http://localhost:${PORT}`));
