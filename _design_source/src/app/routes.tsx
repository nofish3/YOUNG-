import { createBrowserRouter } from 'react-router';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { HealthReportPage } from './pages/HealthReportPage';
import { MedicalPage } from './pages/MedicalPage';
import { SleepPage } from './pages/SleepPage';
import { HabitPage } from './pages/HabitPage';
import { MeditationPage } from './pages/MeditationPage';
import { DiaryPage } from './pages/DiaryPage';
import { ProfilePage } from './pages/ProfilePage';

export const router = createBrowserRouter([
  { path: '/', Component: LoginPage },
  { path: '/home', Component: HomePage },
  { path: '/health-report', Component: HealthReportPage },
  { path: '/medical', Component: MedicalPage },
  { path: '/sleep', Component: SleepPage },
  { path: '/habit', Component: HabitPage },
  { path: '/meditation', Component: MeditationPage },
  { path: '/diary', Component: DiaryPage },
  { path: '/profile', Component: ProfilePage },
]);
