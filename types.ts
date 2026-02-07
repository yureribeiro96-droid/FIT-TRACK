
export interface ProgressRecord {
  id: string;
  date: string;
  weight: number;
  bodyFat: number;
  muscleMass: number;
  waist: number;
  chest: number;
  notes?: string;
}

export interface WorkoutNote {
  id: string;
  date: string;
  text: string;
  isImportant?: boolean;
}

export interface AssignedExercise {
  id: string;
  name: string;
  prescription: string;
  focus: string;
}

export interface Student {
  id: string;
  name: string;
  age: number;
  photoUrl: string;
  goal: string;
  startDate: string;
  status: 'active' | 'inactive';
  generalNotes?: string;
  progressHistory: ProgressRecord[];
  workoutNotes: WorkoutNote[];
  assignedExercises: AssignedExercise[];
}

export type UserRole = 'admin' | 'student';

export interface AdminCredentials {
  email: string;
  password: string;
}

export interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  pendingReviews: number;
}

export type TabType = 'overview' | 'focus' | 'measurements' | 'notes' | 'settings' | 'portfolio';
