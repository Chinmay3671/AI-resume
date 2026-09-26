import React from 'react';
import { NavTab } from '../types';
import {
  ShieldCheck,
  ArrowRight,
  FileCheck,
  Target,
  BarChart3,
  CheckCircle2,
  FileText,
  Activity,
  Layers,
  Sparkles,
  Search,
  Check
} from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (tab: NavTab) => void;
  onLoadSample?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onLoadSample }) => {
  return (
    <div className="w-full max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 py-12 space-y-20 animate-fade-in">
      {/* Top Hero Header Block */}
      <div className="flex flex-col items-center text-center space-y-6 max-w-5xl mx-auto pt-6">
        {/* Feature Badge */}
        <div className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs sm:text-sm font-semibold text-blue-400">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
          <span>Enterprise ATS Parsing Engine • Workday, Greenhouse & Lever Ready</span>
        </div>

        {/* High-Impact Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
          Optimize your resume for{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400">
            modern hiring pipelines
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-300 max-w-4xl leading-relaxed">
          Upload your resume in <span className="text-white font-semibold">PDF</span> or{' '}
          <span className="text-white font-semibold">DOCX</span>. ResuMetrics evaluates parseability, keyword match density, and bullet impact to land more interviews.
        </p>

        {/* Dynamic CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3 w-full max-w-lg">
          <button
            onClick={() => onNavigate('scanner')}
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base rounded-xl transition-all flex items-center justify-center space-x-3 cursor-pointer shadow-lg shadow-blue-500/25 active:scale-[0.98]"
          >
            <span>Scan Your Resume Free</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => {
              if (onLoadSample) {
                onLoadSample();
              }
              onNavigate('scanner');
            }}
            className="w-full sm:w-auto px-7 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-base rounded-xl border border-slate-700/80 hover:border-slate-600 transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
          >
            <FileText className="w-5 h-5 text-slate-400" />
            <span>Load Sample Profile</span>
          </button>
        </div>

        {/* Trust Badges */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-300 font-medium">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Encrypted & Private</span>
          </div>
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-blue-400" />
            <span>Real-Time Analysis</span>
          </div>
          <div className="flex items-center space-x-2">
            <FileCheck className="w-5 h-5 text-indigo-400" />
            <span>Zero Formatting Loss</span>
          </div>
        </div>
      </div>

      {/* Hero Showcase Card / Mockup Preview */}
      <div className="relative glass-card rounded-3xl p-8 md:p-12 border border-slate-800 shadow-2xl overflow-hidden group">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Summary & Stats Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs sm:text-sm text-blue-400 font-semibold">
              <Layers className="w-4 h-4" />
              <span>Full Document Diagnostic</span>
            </div>

            <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-snug">
              Actionable insights before recruiters see your application
            </h3>

            <p className="text-base text-slate-300 leading-relaxed">
              ResuMetrics parses document structures line by line, calculating hard skill match ratios, identifying missing target keywords, and generating high-impact bullet points.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-3.5">
                <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400 mt-0.5 shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  <strong className="text-white font-semibold">Format Audit:</strong> Verifies clean parsing in standard ATS systems without column or table dropouts.
                </p>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-1 rounded-full bg-blue-500/20 text-blue-400 mt-0.5 shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  <strong className="text-white font-semibold">Skill Density Match:</strong> Flags missing technical proficiencies and domain keywords.
                </p>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-1 rounded-full bg-indigo-500/20 text-indigo-400 mt-0.5 shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  <strong className="text-white font-semibold">Quantifiable Rewrites:</strong> Upgrades passive sentences into metric-driven career accomplishments.
                </p>
              </div>
            </div>
          </div>

          {/* Right Simulated Analytics Widget */}
          <div className="lg:col-span-7 bg-slate-950/90 rounded-2xl border border-slate-800 p-8 space-y-8 backdrop-blur-md shadow-inner">
            {/* Score Row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800">
              <div className="flex items-center space-x-5">
                {/* Score Ring */}
                <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="38"
                      stroke="currentColor"
                      strokeWidth="7"
                      className="text-slate-800"
                      fill="transparent"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="38"
                      stroke="currentColor"
                      strokeWidth="7"
                      className="text-emerald-500"
                      strokeDasharray={238}
                      strokeDashoffset={238 - (238 * 88) / 100}
                      strokeLinecap="round"
                      fill="transparent"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-2xl font-extrabold text-white">88%</span>
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Score</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-blue-400" />
                    <h4 className="text-base font-bold text-white">Senior_Software_Engineer_Resume.pdf</h4>
                  </div>
                  <span className="inline-block mt-1.5 px-3 py-0.5 rounded-md text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    Strong Candidate Match
                  </span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('scanner')}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer shrink-0"
              >
                Run Live Scan
              </button>
            </div>

            {/* Metrics Breakdown Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex justify-between text-sm font-semibold text-slate-300">
                  <span>Layout & Format</span>
                  <span className="text-blue-400 font-bold">92%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-2 rounded-full w-[92%]" />
                </div>
              </div>

              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex justify-between text-sm font-semibold text-slate-300">
                  <span>Skill Keywords</span>
                  <span className="text-emerald-400 font-bold">85%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-2 rounded-full w-[85%]" />
                </div>
              </div>

              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex justify-between text-sm font-semibold text-slate-300">
                  <span>Impact Metrics</span>
                  <span className="text-indigo-400 font-bold">87%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-2 rounded-full w-[87%]" />
                </div>
              </div>
            </div>

            {/* Sample Bullet Rewrite Preview Box */}
            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-rose-400/90 font-medium line-through">Before: "Responsible for fixing web app bugs"</span>
                <span className="px-2.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-xs font-bold uppercase tracking-wider">Enhanced</span>
              </div>
              <p className="text-sm text-slate-100 font-medium leading-relaxed">
                "Architected frontend bug fixes across 14 React modules, reducing user bounce rate by 24% and improving application speed by 350ms."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards Grid (4 Features) */}
      <div className="space-y-10">
        <div className="text-center space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Comprehensive Resume Optimization Suite
          </h2>
          <p className="text-base text-slate-400 max-w-2xl mx-auto">
            Professional diagnostics built specifically to conquer algorithmic filtering and empower job seekers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card rounded-2xl p-7 space-y-4 border border-slate-800 hover:border-slate-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-400">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">ATS Scoring Engine</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Automated score rating with sub-metric audits across layout hierarchy, contact readability, and skill alignment.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-7 space-y-4 border border-slate-800 hover:border-slate-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Impact Bullet Rewrites</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Transform passive descriptions into high-leverage accomplishment statements with 1-click clipboard copy.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-7 space-y-4 border border-slate-800 hover:border-slate-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-400">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Keyword Gap Analysis</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Compare your document against target job descriptions to identify missing skills and certifications.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-7 space-y-4 border border-slate-800 hover:border-slate-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-400">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Multi-Format Parser</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Drag-and-drop parsing for Word (.docx) and PDF files with structured text extraction and layout validation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
