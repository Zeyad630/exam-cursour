import React from 'react';

// User types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  language: 'en' | 'ar';
  theme: 'light' | 'dark';
  notifications: boolean;
}

// Authentication types
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

// Exam types
export interface Question {
  id: string;
  subject: Subject;
  question: string;
  questionAr?: string;
  options: string[];
  optionsAr?: string[];
  correctAnswer: number;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  explanation?: string;
  explanationAr?: string;
}

export interface ExamAnswer {
  questionId: string;
  selectedAnswer: number;
  timeSpent: number;
  flagged: boolean;
}

export interface ExamSession {
  id: string;
  userId: string;
  startTime: string;
  endTime?: string;
  answers: ExamAnswer[];
  isCompleted: boolean;
  timeLimit: number; // in minutes
}

export interface ExamResult {
  id: string;
  userId: string;
  examSessionId: string;
  overallScore: number;
  totalQuestions: number;
  correctAnswers: number;
  subjectScores: SubjectScore[];
  completedAt: string;
  timeTaken: number; // in minutes
  strengths: string[];
  weaknesses: string[];
  recommendations: Recommendation[];
}

export interface SubjectScore {
  subject: Subject;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  performance: 'excellent' | 'good' | 'average' | 'needsImprovement';
}

export interface Recommendation {
  id: string;
  subject: Subject;
  topic: string;
  type: 'video' | 'article' | 'document' | 'quiz' | 'book';
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  url: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // in minutes
}

// Subject types
export type Subject = 
  | 'mathematics'
  | 'physics' 
  | 'chemistry'
  | 'engineering_mechanics'
  | 'thermodynamics'
  | 'electrical'
  | 'materials'
  | 'programming';

// Store types
export interface AppState {
  language: 'en' | 'ar';
  theme: 'light' | 'dark';
  setLanguage: (language: 'en' | 'ar') => void;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
}

export interface ExamState {
  currentExam: ExamSession | null;
  questions: Question[];
  currentQuestionIndex: number;
  answers: ExamAnswer[];
  timeRemaining: number;
  isExamActive: boolean;
  startExam: () => void;
  endExam: () => void;
  answerQuestion: (questionId: string, answer: number) => void;
  flagQuestion: (questionId: string) => void;
  setCurrentQuestion: (index: number) => void;
  submitExam: () => Promise<ExamResult>;
}

// Resource types
export interface Resource {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  type: 'video' | 'article' | 'document' | 'quiz' | 'book';
  subject: Subject;
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  url: string;
  thumbnailUrl?: string;
  estimatedTime: number; // in minutes
  rating: number;
  ratingCount: number;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  isFavorite?: boolean;
}

// Chart types
export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface SubjectChartData {
  subject: string;
  score: number;
  maxScore: number;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// UI Component types
export interface SelectOption {
  value: string;
  label: string;
  labelAr?: string;
}

export interface TableColumn<T> {
  key: keyof T;
  title: string;
  titleAr?: string;
  render?: (value: unknown, record: T) => React.ReactNode;
  sortable?: boolean;
  width?: string | number;
}

// Statistics types
export interface UserStatistics {
  examsTaken: number;
  averageScore: number;
  totalStudyTime: number; // in minutes
  strongestSubject: Subject;
  weakestSubject: Subject;
  lastExamDate?: string;
  improvementRate: number; // percentage
  streak: number; // days
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  icon: string;
  unlockedAt?: string;
  progress: number; // 0-100
  target: number;
}

// Navigation types
export interface NavItem {
  key: string;
  label: string;
  labelAr?: string;
  href: string;
  icon?: string;
  requiresAuth?: boolean;
  children?: NavItem[];
}

// Theme types
export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  border: string;
  success: string;
  warning: string;
  danger: string;
}

// Form types
export interface FormField {
  name: string;
  label: string;
  labelAr?: string;
  type: 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea' | 'checkbox';
  placeholder?: string;
  placeholderAr?: string;
  required?: boolean;
  validation?: Record<string, unknown>;
  options?: SelectOption[];
}

// Error types
export interface AppError {
  code: string;
  message: string;
  messageAr?: string;
  details?: Record<string, unknown>;
}

// Loading states
export interface LoadingState {
  isLoading: boolean;
  loadingText?: string;
  loadingTextAr?: string;
}

export type Direction = 'ltr' | 'rtl';