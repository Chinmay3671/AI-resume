import React, { useState } from 'react';
import { ScanItem } from '../types';
import {
  TrendingUp,
  BarChart3,
  AlertTriangle,
  Sparkles,
  Briefcase,
  Target,
  Layers,
  Activity,
  CheckCircle2
} from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar as RechartsRadar, ResponsiveContainer } from 'recharts';

interface AnalyticsHubViewProps {
  scans?: ScanItem[];
}

export const AnalyticsHubView: React.FC<AnalyticsHubViewProps> = ({ scans = [] }) => {
  const [selectedRole, setSelectedRole] = useState('Full-Stack Web Developer');

  // Compute dynamic score history from actual scans
  const scoreHistory = scans.length > 0
    ? [...scans].reverse().slice(-5).map((scan, i, arr) => ({
        label: i === arr.length - 1 ? 'Current' : `V${i + 1}`,
        score: scan.atsScore,
        active: i === arr.length - 1
      }))
    : [];

  const latestScan = scans.length > 0 ? scans[0] : null;

  // Dynamic skill benchmarks per role
  const roleBenchmarksMap: Record<string, Array<{ skill: string; score: number; color: string; textColor: string; warning?: string }>> = {
    'Full-Stack Web Developer': [
      { skill: 'React/Next.js Architecture', score: latestScan ? Math.min(95, latestScan.atsScore + 8) : 92, color: 'bg-emerald-500', textColor: 'text-emerald-400' },
      { skill: 'Node.js / API Design', score: latestScan ? latestScan.atsScore : 85, color: 'bg-blue-500', textColor: 'text-blue-400' },
      { skill: 'Database Optimization & SQL', score: 60, color: 'bg-amber-500', textColor: 'text-amber-400', warning: 'Skill gap identified' },
      { skill: 'System Design & Scalability', score: 75, color: 'bg-slate-700', textColor: 'text-slate-300' },
    ],
    'Senior Backend Engineer': [
      { skill: 'Distributed Systems & Microservices', score: 88, color: 'bg-emerald-500', textColor: 'text-emerald-400' },
      { skill: 'PostgreSQL & Redis Caching', score: 82, color: 'bg-blue-500', textColor: 'text-blue-400' },
      { skill: 'Kubernetes & CI/CD Pipelines', score: 55, color: 'bg-amber-500', textColor: 'text-amber-400', warning: 'Skill gap identified' },
      { skill: 'High-Throughput API Design', score: 90, color: 'bg-emerald-500', textColor: 'text-emerald-400' },
    ],
    'Product Manager': [
      { skill: 'Product Strategy & Vision', score: 86, color: 'bg-emerald-500', textColor: 'text-emerald-400' },
      { skill: 'User Research & Discovery', score: 80, color: 'bg-blue-500', textColor: 'text-blue-400' },
      { skill: 'Quantitative Analytics & SQL', score: 58, color: 'bg-amber-500', textColor: 'text-amber-400', warning: 'Skill gap identified' },
      { skill: 'Agile Roadmapping', score: 92, color: 'bg-emerald-500', textColor: 'text-emerald-400' },
    ],
    'Data Scientist': [
      { skill: 'Python / PyTorch & Modeling', score: 90, color: 'bg-emerald-500', textColor: 'text-emerald-400' },
      { skill: 'Feature Engineering & ML', score: 84, color: 'bg-blue-500', textColor: 'text-blue-400' },
      { skill: 'Cloud MLOps (AWS/GCP)', score: 52, color: 'bg-amber-500', textColor: 'text-amber-400', warning: 'Skill gap identified' },
      { skill: 'Statistical Hypothesis Testing', score: 88, color: 'bg-emerald-500', textColor: 'text-emerald-400' },
    ],
  };

  const roleRadarMap: Record<string, Array<{ skill: string; candidate: number; jobReq: number }>> = {
    'Full-Stack Web Developer': [
      { skill: 'Frontend', candidate: latestScan?.formattingScore || 92, jobReq: 90 },
      { skill: 'Backend', candidate: latestScan?.keywordScore || 85, jobReq: 88 },
      { skill: 'Database', candidate: 60, jobReq: 75 },
      { skill: 'DevOps/Cloud', candidate: 45, jobReq: 70 },
      { skill: 'System Design', candidate: latestScan?.experienceImpactScore || 75, jobReq: 80 },
      { skill: 'Communication', candidate: 78, jobReq: 85 }
    ],
    'Senior Backend Engineer': [
      { skill: 'Frontend', candidate: 65, jobReq: 50 },
      { skill: 'Backend', candidate: latestScan?.keywordScore || 92, jobReq: 95 },
      { skill: 'Database', candidate: 82, jobReq: 90 },
      { skill: 'DevOps/Cloud', candidate: 55, jobReq: 80 },
      { skill: 'System Design', candidate: latestScan?.experienceImpactScore || 85, jobReq: 90 },
      { skill: 'Communication', candidate: 78, jobReq: 80 }
    ],
    'Product Manager': [
      { skill: 'Frontend', candidate: 50, jobReq: 40 },
      { skill: 'Backend', candidate: 45, jobReq: 40 },
      { skill: 'Database', candidate: 58, jobReq: 75 },
      { skill: 'DevOps/Cloud', candidate: 30, jobReq: 50 },
      { skill: 'System Design', candidate: 70, jobReq: 75 },
      { skill: 'Communication', candidate: 95, jobReq: 90 }
    ],
    'Data Scientist': [
      { skill: 'Frontend', candidate: 40, jobReq: 30 },
      { skill: 'Backend', candidate: 75, jobReq: 80 },
      { skill: 'Database', candidate: 88, jobReq: 90 },
      { skill: 'DevOps/Cloud', candidate: 52, jobReq: 75 },
      { skill: 'System Design', candidate: 72, jobReq: 80 },
      { skill: 'Communication', candidate: 80, jobReq: 85 }
    ],
  };

  const benchmarks = roleBenchmarksMap[selectedRole] || roleBenchmarksMap['Full-Stack Web Developer'];
  const radarData = roleRadarMap[selectedRole] || roleRadarMap['Full-Stack Web Developer'];

  return (
    <div className="w-full max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 py-10 space-y-10 animate-fade-in">
      {/* Header */}
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Analytics & Benchmarking</h1>
        <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed">
          Deep diagnostic metrics, longitudinal performance trends, and role competency benchmarks.
        </p>
      </header>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Section 1: Score Progression */}
        <section className="glass-panel rounded-2xl p-7 md:col-span-8 flex flex-col justify-between min-h-[400px] border border-slate-800">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-white mb-1.5 flex items-center space-x-2.5">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              <span>Score Progression by Version</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              ATS match score improvement across tracked revisions ({scoreHistory.length} versions recorded).
            </p>
          </div>

          <div className="flex-grow flex items-end justify-between mt-6 relative h-48 w-full border-b border-slate-800 pb-2 px-4">
            {/* Background Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-2">
              <div className="border-b border-slate-800/40 w-full h-0"></div>
              <div className="border-b border-slate-800/40 w-full h-0"></div>
              <div className="border-b border-slate-800/40 w-full h-0"></div>
              <div className="border-b border-slate-800/40 w-full h-0"></div>
            </div>

            {/* Bars */}
            {scoreHistory.length === 0 ? (
              <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 z-10 space-y-2">
                <p className="text-sm font-semibold text-slate-200">No Score History Tracked Yet</p>
                <p className="text-xs text-slate-500 max-w-xs">Run a document scan to plot progression benchmarks and keyword density trends.</p>
              </div>
            ) : (
              scoreHistory.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-end z-10 w-1/5 group cursor-pointer h-full"
                >
                  <div
                    className={`text-xs font-semibold mb-1 transition-opacity ${
                      item.active
                        ? 'text-blue-400 opacity-100 font-bold'
                        : 'text-slate-400 opacity-80 group-hover:opacity-100'
                    }`}
                  >
                    {item.score}%
                  </div>

                  <div className="w-12 sm:w-14 bg-slate-900 rounded-t-lg h-36 flex items-end overflow-hidden p-0.5 border border-slate-800">
                    <div
                      className={`w-full rounded-t transition-all duration-500 ${
                        item.active
                          ? 'bg-blue-500 shadow-sm'
                          : 'bg-emerald-500/70 group-hover:bg-emerald-500'
                      }`}
                      style={{ height: `${Math.max(15, item.score)}%` }}
                    />
                  </div>

                  <div
                    className={`text-xs mt-2 ${
                      item.active ? 'text-blue-400 font-bold' : 'text-slate-400'
                    }`}
                  >
                    {item.label}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Section 2: Industry Benchmark */}
        <section className="glass-panel rounded-2xl p-6 md:col-span-4 flex flex-col min-h-[380px] border border-slate-800">
          <div className="mb-5 flex justify-between items-start">
            <div>
              <h2 className="text-base font-bold text-white mb-1 flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-emerald-400" />
                <span>Role Benchmarks</span>
              </h2>
              <div className="text-xs text-slate-400 flex items-center space-x-1 mt-1">
                <span>Target:</span>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="bg-slate-900 text-blue-400 text-xs font-semibold py-1 px-2 rounded-lg border border-slate-700 focus:outline-none cursor-pointer"
                >
                  <option value="Full-Stack Web Developer">Full-Stack Web Developer</option>
                  <option value="Senior Backend Engineer">Senior Backend Engineer</option>
                  <option value="Product Manager">Product Manager</option>
                  <option value="Data Scientist">Data Scientist</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4 flex-grow justify-center flex flex-col">
            {benchmarks.map((bm, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-200">{bm.skill}</span>
                  <span className={bm.textColor}>{bm.score}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`${bm.color} h-1.5 rounded-full transition-all duration-500`}
                    style={{ width: `${bm.score}%` }}
                  />
                </div>
                {bm.warning && (
                  <p className="text-[10px] text-amber-400 mt-0.5 flex items-center space-x-1">
                    <AlertTriangle className="w-3 h-3" />
                    <span>{bm.warning}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Skill Radar Chart */}
        <section className="glass-panel rounded-2xl p-6 md:col-span-12 flex flex-col border border-slate-800">
          <div className="mb-5">
            <h2 className="text-base font-bold text-white mb-1 flex items-center space-x-2">
              <Activity className="w-4 h-4 text-indigo-400" />
              <span>Skill Alignment Radar ({selectedRole})</span>
            </h2>
            <p className="text-xs text-slate-400">
              Evaluated applicant profile (solid emerald area) vs. industry target requirements (dashed blue line).
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
                  <PolarGrid stroke="#334155" strokeWidth={1} />
                  <PolarAngleAxis 
                    dataKey="skill" 
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                  />
                  <PolarRadiusAxis 
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fill: '#64748b', fontSize: 10 }}
                    stroke="#334155"
                  />
                  <RechartsRadar 
                    name="Your Score" 
                    dataKey="candidate" 
                    stroke="#10b981" 
                    fill="#10b981" 
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <RechartsRadar 
                    name="Job Requirements" 
                    dataKey="jobReq" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    fill="none"
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="w-full md:w-1/2 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                  <span className="text-xs text-slate-200 font-medium">Evaluated Resume Score</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="w-2.5 h-2.5 rounded-full border border-blue-400 border-dashed"></div>
                  <span className="text-xs text-slate-200 font-medium">Industry Benchmark Profile</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2.5">
                <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Priority Skill Improvements</p>
                {radarData
                  .filter(item => (item.jobReq - item.candidate) > 0)
                  .map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-slate-200">{item.skill}</span>
                      </div>
                      <div className="text-xs text-amber-400 font-semibold">
                        +{item.jobReq - item.candidate} pts gap
                      </div>
                    </div>
                  ))}
              </div>

              <div className="bg-slate-900 border border-emerald-500/20 rounded-xl p-4 space-y-2.5">
                <p className="text-[11px] text-emerald-400 font-semibold uppercase tracking-wider">Top Verified Strengths</p>
                {radarData
                  .filter(item => (item.candidate - item.jobReq) >= 0)
                  .sort((a, b) => b.candidate - a.candidate)
                  .map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <span className="text-slate-200">{item.skill}</span>
                      <div className="text-xs text-emerald-400 font-semibold">
                        {item.candidate}%
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Action Verb Matrix */}
        <section className="glass-panel rounded-2xl p-6 md:col-span-12 space-y-5 border border-slate-800">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3">
            <div>
              <h2 className="text-base font-bold text-white mb-1 flex items-center space-x-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>Action Verb & Impact Matrix</span>
              </h2>
              <p className="text-xs text-slate-400">
                Linguistic impact density across your bullet point accomplishments.
              </p>
            </div>

            <div className="flex items-center space-x-4 text-xs">
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                <span className="text-slate-400 text-[11px]">Passive</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                <span className="text-slate-400 text-[11px]">Active</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span className="text-slate-400 text-[11px]">High-Impact</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900 border border-emerald-500/20 rounded-xl p-4 relative overflow-hidden">
              <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2.5">
                High-Impact (Metric-Driven)
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {['Architected', 'Spearheaded', 'Optimized', 'Engineered', 'Transformed'].map(
                  (verb, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-medium"
                    >
                      {verb}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="bg-slate-900 border border-blue-500/20 rounded-xl p-4 relative overflow-hidden">
              <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2.5">
                Active (Standard)
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {['Developed', 'Created', 'Managed', 'Led', 'Designed'].map((verb, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-lg text-xs font-medium"
                  >
                    {verb}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 border border-rose-500/20 rounded-xl p-4 relative overflow-hidden">
              <h3 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2.5">
                Passive (Replace in Resume)
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { word: 'Helped', suggestion: 'Consider: Facilitated or Supported' },
                  { word: 'Worked on', suggestion: 'Consider: Executed or Delivered' },
                  { word: 'Responsible for', suggestion: 'Consider: Directed or Orchestrated' },
                ].map((item, i) => (
                  <div key={i} className="relative group cursor-help">
                    <span className="px-2.5 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-medium inline-block">
                      {item.word}
                    </span>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block w-max bg-slate-950 px-2.5 py-1 rounded-md border border-slate-700 text-slate-200 text-[10px] z-20 shadow-lg">
                      {item.suggestion}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
