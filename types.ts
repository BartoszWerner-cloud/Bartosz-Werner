export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface ChapterInfo {
  title: string;
  description: string;
  keyConcept: string;
}

export enum AppState {
  IDLE = 'IDLE',
  CHATTING = 'CHATTING',
  LOADING = 'LOADING',
  ERROR = 'ERROR'
}