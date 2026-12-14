import { useEffect, useState, type FormEvent } from 'react';
import axios from 'axios';
import diaryService from './diaryService';
import type { DiaryEntry, NewDiaryEntry, Weather, Visibility } from './types';

const weatherOptions: Weather[] = ['sunny','rainy','cloudy','windy','stormy'];
const visibilityOptions: Visibility[] = ['great','good','ok','poor'];
const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState<Weather>('sunny');
  const [visibility, setVisibility] = useState<Visibility>('great');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    diaryService.getAll().then(setDiaries).catch(() => setError('Could not load flight diaries.')).finally(() => setLoading(false));
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setError('');
    const entry: NewDiaryEntry = { date, weather, visibility, comment };
    try {
      const created = await diaryService.create(entry);
      setDiaries((current) => [...current, created]);
      setDate(''); setComment('');
    } catch (caught: unknown) {
      if (axios.isAxiosError(caught)) {
        const serverMessage: unknown = caught.response?.data?.error;
        setError(typeof serverMessage === 'string' ? serverMessage : 'Backend rejected the diary entry.');
      } else {
        setError(caught instanceof Error ? caught.message : 'Unknown error while saving.');
      }
    }
  };

  return <main className="shell">
    <header><p className="eyebrow">PERSONAL AVIATION LOG</p><h1>Flight Diaries</h1><p>Track each flight, its conditions and your notes.</p></header>
    <section className="panel"><h2>Add a diary entry</h2>
      {error && <p role="alert" className="error">{error}</p>}
      <form onSubmit={submit}>
        <label>Date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
        <fieldset><legend>Weather</legend>{weatherOptions.map((option) => <label className="choice" key={option}><input type="radio" name="weather" value={option} checked={weather===option} onChange={() => setWeather(option)} />{option}</label>)}</fieldset>
        <fieldset><legend>Visibility</legend>{visibilityOptions.map((option) => <label className="choice" key={option}><input type="radio" name="visibility" value={option} checked={visibility===option} onChange={() => setVisibility(option)} />{option}</label>)}</fieldset>
        <label>Comment<textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={500} /></label>
        <button type="submit">Save flight</button>
      </form>
    </section>
    <section className="panel"><h2>Flight history</h2>{loading ? <p>Loading…</p> : diaries.length===0 ? <p>No flights yet.</p> :
      <div className="entries">{diaries.map((diary) => <article className="entry" key={diary.id}><strong>{diary.date}</strong><span>Weather: {diary.weather}</span><span>Visibility: {diary.visibility}</span></article>)}</div>}
    </section>
  </main>;
};
export default App;
