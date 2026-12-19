import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import ApplicationFormPage from '@/pages/business/ApplicationFormPage';
import BusinessLoginPage from '@/pages/business/LoginPage';
import RegisterPage from '@/pages/business/RegisterPage';
import ReviewSubmitPage from '@/pages/business/ReviewSubmitPage';
import SubmissionSuccessPage from '@/pages/business/SubmissionSuccessPage';
import ReviewerApplicationDetailPage from '@/pages/reviewer/ApplicationDetailPage';
import DashboardPage from '@/pages/reviewer/DashboardPage';
import ReviewerLoginPage from '@/pages/reviewer/LoginPage';
import { GuestRoute } from '@/routes/GuestRoute';
import { PATHS } from '@/routes/paths';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { Role } from '@/types/auth';

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path={PATHS.LOGIN} element={<BusinessLoginPage />} />
        <Route path={PATHS.REGISTER} element={<RegisterPage />} />
        <Route path={PATHS.REVIEWER_LOGIN} element={<ReviewerLoginPage />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[Role.BUSINESS]} />}>
        <Route element={<MainLayout />}>
          <Route path={PATHS.BUSINESS_APPLICATION} element={<ApplicationFormPage />} />
          <Route path={PATHS.BUSINESS_APPLICATION_REVIEW} element={<ReviewSubmitPage />} />
          <Route path={PATHS.BUSINESS_APPLICATION_SUBMITTED} element={<SubmissionSuccessPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[Role.REVIEWER]} />}>
        <Route element={<MainLayout />}>
          <Route path={PATHS.REVIEWER_DASHBOARD} element={<DashboardPage />} />
          <Route path={PATHS.REVIEWER_APPLICATION_DETAIL} element={<ReviewerApplicationDetailPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to={PATHS.LOGIN} replace />} />
    </Routes>
  </BrowserRouter>
);
