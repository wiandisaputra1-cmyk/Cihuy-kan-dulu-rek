export interface Project {
  id: number;
  year: number;
  title: string;
  description: string;
  image: string;
}

export type ThemeMode = 'default' | 'clean' | 'future' | 'folklore';
export type GlitchStage = 'none' | 'chaos' | '404' | 'loading' | 'reboot';