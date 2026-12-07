import { todayIST } from './utils/jobExpiry';
import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
const HomePage = safeLazy(() => import('./pages/HomePage'));
import AuthModal from './components/AuthModal';
import JobDetailsModal from './components/JobDetailsModal';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';

// ⚡ Resilient React.lazy Code-Splitting with automatic deployment update recovery
function safeLazy(importFn) {
  return lazy(() => 
    importFn().catch(err => {
      console.warn("Deployment chunk update notice, refreshing assets...", err.message);
      if (typeof window !== 'undefined') {
        const reloadKey = 'jobopedia_chunk_retry_' + window.location.search;
        if (!sessionStorage.getItem(reloadKey)) {
          sessionStorage.setItem(reloadKey, 'true');
          window.location.reload();
        }
      }
      throw err;
    })
  );
}

const GovtJobsPage = safeLazy(() => import('./pages/GovtJobsPage'));
const PrivateJobsPage = safeLazy(() => import('./pages/PrivateJobsPage'));
const InternshipsPage = safeLazy(() => import('./pages/InternshipsPage'));
const MockTestsPage = safeLazy(() => import('./pages/MockTestsPage'));
const PreparationPage = safeLazy(() => import('./pages/PreparationPage'));
const AboutPage = safeLazy(() => import('./pages/AboutPage'));
const ContactPage = safeLazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = safeLazy(() => import('./pages/PrivacyPolicyPage'));
const AdminDashboard = safeLazy(() => import('./pages/AdminDashboard'));
const UserDashboard = safeLazy(() => import('./pages/UserDashboard'));
const JobDetailPage = safeLazy(() => import('./pages/JobDetailPage'));
const AiAssistant = safeLazy(() => import('./components/AiAssistant'));
const ResumeBuilder = safeLazy(() => import('./components/ResumeBuilder'));
const ComplaintModal = safeLazy(() => import('./components/ComplaintModal'));

// Lightweight fallback spinner for view transitions
function ViewLoader() {
  return (
    <div role="status" className="min-h-screen min-h-[100svh] py-24 text-center space-y-3">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto shadow-sm"></div>
      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">Loading Content...</div>
    </div>
  );
}

// Universal URL & View Resolver: Handles ?view=..., clean path /..., and hash scrolling
export function resolveViewFromLocation() {
  if (typeof window === 'undefined') return 'home';
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const viewParam = urlParams.get('view');
    const path = window.location.pathname.toLowerCase().replace(/^\/+|\/+$/g, '');

    // 1. Check query parameter ?view=... (e.g., ?view=about, ?view=govt-jobs)
    if (viewParam) {
      const v = viewParam.toLowerCase().trim();
      if (v === 'govt' || v === 'govt-jobs' || v === 'government' || v === 'sarkari') return 'govt';
      if (v === 'private' || v === 'private-jobs' || v === 'corporate' || v === 'mnc') return 'private';
      if (v === 'internships' || v === 'internship') return 'internships';
      if (v === 'mock-tests' || v === 'mocktests' || v === 'mcq' || v === 'cbt') return 'mock-tests';
      if (v === 'preparation' || v === 'prep' || v === 'blueprint' || v === 'syllabus') return 'preparation';
      if (v === 'about' || v === 'about-us') return 'about';
      if (v === 'contact' || v === 'contact-us' || v === 'support') return 'contact';
      if (v === 'privacy-policy' || v === 'privacy' || v === 'terms' || v === 'policy') return 'privacy-policy';
      if (v === 'admin' || v === 'admin-dashboard') return 'admin';
      if (v === 'user-dashboard' || v === 'dashboard' || v === 'candidate') return 'user-dashboard';
    }

    // 2. Check path /... (e.g., /about, /contact, /privacy-policy, /preparation, /govt-jobs, etc.)
    if (path) {
      if (path === 'about' || path === 'about-us') return 'about';
      if (path === 'contact' || path === 'contact-us' || path === 'support') return 'contact';
      if (path === 'privacy-policy' || path === 'privacy' || path === 'policy' || path === 'terms') return 'privacy-policy';
      if (path === 'preparation' || path === 'prep' || path === 'exam-prep' || path === 'syllabus') return 'preparation';
      if (path === 'govt' || path === 'govt-jobs' || path === 'government-jobs' || path === 'sarkari') return 'govt';
      if (path === 'private' || path === 'private-jobs' || path === 'corporate-jobs') return 'private';
      if (path === 'internships' || path === 'internship') return 'internships';
      if (path === 'mock-tests' || path === 'mocktests' || path === 'cbt') return 'mock-tests';
      if (path === 'admin' || path === 'admin-dashboard') return 'admin';
      if (path === 'user-dashboard' || path === 'dashboard' || path === 'candidate-panel') return 'user-dashboard';
    }
  } catch (e) {
    console.warn("View resolution error:", e);
  }
  return 'home';
}

export default function App() {
  const [, setJobDate] = useState(todayIST);
  useEffect(() => {
    const update = () => setJobDate(todayIST());
    const timer = window.setInterval(update, 30000);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const [currentView, setCurrentView] = useState(() => resolveViewFromLocation());
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isComplaintModalOpen, setIsComplaintModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  
  // Auth User State from localStorage (Guarded by Emergency Security Reset v3)
  const [user, setUser] = useState(() => {
    try {
      // Invalidate all legacy sessions across all visitor browsers immediately
      if (!localStorage.getItem('jobopedia_security_v3')) {
        localStorage.removeItem('jobopedia_token');
        localStorage.removeItem('jobopedia_user');
        localStorage.setItem('jobopedia_security_v3', 'active_reset_' + Date.now());
        return null;
      }
      const stored = localStorage.getItem('jobopedia_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  // Auth modal is closed by default - opens only on voluntary user action (Login button)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Forced mode disabled to allow open navigation & crawler access
  const [isAuthForced, setIsAuthForced] = useState(false);
  const [pendingJob, setPendingJob] = useState(null);

  const [loadingDirectJob, setLoadingDirectJob] = useState(false);

  // Deep-linking: Read ?job=<id> or ?jobId=<id> or /job/<id> on website load & on popstate
  useEffect(() => {
    const checkJobInUrl = async () => {
      if (typeof window === 'undefined') return;

      const urlParams = new URLSearchParams(window.location.search);
      let targetJobId = urlParams.get('job') || urlParams.get('jobId');

      if (!targetJobId && window.location.pathname.startsWith('/job/')) {
        targetJobId = window.location.pathname.replace('/job/', '').trim();
      }

      if (targetJobId) {
        setLoadingDirectJob(true);

        try {
          const res = await fetch(`/api/jobs/${encodeURIComponent(targetJobId)}`);
          const data = await res.json();
          if (data.success && data.job) {
            setSelectedJob(data.job);
            setCurrentView('job-detail');
            setLoadingDirectJob(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
        } catch (err) {
          console.warn("Direct job fetch error, attempting list fallback:", err.message);
        }

        // Fallback lookup in all jobs
        try {
          const listRes = await fetch('/api/jobs');
          const listData = await listRes.json();
          if (listData.success && Array.isArray(listData.jobs)) {
            const match = listData.jobs.find(j => 
              String(j._id || j.id) === String(targetJobId) || 
              j.slug === targetJobId ||
              (j.title && j.title.toLowerCase().replace(/[\W_]+/g, '-') === targetJobId.toLowerCase())
            );
            if (match) {
              setSelectedJob(match);
              setCurrentView('job-detail');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }
        } catch (e) {}

        setLoadingDirectJob(false);
      }
    };

    checkJobInUrl();

    // Handle initial hash jump if visitor loaded #weekly-calendar or #jobs-section
    if (typeof window !== 'undefined' && window.location.hash) {
      const sectionId = window.location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 350);
    }

    // Listen for browser Back & Forward button navigation and sync view automatically
    const handlePopState = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const targetJobId = urlParams.get('job') || urlParams.get('jobId') || window.location.pathname.startsWith('/job/');
      if (targetJobId) {
        checkJobInUrl();
      } else {
        const nextView = resolveViewFromLocation();
        setCurrentView(nextView);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [user]);

  const [authMode, setAuthMode] = useState('login');

  const handleOpenAuth = (isLogin = true) => {
    setIsAuthForced(false);
    setAuthMode(isLogin ? 'login' : 'register');
    setIsAuthModalOpen(true);
  };

  const handleCloseAuth = () => {
    setIsAuthModalOpen(false);
    setIsAuthForced(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('jobopedia_token');
    localStorage.removeItem('jobopedia_user');
    setUser(null);
    setCurrentView('home');
    setAuthMode('login');
    setIsAuthForced(false);
    setIsAuthModalOpen(false);
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsAuthModalOpen(false);
    setIsAuthForced(false);

    // If Admin logged in, take them directly to the Admin Dashboard!
    if (userData?.role === 'ADMIN') {
      setCurrentView('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // If user clicked a job before logging in, immediately open that job!
    const targetJob = pendingJob || selectedJob;
    if (targetJob) {
      setSelectedJob(targetJob);
      setPendingJob(null);
      setCurrentView('job-detail');
      const jobId = targetJob._id || targetJob.id || targetJob.slug;
      if (jobId && typeof window !== 'undefined') {
        window.location.assign(`/job/${encodeURIComponent(jobId)}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (selectedJob || currentView === 'job-detail') {
      setCurrentView('job-detail');
    } else {
      setCurrentView('home');
    }
  };

  // Automatically request browser notification permission on website load
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
      }
    }
    // Pre-warm / wake-up Render backend immediately on page load
    fetch('https://jobopedia-backend.onrender.com/api/health').catch(() => {});
  }, []);

  // Auto-track website traffic for Dhaval's Analytics Dashboard (1 visit per user per day with real IP)
  useEffect(() => {
    const trackVisitor = async () => {
      try {
        let publicIp = sessionStorage.getItem('jobopedia_client_ip') || '';
        if (!publicIp) {
          try {
            const ipRes = await fetch('https://api.ipify.org?format=json', { signal: AbortSignal.timeout(2500) });
            const ipData = await ipRes.json();
            if (ipData && ipData.ip) {
              publicIp = ipData.ip;
              sessionStorage.setItem('jobopedia_client_ip', publicIp);
            }
          } catch (e) {}
        }

        const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
        const deviceType = isMobileDevice ? 'Mobile' : 'Desktop';
        const browser = navigator.userAgent.includes('Chrome') ? 'Chrome' : (navigator.userAgent.includes('Firefox') ? 'Firefox' : (navigator.userAgent.includes('Safari') ? 'Safari' : 'Browser'));

        fetch('/api/analytics/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            page: currentView,
            deviceType,
            browser,
            state: user?.state || 'All India',
            clientIp: publicIp
          })
        }).catch(() => {});
      } catch (e) {}
    };

    trackVisitor();
  }, [currentView]);

  const handleOpenJobDetail = (job, updateUrl = true) => {
    setSelectedJob(job);
    setCurrentView('job-detail');
    if (updateUrl && typeof window !== 'undefined') {
      const jobId = job._id || job.id || job.slug;
      if (jobId) {
        const newUrl = `/job/${encodeURIComponent(jobId)}`;
        window.location.assign(newUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToView = (view, sectionId) => {
    setCurrentView(view);
    if (typeof window !== 'undefined') {
      const newUrl = view === 'home' 
        ? (sectionId ? `/#${sectionId}` : '/') 
        : `/?view=${encodeURIComponent(view)}${sectionId ? `#${sectionId}` : ''}`;
      const sections = ['govt','private','internships','about','contact','privacy-policy','preparation','mock-tests'];
      if (sections.includes(view)) {
        window.location.assign('/' + view + (sectionId ? '#' + sectionId : ''));
        return;
      }
      if (window.location.pathname.startsWith('/job/') || sections.includes(window.location.pathname.slice(1))) {
        window.location.assign(newUrl);
        return;
      }
      window.history.pushState({ view }, '', newUrl);
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const renderCurrentView = () => {
    if (loadingDirectJob) {
      return (
        <div className="py-24 text-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto shadow-md"></div>
          <div className="text-base font-black text-slate-800">Opening Job Details...</div>
          <p className="text-xs text-slate-500 font-medium">Please wait while we retrieve the verified job posting.</p>
        </div>
      );
    }

    switch (currentView) {
      case 'job-detail':
        return (
          <JobDetailPage 
            job={selectedJob} 
            setCurrentView={navigateToView}
            user={user}
            onRequireAuth={() => {
              setIsAuthForced(false);
              setAuthMode('login');
              setIsAuthModalOpen(true);
            }}
            onStartMockTest={(j) => {
              setSelectedJob(j);
              navigateToView('mock-tests');
            }}
          />
        );
      case 'govt':
        return <GovtJobsPage setCurrentView={navigateToView} onSelectJob={handleOpenJobDetail} />;
      case 'private':
        return <PrivateJobsPage setCurrentView={navigateToView} onSelectJob={handleOpenJobDetail} />;
      case 'internships':
        return <InternshipsPage setCurrentView={navigateToView} onSelectJob={handleOpenJobDetail} />;
      case 'mock-tests':
        return <MockTestsPage setCurrentView={navigateToView} />;
      case 'preparation':
        return <PreparationPage setCurrentView={navigateToView} />;
      case 'about':
        return <AboutPage setCurrentView={navigateToView} />;
      case 'contact':
        return <ContactPage setCurrentView={navigateToView} />;
      case 'privacy-policy':
        return <PrivacyPolicyPage setCurrentView={navigateToView} />;
      case 'admin':
        if (!user || user.role !== 'ADMIN') {
          return (
            <HomePage 
              user={user} 
              openResumeModal={() => setIsResumeModalOpen(true)}
              openAuthModal={handleOpenAuth}
              setCurrentView={navigateToView} 
              onSelectJob={handleOpenJobDetail}
            />
          );
        }
        return <AdminDashboard setCurrentView={navigateToView} user={user} onLogout={handleLogout} openAuthModal={handleOpenAuth} />;
      case 'user-dashboard':
        return (
          <UserDashboard 
            user={user} 
            setUser={setUser}
            setCurrentView={navigateToView} 
            openResumeModal={() => setIsResumeModalOpen(true)}
            onSelectJob={handleOpenJobDetail}
            onLogout={handleLogout}
          />
        );
      case 'home':
      default:
        return (
          <HomePage 
            user={user}
            setCurrentView={navigateToView}
            openResumeModal={() => setIsResumeModalOpen(true)}
            openAuthModal={() => handleOpenAuth(true)}
            onSelectJob={handleOpenJobDetail}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B1329] text-slate-900 dark:text-slate-100 font-sans antialiased overflow-x-clip w-full max-w-full transition-colors duration-200">
      <Navbar 
        currentView={currentView} 
        setCurrentView={navigateToView} 
        openResumeModal={() => setIsResumeModalOpen(true)}
        openComplaintModal={() => setIsComplaintModalOpen(true)}
        openAuthModal={handleOpenAuth}
        user={user}
        onLogout={handleLogout}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onSelectJob={handleOpenJobDetail}
      />

      <main className="flex-1 min-w-0">
        <Suspense fallback={<ViewLoader />}>
          {renderCurrentView()}
        </Suspense>
      </main>

      <div className="pb-[calc(3.75rem+env(safe-area-inset-bottom))] md:pb-0">
        <Footer setCurrentView={navigateToView} />
      </div>

      <Suspense fallback={null}>
        <AiAssistant isOpen={isAssistantOpen} setIsOpen={setIsAssistantOpen} />
        {isResumeModalOpen && (
          <ResumeBuilder 
            isOpen={isResumeModalOpen} 
            onClose={() => setIsResumeModalOpen(false)} 
            user={user}
          />
        )}
        {isComplaintModalOpen && (
          <ComplaintModal 
            isOpen={isComplaintModalOpen} 
            onClose={() => setIsComplaintModalOpen(false)} 
            user={user}
          />
        )}
      </Suspense>
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={handleCloseAuth} 
        onLoginSuccess={handleLoginSuccess}
        initialMode={authMode}
        isForced={isAuthForced}
      />

      {/* Global Job Details Modal for notifications & universal job viewing */}
      <JobDetailsModal 
        job={selectedJob} 
        onClose={() => setSelectedJob(null)} 
      />

      {/* Privacy & Cookie Consent Banner & Preferences Drawer */}
      <CookieConsent onOpenPrivacyPolicy={() => navigateToView('privacy-policy', 'cookie-policy-section')} />
    </div>
  );
}
