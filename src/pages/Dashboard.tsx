import React, { useEffect, useState } from 'react';
import { Download, Plus, Database, TrendingUp, Activity, Microscope, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { apiGetDashboardSummary, apiGetCriticalAssets, type DashboardSummary, type Asset } from '../lib/api';

function statusConfig(status: string) {
  if (status === 'CRITICAL') return { class: 'bg-error/10 text-error', score: 'text-error', pulse: true };
  return { class: 'bg-tertiary-fixed/30 text-on-tertiary-fixed-variant', score: 'text-on-tertiary-fixed-variant', pulse: false };
}

const PAGE_SIZE = 5;

export default function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'score' | 'date'>('score');

  useEffect(() => {
    Promise.all([apiGetDashboardSummary(), apiGetCriticalAssets(20)])
      .then(([s, a]) => { setSummary(s); setAssets(a); })
      .finally(() => setLoading(false));
  }, []);

  const sorted = [...assets].sort((a, b) =>
    sortBy === 'score' ? a.healthScore - b.healthScore : b.id.localeCompare(a.id)
  );
  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paged = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center space-y-md">
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="font-body-sm text-body-sm text-on-surface-variant">Loading portfolio data...</p>
      </div>
    </div>
  );

  const healthyPct = summary ? Math.round((summary.healthy / summary.totalAssets) * 100) : 74;
  const warningPct = summary ? Math.round((summary.warning / summary.totalAssets) * 100) : 20;
  const criticalPct = summary ? Math.round((summary.critical / summary.totalAssets) * 100) : 6;

  return (
    <div className="space-y-xl fade-in-section">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="font-display-lg text-display-lg text-on-surface">Portfolio Health</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Real-time predictive integrity analysis across {summary?.totalAssets.toLocaleString() ?? '—'} operational nodes.
          </p>
        </div>
        <div className="flex gap-sm">
          <button className="px-md py-sm bg-surface-container-high text-on-surface font-label-bold text-label-bold rounded-lg border border-outline-variant flex items-center gap-xs hover:bg-surface-container-highest transition-colors">
            <Download className="w-[18px] h-[18px]" /> Export PDF
          </button>
          <button className="px-md py-sm bg-primary-container text-on-primary font-label-bold text-label-bold rounded-lg flex items-center gap-xs shadow-sm hover:opacity-90 transition-opacity">
            <Plus className="w-[18px] h-[18px]" /> New Assessment
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-md">
        <div className="bg-white border border-outline-variant rounded-lg p-md hover:border-black transition-colors">
          <div className="flex justify-between items-start mb-sm">
            <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Total Assets</span>
            <Database className="text-primary w-5 h-5" />
          </div>
          <div className="font-display-lg text-display-lg">{summary?.totalAssets.toLocaleString() ?? '—'}</div>
          <div className="flex items-center gap-xs mt-xs text-secondary font-label-bold text-[10px]">
            <TrendingUp className="w-[14px] h-[14px]" />
            +{summary?.newThisMonth ?? 0} NEW THIS MONTH
          </div>
        </div>

        <div className="bg-white border border-outline-variant rounded-lg p-md hover:border-black transition-colors">
          <div className="flex justify-between items-start mb-sm">
            <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Healthy</span>
            <div className="w-2 h-2 rounded-full bg-secondary"></div>
          </div>
          <div className="font-display-lg text-display-lg text-secondary">{summary?.healthy.toLocaleString() ?? '—'}</div>
          <div className="w-full bg-surface-container-low h-1 rounded-full mt-md">
            <div className="bg-secondary h-1 rounded-full" style={{ width: `${healthyPct}%` }}></div>
          </div>
        </div>

        <div className="bg-white border border-outline-variant rounded-lg p-md hover:border-black transition-colors">
          <div className="flex justify-between items-start mb-sm">
            <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Warning</span>
            <div className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></div>
          </div>
          <div className="font-display-lg text-display-lg text-on-tertiary-fixed-variant">{summary?.warning.toLocaleString() ?? '—'}</div>
          <div className="w-full bg-surface-container-low h-1 rounded-full mt-md">
            <div className="bg-tertiary-fixed-dim h-1 rounded-full" style={{ width: `${warningPct}%` }}></div>
          </div>
        </div>

        <div className="bg-white border border-outline-variant rounded-lg p-md hover:border-black transition-colors">
          <div className="flex justify-between items-start mb-sm">
            <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Critical</span>
            <div className="w-2 h-2 rounded-full bg-error"></div>
          </div>
          <div className="font-display-lg text-display-lg text-error">{summary?.critical.toLocaleString() ?? '—'}</div>
          <div className="w-full bg-surface-container-low h-1 rounded-full mt-md">
            <div className="bg-error h-1 rounded-full" style={{ width: `${criticalPct}%` }}></div>
          </div>
        </div>

        <div className="bg-primary-container border border-primary-container rounded-lg p-md shadow-lg">
          <div className="flex justify-between items-start mb-sm">
            <span className="font-label-bold text-label-bold text-on-primary-container uppercase tracking-wider">Avg Health</span>
            <Activity className="text-secondary-fixed w-5 h-5" />
          </div>
          <div className="font-display-lg text-display-lg text-on-primary">
            {summary?.avgHealthScore ?? '—'}<span className="text-headline-sm ml-xs opacity-60">%</span>
          </div>
          <div className="mt-xs text-on-primary-container font-body-sm text-[10px]">STABLE SINCE LAST AUDIT</div>
        </div>
      </div>

      {/* Bento Layout */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Health Distribution */}
        <div className="col-span-12 lg:col-span-4 bg-white border border-outline-variant rounded-lg p-lg flex flex-col min-h-[400px]">
          <h3 className="font-headline-sm text-headline-sm mb-lg">Health Distribution</h3>
          <div className="flex-1 flex items-center justify-center relative">
            <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 36 36">
              <path className="text-surface-container-low stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3"></path>
              <path className="text-secondary stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeDasharray={`${healthyPct}, 100`} strokeLinecap="round" strokeWidth="3"></path>
              <path className="text-tertiary-fixed-dim stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeDasharray={`${warningPct}, 100`} strokeDashoffset={`-${healthyPct}`} strokeLinecap="round" strokeWidth="3"></path>
              <path className="text-error stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeDasharray={`${criticalPct}, 100`} strokeDashoffset={`-${healthyPct + warningPct}`} strokeLinecap="round" strokeWidth="3"></path>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display-lg text-display-lg">{summary ? (summary.totalAssets / 1000).toFixed(1) + 'k' : '—'}</span>
              <span className="font-label-bold text-label-bold text-on-surface-variant">ASSETS</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-xs mt-lg pt-lg border-t border-outline-variant">
            <div className="text-center"><p className="font-label-bold text-label-bold text-secondary">Healthy</p><p className="font-headline-sm text-headline-sm">{healthyPct}%</p></div>
            <div className="text-center"><p className="font-label-bold text-label-bold text-tertiary-fixed-dim">Warning</p><p className="font-headline-sm text-headline-sm">{warningPct}%</p></div>
            <div className="text-center"><p className="font-label-bold text-label-bold text-error">Critical</p><p className="font-headline-sm text-headline-sm">{criticalPct}%</p></div>
          </div>
        </div>

        {/* AI Integrity Insights */}
        <div className="col-span-12 lg:col-span-8 bg-primary-container rounded-lg p-lg text-on-primary overflow-hidden relative min-h-[400px]">
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-xl">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-secondary-fixed">AI Integrity Insights</h3>
                <p className="font-body-md text-body-md text-on-primary-container mt-1">Predictive Threat Intelligence Matrix</p>
              </div>
              <span className="px-md py-xs rounded-full bg-secondary-fixed/20 text-secondary-fixed font-label-bold text-[10px] border border-secondary-fixed/30">
                LATEST SCAN: {summary?.lastScanAgo?.toUpperCase() ?? '— AGO'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-xl flex-1">
              <div>
                <div className="mb-lg">
                  <p className="font-label-bold text-label-bold text-on-primary-container mb-xs">TOP RISK FACTOR</p>
                  <h4 className="font-display-lg text-display-lg text-on-primary">{summary?.topRiskFactor ?? '—'}</h4>
                  <div className="flex items-center gap-md mt-sm">
                    <div className="flex-1 bg-white/10 h-3 rounded-full overflow-hidden">
                      <div className="bg-secondary-fixed h-full rounded-full transition-all duration-1000" style={{ width: `${summary?.topRiskPercent ?? 0}%` }}></div>
                    </div>
                    <span className="font-headline-sm text-headline-sm text-secondary-fixed">{summary?.topRiskPercent ?? 0}%</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-primary-container mt-4">
                    Integrity models suggest accelerated galvanic corrosion in Section B-14 due to recent environmental shifts.
                  </p>
                </div>
                <div className="flex gap-md">
                  <div className="p-md rounded-lg bg-white/5 border border-white/10 flex-1">
                    <p className="font-label-bold text-label-bold text-on-primary-container">FATIGUE INDEX</p>
                    <p className="font-headline-sm text-headline-sm">{summary?.fatigueIndex ?? '—'}</p>
                  </div>
                  <div className="p-md rounded-lg bg-white/5 border border-white/10 flex-1">
                    <p className="font-label-bold text-label-bold text-on-primary-container">ANOMALIES</p>
                    <p className="font-headline-sm text-headline-sm">{summary?.activeAnomalies ?? 0} Active</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-[280px] h-[280px]">
                  <div className="absolute inset-0 border-2 border-secondary-fixed/20 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                  <div className="absolute inset-4 border-2 border-secondary-fixed/40 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Microscope className="w-20 h-20 text-secondary-fixed opacity-50" />
                  </div>
                  <div className="absolute top-0 right-0 p-sm bg-secondary-fixed text-primary-container rounded font-label-bold text-[10px]">SCAN STABLE</div>
                  <div className="absolute bottom-1/4 -left-4 p-sm bg-error text-on-error rounded font-label-bold text-[10px]">VIBRATION SPIKE</div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-secondary-fixed/5 rounded-full blur-3xl"></div>
        </div>

        {/* Critical Asset Overview Table */}
        <div className="col-span-12 bg-white border border-outline-variant rounded-lg overflow-hidden flex flex-col">
          <div className="px-lg py-md border-b border-outline-variant flex justify-between items-center">
            <h3 className="font-headline-sm text-headline-sm">Critical Asset Overview</h3>
            <select
              value={sortBy}
              onChange={e => { setSortBy(e.target.value as any); setPage(1); }}
              className="bg-surface border border-outline-variant rounded px-sm py-xs font-label-bold text-label-bold focus:ring-0 focus:border-outline outline-none"
            >
              <option value="score">Highest Risk First</option>
              <option value="date">Latest Updates</option>
            </select>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  {['Asset ID', 'Type', 'Score', 'Status', 'Threat Type', 'Actions'].map(h => (
                    <th key={h} className={`px-lg py-sm font-label-bold text-label-bold text-on-surface-variant uppercase ${h === 'Score' ? 'text-center' : ''}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-body-sm text-body-sm">
                {paged.map(asset => {
                  const cfg = statusConfig(asset.status);
                  return (
                    <tr key={asset.id} className="border-b border-outline-variant hover:bg-surface-container-low transition-colors">
                      <td className="px-lg py-sm font-data-mono text-data-mono">{asset.id}</td>
                      <td className="px-lg py-sm">{asset.type}</td>
                      <td className="px-lg py-sm text-center"><span className={`${cfg.score} font-bold`}>{asset.healthScore}</span></td>
                      <td className="px-lg py-sm">
                        <span className={`px-sm py-xs rounded font-label-bold text-[10px] ${cfg.class} ${cfg.pulse ? 'animate-pulse' : ''}`}>{asset.status}</span>
                      </td>
                      <td className="px-lg py-sm">{asset.threatType}</td>
                      <td className="px-lg py-sm">
                        <Link to={`/app/asset/${asset.id}`} className="text-primary hover:underline font-label-bold">View Detail</Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-lg py-sm border-t border-outline-variant bg-surface-container-lowest flex justify-between items-center">
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, sorted.length)} of {sorted.length} critical assets
            </p>
            <div className="flex gap-xs">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-xs rounded border border-outline-variant hover:bg-surface disabled:opacity-40">
                <ChevronLeft className="w-[18px] h-[18px]" />
              </button>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-xs rounded border border-outline-variant hover:bg-surface disabled:opacity-40">
                <ChevronRight className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
