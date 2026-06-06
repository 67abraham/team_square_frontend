import React, { useEffect, useState } from 'react';
import { Filter, Plus, AlertTriangle, Eye, Edit2, ChevronLeft, ChevronRight, ListPlus, Check, X } from 'lucide-react';
import {
  apiGetMaintenanceSummary, apiGetCriticalMaintenanceItems, apiGetMaintenanceSchedule,
  apiApproveWorkOrder, apiRescheduleWorkOrder,
  MaintenanceSummary, MaintenanceCriticalItem, MaintenanceTask
} from '../lib/api';

const PRIORITY_STYLES: Record<string, string> = {
  CRITICAL: 'bg-error-container text-on-error-container',
  HIGH: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
  MEDIUM: 'bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant',
  LOW: 'bg-surface-container-high text-on-surface-variant',
};

const STATUS_DOT: Record<string, string> = {
  'In Progress': 'bg-secondary',
  'Scheduled': 'bg-outline-variant',
  'Delayed': 'bg-error',
  'Awaiting Approval': 'bg-tertiary-fixed-dim',
  'Completed': 'bg-secondary',
};

type ScheduleView = '7-day' | '30-day';

export default function MaintenancePlanner() {
  const [summary, setSummary] = useState<MaintenanceSummary | null>(null);
  const [criticalItems, setCriticalItems] = useState<MaintenanceCriticalItem[]>([]);
  const [tasks, setTasks] = useState<MaintenanceTask[]>([]);
  const [totalTasks, setTotalTasks] = useState(0);
  const [page, setPage] = useState(1);
  const [view, setView] = useState<ScheduleView>('7-day');
  const [loading, setLoading] = useState(true);
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const PAGE_SIZE = 5;

  useEffect(() => {
    Promise.all([apiGetMaintenanceSummary(), apiGetCriticalMaintenanceItems()])
      .then(([s, c]) => { setSummary(s); setCriticalItems(c); });
  }, []);

  useEffect(() => {
    setLoading(true);
    apiGetMaintenanceSchedule(page, view)
      .then(({ tasks: t, total }) => { setTasks(t); setTotalTasks(total); })
      .finally(() => setLoading(false));
  }, [page, view]);

  function showToast(msg: string, type: 'success' | 'error') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleApprove(id: string) {
    setApprovingId(id);
    try {
      await apiApproveWorkOrder(id);
      setCriticalItems(prev => prev.filter(i => i.id !== id));
      setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'In Progress' as const } : t));
      showToast('Work order approved successfully.', 'success');
    } catch { showToast('Failed to approve work order.', 'error'); }
    finally { setApprovingId(null); }
  }

  async function handleReschedule(id: string) {
    try {
      await apiRescheduleWorkOrder(id);
      showToast('Work order rescheduled.', 'success');
    } catch { showToast('Failed to reschedule.', 'error'); }
  }

  const totalPages = Math.ceil(totalTasks / PAGE_SIZE);

  return (
    <div className="space-y-lg relative fade-in-section">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-md py-sm rounded-lg shadow-lg flex items-center gap-sm font-label-bold text-label-bold animate-[slide-in_0.2s_ease] ${toast.type === 'success' ? 'bg-secondary text-on-secondary' : 'bg-error text-on-error'}`}>
          {toast.type === 'success' ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
          {toast.msg}
        </div>
      )}

      {/* Page Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-headline-md text-headline-md text-primary">Maintenance Planner</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Scheduled operational maintenance and emergency risk mitigation.</p>
        </div>
        <div className="flex gap-sm">
          <button className="flex items-center gap-xs px-md py-sm bg-white border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors font-label-bold text-label-bold">
            <Filter className="w-[18px] h-[18px]" /> Filter
          </button>
          <button className="flex items-center gap-xs px-md py-sm bg-primary text-on-primary rounded-lg hover:opacity-90 transition-opacity font-label-bold text-label-bold">
            <Plus className="w-[18px] h-[18px]" /> New Work Order
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Critical Immediate Actions */}
        <div className="col-span-12 lg:col-span-5 bg-white border border-outline-variant rounded-xl p-md flex flex-col space-y-md">
          <div className="flex items-center justify-between">
            <h3 className="font-label-bold text-label-bold text-error uppercase tracking-wider flex items-center">
              <AlertTriangle className="w-[18px] h-[18px] mr-xs text-error fill-current opacity-20" />
              Critical Immediate Actions
            </h3>
            {criticalItems.length > 0 && (
              <span className="text-[10px] font-bold bg-error-container text-on-error-container px-2 py-0.5 rounded">{criticalItems.length} OVERDUE</span>
            )}
          </div>

          <div className="space-y-sm overflow-y-auto max-h-[280px] custom-scrollbar pr-1">
            {criticalItems.length === 0 && (
              <div className="text-center py-xl text-on-surface-variant font-body-sm text-body-sm flex flex-col items-center gap-sm">
                <Check className="w-8 h-8 text-secondary" />
                No critical items pending.
              </div>
            )}
            {criticalItems.map(item => (
              <div key={item.id} className="p-md bg-error-container/20 border-l-4 border-error rounded-r-lg shadow-sm">
                <div className="flex justify-between items-start mb-sm">
                  <div>
                    <span className="font-data-mono text-data-mono font-bold text-primary">{item.assetId}</span>
                    <h4 className="font-label-bold text-label-bold text-on-surface">{item.title}</h4>
                  </div>
                  <span className="px-2 py-1 bg-error text-white text-[10px] rounded font-bold">{item.severity}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-md">
                  <div>
                    <p className="text-[10px] text-on-surface-variant uppercase font-bold">Assigned Team</p>
                    <p className="font-body-sm text-body-sm font-semibold">{item.assignedTeam}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-on-surface-variant uppercase font-bold">Risk Level</p>
                    <p className="font-body-sm text-body-sm text-error font-semibold">{item.riskLevel}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleApprove(item.id)}
                    disabled={approvingId === item.id}
                    className="flex-1 py-1.5 bg-primary text-on-primary text-[11px] font-bold rounded-md hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {approvingId === item.id ? 'Approving...' : 'Approve Work Order'}
                  </button>
                  <button
                    onClick={() => handleReschedule(item.id)}
                    className="flex-1 py-1.5 bg-white border border-outline-variant text-on-surface-variant text-[11px] font-bold rounded-md hover:bg-surface-container-low transition-colors"
                  >
                    Reschedule
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Outlook Overview */}
        <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-md">
          <div className="bg-white border border-outline-variant rounded-xl p-md flex flex-col justify-between hover:border-primary transition-colors">
            <div>
              <p className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">7-Day Outlook</p>
              <h3 className="font-display-lg text-display-lg text-primary mt-sm">{summary?.sevenDayCount ?? '—'}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Pending operations</p>
            </div>
            <div className="mt-md h-12 w-full bg-surface-container-low rounded-lg relative overflow-hidden">
              <div className="absolute inset-0 flex items-end px-2 gap-1">
                {[40, 60, 90, 50, 30, 70, 45].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, background: i === 2 ? 'var(--color-primary)' : 'var(--color-secondary-fixed)' }} />
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border border-outline-variant rounded-xl p-md flex flex-col justify-between hover:border-primary transition-colors">
            <div>
              <p className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">30-Day Outlook</p>
              <h3 className="font-display-lg text-display-lg text-primary mt-sm">{summary?.thirtyDayCount ?? '—'}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Total scheduled tasks</p>
            </div>
            <div className="mt-md flex items-center justify-between">
              <div className="flex items-center -space-x-2">
                {[['T1','blue'],['T2','green'],['T3','amber']].map(([label, color]) => (
                  <div key={label} className={`w-8 h-8 rounded-full border-2 border-white bg-${color}-100 flex items-center justify-center text-[10px] font-bold text-${color}-800`}>{label}</div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-700">+4</div>
              </div>
              <p className="text-[10px] font-label-bold uppercase text-on-surface-variant font-bold">Active Teams</p>
            </div>
          </div>

          <div className="col-span-2 bg-primary-container text-on-primary rounded-xl p-md flex items-center justify-around shadow-md">
            {[
              { label: 'Maintenance Health', value: `${summary?.maintenanceHealth ?? '—'}%`, color: 'text-secondary-fixed' },
              { label: 'Mean Time to Repair', value: `${summary?.meanTimeToRepair ?? '—'} Hrs`, color: '' },
              { label: 'Safety Incident Free', value: `${summary?.safetyIncidentFreeDays ?? '—'} Days`, color: '' },
            ].map(({ label, value, color }, i) => (
              <React.Fragment key={label}>
                {i > 0 && <div className="w-px h-10 bg-white/10" />}
                <div className="text-center">
                  <p className="font-label-bold text-[10px] opacity-60 uppercase font-bold tracking-wider">{label}</p>
                  <p className={`font-headline-sm text-headline-sm mt-1 ${color}`}>{value}</p>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Schedule Table */}
      <div className="bg-white border border-outline-variant rounded-xl overflow-hidden flex flex-col shadow-sm">
        <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-low/30">
          <div className="flex items-center gap-lg">
            <h3 className="font-label-bold text-label-bold text-on-surface uppercase tracking-wider">Maintenance Schedule</h3>
            <div className="flex bg-white border border-outline-variant rounded-md p-0.5">
              {(['7-day', '30-day'] as ScheduleView[]).map(v => (
                <button
                  key={v}
                  onClick={() => { setView(v); setPage(1); }}
                  className={`px-md py-1 text-[11px] font-bold rounded transition-colors ${view === v ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
                >
                  {v === '7-day' ? '7-Day' : '30-Day'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-md">
            {['On Track', 'Warning', 'Critical'].map((label, i) => (
              <div key={label} className="flex items-center text-[11px] font-bold text-on-surface-variant uppercase">
                <span className={`w-3 h-3 rounded-full mr-2 ${i === 0 ? 'bg-secondary' : i === 1 ? 'bg-tertiary-fixed-dim' : 'bg-error animate-pulse'}`}></span>
                {label}
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container-low/50 font-body-sm text-body-sm text-on-surface-variant sticky top-0 border-b border-outline-variant">
                {['Asset ID', 'Maintenance Task', 'Priority', 'Date', 'Assigned Team', 'Status', ''].map(h => (
                  <th key={h} className={`px-lg py-sm font-label-bold text-label-bold ${h === '' ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body-sm text-body-sm">
              {loading ? (
                <tr><td colSpan={7} className="px-lg py-xl text-center text-on-surface-variant">Loading schedule...</td></tr>
              ) : tasks.map(row => (
                <tr key={row.id} className="hover:bg-primary-fixed/30 transition-colors group cursor-pointer">
                  <td className="px-lg py-4 font-data-mono font-bold text-primary">{row.assetId}</td>
                  <td className={`px-lg py-4 ${row.priority === 'CRITICAL' ? 'text-error font-medium' : ''}`}>{row.task}</td>
                  <td className="px-lg py-4">
                    <span className={`px-sm py-1 rounded-full text-[10px] font-bold ${PRIORITY_STYLES[row.priority] ?? PRIORITY_STYLES.LOW}`}>{row.priority}</span>
                  </td>
                  <td className="px-lg py-4 whitespace-nowrap">{row.date}</td>
                  <td className="px-lg py-4">{row.team}</td>
                  <td className="px-lg py-4">
                    <span className="flex items-center font-medium">
                      <span className={`w-2.5 h-2.5 rounded-full mr-2 ${STATUS_DOT[row.status] ?? 'bg-outline-variant'}`}></span>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-lg py-4 text-right">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex justify-end gap-sm">
                      <button className="p-1.5 hover:bg-white rounded-md text-primary border border-transparent hover:border-outline-variant shadow-sm transition-all"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 hover:bg-white rounded-md text-primary border border-transparent hover:border-outline-variant shadow-sm transition-all"><Edit2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-md bg-surface-container-low/30 border-t border-outline-variant flex justify-between items-center">
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Showing {tasks.length > 0 ? (page - 1) * PAGE_SIZE + 1 : 0}–{Math.min(page * PAGE_SIZE, totalTasks)} of {totalTasks} activities
          </span>
          <div className="flex gap-xs">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant bg-white disabled:opacity-50">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 flex items-center justify-center rounded border font-bold text-sm ${page === p ? 'border-primary bg-primary text-on-primary' : 'border-outline-variant bg-white text-on-surface-variant hover:text-primary'}`}>{p}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant bg-white disabled:opacity-50">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* FAB */}
      <button className="fixed bottom-xl right-xl w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center group hover:scale-105 transition-transform z-50">
        <ListPlus className="w-6 h-6" />
        <span className="absolute right-full mr-4 bg-primary-container text-white px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">Schedule Task</span>
      </button>
    </div>
  );
}
