import type { ReactNode } from 'react';

export type Role = 'teacher' | 'student';
export type Mode = 'Plugada' | 'Desplugada';
export type ResourceType = 'Atividade' | 'Plano de aula' | 'Vídeo' | 'Material de apoio';
export type ResourceKey = 'likes' | 'saved';

export type Question = readonly [scenario: string, prompt: string, options: readonly string[], answer: number, explanation: string];
export interface Module {
  title: string;
  short?: string;
  medal: string;
  idea: string;
  example: string;
  why: string;
  concept: string;
  plugged: string;
  unplugged: string;
  evidence: string;
  questions: readonly Question[];
}
export interface Attachment { uri: string; name: string; mime: string }
export interface ResourceDraft {
  title: string;
  level: number;
  type: ResourceType;
  mode: Mode;
  description: string;
  link: string;
  attachment: Attachment | null;
}
export interface Resource extends Omit<ResourceDraft, 'link' | 'attachment'> {
  id: string;
  author: string;
  link?: string;
  attachment?: Attachment | null;
  module?: number;
}
export interface Profile {
  name: string;
  school: string;
  level: number;
  axis: boolean;
  completed: Partial<Record<number, number>>;
  attempts: Partial<Record<number, number>>;
  saved: string[];
  likes: string[];
  history: { i: number; at: number }[];
}
export interface AppState {
  role: Role;
  started: boolean;
  sound: boolean;
  motion: boolean;
  profiles: Record<Role, Profile>;
  posts: Resource[];
}
export interface Filters {
  query: string;
  axis: string;
  level: string;
  type: ResourceType | '';
  mode: Mode | '';
  collection: '' | 'offline' | 'sixth';
}
export type AnswerResult =
  | { profile: Profile; correct: false; finished?: never; fresh?: never }
  | { profile: Profile; correct: true; finished?: false; fresh?: never }
  | { profile: Profile; correct: true; finished: true; fresh: boolean };

export type MainTab = 'home' | 'axes' | 'explore' | 'community' | 'account';
export type AccountScreen = 'xp' | 'saved' | 'history' | 'notifications';
type PlainScreen = MainTab | AccountScreen | 'welcome' | 'trail' | 'publish' | 'settings';
export type ScreenName = PlainScreen | 'lesson' | 'quiz' | 'success';
export type Route =
  | { name: PlainScreen; from?: ScreenName; index?: never; fresh?: never }
  | { name: 'lesson' | 'quiz'; index: number; from?: never; fresh?: never }
  | { name: 'success'; index: number; fresh: boolean; from?: never };
export type NavigationArgs =
  | [name: PlainScreen, info?: { from?: ScreenName }]
  | [name: 'lesson' | 'quiz', info: { index: number }]
  | [name: 'success', info: { index: number; fresh: boolean }];
export type Navigate = (...args: NavigationArgs) => void;

export type ChoiceItem<T extends string | number> = { label: string; value: T };
export type OpenPicker = <T extends string | number>(title: string, choices: readonly ChoiceItem<T>[], onChange: (value: T) => void) => void;
export type SheetData = { title: string; content: ReactNode };
export type ChangeProfile = (values: Partial<Profile>) => void;
export type OpenModule = (index: number) => void;
export type ExportPlan = (index: number, level?: number) => Promise<void>;
export type ResourceActions = {
  toggle: (key: ResourceKey, id: string) => void;
  showResource: (item: Resource) => void;
  download: (item: Resource) => Promise<void>;
};
