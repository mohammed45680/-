
export interface Exercise {
  id: string;
  studentName: string;
  topic: string;
  difficulty: 'سهل' | 'متوسط' | 'صعب';
  question: string;
  answer: string;
  timestamp: number;
  approved: boolean;
  studentCode: string;
}

export interface Exam {
  id: string;
  teacherId: string;
  title: string;
  exercises: Exercise[];
  studentCodes: string[];
}

export enum UserRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER'
}
