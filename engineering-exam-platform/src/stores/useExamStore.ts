import { create } from 'zustand';
import { ExamState, ExamSession, Question, ExamAnswer, ExamResult, Subject } from '@/types';

// Mock questions data
const mockQuestions: Question[] = [
  {
    id: '1',
    subject: 'mathematics',
    question: 'What is the derivative of x²?',
    questionAr: 'ما هو مشتق x²؟',
    options: ['2x', 'x', '2', 'x²'],
    optionsAr: ['2x', 'x', '2', 'x²'],
    correctAnswer: 0,
    difficulty: 'easy',
    topic: 'Calculus',
    explanation: 'The derivative of x² is 2x using the power rule.',
    explanationAr: 'مشتق x² هو 2x باستخدام قاعدة القوة.'
  },
  {
    id: '2',
    subject: 'physics',
    question: 'What is Newton\'s second law?',
    questionAr: 'ما هو قانون نيوتن الثاني؟',
    options: ['F = ma', 'E = mc²', 'V = IR', 'P = mv'],
    optionsAr: ['F = ma', 'E = mc²', 'V = IR', 'P = mv'],
    correctAnswer: 0,
    difficulty: 'medium',
    topic: 'Mechanics',
    explanation: 'Newton\'s second law states that Force equals mass times acceleration.',
    explanationAr: 'ينص قانون نيوتن الثاني على أن القوة تساوي الكتلة مضروبة في التسارع.'
  },
  {
    id: '3',
    subject: 'chemistry',
    question: 'What is the atomic number of Carbon?',
    questionAr: 'ما هو العدد الذري للكربون؟',
    options: ['4', '6', '8', '12'],
    optionsAr: ['4', '6', '8', '12'],
    correctAnswer: 1,
    difficulty: 'easy',
    topic: 'Atomic Structure',
    explanation: 'Carbon has 6 protons, so its atomic number is 6.',
    explanationAr: 'الكربون له 6 بروتونات، لذا عدده الذري هو 6.'
  },
  {
    id: '4',
    subject: 'engineering_mechanics',
    question: 'What is the unit of moment of inertia?',
    questionAr: 'ما هي وحدة عزم القصور الذاتي؟',
    options: ['kg⋅m²', 'N⋅m', 'kg⋅m/s', 'J'],
    optionsAr: ['kg⋅m²', 'N⋅m', 'kg⋅m/s', 'J'],
    correctAnswer: 0,
    difficulty: 'medium',
    topic: 'Dynamics',
    explanation: 'Moment of inertia has units of mass times distance squared (kg⋅m²).',
    explanationAr: 'عزم القصور الذاتي له وحدات الكتلة مضروبة في المسافة المربعة (kg⋅m²).'
  },
  {
    id: '5',
    subject: 'thermodynamics',
    question: 'What is the first law of thermodynamics?',
    questionAr: 'ما هو القانون الأول للديناميكا الحرارية؟',
    options: ['Energy conservation', 'Entropy increase', 'Heat flow', 'Temperature equality'],
    optionsAr: ['حفظ الطاقة', 'زيادة الإنتروبيا', 'تدفق الحرارة', 'تساوي درجة الحرارة'],
    correctAnswer: 0,
    difficulty: 'medium',
    topic: 'Energy',
    explanation: 'The first law states that energy cannot be created or destroyed, only converted.',
    explanationAr: 'ينص القانون الأول على أن الطاقة لا يمكن إنشاؤها أو تدميرها، بل تحويلها فقط.'
  }
];

// Mock AI analysis function
const mockAnalyzeExam = async (answers: ExamAnswer[], questions: Question[]): Promise<ExamResult> => {
  await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate AI processing

  const correctAnswers = answers.filter((answer, index) => 
    answer.selectedAnswer === questions[index].correctAnswer
  ).length;

  const overallScore = Math.round((correctAnswers / questions.length) * 100);
  
  // Calculate subject scores
  const subjectScores = Object.entries(
    questions.reduce((acc, question, index) => {
      if (!acc[question.subject]) {
        acc[question.subject] = { total: 0, correct: 0 };
      }
      acc[question.subject].total++;
      if (answers[index]?.selectedAnswer === question.correctAnswer) {
        acc[question.subject].correct++;
      }
      return acc;
    }, {} as Record<Subject, { total: number; correct: number }>)
  ).map(([subject, stats]) => ({
    subject: subject as Subject,
    score: Math.round((stats.correct / stats.total) * 100),
    totalQuestions: stats.total,
    correctAnswers: stats.correct,
    performance: stats.correct / stats.total >= 0.8 ? 'excellent' as const :
                 stats.correct / stats.total >= 0.6 ? 'good' as const :
                 stats.correct / stats.total >= 0.4 ? 'average' as const : 'needsImprovement' as const
  }));

  const strengths = subjectScores
    .filter(s => s.performance === 'excellent' || s.performance === 'good')
    .map(s => s.subject);

  const weaknesses = subjectScores
    .filter(s => s.performance === 'needsImprovement' || s.performance === 'average')
    .map(s => s.subject);

  return {
    id: Math.random().toString(36).substr(2, 9),
    userId: 'current-user',
    examSessionId: 'current-session',
    overallScore,
    totalQuestions: questions.length,
    correctAnswers,
    subjectScores,
    completedAt: new Date().toISOString(),
    timeTaken: Math.round(answers.reduce((sum, answer) => sum + answer.timeSpent, 0) / 60),
    strengths,
    weaknesses,
    recommendations: [] // Will be populated by AI later
  };
};

export const useExamStore = create<ExamState>((set, get) => ({
  currentExam: null,
  questions: [],
  currentQuestionIndex: 0,
  answers: [],
  timeRemaining: 180, // 3 hours in minutes
  isExamActive: false,

  startExam: () => {
    const examSession: ExamSession = {
      id: Math.random().toString(36).substr(2, 9),
      userId: 'current-user',
      startTime: new Date().toISOString(),
      answers: [],
      isCompleted: false,
      timeLimit: 180
    };

    set({
      currentExam: examSession,
      questions: mockQuestions,
      currentQuestionIndex: 0,
      answers: mockQuestions.map(q => ({
        questionId: q.id,
        selectedAnswer: -1,
        timeSpent: 0,
        flagged: false
      })),
      timeRemaining: 180,
      isExamActive: true
    });
  },

  endExam: () => {
    const { currentExam } = get();
    if (currentExam) {
      set({
        currentExam: {
          ...currentExam,
          endTime: new Date().toISOString(),
          isCompleted: true
        },
        isExamActive: false
      });
    }
  },

  answerQuestion: (questionId: string, answer: number) => {
    const { answers } = get();
    const updatedAnswers = answers.map(a => 
      a.questionId === questionId 
        ? { ...a, selectedAnswer: answer, timeSpent: a.timeSpent + 1 }
        : a
    );
    set({ answers: updatedAnswers });
  },

  flagQuestion: (questionId: string) => {
    const { answers } = get();
    const updatedAnswers = answers.map(a => 
      a.questionId === questionId 
        ? { ...a, flagged: !a.flagged }
        : a
    );
    set({ answers: updatedAnswers });
  },

  setCurrentQuestion: (index: number) => {
    set({ currentQuestionIndex: index });
  },

  submitExam: async (): Promise<ExamResult> => {
    const { answers, questions, endExam } = get();
    
    endExam();
    
    // Analyze exam with AI (mock implementation)
    const result = await mockAnalyzeExam(answers, questions);
    
    // Reset exam state
    set({
      currentExam: null,
      questions: [],
      currentQuestionIndex: 0,
      answers: [],
      timeRemaining: 180,
      isExamActive: false
    });
    
    return result;
  }
}));