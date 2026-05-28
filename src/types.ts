/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Participant {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: 'Absolute' | 'Sub-18' | 'Feminino' | 'Sênior (60+)';
  fideId?: string;
  rating?: number;
  badgeEarned: boolean;
  registrationDate: string;
}

export interface ScheduleEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  type: 'agenda' | 'round' | 'special' | 'break';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ChessPuzzle {
  id: string;
  title: string;
  description: string;
  fen: string; // Forsyth-Edwards Notation or visual representation
  boardState: (string | null)[][]; // 8x8 matrix representing pieces
  turn: 'w' | 'b';
  solution: { from: [number, number]; to: [number, number] }; // [row, col] coords
  solutionText: string;
  hint: string;
}
