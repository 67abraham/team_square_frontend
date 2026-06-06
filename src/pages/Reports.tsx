import React, { useEffect, useState } from 'react';
import { FileText, Table, Zap, Activity, ShieldCheck, Package, RefreshCcw, Download } from 'lucide-react';
import { apiGetReportSummary, apiGetReports, apiGenerateReport, apiDownloadReport, Report, ReportSummary } from '../lib/api';

const ICON_MAP: Record<string, React.ReactNode> = {
  file: <FileText className="text-on-surface-variant w-5 h-5" />,
  shield: <ShieldCheck className="text-on-surface-variant w-5 h-5" />,
  package: <Package className="text-on-surface-variant w-5 h-5" />,
  activity: <Activity className="text-on-surface-variant w-5 h-5" />,
};

const STATUS_STYLES: Record<string, string> = {
  READY: 'bg-secondary/10 text-secondary border border-secondary/20',
  EXPIRED: 'bg-error/10 text-error border border-error/20',
  GENERATING: 'bg-primary/10 text-primary border border-primary/20',
};

export default function Reports() {
  const [reportSummary, setReportSummary] = useState<ReportSummary | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    Promise.all([apiGetReportSummary(), apiGetReports()])
      .then(([s, r]) => { setReportSummary(s); setReports(r); })
      .finally(() => setLoading(false));
  }, []);

  async function handleGenerateReport() {
    setGenerating(true);
    try {
      const report = await apiGenerateReport();
      setReports(prev => [report, ...prev]);
    } finally {
      setGenerating(false);
    }
  }

  async function handleDownload(id: string) {
    await apiDownloadReport(id);
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="space-y-xl fade-in-section pb-xl">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-secondary font-label-bold text-label-bold tracking-wider mb-xs uppercase">MISSION CRITICAL</p>
          <h2 className="font-headline-md text-headline-md text-primary">Executive Reports</h2>
        </div>
        <div className="flex gap-sm">
          <button className="flex items-center gap-xs px-md py-sm bg-surface-container-highest text-on-surface font-label-bold text-label-bold rounded-lg border border-outline-variant hover:bg-surface-container-high transition-colors active:scale-[0.98]">
            <FileText className="w-[18px] h-[18px]" /> Export PDF
          </button>
          <button className="flex items-center gap-xs px-md py-sm bg-surface-container-highest text-on-surface font-label-bold text-label-bold rounded-lg border border-outline-variant hover:bg-surface-container-high transition-colors active:scale-[0.98]">
            <Table className="w-[18px] h-[18px]" /> Export Excel
          </button>
          <button
            onClick={handleGenerateReport}
            disabled={generating}
            className="flex items-center gap-xs px-lg py-sm bg-primary text-on-primary font-label-bold text-label-bold rounded-lg hover:opacity-90 transition-all active:scale-[0.98] shadow-sm disabled:opacity-60"
          >
            <Zap className="w-[18px] h-[18px] fill-current" />
            {generating ? 'Generating...' : 'Generate Executive Report'}
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Portfolio Health Summary */}
        <div className="col-span-12 lg:col-span-8 bg-white border border-outline-variant rounded-xl p-lg flex flex-col justify-between">
          <div className="flex justify-between items-start mb-md">
            <div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Portfolio Health Summary</h3>
              <p className="text-on-surface-variant text-body-sm mt-1">Aggregated health score across all active regional assets</p>
            </div>
            <span className="bg-secondary-container text-on-secondary-container px-sm py-xs rounded-full font-label-bold text-label-bold tracking-wide">
              Trend: {reportSummary?.trend ?? '—'}
            </span>
          </div>
          <div className="flex items-end gap-xl py-md">
            <div className="text-center">
              <p className="font-display-lg text-display-lg text-primary leading-none">{reportSummary?.healthIndex ?? '—'}%</p>
              <p className="text-on-surface-variant text-body-sm mt-2 font-medium">Health Index</p>
            </div>
            <div className="h-16 w-px bg-outline-variant"></div>
            <div className="text-center">
              <p className="font-display-lg text-display-lg text-primary leading-none">{reportSummary?.activeAssets.toLocaleString() ?? '—'}</p>
              <p className="text-on-surface-variant text-body-sm mt-2 font-medium">Active Assets</p>
            </div>
            <div className="flex-1 ml-xl h-24">
              <div className="w-full h-full flex items-end gap-1">
                {(reportSummary?.sparkline ?? [40, 55, 45, 65, 60, 71, 68, 71]).map((h, i, arr) => (
                  <div key={i} className="flex-1 rounded-t-sm" style={{
                    height: `${h}%`,
                    background: i >= arr.length - 3 ? 'var(--color-secondary)' : 'var(--color-surface-container-high)'
                  }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Risk Exposure Analysis */}
        <div className="col-span-12 lg:col-span-4 bg-primary-container text-on-primary rounded-xl p-lg flex flex-col">
          <h3 className="font-headline-sm text-headline-sm mb-md text-secondary-fixed">Risk Exposure Analysis</h3>
          <div className="flex-1 space-y-lg flex flex-col justify-center">
            <div className="bg-white/10 p-md rounded-lg border border-white/5">
              <p className="text-on-primary-container font-label-bold text-[10px] uppercase tracking-widest mb-1">PRIMARY RISK VECTOR</p>
              <p className="font-headline-sm text-headline-sm text-on-primary">{reportSummary?.primaryRiskVector ?? '—'}</p>
              <div className="mt-sm flex items-center gap-xs">
                <span className="text-body-sm text-on-primary-container font-medium">{reportSummary?.primaryRiskSeverity ?? '—'}</span>
              </div>
            </div>
            <div className="space-y-sm">
              {[
                { label: 'Mechanical Stress', value: reportSummary?.mechanicalStress ?? 0 },
                { label: 'Thermal Load', value: reportSummary?.thermalLoad ?? 0 },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="flex justify-between text-body-sm">
                    <span className="opacity-70 font-medium">{label}</span>
                    <span className="text-secondary-fixed font-bold">{value}%</span>
                  </div>
                  <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden mt-1">
                    <div className="bg-secondary-fixed h-full rounded-full transition-all duration-1000" style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Priority Recommendations */}
        <div className="col-span-12 bg-white border border-outline-variant rounded-xl p-lg">
          <div className="flex items-center gap-sm mb-lg">
            <Activity className="w-6 h-6 text-primary" />
            <h3 className="font-headline-sm text-headline-sm">Priority Recommendations</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-xl">
            {[
              { n: '01', title: 'Accelerate Basin-4 Inspection', desc: 'Predicted failure point in corrosion layer B suggests inspection window closes in 14 days.' },
              { n: '02', title: 'Valve Replacement (West-Sector)', desc: 'Efficiency loss detected at 8.2% across sector 14. Recommend immediate part procurement.' },
              { n: '03', title: 'Sensor Calibration (Offshore-A)', desc: 'Data drift identified in pressure sensors. Recalibrate to maintain AI accuracy standards.' },
            ].map(({ n, title, desc }) => (
              <div key={n} className="flex gap-md group cursor-default">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center shrink-0 group-hover:bg-primary-fixed transition-colors">
                  <span className="text-primary font-bold">{n}</span>
                </div>
                <div>
                  <h4 className="font-label-bold text-label-bold text-primary mb-1">{title}</h4>
                  <p className="text-on-surface-variant text-body-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white border border-outline-variant rounded-xl overflow-hidden shadow-sm">
        <div className="px-lg py-md border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
          <h3 className="font-label-bold text-label-bold text-on-surface uppercase tracking-wider">Recent Reports</h3>
          <button className="text-primary text-body-sm font-label-bold hover:underline">View All Archive</button>
        </div>
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-surface-container-low/50 border-b border-outline-variant">
              <tr>
                {['Report Name', 'Type', 'Generated Date', 'Created By', 'Status', ''].map((h, i) => (
                  <th key={h} className={`px-lg py-4 font-label-bold text-label-bold text-on-surface-variant ${i === 5 ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {reports.map(report => (
                <tr key={report.id} className="hover:bg-surface-container-low/50 transition-colors group">
                  <td className="px-lg py-md">
                    <div className="flex items-center gap-sm">
                      {ICON_MAP[report.icon]}
                      <span className="font-body-md font-bold text-on-surface">{report.name}</span>
                    </div>
                  </td>
                  <td className="px-lg py-md text-body-sm text-on-surface-variant">{report.type}</td>
                  <td className="px-lg py-md text-body-sm text-on-surface-variant">{report.generatedDate}</td>
                  <td className="px-lg py-md">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary-fixed flex items-center justify-center text-[10px] font-bold text-primary-fixed-variant border border-primary-fixed-variant/20">
                        {report.createdByInitials}
                      </div>
                      <span className="text-body-sm">{report.createdBy}</span>
                    </div>
                  </td>
                  <td className="px-lg py-md">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${STATUS_STYLES[report.status] ?? STATUS_STYLES.READY}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-lg py-md text-right">
                    <button
                      onClick={() => report.status !== 'EXPIRED' ? handleDownload(report.id) : null}
                      className="text-on-surface-variant hover:text-primary p-2 hover:bg-surface-container rounded-lg transition-colors"
                    >
                      {report.status === 'EXPIRED' ? <RefreshCcw className="w-5 h-5" /> : <Download className="w-5 h-5" />}
                    </button>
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
