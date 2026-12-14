export type BmiCategory =
  | 'Underweight'
  | 'Normal range'
  | 'Overweight'
  | 'Obesity';

export const calculateBmi = (height: number, weight: number): BmiCategory => {
  if (!Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || weight <= 0) {
    throw new Error('Height and weight must be positive numbers');
  }
  const bmi = weight / ((height / 100) ** 2);
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal range';
  if (bmi < 30) return 'Overweight';
  return 'Obesity';
};

const parseArguments = (args: string[]): { height: number; weight: number } => {
  if (args.length !== 2) throw new Error('Usage: npm run calculateBmi -- <height_cm> <weight_kg>');
  const height = Number(args[0]);
  const weight = Number(args[1]);
  if (!Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || weight <= 0) {
    throw new Error('Height and weight must be positive numbers');
  }
  return { height, weight };
};

if (process.argv[1]?.endsWith('bmiCalculator.ts')) {
  try {
    const args = process.argv.slice(2);
    const { height, weight } = args.length === 0 ? { height: 180, weight: 74 } : parseArguments(args);
    console.log(calculateBmi(height, weight));
  } catch (error: unknown) {
    console.error(error instanceof Error ? error.message : 'Unknown error');
    process.exitCode = 1;
  }
}
