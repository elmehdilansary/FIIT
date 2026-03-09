import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import AIChatbot from './components/AIChatbot';
import ScrollProgress from './components/ScrollProgress';
import ProtectedRoute from './components/ProtectedRoute';
import GlobalScrollFX from './components/GlobalScrollFX';
import { Suspense, lazy, useEffect } from 'react';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Courses = lazy(() => import('./pages/Courses'));
const CourseDetail = lazy(() => import('./pages/CourseDetail'));
const CoursePlayer = lazy(() => import('./pages/CoursePlayer'));
const Profile = lazy(() => import('./pages/Profile'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Centers = lazy(() => import('./pages/Centers'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const PaymentSuccess = lazy(() => import('./pages/PaymentSuccess'));
const PaymentCancel = lazy(() => import('./pages/PaymentCancel'));
const NotFound = lazy(() => import('./pages/NotFound'));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const PageWrapper = ({ children }) => (
  <motion.div
    className="page-stage"
    initial={{ opacity: 0, y: 24, scale: 0.985, rotateX: 2 }}
    animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
    exit={{ opacity: 0, y: -20, scale: 0.992, rotateX: -1.5 }}
    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    style={{ transformOrigin: '50% 0%' }}
  >
    {children}
  </motion.div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <CustomCursor />
        <ScrollProgress />
        <div className="min-h-screen flex flex-col" style={{ position: 'relative' }}>
          <GlobalScrollFX />
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <RoutesWithTransitions />
            </Suspense>
          </main>
          <AIChatbot />
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

const RoutesWithTransitions = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
        <Route path="/courses" element={<PageWrapper><Courses /></PageWrapper>} />
        <Route path="/courses/:id" element={<PageWrapper><CourseDetail /></PageWrapper>} />
        <Route path="/player/:id" element={<PageWrapper><CoursePlayer /></PageWrapper>} />
        <Route path="/centers" element={<PageWrapper><Centers /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <PageWrapper><Dashboard /></PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <PageWrapper><Profile /></PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/payment/success" element={<PageWrapper><PaymentSuccess /></PageWrapper>} />
        <Route path="/payment/cancel" element={<PageWrapper><PaymentCancel /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

const RouteFallback = () => (
  <div className="container-main" style={{ paddingTop: 110, paddingBottom: 110 }}>
    <div className="card-glass animate-pulse-slow" style={{ width: '100%', maxWidth: 440, margin: '0 auto', padding: 24, textAlign: 'center' }}>
      Loading...
    </div>
  </div>
);

export default App;
