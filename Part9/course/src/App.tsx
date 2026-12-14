import type { CoursePart } from './types';

const courseName = 'Half Stack application development';
const courseParts: CoursePart[] = [
  { name: 'Fundamentals', exerciseCount: 10, description: 'This is an awesome course part', kind: 'basic' },
  { name: 'Using props to pass data', exerciseCount: 7, groupProjectCount: 3, kind: 'group' },
  { name: 'Basics of type Narrowing', exerciseCount: 7, description: 'How to go from unknown to string', kind: 'basic' },
  { name: 'Deeper type usage', exerciseCount: 14, description: 'Confusing description', backgroundMaterial: 'https://type-level-typescript.com/template-literal-types', kind: 'background' },
  { name: 'Backend development', exerciseCount: 21, description: 'Typing the backend', requirements: ['nodejs', 'jest'], kind: 'special' },
];

interface HeaderProps { name: string; }
const Header = ({ name }: HeaderProps) => <header><h1>{name}</h1></header>;
interface ContentProps { parts: CoursePart[]; }
const assertNever = (value: never): never => { throw new Error(`Unhandled course part: ${JSON.stringify(value)}`); };
const Part = ({ part }: { part: CoursePart }) => {
  switch (part.kind) {
    case 'basic': return <article><h3>{part.name}</h3><p>{part.description}</p><p>Exercises: {part.exerciseCount}</p></article>;
    case 'group': return <article><h3>{part.name}</h3><p>Group projects: {part.groupProjectCount}</p><p>Exercises: {part.exerciseCount}</p></article>;
    case 'background': return <article><h3>{part.name}</h3><p>{part.description}</p><p>Material: <a href={part.backgroundMaterial}>{part.backgroundMaterial}</a></p><p>Exercises: {part.exerciseCount}</p></article>;
    case 'special': return <article><h3>{part.name}</h3><p>{part.description}</p><p>Requirements: {part.requirements.join(', ')}</p><p>Exercises: {part.exerciseCount}</p></article>;
    default: return assertNever(part);
  }
};
const Content = ({ parts }: ContentProps) => <section>{parts.map((part) => <Part key={part.name} part={part} />)}</section>;
interface TotalProps { parts: CoursePart[]; }
const Total = ({ parts }: TotalProps) => <footer><strong>Number of exercises: {parts.reduce((sum, part) => sum + part.exerciseCount, 0)}</strong></footer>;
const App = () => <main><Header name={courseName} /><Content parts={courseParts} /><Total parts={courseParts} /></main>;
export default App;
