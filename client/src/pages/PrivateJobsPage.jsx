import { isExpired } from '../utils/jobExpiry';
import React, { useState, useEffect } from 'react';
import { Building2, MapPin, GraduationCap, Calendar, ArrowRight, ExternalLink, Search, Filter, ArrowLeft, Briefcase, Sparkles, Share2 } from 'lucide-react';
import JobDetailsModal from '../components/JobDetailsModal';
import { ALL_INDIAN_STATES, ALL_QUALIFICATIONS } from '../constants/referenceData';
import initialJobsData from '../data/initialJobs.json';

export default function PrivateJobsPage({ setCurrentView, onSelectJob }) {
  const initialPrivate = Array.isArray(initialJobsData) ? initialJobsData.filter(j => j.category === 'private') : [];
  const [jobs, setJobs] = useState(initialPrivate);
  const [loading, setLoading] = useState(initialPrivate.length === 0);
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('all');
  const [qualFilter, setQualFilter] = useState('all');
  const [selectedJobModal, setSelectedJobModal] = useState(null);

  const samplePrivateJobs = [
    {
      id: 'tcs-national-qualifier-test-nqt-software-engineer-2026',
      slug: 'tcs-national-qualifier-test-nqt-software-engineer-2026',
      title: 'TCS National Qualifier Test (NQT) — Ninja & Digital Software Engineer',
      department: 'Tata Consultancy Services (TCS)',
      category: 'private',
      sector: 'PRIVATE',
      state: 'Gujarat',
      qualification: 'B.Tech / BCA / MCA / B.Sc IT',
      salary: '₹3,60,000 - ₹9,20,000 / year',
      vacancies: 40000,
      lastDate: '2026-11-28',
      description: 'Pan-India hiring test for fresh engineering and computer science graduates for full stack, cloud engineering, and data science roles.',
      applyUrl: 'https://learning.tcsionhub.in'
    },
    {
      id: 'formulation-analytical-development-scientist-sun-pharma-2026',
      slug: 'formulation-analytical-development-scientist-sun-pharma-2026',
      title: 'Formulation & Analytical Development Scientist',
      department: 'Sun Pharmaceutical Industries Ltd.',
      category: 'private',
      sector: 'PRIVATE',
      state: 'Gujarat',
      qualification: 'B.Pharm / M.Pharm / M.Sc Chemistry',
      salary: '₹4,50,000 - ₹8,00,000 / year',
      vacancies: 45,
      lastDate: '2026-12-05',
      description: 'Solid dosage formulation development, HPLC/GC analysis, and validation protocols at Sun Pharma R&D centre, Vadodara.',
      applyUrl: 'https://sunpharma.com'
    },
    {
      id: 'senior-cloud-systems-architect-aws-azure-wipro',
      slug: 'senior-cloud-systems-architect-aws-azure-wipro',
      title: 'Senior Cloud Systems Architect (AWS / Azure)',
      department: 'Wipro Digital Technologies',
      category: 'private',
      sector: 'PRIVATE',
      state: 'Maharashtra',
      qualification: 'B.Tech / MCA',
      salary: '₹14,00,000 - ₹22,00,000 / year',
      vacancies: 20,
      lastDate: '2026-12-10',
      description: 'Design multi-region cloud infrastructures, Docker containerization, Kubernetes orchestrations, and zero-trust security postures.',
      applyUrl: 'https://careers.wipro.com'
    },
    {
      id: 'branch-credit-manager-corporate-banking-hdfc-bank',
      slug: 'branch-credit-manager-corporate-banking-hdfc-bank',
      title: 'Branch Credit Manager & Corporate Banking Associate',
      department: 'HDFC Bank Ltd.',
      category: 'private',
      sector: 'PRIVATE',
      state: 'Gujarat',
      qualification: 'Graduate / MBA / CA Inter',
      salary: '₹5,50,000 - ₹9,00,000 / year',
      vacancies: 80,
      lastDate: '2026-11-25',
      description: 'SME loan underwriting, working capital facility assessment, financial statement audits, and client portfolio relationship management.',
      applyUrl: 'https://hdfcbank.com/careers'
    },
    {
      id: 'senior-full-stack-cloud-software-engineer-tcs-digital',
      slug: 'senior-full-stack-cloud-software-engineer-tcs-digital',
      title: 'Senior Full Stack Cloud Software Engineer',
      department: 'Tata Consultancy Services (TCS Digital)',
      category: 'private',
      sector: 'PRIVATE',
      state: 'Maharashtra',
      qualification: 'B.Tech / MCA',
      salary: '₹12,00,000 - ₹18,00,000 / year',
      vacancies: 45,
      lastDate: '2026-12-05',
      description: 'Developing scalable React & Node.js microservices for multinational fintech clients in Pune and Mumbai.',
      applyUrl: 'https://careers.tcs.com'
    },
    {
      id: 'civil-construction-project-engineer-lnt',
      slug: 'civil-construction-project-engineer-lnt',
      title: 'Civil Construction Project Engineer',
      department: 'Larsen & Toubro (L&T Construction)',
      category: 'private',
      sector: 'PRIVATE',
      state: 'Gujarat',
      qualification: 'B.E. Civil / Diploma Civil',
      salary: '₹4,80,000 - ₹8,50,000 / year',
      vacancies: 60,
      lastDate: '2026-12-15',
      description: 'High-speed rail corridor execution, metro pier casting supervision, quality inspection, and contractor billing management in Surat & Ahmedabad.',
      applyUrl: 'https://lntecc.com'
    }
  ];

  useEffect(() => {
    fetchJobs();
  }, [stateFilter, qualFilter]);

  const fetchJobs = () => {
    setLoading(jobs.length === 0);
    const params = new URLSearchParams({ category: 'private' });
    if (stateFilter !== 'all') params.set('state', stateFilter);
    if (qualFilter !== 'all') params.set('qualification', qualFilter);

    fetch(`/api/jobs?${params.toString()}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (data.success && Array.isArray(data.jobs) && data.jobs.length > 0) {
          setJobs(data.jobs);
        } else if (jobs.length === 0) {
          setJobs(samplePrivateJobs);
        }
      })
      .catch(() => {
        fetch(`https://jobopedia-backend.onrender.com/api/jobs?${params.toString()}`)
          .then(r => r.json())
          .then(d => {
            if (d.success && Array.isArray(d.jobs) && d.jobs.length > 0) setJobs(d.jobs);
          })
          .catch(() => {
            if (jobs.length === 0) setJobs(samplePrivateJobs);
          });
      })
      .finally(() => setLoading(false));
  };

  const handleShareJob = (e, job) => {
    e.stopPropagation();
    const jobId = job._id || job.id || job.slug;
    const shareUrl = typeof window !== 'undefined'
      ? `${window.location.origin}/job/${encodeURIComponent(jobId)}`
      : `https://jobopedia.in/job/${encodeURIComponent(jobId)}`;

    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `🏢 *${job.title}*\n🏢 ${job.department || 'Corporate MNC'}\n💰 Salary: ${job.salary || 'Competitive CTC'}\n📅 Last Date: ${job.lastDate || 'Rolling Admissions'}\n\n👉 Apply here:\n${shareUrl}`,
        url: shareUrl
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      alert(`✅ Job Share Link Copied!\n\n${shareUrl}\n\nSend this link to anyone to directly open this job.`);
    }
  };

  const filtered = jobs.filter(j => !isExpired(j)).filter(j =>
    !search || 
    j.title.toLowerCase().includes(search.toLowerCase()) || 
    j.department?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-xs font-bold text-slate-500">
        <button onClick={() => setCurrentView('home')} className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>
        <span>/</span>
        <span className="text-slate-800">Private &amp; MNC Corporate Careers</span>
      </div>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0F2942] rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-emerald-400/20 text-emerald-300 border border-emerald-400/40 text-[10px] font-black uppercase px-3 py-1 rounded-full">
            🏢 Top Corporate &amp; MNC Placements 2026
          </span>
          <span className="bg-white/10 text-emerald-200 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
            TCS • Infosys • Sun Pharma • L&amp;T • HDFC
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
          Private &amp; Corporate MNC Careers Portal
        </h1>
        <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl leading-relaxed">
          Verified job openings across leading IT tech giants, pharmaceutical plants, banking BFSI, and core engineering industries with detailed annual CTC packages and eligibility.
        </p>
      </div>

      {/* Filter and Search Box */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by role, company (e.g. TCS, Software Engineer, Sun Pharma, HDFC)..."
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          <div className="sm:col-span-3">
            <select 
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none bg-white font-semibold text-slate-700"
            >
              <option value="all">All States</option>
              <option value="Gujarat">📍 Gujarat (Ahmedabad, Vadodara, Surat)</option>
              <option value="Maharashtra">📍 Maharashtra (Mumbai, Pune)</option>
              <option value="Karnataka">📍 Karnataka (Bengaluru)</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <select 
              value={qualFilter}
              onChange={(e) => setQualFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none bg-white font-semibold text-slate-700"
            >
              <option value="all">All Qualifications</option>
              <option value="Graduate">Any Graduate</option>
              <option value="B.Tech">B.E. / B.Tech / BCA / MCA</option>
              <option value="Pharma">B.Pharm / M.Pharm</option>
              <option value="MBA">B.Com / BBA / MBA</option>
            </select>
          </div>

        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filtered.map(job => (
          <div key={job.id || job._id} className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-emerald-500 shadow-xs hover:shadow-md transition flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  🏢 {job.department || 'Corporate MNC'}
                </span>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  📍 {job.state || 'India'}
                </span>
                <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {job.vacancies ? `${job.vacancies} Positions` : 'Actively Hiring'}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                <a href={`/job/${encodeURIComponent(job._id || job.id || job.slug)}`}>{job.title}</a>
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                {job.description}
              </p>

              <div className="flex flex-wrap gap-3 text-xs text-slate-600 font-semibold pt-1">
                <span className="flex items-center space-x-1">
                  <span>💰</span>
                  <span className="text-emerald-700 font-black">{job.salary || 'Competitive CTC'}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                  <span>{job.qualification || 'Graduate'}</span>
                </span>
                <span className="flex items-center space-x-1 text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Apply Before: <strong>{job.lastDate || 'Rolling Admissions'}</strong></span>
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
              <button
                onClick={() => {
                  if (onSelectJob) onSelectJob(job);
                  else setSelectedJobModal(job);
                }}
                className="px-5 py-2.5 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-xs font-black shadow-md transition flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <span>View Details &amp; Apply</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => handleShareJob(e, job)}
                  className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer flex-1"
                  title="Share this Job Direct Link"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>

                <a 
                  href={job.applyUrl || 'https://jobopedia.in'}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer border border-slate-200 flex-1"
                >
                  <span>Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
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
