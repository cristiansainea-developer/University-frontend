import { Professor } from './professor.model';

export interface Subject {
  id: number;
  name: string;
  professors: Professor[];
}