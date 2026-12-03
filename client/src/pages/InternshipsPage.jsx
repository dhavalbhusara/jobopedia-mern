import React, { useState, useEffect } from 'react';
import { Briefcase, MapPin, IndianRupee, GraduationCap, Building2, ExternalLink, Search, Filter, ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import JobDetailsModal from '../components/JobDetailsModal';
import { ALL_QUALIFICATIONS } from '../constants/referenceData';
import initialJobsData from '../data/initialJobs.json';

export default function InternshipsPage({ setCurrentView, onSelectJob }) {
  const initialIntern = Array.isArray(initialJobsData) ? initialJobsData.filter(j => j.category === 'internship') : [];
  const [internships, setInternships] = useState(initialIntern.length > 0 ? initialIntern : []);
  const [loading, setLoading] = useState(initialIntern.length === 0);
  const [filterMode, setFilterMode] = useState('ALL');
  const [search, setSearch] = useState('');
  const [selectedJobModal, setSelectedJobModal] = useState(null);

  const sampleInternships = [
    {
      id: 'graduate-technical-trainee-software-ai-tcs',
      slug: 'graduate-technical-trainee-software-ai-tcs',
      title: 'Graduate Technical Trainee (Software & AI)',
      company: 'Tata Consultancy Services (TCS)',
      sector: 'PRIVATE',
      location: 'Ahmedabad / Gandhinagar',
      stipend: '₹22,000 - ₹28,000 / month',
      duration: '6 Months',
      qualification: 'B.Tech / BCA / MCA (2025/2026 Batch)',
      description: 'Hands-on enterprise application development, cloud deployment, and mentor-guided AI solutions with pre-placement offer (PPO) evaluation.',
      applyUrl: 'https://learning.tcsionhub.in',
      tags: ['Software', 'PPO Included', 'TCS']
    },
    {
      id: 'niti-aayog-national-policy-research-internship-2026',
      slug: 'niti-aayog-national-policy-research-internship-2026',
      title: 'NITI Aayog National Policy & Research Internship',
      company: 'NITI Aayog (Govt of India)',
      sector: 'GOVERNMENT',
      location: 'New Delhi / Remote Hybrid',
      stipend: '₹12,000 / month + Official Certificate',
      duration: '3 to 6 Months',
      qualification: 'Undergraduate / Postgraduate in any stream',
      description: 'Assist Senior Advisors in public policy analysis, infrastructure evaluation, and sustainable development index monitoring.',
      applyUrl: 'https://niti.gov.in/internship',
      tags: ['Govt Policy', 'Certificate', 'Official']
    },
    {
      id: 'quality-control-formulation-intern-sun-pharma-vadodara',
      slug: 'quality-control-formulation-intern-sun-pharma-vadodara',
      title: 'Quality Control & Formulation Intern',
      company: 'Sun Pharma Advanced Research',
      sector: 'PRIVATE',
      location: 'Vadodara, Gujarat',
      stipend: '₹18,000 / month',
      duration: '6 Months',
      qualification: 'B.Pharm / M.Pharm / B.Sc Chemistry',
      description: 'Laboratory testing of pharmaceutical formulations, HPLC operations, and regulatory documentation according to US-FDA standards.',
      applyUrl: 'https://sunpharma.com',
      tags: ['Pharma', 'Lab Testing', 'Vadodara']
    },
    {
      id: 'isro-space-applications-centre-sac-student-project-trainee',
      slug: 'isro-space-applications-centre-sac-student-project-trainee',
      title: 'ISRO Space Application Centre (SAC) Student Project Trainee',
      company: 'ISRO (Space Applications Centre)',
      sector: 'GOVERNMENT',
      location: 'SAC Ahmedabad, Gujarat',
      stipend: 'Government Sponsored Trainee Stipend',
      duration: '6 Months',
      qualification: 'B.E./B.Tech in Electronics / Computer / IT',
      description: 'Satellite image processing, remote sensing telemetry, and embedded systems programming under Indian space scientists.',
      applyUrl: 'https://sac.gov.in',
      tags: ['ISRO SAC', 'Satellite', 'Prestigious']
    },
    {
      id: 'digital-banking-operations-fintech-associate-intern-hdfc',
      slug: 'digital-banking-operations-fintech-associate-intern-hdfc',
      title: 'Digital Banking Operations & Fintech Associate',
      company: 'HDFC Bank Technology Wing',
      sector: 'PRIVATE',
      location: 'Surat / Rajkot, Gujarat',
      stipend: '₹15,000 / month',
      duration: '3 Months',
      qualification: 'B.Com / BBA / MBA / Any Graduate',
      description: 'Training in modern core banking solutions, UPI transaction monitoring, and corporate client credit appraisals.',
      applyUrl: 'https://hdfcbank.com/careers',
      tags: ['Banking', 'Fintech', 'Surat']
    },
    {
      id: 'govt-digital-governance-technical-intern-nic',
      slug: 'govt-digital-governance-technical-intern-nic',
      title: 'Govt Digital Governance Technical Intern',
      company: 'National Informatics Centre (NIC)',
      sector: 'GOVERNMENT',
      location: 'All India',
      stipend: '₹25,000 / month Stipend',
      duration: '6 Months',
      qualification: 'College Students / Freshers',
      description: '6-month official government internship contributing to citizen service portals and cloud databases.',
      applyUrl: 'https://nic.in',
      tags: ['Internship', 'NIC', 'Govt']
    }
  ];

  useEffect(() => {
    fetch('/api/jobs?category=internship')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (data.success && Array.isArray(data.jobs) && data.jobs.length > 0) {
          setInternships(data.jobs);
        } else if (internships.length === 0) {
          setInternships(sampleInternships);
        }
      })
      .catch(() => {
        fetch('https://jobopedia-backend.onrender.com/api/jobs?category=internship')
          .then(r => r.json())
          .then(d => {
            if (d.success && Array.isArray(d.jobs) && d.jobs.length > 0) setInternships(d.jobs);
          })
          .catch(() => {
            if (internships.length === 0) setInternships(sampleInternships);
          });
      })
      .finally(() => setLoading(false));
  }, []);

  const handleShareJob = (e, job) => {
    e.stopPropagation();
    const jobId = job._id || job.id || job.slug;
    const shareUrl = typeof window !== 'undefined'
      ? `${window.location.origin}/job/${encodeURIComponent(jobId)}`
      : `https://jobopedia.in/job/${encodeURIComponent(jobId)}`;

    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `🎓 *${job.title}*\n🏢 ${job.company || job.department || 'Paid Internship'}\n💰 Stipend: ${job.stipend || job.salary || 'Best in Industry'}\n\n👉 Apply here:\n${shareUrl}`,
        url: shareUrl
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      alert(`✅ Internship Share Link Copied!\n\n${shareUrl}\n\nSend this link to anyone to directly open this internship.`);
    }
  };

  const filtered = internships.filter(item => {
    const matchesMode = filterMode === 'ALL' || item.sector === filterMode;
    const matchesSearch = !search || 
      item.title.toLowerCase().includes(search.toLowerCase()) || 
      item.company?.toLowerCase().includes(search.toLowerCase()) ||
      item.department?.toLowerCase().includes(search.toLowerCase());
    return matchesMode && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center space-x-2 text-xs font-bold text-slate-500">
        <button onClick={() => setCurrentView('home')} className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>
        <span>/</span>
        <span className="text-slate-800">Paid Internships 2026</span>
      </div>

      {/* Hero Banner for Internships */}
      <div className="bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#0F2942] rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden space-y-3">
        <span className="bg-emerald-400/20 text-emerald-300 border border-emerald-400/40 text-[10px] font-black uppercase px-3 py-1 rounded-full inline-block">
          🎓 College Students &amp; Freshers Portal 2026
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
          Government & Corporate Internships Hub
        </h1>
        <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl leading-relaxed">
          Verified internship openings for college students and freshers with monthly stipends (₹12,000 to ₹35,000), official certificates, and Pre-Placement Offers (PPO).
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by role, company (e.g. TCS, ISRO, NITI Aayog)..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button 
            onClick={() => setFilterMode('ALL')}
            className={`flex-1 sm:flex-none px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              filterMode === 'ALL' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Internships
          </button>
          <button 
            onClick={() => setFilterMode('GOVERNMENT')}
            className={`flex-1 sm:flex-none px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              filterMode === 'GOVERNMENT' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🏛️ Govt Internships
          </button>
          <button 
            onClick={() => setFilterMode('PRIVATE')}
            className={`flex-1 sm:flex-none px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              filterMode === 'PRIVATE' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🏢 MNC Internships
          </button>
        </div>
      </div>

      {/* Internships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(item => (
          <div key={item.id} className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-emerald-500 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                    item.sector === 'GOVERNMENT' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {item.sector === 'GOVERNMENT' ? '🏛️ Govt Trainee' : '🏢 Corporate Trainee'}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 mt-1.5 leading-snug">
                    <a href={`/job/${encodeURIComponent(item._id || item.id || item.slug)}`}>{item.title}</a>
                  </h3>
                  <div className="text-xs font-bold text-slate-600 mt-0.5 flex items-center space-x-1">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.company || item.department}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-100">
                    {item.stipend || item.salary}
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2 text-[11px] text-slate-500 font-medium">
                <span className="flex items-center space-x-1 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span>{item.location || item.state}</span>
                </span>
                <span className="flex items-center space-x-1 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                  <GraduationCap className="w-3 h-3 text-slate-400" />
                  <span>{item.qualification}</span>
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400">
                100% Verified Trainee Posting
              </span>
              <div className="flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={(e) => handleShareJob(e, item)}
                  className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition cursor-pointer"
                  title="Share this Internship Direct Link"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onSelectJob) onSelectJob(item);
                    else setSelectedJobModal(item);
                  }}
                  className="px-4 py-2 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1 shadow-xs cursor-pointer"
                >
                  <span>View Scope &amp; Apply</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <JobDetailsModal
        job={selectedJobModal}
        isOpen={Boolean(selectedJobModal)}
        onClose={() => setSelectedJobModal(null)}
      />

    </div>
  );
}
