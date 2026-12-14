import axios from 'axios';
import type { DiaryEntry, NewDiaryEntry } from './types';
const baseUrl = 'http://localhost:3000/api/diaries';
const getAll = async (): Promise<DiaryEntry[]> => (await axios.get<DiaryEntry[]>(baseUrl)).data;
const create = async (entry: NewDiaryEntry): Promise<DiaryEntry> => (await axios.post<DiaryEntry>(baseUrl, entry)).data;
export default { getAll, create };
