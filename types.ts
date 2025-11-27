export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export interface NoteItem {
  id: string;
  content: string;
  lastModified: number;
}

export enum DashboardTab {
  TASKS = 'TASKS',
  NOTES = 'NOTES',
}

export interface WeatherData {
  temp: number;
  condition: string;
}
