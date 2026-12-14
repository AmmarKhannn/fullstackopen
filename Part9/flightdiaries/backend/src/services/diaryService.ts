import entries from '../data/entries.ts';
import type { DiaryEntry, NewDiaryEntry, NonSensitiveDiaryEntry } from '../types.ts';
const getEntries = (): DiaryEntry[] => entries;
const getNonSensitiveEntries = (): NonSensitiveDiaryEntry[] => entries.map(({ id, date, weather, visibility }) => ({ id, date, weather, visibility }));
const findById = (id: number): DiaryEntry | undefined => entries.find((entry) => entry.id === id);
const addDiary = (entry: NewDiaryEntry): DiaryEntry => {
  const added: DiaryEntry = { id: Math.max(0, ...entries.map((item) => item.id)) + 1, ...entry };
  entries.push(added);
  return added;
};
export default { getEntries, getNonSensitiveEntries, findById, addDiary };
