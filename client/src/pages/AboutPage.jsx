import React from 'react';
import { ShieldCheck, Target, Award, ArrowLeft } from 'lucide-react';

export default function AboutPage({ setCurrentView }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-xs font-bold text-slate-500">
        <button onClick={() => setCurrentView('home')} className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>
        <span>/</span>
        <span className="text-slate-800">About Jobopedia</span>
      </div>

      <div className="text-center space-y-3">
        <span className="bg-blue-100 text-blue-700 text-xs font-black uppercase px-3 py-1 rounded-full border border-blue-200 inline-block">
          Our Mission &amp; Purpose
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          About Jobopedia
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          An independent job information site for government vacancies, private-sector roles, internships and exam preparation in India.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
        <h2 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-3">
          Our Core Mission
        </h2>
        <p>
          Jobopedia helps candidates find openings and navigate to the employer’s notice or application page when a link is available. Employers, not Jobopedia, handle applications and selection.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <h4 className="font-black text-slate-900 text-sm">Check the original notice</h4>
            <p className="text-xs text-slate-500">Use our listing as a starting point. Follow the recruiting organization’s notice if anything differs.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <Award className="w-6 h-6 text-blue-600" />
            <h4 className="font-black text-slate-900 text-sm">Free CBT Mock Tests</h4>
            <p className="text-xs text-slate-500">Realistic exam-standard computer-based mock tests with live timers, negative marking, and instant solutions.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <Target className="w-6 h-6 text-amber-600" />
            <h4 className="font-black text-slate-900 text-sm">Free ATS Resume Builder</h4>
            <p className="text-xs text-slate-500">Build high-scoring, ATS-compliant corporate resumes tailored for leading multinational companies for free.</p>
          </div>
        </div>

        <section className="space-y-3 border-t border-slate-100 pt-5" aria-labelledby="application-checklist">
          <h2 id="application-checklist" className="text-lg font-black text-slate-900">How to check a job posting before you apply</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li><strong>Match the notice.</strong> For government jobs, check the advertisement number, post code and any corrigendum on the recruiting body’s website. Different posts in one notice can have different dates and qualifications.</li>
            <li><strong>Check the submission cutoff.</strong> Find the actual time and time zone in the official notice. Some portals close registration before the fee or document-upload deadline; check each separately.</li>
            <li><strong>Check the destination before uploading documents.</strong> If the application opens on a different domain, confirm the employer’s own careers or notice page links to that portal. Don’t send ID documents or pay a fee through an unsolicited message.</li>
            <li><strong>Keep a receipt.</strong> Save the final submission acknowledgement and application number. If a link fails, send Jobopedia the listing URL and the employer’s notice, not your credentials.</li>
          </ol>
          <p><a className="font-bold text-blue-700 underline" href="/govt">Browse government jobs</a> or <a className="font-bold text-blue-700 underline" href="/private">browse private jobs</a>.</p>
        </section>

        <section className="space-y-3 border-t border-slate-100 pt-5" aria-labelledby="private-job-check">
          <h2 id="private-job-check" className="text-lg font-black text-slate-900">How to verify a private-sector job</h2>
          <p>Search the employer's careers website for the title, city and any requisition ID. A general careers homepage does not establish that a specific job is open. If you cannot find the exact role, treat its vacancy count, deadline and salary as unconfirmed.</p>
          <p>Use the application link or recruiting email published by the employer. Do not pay a recruiter for an interview or send an OTP, financial details or identity scans to get shortlisted. If a Jobopedia listing differs from the employer notice, report it through our <a className="font-bold text-blue-700 underline" href="/contact">corrections desk</a>.</p>
        </section>

        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-bold text-slate-900">Publisher contact</div>
            <div className="text-xs text-slate-500">Jobopedia support</div>
          </div>
          <button 
            onClick={() => setCurrentView('contact')}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer self-start sm:self-auto"
          >
            Contact Support Desk →
          </button>
        </div>
      </div>

    </div>
  );
}
