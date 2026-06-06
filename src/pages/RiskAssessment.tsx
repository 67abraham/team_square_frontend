import React, { useEffect, useState } from 'react';
import { AlertTriangle, AlertCircle, Clock, Info, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { apiGetRiskSummary, apiGetRiskAssets, type RiskSummary, type RiskAsset } from '../lib/api';

function RiskBadge({ level }: { level: string }) {
  const map: Record<string, string> = {
    Critical: 'bg-error/10 text-error animate-pulse',
    High: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
    Medium: 'bg-surface-variant text-on-surface-variant',
    Low: 'bg-secondary/10 text-secondary',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${map[level] ?? map.Low}`}>
      {level}
    </span>
  );
}

export default function RiskAssessment() {
  const [summary, setSummary] = useState<RiskSummary | null>(null);
  const [riskAssets, setRiskAssets] = useState<RiskAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentScore, setCurrentScore] = useState(0);

  useEffect(() => {
    Promise.all([apiGetRiskSummary(), apiGetRiskAssets()])
      .then(([s, a]) => { setSummary(s); setRiskAssets(a); })
      .finally(() => setLoading(false));
  }, []);

  // Animate score counter
  useEffect(() => {
    if (!summary) return;
    const target = summary.portfolioScore;
    const duration = 1500;
    const interval = 20;
    const step = target / (duration / interval);
    const counter = setInterval(() => {
      setCurrentScore(prev => {
        if (prev + step >= target) { clearInterval(counter); return target; }
        return prev + step;
      });
    }, interval);
    return () => clearInterval(counter);
  }, [summary]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const dist = summary?.distribution ?? { low: 0, medium: 0, high: 0, critical: 0 };
  const total = dist.low + dist.medium + dist.high + dist.critical;
  const pct = (v: number) => total > 0 ? Math.round((v / total) * 100) : 0;

  return (
    <div className="space-y-lg fade-in-section">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        {/* Score Card */}
        <div className="md:col-span-4 bg-white border border-outline-variant p-lg relative overflow-hidden flex flex-col justify-between rounded-xl">
          <div className="relative z-10">
            <h2 className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Portfolio Health Score</h2>
            <div className="mt-4 flex items-baseline space-x-2">
              <span className="font-display-lg text-[64px] leading-none text-primary">{Math.floor(currentScore)}</span>
              <span className="font-headline-sm text-on-surface-variant">/100</span>
            </div>
            <div className="mt-4 inline-flex items-center px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full font-label-bold text-xs">
              <AlertTriangle className="w-3.5 h-3.5 mr-1" /> Medium Risk
            </div>
          </div>
          <div className="mt-8 text-on-surface-variant text-body-sm relative z-10">
            Based on {summary?.assetsAnalyzed.toLocaleString() ?? '—'} analyzed telemetry streams across {summary?.sectorsAnalyzed ?? '—'} sectors.
          </div>
          <div className="absolute -right-12 -bottom-12 w-48 h-48 opacity-5">
            <AlertTriangle className="w-[160px] h-[160px]" />
          </div>
        </div>

        {/* Key Findings */}
        <div className="md:col-span-8 bg-white border border-outline-variant p-lg rounded-xl">
          <h2 className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider mb-6">Critical Findings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
            <div className="flex items-start space-x-4 p-md bg-surface-container-low rounded-lg border-l-4 border-error">
              <div className="p-2 bg-error-container text-on-error-container rounded">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-headline-sm text-primary">{summary?.assetsExceedingCorrosion ?? 0} Assets</p>
                <p className="text-body-sm text-on-surface-variant">Corrosion thresholds exceeded</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-md bg-surface-container-low rounded-lg border-l-4 border-on-tertiary-container">
              <div className="p-2 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-headline-sm text-primary">{summary?.urgentInspections ?? 0} Assets</p>
                <p className="text-body-sm text-on-surface-variant">Urgent inspections required</p>
              </div>
            </div>
          </div>
          {summary?.aiInsight && (
            <div className="mt-6 p-4 border border-outline-variant rounded bg-surface-bright text-body-sm italic text-on-surface-variant">
              "{summary.aiInsight}"
            </div>
          )}
        </div>
      </div>

      {/* Risk Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <div className="col-span-1 md:col-span-2 bg-white border border-outline-variant p-lg rounded-xl flex flex-col justify-between">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Risk Distribution</h2>
            <div className="flex items-center space-x-2 text-body-sm text-on-surface-variant">
              <span>Total Assets: {total}</span>
              <Info className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-end h-48 space-x-gutter mt-auto gap-4">
            {[
              { label: 'Low', count: dist.low, color: 'bg-secondary-fixed', opacity: 'opacity-60' },
              { label: 'Medium', count: dist.medium, color: 'bg-secondary-fixed', opacity: 'opacity-90' },
              { label: 'High', count: dist.high, color: 'bg-tertiary-fixed', opacity: '' },
              { label: 'Critical', count: dist.critical, color: 'bg-error', opacity: '' },
            ].map(({ label, count, color, opacity }) => (
              <div key={label} className="flex-1 flex flex-col items-center">
                <div
                  className={`w-full ${color} ${opacity} hover:opacity-100 transition-opacity rounded-t-sm`}
                  style={{ height: `${total > 0 ? Math.max(8, (count / Math.max(...(Object.values(dist) as number[]))) * 100) : 10}%` }}
                  title={`${count} Assets`}
                />
                <p className="mt-2 font-label-bold text-on-surface-variant">{label}</p>
                <p className="font-data-mono text-[11px] text-on-surface-variant">{count}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-1 bg-white border border-outline-variant p-sm relative overflow-hidden min-h-[200px] rounded-xl flex flex-col justify-end">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU0TB10sVQNMFDRE52aC1IxEd9R6sSPH9T5YVRf5XONm5GsDhN50QYRUpIU3wy_Rd690WASyO-a3hYhCvMN9l53zezBuDreCpWTimC648SwvTbZBdgeMO_O4pUlDoBUERkQawjvQFflqS180lUXjDv-KFPt55JFHvSyDa-A2sw828lydk_uU4YRUs6yCm0KVn_i8SfGpU5jLG7ktdPY1KDjq_UZodLXk8DS8taYId2xa3mvR1SSEQtTzKsGbCyxIrYB97wg0-MkRI"
            alt="Asset Map"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative z-10 bg-gradient-to-t from-primary-container/80 to-transparent p-lg w-full">
            <p className="text-secondary-fixed font-label-bold uppercase text-[10px]">Real-time Visualization</p>
            <h3 className="text-white font-headline-sm">Asset Health Map</h3>
          </div>
        </div>
      </div>

      {/* Critical Assets Table */}
      <div className="bg-white border border-outline-variant rounded-xl overflow-hidden">
        <div className="p-lg border-b border-outline-variant flex justify-between items-center">
          <h2 className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Critical Assets Table</h2>
          <Link to="/app/registry" className="flex items-center text-body-sm font-label-bold text-primary hover:underline">
            View All Assets <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead className="bg-surface-container-low sticky top-0">
              <tr>
                {['Rank', 'Asset ID', 'Type', 'Health Score', 'Risk Level', 'Recommended Action'].map(h => (
                  <th key={h} className="px-lg py-3 text-label-bold text-on-surface-variant border-b border-outline-variant">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {riskAssets.map(asset => (
                <tr key={asset.id} className="hover:bg-surface-container transition-colors">
                  <td className="px-lg py-4 font-data-mono">{asset.rank}</td>
                  <td className="px-lg py-4 font-bold">
                    <Link to={`/app/asset/${asset.id}`} className="hover:underline hover:text-primary">{asset.id}</Link>
                  </td>
                  <td className="px-lg py-4">{asset.type}</td>
                  <td className={`px-lg py-4 font-data-mono font-bold ${asset.riskLevel === 'Critical' ? 'text-error' : asset.riskLevel === 'High' ? 'text-on-tertiary-container' : 'text-on-surface'}`}>
                    {asset.healthScore}
                  </td>
                  <td className="px-lg py-4"><RiskBadge level={asset.riskLevel} /></td>
                  <td className="px-lg py-4 text-on-surface-variant">
                    {asset.riskLevel === 'Critical' ? (
                      <div className="flex items-center font-medium">
                        <AlertCircle className="text-error w-4 h-4 mr-2" /> {asset.recommendedAction}
                      </div>
                    ) : asset.recommendedAction}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
