import React from 'react';

export interface SubTopic {
  id: string;
  title: string;
  description: string;
  promptContext: string;
}

export interface ExamTopic {
  id: number;
  title: string;
  shortTitle: string;
  description: string;
  color: string;
  icon: React.ReactNode;
  topics: SubTopic[];
}

export enum TutorMode {
  EXPLAIN = 'explain',
  SOLVE = 'solve',
  QUIZ = 'quiz'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}