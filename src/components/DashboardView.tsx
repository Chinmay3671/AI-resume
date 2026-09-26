import React, { useState } from 'react';
import { ScanItem, UserStats } from '../types';
import {
  FileText,
  TrendingUp,
  Filter,
  Eye,
  Download,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Search,
  RotateCcw,
  LayoutGrid,
  List,
  Calendar,
  Layers,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';

interface DashboardViewProps {
  scans: ScanItem[];
  stats: UserStats;
  onViewScan: (scan: ScanItem) => void;
  onDeleteScan: (id: string) => void;
  onResetHistory?: () => void;
  onNavigateScanner: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  scans,
  stats,
  onViewScan,
  onDeleteScan,
  onResetHistory,
  onNavigateScanner,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [showConfirmReset, setShowConfirmReset] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 6;

  const filteredScans = scans.filter((scan) => {
    const matchesStatus =
      filterStatus === 'all' ||
      scan.status.toLowerCase().replace(' ', '') === filterStatus.toLowerCase().replace(' ', '');
    const matchesSearch =
      scan.documentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scan.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredScans.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedScans = filteredScans.slice(startIndex, startIndex + pageSize);

  const handleDownloadReport = async (scan: ScanItem) => {
    try {
      const { generateReportPDF } = await import('../utils/pdfExport');
      generateReportPDF(scan);
    } catch (e) {
      console.error('PDF export error:', e);
    }
  };

  return (
    <div className="w-full max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-8 animate-fade-in">
      {/* Header Overview */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Resume Performance & History
          </h1>
          <p className="text-slate-300 text-sm md:text-base mt-1.5 leading-relaxed">
            Track historical ATS scores and review benchmarked candidate files.
          </p>
        </div>

        <button
          onClick={onNavigateScanner}
          className="self-start md:self-auto px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl transition-all flex items-center space-x-2 cursor-pointer shadow-sm active:scale-[0.98]"
        >
          <span>Run New Scan</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Top Key Metrics Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-6 flex items-center justify-between border border-slate-800">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Analyzed Documents
            </p>
            <p className="text-4xl font-extrabold text-white">{stats.totalAnalyzed}</p>
          </div>
          <div className="w-13 h-13 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 flex items-center justify-between border border-slate-800">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Average ATS Rating
            </p>
            <p className="text-4xl font-extrabold text-emerald-400">{stats.avgAtsScore}%</p>
          </div>
          <div
            className="relative w-13 h-13 rounded-full flex items-center justify-center"
            style={{
              background: `conic-gradient(#10b981 ${stats.avgAtsScore * 3.6}deg, #1e293b 0deg)`
            }}
          >
            <div className="w-9 h-9 bg-slate-900 rounded-full flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 flex items-center justify-between border border-slate-800">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Enhanced Statements
            </p>
            <p className="text-4xl font-extrabold text-indigo-400">{stats.aiRewritesUsed}</p>
          </div>
          <div className="w-13 h-13 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Layers className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* History Controls Bar */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <h2 className="text-lg md:text-xl font-bold text-white">Document History</h2>
            <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700">
              {filteredScans.length} files
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search Filter */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter by name..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Outcomes</option>
              <option value="passed">Passed ATS</option>
              <option value="review">Review Needed</option>
              <option value="fixesneeded">Fixes Required</option>
              <option value="invaliddocument">Invalid Document</option>
            </select>

            {/* View Mode Switcher (Grid vs Table) */}
            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-0.5">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Grid Cards"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Table List"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Reset History Button */}
            {onResetHistory && (
              <button
                onClick={() => setShowConfirmReset(true)}
                title="Reset Scan History"
                className="bg-slate-900 hover:bg-slate-800 text-rose-400 border border-rose-500/30 px-3 py-1.5 rounded-xl text-xs font-medium flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {paginatedScans.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center space-y-3 border border-slate-800">
            <FileText className="w-10 h-10 text-slate-500 mx-auto" />
            <h3 className="text-base font-bold text-white">No resumes match your filter criteria</h3>
            <p className="text-xs text-slate-400">Try adjusting your query or scan a new resume.</p>
            <button
              onClick={onNavigateScanner}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl cursor-pointer shadow-sm"
            >
              Scan Resume
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* GRID VIEW SHOWCASE */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in">
            {paginatedScans.map((scan) => (
              <div
                key={scan.id}
                className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 hover:shadow-lg group"
              >
                {/* Header info */}
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1 group-hover:text-blue-400 transition-colors">
                          {scan.documentName}
                        </h3>
                        <div className="flex items-center space-x-1.5 text-xs text-slate-400 mt-0.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{scan.date}</span>
                        </div>
                      </div>
                    </div>

                    {/* Circular Score Badge */}
                    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="24"
                          cy="24"
                          r="19"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="text-slate-800"
                          fill="transparent"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="19"
                          stroke="currentColor"
                          strokeWidth="4"
                          className={
                            scan.isResume === false || scan.status === 'Invalid Document'
                              ? 'text-rose-500'
                              : scan.atsScore >= 80
                              ? 'text-emerald-400'
                              : scan.atsScore >= 70
                              ? 'text-blue-400'
                              : 'text-amber-400'
                          }
                          strokeDasharray={119}
                          strokeDashoffset={119 - (119 * scan.atsScore) / 100}
                          strokeLinecap="round"
                          fill="transparent"
                        />
                      </svg>
                      <span className="absolute text-xs font-bold text-white">
                        {scan.atsScore}%
                      </span>
                    </div>
                  </div>

                  {/* Status Badge & Summary */}
                  <div>
                    <span
                      className={`inline-block px-3 py-0.5 rounded-md text-xs font-bold border ${
                        scan.status === 'Passed'
                          ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                          : scan.status === 'Review'
                          ? 'border-blue-500/30 text-blue-400 bg-blue-500/10'
                          : scan.status === 'Invalid Document' || scan.isResume === false
                          ? 'border-rose-500/30 text-rose-400 bg-rose-500/10'
                          : 'border-amber-500/30 text-amber-400 bg-amber-500/10'
                      }`}
                    >
                      {scan.status}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 mt-2 leading-relaxed">
                      {scan.summary}
                    </p>
                  </div>

                  {/* Matched Keywords Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {scan.matchedKeywords.slice(0, 3).map((kw, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-slate-900 text-slate-200 text-xs font-medium rounded-lg border border-slate-800"
                      >
                        {kw}
                      </span>
                    ))}
                    {scan.matchedKeywords.length > 3 && (
                      <span className="text-xs text-slate-400 px-1.5 py-1">
                        +{scan.matchedKeywords.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="flex items-center justify-between pt-3.5 border-t border-slate-800">
                  <button
                    onClick={() => onViewScan(scan)}
                    className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs sm:text-sm font-semibold flex items-center space-x-2 transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-blue-400" />
                    <span>View Analysis</span>
                  </button>

                  <div className="flex items-center space-x-1.5">
                    <button
                      onClick={() => handleDownloadReport(scan)}
                      title="Export PDF Report"
                      className="p-2 text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteScan(scan.id)}
                      title="Delete Scan Record"
                      className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* TABLE VIEW FALLBACK */
          <div className="glass-card rounded-2xl border border-slate-800 overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900/60 text-xs font-semibold text-slate-400">
                    <th className="py-3.5 px-4">Document Name</th>
                    <th className="py-3.5 px-4">Date</th>
                    <th className="py-3.5 px-4">ATS Score</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs text-slate-200">
                  {paginatedScans.map((scan) => (
                    <tr key={scan.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 font-semibold text-white">{scan.documentName}</td>
                      <td className="py-3 px-4 text-slate-400">{scan.date}</td>
                      <td className="py-3 px-4 font-bold text-emerald-400">{scan.atsScore}%</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                            scan.status === 'Passed'
                              ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                              : scan.status === 'Review'
                              ? 'border-blue-500/30 text-blue-400 bg-blue-500/10'
                              : scan.status === 'Invalid Document' || scan.isResume === false
                              ? 'border-rose-500/30 text-rose-400 bg-rose-500/10'
                              : 'border-amber-500/30 text-amber-400 bg-amber-500/10'
                          }`}
                        >
                          {scan.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          onClick={() => onViewScan(scan)}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          onClick={() => onDeleteScan(scan.id)}
                          className="px-2.5 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-400">
            <span>
              Showing {startIndex + 1} to {Math.min(startIndex + pageSize, filteredScans.length)} of {filteredScans.length} scans
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-semibold text-slate-200">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Confirmation Modal for Resetting History */}
      {showConfirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Reset Scan History</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Are you sure you want to reset scan history back to default sample records? This will clear local browser scan records.
            </p>
            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="px-3.5 py-1.5 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowConfirmReset(false);
                  if (onResetHistory) onResetHistory();
                }}
                className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition-colors"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
