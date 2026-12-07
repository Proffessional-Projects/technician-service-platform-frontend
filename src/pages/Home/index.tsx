/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable max-lines */
import React, { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';

import Breadcrumbs from '@/components/Breadcrumbs';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import SuspensionBanner from '@/components/SuspensionBanner';
import {
  initializeSocket,
  onConnect,
  onDisconnect,
  socket,
} from '@/config/socketConfig';
import { USER_TYPE } from '@/constants';
import { getBreadcrumbs } from '@/constants/breadcrumbs';
import { useSuspensionCheck } from '@/hooks/useSuspensionCheck';
import { cn } from '@/lib/utils';
import { AuthProvider, useAuth } from '@/provider/AuthProvider';
import { ChatProvider, useChatContext } from '@/provider/ChatProvider';
import { NotificationProvider } from '@/provider/NotificationProvider';
import { SidebarProvider, useSidebarContext } from '@/provider/SidebarProvider';
import { SupportChatProvider } from '@/provider/SupportChatProvider';
import { UploadFileProvider } from '@/provider/UploadFileProvider';
import { PUBLIC_ROUTES, ROUTES } from '@/routes';
import ProtectedRoute from '@/routes/ProtectedRoute';
import PublicRoute from '@/routes/PublicRoute';

import AcceptedJobs from '../AcceptedJobs';
import AcceptedJobsWork from '../AcceptedJobs/AcceptedJobWork';
import AdminPaymentInvoicing from '../AdminPaymentInvoicing';
import EmailVerification from '../Auth/components/EmailVerification';
import ForgotPassword from '../Auth/ForgotPassword';
import SetNewPassword from '../Auth/SetNewPassword.tsx';
import SignIn from '../Auth/SignIn';
import SignUp from '../Auth/SignUp';
import TechnicianDetails from '../Auth/TechnicianDetails';
import AvailableJobs from '../AvailableJobs';
import JobDetails from '../AvailableJobs/details';
import AvailableTechnician from '../AvailableTechnicion';
import Bookings from '../Bookings';
import ChatScreen from '../Chat';
import CreateRequest from '../CreateRequest';
import Dashboard from '../Dashboard';
import EditPersonalInfo from '../EditPersonalProfile';
import AddNewDocumentCard from '../EditPersonalProfile/AddNewDocumentCard';
import HelpCenter from '../HelpCenter';
import DynamicFAQPage from '../HelpCenter/DynamicFaqPage';
import Invoice from '../Invoice';
import InvoicePayment from '../Invoice/InvoicePayment';
import JobManagement from '../JobManagement';
import ManagePaymentMethod from '../ManagePaymentMethod';
import Notifications from '../Notifications';
import Preferences from '../Preferences';
import PrivacyPolicy from '../PrivacyPolicy';
import Settings from '../Settings';
import SupportChatScreen from '../SupportChat';
import TrackOrder from '../TrackOrder';
import UserManagement from '../UserManagement';

import 'src/assets/styles/App.css';

const App = () => {
  const location = useLocation();
  const { sidebarExpand } = useSidebarContext();
  const { isAdmin, isTechnician, isAuthenticated, auth } = useAuth();
  const { setChatList, activeChat, setNewMessage } = useChatContext();

  useSuspensionCheck();

  const hideLayout = Object.values(PUBLIC_ROUTES).includes(location.pathname);

  const handleRouteNotFound = () => {
    let redirectTo;
    if (isAuthenticated) {
      if (isAdmin) {
        redirectTo = ROUTES.DASHBOARD;
      } else if (isTechnician) {
        redirectTo = ROUTES.AVAILABLE_JOBS;
      } else {
        redirectTo = ROUTES.BOOKINGS;
      }
    } else {
      redirectTo = PUBLIC_ROUTES.LOGIN;
    }
    return <Navigate to={redirectTo} />;
  };

  useEffect(() => {
    if (isAuthenticated && auth?.user?.id) {
      if (!socket?.connected) {
        initializeSocket(auth?.user?.id || '');
      }
      socket.on('connect', onConnect);
      socket.on('disconnect', onDisconnect);

      return () => {
        socket.off('connect', onConnect);
        socket.off('disconnect', onDisconnect);
      };
    }
    return undefined;
  }, [
    isAuthenticated,
    auth?.user?.id,
    socket,
    setChatList,
    activeChat,
    setNewMessage,
  ]);

  return (
    <div className='flex h-screen'>
      <div className={cn({ 'hidden md:block': !sidebarExpand })}>
        {hideLayout ? null : <Sidebar />}
      </div>
      <div className='w-full overflow-scroll scrollbarHidden flex flex-col'>
        <Toaster />
        {hideLayout ? null : <Header />}
        {!hideLayout && <SuspensionBanner />}

        <div
          className={cn(
            (location.pathname.startsWith('/booking/') &&
              !location.pathname.includes('/booking/create-booking') &&
              !location.pathname.endsWith('/available-technicians')) ||
              location.pathname.includes(ROUTES.CHAT) ||
              location.pathname.includes(ROUTES.SUPPORT_CHAT) ||
              (location.pathname.startsWith('/available-jobs/') &&
                !location.pathname.includes(ROUTES.AVAILABLE_JOBS_DETAILS)) ||
              location.pathname.startsWith('/accepted-jobs/') ||
              location.pathname.startsWith('/job-management/') ||
              location.pathname.startsWith('/payment-invoicing/') ||
              location.pathname.startsWith('/dashboard/') ||
              Object.values(PUBLIC_ROUTES).includes(location.pathname)
              ? 'hidden'
              : 'block',
          )}
        >
          <div className={cn('px-3 md:px-6 pt-3 md:pt-5 bg-whiteBackground')}>
            <Breadcrumbs data={getBreadcrumbs(location.pathname)} />
          </div>
        </div>

        <Routes>
          <Route
            path={ROUTES.DASHBOARD}
            element={
              <ProtectedRoute
                adminElement={
                  <Dashboard userName={auth?.user?.profile?.fullName} />
                }
                requiredRoles={[USER_TYPE.ADMIN]}
              />
            }
          />
          <Route
            path={ROUTES.CREATE_BOOKING}
            element={
              <ProtectedRoute
                customerElement={<CreateRequest />}
                requiredRoles={[USER_TYPE.CUSTOMER]}
              />
            }
          />
          <Route
            path={ROUTES.BOOKINGS}
            element={
              <ProtectedRoute
                customerElement={<Bookings />}
                requiredRoles={[USER_TYPE.CUSTOMER]}
              />
            }
          />
          <Route
            path={ROUTES.ADMIN_BOOKINGS}
            element={
              <ProtectedRoute
                adminElement={<Bookings />}
                requiredRoles={[USER_TYPE.ADMIN]}
              />
            }
          />
          <Route
            path={ROUTES.TRACK_ORDER}
            element={
              <ProtectedRoute
                customerElement={<TrackOrder />}
                requiredRoles={[USER_TYPE.CUSTOMER]}
              />
            }
          />
          <Route
            path={ROUTES.ADMIN_TRACK_ORDER}
            element={
              <ProtectedRoute
                adminElement={<TrackOrder />}
                requiredRoles={[USER_TYPE.ADMIN]}
              />
            }
          />
          <Route
            path={ROUTES.AVAILABLE_JOBS}
            element={
              <ProtectedRoute
                technicianElement={<AvailableJobs />}
                requiredRoles={[USER_TYPE.TECHNICIAN]}
              />
            }
          />
          <Route
            path={ROUTES.AVAILABLE_JOBS_DETAILS}
            element={
              <ProtectedRoute
                technicianElement={<JobDetails />}
                requiredRoles={[USER_TYPE.TECHNICIAN]}
              />
            }
          />
          <Route
            path={ROUTES.ACCEPTED_JOBS}
            element={
              <ProtectedRoute
                technicianElement={<AcceptedJobs />}
                requiredRoles={[USER_TYPE.TECHNICIAN]}
              />
            }
          />
          <Route
            path={ROUTES.ACCEPTED_JOBS_DETAILS}
            element={
              <ProtectedRoute
                technicianElement={<AcceptedJobsWork />}
                requiredRoles={[USER_TYPE.TECHNICIAN]}
              />
            }
          />
          <Route
            path={ROUTES.INVOICES}
            element={
              <ProtectedRoute
                customerElement={<Invoice />}
                technicianElement={<Invoice />}
                requiredRoles={[USER_TYPE.CUSTOMER, USER_TYPE.TECHNICIAN]}
              />
            }
          />
          <Route
            path={ROUTES.PAYMENT_METHODS}
            element={
              <ProtectedRoute
                customerElement={<InvoicePayment />}
                technicianElement={<InvoicePayment />}
                requiredRoles={[USER_TYPE.CUSTOMER, USER_TYPE.TECHNICIAN]}
              />
            }
          />
          <Route
            path={ROUTES.SUPPORT_CHAT}
            element={
              <ProtectedRoute
                customerElement={<SupportChatScreen />}
                technicianElement={<SupportChatScreen />}
                adminElement={<SupportChatScreen />}
                requiredRoles={[
                  USER_TYPE.CUSTOMER,
                  USER_TYPE.TECHNICIAN,
                  USER_TYPE.ADMIN,
                ]}
              />
            }
          />
          <Route
            path={ROUTES.NOTIFICATIONS}
            element={
              <ProtectedRoute
                customerElement={<Notifications />}
                technicianElement={<Notifications />}
                adminElement={<Notifications />}
                requiredRoles={[
                  USER_TYPE.CUSTOMER,
                  USER_TYPE.TECHNICIAN,
                  USER_TYPE.ADMIN,
                ]}
              />
            }
          />
          <Route
            path={ROUTES.HELP_CENTER}
            element={
              <ProtectedRoute
                customerElement={<HelpCenter />}
                technicianElement={<HelpCenter />}
                adminElement={<HelpCenter />}
                requiredRoles={[
                  USER_TYPE.CUSTOMER,
                  USER_TYPE.TECHNICIAN,
                  USER_TYPE.ADMIN,
                ]}
              />
            }
          />
          <Route
            path={ROUTES.FAQ_TOPICS}
            element={
              <ProtectedRoute
                customerElement={<DynamicFAQPage />}
                technicianElement={<DynamicFAQPage />}
                adminElement={<DynamicFAQPage />}
                requiredRoles={[
                  USER_TYPE.CUSTOMER,
                  USER_TYPE.TECHNICIAN,
                  USER_TYPE.ADMIN,
                ]}
              />
            }
          />
          <Route
            path={ROUTES.SETTINGS}
            element={
              <ProtectedRoute
                customerElement={<Settings />}
                technicianElement={<Settings />}
                adminElement={<Settings />}
                requiredRoles={[
                  USER_TYPE.CUSTOMER,
                  USER_TYPE.TECHNICIAN,
                  USER_TYPE.ADMIN,
                ]}
              />
            }
          />
          <Route
            path={ROUTES.EDIT_PERSONAL_INFO}
            element={
              <ProtectedRoute
                customerElement={<EditPersonalInfo />}
                technicianElement={<EditPersonalInfo />}
                adminElement={<EditPersonalInfo />}
                requiredRoles={[
                  USER_TYPE.CUSTOMER,
                  USER_TYPE.TECHNICIAN,
                  USER_TYPE.ADMIN,
                ]}
              />
            }
          />
          <Route
            path={ROUTES.EDIT_PERSONAL_INFO_DOCUMENT}
            element={
              <ProtectedRoute
                technicianElement={<AddNewDocumentCard />}
                requiredRoles={[USER_TYPE.TECHNICIAN]}
              />
            }
          />
          <Route
            path={ROUTES.EDIT_PERSONAL_INFO_ADD_DOCUMENT}
            element={
              <ProtectedRoute
                technicianElement={<AddNewDocumentCard />}
                requiredRoles={[USER_TYPE.TECHNICIAN]}
              />
            }
          />
          <Route
            path={ROUTES.MANAGE_PAYMENT_METHOD}
            element={
              <ProtectedRoute
                customerElement={<ManagePaymentMethod />}
                technicianElement={<ManagePaymentMethod />}
                adminElement={<ManagePaymentMethod />}
                requiredRoles={[
                  USER_TYPE.CUSTOMER,
                  USER_TYPE.TECHNICIAN,
                  USER_TYPE.ADMIN,
                ]}
              />
            }
          />
          <Route
            path={ROUTES.MANAGE_PAYMENT_METHOD}
            element={
              <ProtectedRoute
                customerElement={<ManagePaymentMethod />}
                technicianElement={<ManagePaymentMethod />}
                adminElement={<ManagePaymentMethod />}
                requiredRoles={[
                  USER_TYPE.CUSTOMER,
                  USER_TYPE.TECHNICIAN,
                  USER_TYPE.ADMIN,
                ]}
              />
            }
          />
          <Route
            path={ROUTES.PREFERENCES}
            element={
              <ProtectedRoute
                customerElement={<Preferences />}
                technicianElement={<Preferences />}
                adminElement={<Preferences />}
                requiredRoles={[
                  USER_TYPE.CUSTOMER,
                  USER_TYPE.TECHNICIAN,
                  USER_TYPE.ADMIN,
                ]}
              />
            }
          />
          <Route
            path={ROUTES.PRIVACY_POLICY}
            element={
              <ProtectedRoute
                customerElement={<PrivacyPolicy />}
                technicianElement={<PrivacyPolicy />}
                adminElement={<PrivacyPolicy />}
                requiredRoles={[
                  USER_TYPE.CUSTOMER,
                  USER_TYPE.TECHNICIAN,
                  USER_TYPE.ADMIN,
                ]}
              />
            }
          />
          <Route
            path={ROUTES.CHAT}
            element={
              <ProtectedRoute
                customerElement={<ChatScreen />}
                technicianElement={<ChatScreen />}
                requiredRoles={[USER_TYPE.CUSTOMER, USER_TYPE.TECHNICIAN]}
              />
            }
          />
          <Route
            path={ROUTES.AVAILABLE_TECHNICIANS}
            element={
              <ProtectedRoute
                customerElement={<AvailableTechnician />}
                requiredRoles={[USER_TYPE.CUSTOMER]}
              />
            }
          />
          <Route
            path={ROUTES.USER_MANAGEMENT}
            element={
              <ProtectedRoute
                adminElement={<UserManagement />}
                requiredRoles={[USER_TYPE.ADMIN]}
              />
            }
          />
          <Route
            path={ROUTES.JOB_MANAGEMENT}
            element={
              <ProtectedRoute
                adminElement={<JobManagement />}
                requiredRoles={[USER_TYPE.ADMIN]}
              />
            }
          />
          <Route
            path={ROUTES.PAYMENT_INVOICING}
            element={
              <ProtectedRoute
                adminElement={<AdminPaymentInvoicing />}
                requiredRoles={[USER_TYPE.ADMIN]}
              />
            }
          />
          <Route
            path={PUBLIC_ROUTES.SIGNUP}
            element={<PublicRoute element={<SignUp />} />}
          />
          <Route
            path={PUBLIC_ROUTES.VERIFY_EMAIL}
            element={<PublicRoute element={<EmailVerification />} />}
          />
          <Route
            path={PUBLIC_ROUTES.TECHNICIAN_DETAILS}
            element={<PublicRoute element={<TechnicianDetails />} />}
          />
          <Route
            path={PUBLIC_ROUTES.LOGIN}
            element={<PublicRoute element={<SignIn />} />}
          />
          <Route
            path={PUBLIC_ROUTES.FORGOT_PASSWORD}
            element={<PublicRoute element={<ForgotPassword />} />}
          />
          <Route
            path={PUBLIC_ROUTES.SET_NEW_PASSWORD}
            element={<PublicRoute element={<SetNewPassword />} />}
          />
          <Route
            path={PUBLIC_ROUTES.PRIVACY_POLICY}
            element={<PublicRoute element={<PrivacyPolicy />} />}
          />
          <Route path='*' element={handleRouteNotFound()} />
        </Routes>
      </div>
    </div>
  );
};

const AppWrapper = () => {
  return (
    <Router>
      <AuthProvider>
        <SidebarProvider>
          <NotificationProvider>
            <ChatProvider>
              <SupportChatProvider>
                <UploadFileProvider>
                  <App />
                </UploadFileProvider>
              </SupportChatProvider>
            </ChatProvider>
          </NotificationProvider>
        </SidebarProvider>
      </AuthProvider>
    </Router>
  );
};

export default AppWrapper;
