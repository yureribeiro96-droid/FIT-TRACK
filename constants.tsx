
import { Student } from './types';

export const MOCK_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Carlos Oliveira',
    age: 28,
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    goal: 'Hipertrofia Muscular',
    startDate: '15/10/2023',
    status: 'active',
    progressHistory: [
      { id: 'p1', date: '15/10/2023', weight: 80, bodyFat: 18, muscleMass: 35, waist: 88, chest: 102 },
      { id: 'p2', date: '15/11/2023', weight: 82, bodyFat: 17, muscleMass: 36.5, waist: 87, chest: 104 },
      { id: 'p3', date: '15/12/2023', weight: 83.5, bodyFat: 16.5, muscleMass: 37.8, waist: 86, chest: 106 },
    ],
    workoutNotes: [
      { id: 'n1', date: '2024-01-10', text: 'Foco em agachamento hoje. Corrigimos a postura na descida.', isImportant: true },
    ],
    assignedExercises: [
      { id: 'e1', name: 'Agachamento Goblet', prescription: '3 x 15 (Foco em cadência)', focus: 'Profundidade e Postura' },
      { id: 'e2', name: 'Prancha Abdominal', prescription: '4 x 45 segundos', focus: 'Estabilidade de Core' }
    ]
  },
  {
    id: '2',
    name: 'Mariana Silva',
    age: 32,
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    goal: 'Emagrecimento',
    startDate: '01/11/2023',
    status: 'active',
    progressHistory: [
      { id: 'p4', date: '01/11/2023', weight: 75, bodyFat: 28, muscleMass: 22, waist: 95, chest: 98 },
      { id: 'p5', date: '01/12/2023', weight: 72, bodyFat: 26, muscleMass: 22.5, waist: 92, chest: 97 },
    ],
    workoutNotes: [],
    assignedExercises: [
      { id: 'e3', name: 'Caminhada Inclinada', prescription: '20 min (Inclinação 5.0)', focus: 'Gasto Calórico' }
    ]
  },
  {
    id: '3',
    name: 'Ricardo Santos',
    age: 45,
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    goal: 'Condicionamento Físico',
    startDate: '20/09/2023',
    status: 'inactive',
    progressHistory: [
      { id: 'p7', date: '20/09/2023', weight: 90, bodyFat: 22, muscleMass: 38, waist: 100, chest: 110 },
    ],
    workoutNotes: [],
    assignedExercises: []
  }
];
