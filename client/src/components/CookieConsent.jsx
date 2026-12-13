import React, { useState, useEffect } from 'react';
import { Cookie, ShieldCheck, X, Check, ExternalLink, Settings2 } from 'lucide-react';

export default function CookieConsent({ onOpenPrivacyPolicy }) {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true, // Always true and locked
    advertising: false,
    analytics: false
  });

  useEffect(() => {
    try {
      const consent = localStorage.getItem('jobopedia_cookie_consent');
      let saved;
      try { saved = JSON.parse(consent); } catch {}
      if (saved?.version !== 2 || (saved.analytics === true && saved.ga4 !== true)) {
        setPreferences({ essential: true, advertising: saved?.version === 2 && saved.advertising === true, analytics: false });
        // Show after 1 second for a smooth non-intrusive appearance
        const timer = setTimeout(() => setIsVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch (e) {}
  }, []);

  // Listen for custom event to re-open cookie preferences from Footer or Policy page
  useEffect(() => {
    const handleReopen = () => {
      let saved;
      try { saved = JSON.parse(localStorage.getItem('jobopedia_cookie_consent')); } catch {}
      setPreferences({
        essential: true,
        advertising: saved?.version === 2 && saved.advertising === true,
        analytics: saved?.version === 2 && saved.analytics === true && saved.ga4 === true
      });
      setShowDetails(true);
      setIsVisible(true);
    };
    window.addEventListener('open_cookie_preferences', handleReopen);
    return () => window.removeEventListener('open_cookie_preferences', handleReopen);
  }, []);

  const handleAcceptAll = () => {
    try {
      localStorage.setItem('jobopedia_cookie_consent', JSON.stringify({
        status: 'accepted_all',
        version: 2,
        essential: true,
        advertising: true,
        analytics: true,
        ga4: true,
        timestamp: new Date().toISOString()
      }));
      window.dispatchEvent(new Event('jobopedia_cookie_consent_updated'));
    } catch (e) {}
    setIsVisible(false);
  };

  const handleAcceptEssential = () => {
    try {
      localStorage.setItem('jobopedia_cookie_consent', JSON.stringify({
        status: 'essential_only',
        version: 2,
        essential: true,
        advertising: false,
        analytics: false,
        ga4: false,
        timestamp: new Date().toISOString()
      }));
      window.dispatchEvent(new Event('jobopedia_cookie_consent_updated'));
    } catch (e) {}
    setIsVisible(false);
  };

  const handleSaveCustom = () => {
    try {
      localStorage.setItem('jobopedia_cookie_consent', JSON.stringify({
        status: 'custom',
        version: 2,
        essential: true,
        advertising: preferences.advertising,
        analytics: preferences.analytics,
        ga4: preferences.analytics,
        timestamp: new Date().toISOString()
      }));
      window.dispatchEvent(new Event('jobopedia_cookie_consent_updated'));
    } catch (e) {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-[calc(3.75rem+env(safe-area-inset-bottom))] md:bottom-0 left-0 right-0 z-50 p-3 sm:p-5 pointer-events-none animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl p-3 sm:p-6 max-h-[65dvh] overflow-y-auto pointer-events-auto text-slate-800 dark:text-slate-100 transition-colors">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          <div className="flex items-start space-x-3.5 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20 shadow-2xs mt-0.5">
              <Cookie className="w-5 h-5" />
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <h3 className="font-black text-sm sm:text-base text-slate-900 dark:text-white">
                  Cookie &amp; Privacy Preferences
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                Jobopedia uses cookies and related technologies to maintain authentic sessions, remember your regional language &amp; theme preferences, and, if you choose, load ads or measure site traffic.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenPrivacyPolicy) onOpenPrivacyPolicy();
                    setIsVisible(false);
                  }}
                  className="font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer"
                >
                  <span>Review Detailed Cookie Policy</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowDetails(!showDetails)}
                  className="font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center space-x-1 cursor-pointer"
                >
                  <Settings2 className="w-3 h-3" />
                  <span>{showDetails ? 'Hide Options' : 'Customize Preferences'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 md:pt-0 shrink-0">
            <button
              type="button"
              onClick={handleAcceptEssential}
              className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold transition cursor-pointer text-center"
              title="Decline non-essential cookies"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-black shadow-md transition cursor-pointer text-center"
              title="Accept all cookies and personalized ads"
            >
              Accept All Cookies
            </button>
          </div>

        </div>

        {/* Expandable Preferences Drawer */}
        {showDetails && (
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              {/* Category 1: Essential */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-black text-slate-900 dark:text-white">Strictly Necessary</span>
                  <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-full">Always Active</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Authentication tokens, regional language selection, theme preferences &amp; core security safeguards.
                </p>
              </div>

              {/* Category 2: Personalization & Recommendations */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-black text-slate-900 dark:text-white">Advertising</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      aria-label="Advertising"
                      checked={preferences.advertising}
                      onChange={(e) => setPreferences({ ...preferences, advertising: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-8 h-4 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:left-[2px] after:bg-white after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Allow Jobopedia to load Google advertising. Google may ask for separate consent where applicable.
                </p>
              </div>

              {/* Category 3: Analytics */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-black text-slate-900 dark:text-white">Performance Analytics</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      aria-label="Performance analytics"
                      checked={preferences.analytics}
                      onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-8 h-4 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:left-[2px] after:bg-white after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Allow Jobopedia and Google Analytics to measure page visits and which sites or social links bring visitors. You can change this choice any time.
                </p>
              </div>

            </div>

            <div className="flex items-center justify-end space-x-2 pt-1">
              <button
                type="button"
                onClick={handleSaveCustom}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Save Selected Preferences
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
