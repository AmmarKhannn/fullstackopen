export interface ExerciseResult {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: 1 | 2 | 3;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (dailyExercises: number[], target: number): ExerciseResult => {
  if (dailyExercises.length === 0) throw new Error('At least one exercise day is required');
  if (!Number.isFinite(target) || target <= 0) throw new Error('Target must be a positive number');
  if (dailyExercises.some((hours) => !Number.isFinite(hours) || hours < 0)) {
    throw new Error('Exercise hours must be non-negative numbers');
  }
  const average = dailyExercises.reduce((sum, hours) => sum + hours, 0) / dailyExercises.length;
  const trainingDays = dailyExercises.filter((hours) => hours > 0).length;
  const ratio = average / target;
  const rating: 1 | 2 | 3 = ratio >= 1 ? 3 : ratio >= 0.75 ? 2 : 1;
  const ratingDescription = rating === 3
    ? 'excellent work, target reached'
    : rating === 2
      ? 'not too bad but could be better'
      : 'bad, try to exercise more';
  return {
    periodLength: dailyExercises.length,
    trainingDays,
    success: average >= target,
    rating,
    ratingDescription,
    target,
    average,
  };
};

const parseArguments = (args: string[]): { target: number; dailyExercises: number[] } => {
  if (args.length < 2) throw new Error('Usage: npm run calculateExercises -- <target> <day1> <day2> ...');
  const values = args.map(Number);
  if (values.some((value) => !Number.isFinite(value) || value < 0)) {
    throw new Error('All arguments must be non-negative numbers');
  }
  return { target: values[0], dailyExercises: values.slice(1) };
};

if (process.argv[1]?.endsWith('exerciseCalculator.ts')) {
  try {
    const args = process.argv.slice(2);
    const { target, dailyExercises } = args.length === 0
      ? { target: 2, dailyExercises: [3, 0, 2, 4.5, 0, 3, 1] }
      : parseArguments(args);
    console.log(calculateExercises(dailyExercises, target));
  } catch (error: unknown) {
    console.error(error instanceof Error ? error.message : 'Unknown error');
    process.exitCode = 1;
  }
}
