export type Tab = 'creative' | 'style' | 'history';
export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

export interface HistoryItem {
  id: string;
  type: Tab;
  timestamp: number;
  input: string; 
  enhanced?: string; 
  output: string; 
  uid: string;
}

export const ASPECT_RATIOS: AspectRatio[] = ['1:1', '16:9', '9:16', '4:3', '3:4'];
