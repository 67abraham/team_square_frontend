// ─────────────────────────────────────────────────────────────────────────────
// PetroGuard AI — Central API Client
// All endpoints are dead/mock stubs returning realistic data.
// Replace BASE_URL and remove mock interceptors when the real backend is ready.
// ─────────────────────────────────────────────────────────────────────────────

export const BASE_URL = import.meta.env.VITE_API_URL ?? 'https://api.petroguard.ai/v1';

// ── Types ────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  sector: string;
  avatarUrl?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface DashboardSummary {
  totalAssets: number;
  healthy: number;
  warning: number;
  critical: number;
  avgHealthScore: number;
  newThisMonth: number;
  lastScanAgo: string;
  topRiskFactor: string;
  topRiskPercent: number;
  fatigueIndex: string;
  activeAnomalies: number;
}

export interface Asset {
  id: string;
  type: string;
  healthScore: number;
  status: 'CRITICAL' | 'HIGH RISK' | 'MEDIUM' | 'LOW' | 'HEALTHY';
  threatType: string;
  location: string;
  installationDate: string;
  operationalAge: number;
  lastInspection: string;
  corrosionImpact: number;
  thicknessLoss: number;
  designLife: number;
  healthTrend: { month: string; score: number }[];
  srbRisk: number;
  cathodicEfficiency: number;
  anodeDepletion: number;
  aiRecommendation: string;
}

export interface RiskSummary {
  portfolioScore: number;
  assetsAnalyzed: number;
  sectorsAnalyzed: number;
  assetsExceedingCorrosion: number;
  urgentInspections: number;
  aiInsight: string;
  distribution: { low: number; medium: number; high: number; critical: number };
}

export interface RiskAsset {
  rank: number;
  id: string;
  type: string;
  healthScore: number;
  riskLevel: 'Critical' | 'High' | 'Medium' | 'Low';
  recommendedAction: string;
}

export interface MaintenanceSummary {
  sevenDayCount: number;
  thirtyDayCount: number;
  maintenanceHealth: number;
  meanTimeToRepair: number;
  safetyIncidentFreeDays: number;
}

export interface MaintenanceCriticalItem {
  id: string;
  assetId: string;
  title: string;
  assignedTeam: string;
  riskLevel: string;
  severity: 'CRITICAL' | 'HIGH';
}

export interface MaintenanceTask {
  id: string;
  assetId: string;
  task: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  date: string;
  team: string;
  status: 'In Progress' | 'Scheduled' | 'Delayed' | 'Awaiting Approval' | 'Completed';
}

export interface UploadedFile {
  id: string;
  fileName: string;
  type: string;
  status: 'Processed' | 'Review Required' | 'Processing' | 'Failed';
  date: string;
  progress?: number;
}

export interface Report {
  id: string;
  name: string;
  type: string;
  generatedDate: string;
  createdBy: string;
  createdByInitials: string;
  status: 'READY' | 'EXPIRED' | 'GENERATING';
  icon: 'file' | 'shield' | 'package' | 'activity';
}

export interface ReportSummary {
  healthIndex: number;
  activeAssets: number;
  trend: string;
  primaryRiskVector: string;
  primaryRiskSeverity: string;
  mechanicalStress: number;
  thermalLoad: number;
  sparkline: number[];
}

// ── Mock delay helper ─────────────────────────────────────────────────────────

function delay(ms = 600): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export async function apiLogin(email: string, password: string): Promise<AuthResponse> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/auth/login`, { method: 'POST', body: JSON.stringify({ email, password }) })
  if (!email || !password) throw new Error('Email and password are required.');
  if (password.length < 6) throw new Error('Invalid credentials.');
  return {
    token: 'mock-jwt-token-' + Date.now(),
    user: {
      id: '1',
      name: 'Chief Engineer',
      email,
      role: 'Chief Engineer',
      sector: 'Delta Sector',
      avatarUrl: 'https://ui-avatars.com/api/?name=Chief+Engineer&background=0d1c32&color=6ffbbe&bold=true',
    },
  };
}

export async function apiRegister(payload: {
  fullName: string;
  company: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/auth/register`, { method: 'POST', body: JSON.stringify(payload) })
  if (!payload.fullName || !payload.email || !payload.password) throw new Error('All fields are required.');
  if (payload.password.length < 8) throw new Error('Password must be at least 8 characters.');
  return {
    token: 'mock-jwt-token-' + Date.now(),
    user: {
      id: '2',
      name: payload.fullName,
      email: payload.email,
      role: 'Engineer',
      sector: payload.company,
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(payload.fullName)}&background=0d1c32&color=6ffbbe&bold=true`,
    },
  };
}

// ── Dashboard ─────────────────────────────────────────────────────────────────

export async function apiGetDashboardSummary(): Promise<DashboardSummary> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/dashboard/summary`)
  return {
    totalAssets: 1245,
    healthy: 920,
    warning: 245,
    critical: 80,
    avgHealthScore: 71,
    newThisMonth: 12,
    lastScanAgo: '14 minutes ago',
    topRiskFactor: 'Corrosion',
    topRiskPercent: 63,
    fatigueIndex: 'Moderate',
    activeAnomalies: 12,
  };
}

export async function apiGetCriticalAssets(limit = 5): Promise<Asset[]> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/assets?status=critical&limit=${limit}`)
  const assets: Asset[] = [
    { id: 'P-145', type: 'Pipeline', healthScore: 28, status: 'CRITICAL', threatType: 'Wall Thinning', location: 'Gulf - Sector 4B', installationDate: '12 May 2006', operationalAge: 18, lastInspection: '04 Jan 2024', corrosionImpact: 22, thicknessLoss: 7.8, designLife: 25, healthTrend: [], srbRisk: 88, cathodicEfficiency: 12, anodeDepletion: 94, aiRecommendation: 'Immediate inspection and repair. Predictive models indicate high probability of containment failure within 21 days.' },
    { id: 'MP-07', type: 'Pump', healthScore: 42, status: 'HIGH RISK', threatType: 'Vibration Anomaly', location: 'Platform A', installationDate: '01 Mar 2010', operationalAge: 14, lastInspection: '10 Oct 2023', corrosionImpact: 10, thicknessLoss: 2.1, designLife: 20, healthTrend: [], srbRisk: 40, cathodicEfficiency: 55, anodeDepletion: 60, aiRecommendation: 'Schedule vibration analysis and bearing inspection within 7 days.' },
    { id: 'V-201', type: 'Pressure Vessel', healthScore: 45, status: 'HIGH RISK', threatType: 'Thermal Stress', location: 'Platform B', installationDate: '15 Jun 2009', operationalAge: 15, lastInspection: '22 Sep 2023', corrosionImpact: 14, thicknessLoss: 3.2, designLife: 25, healthTrend: [], srbRisk: 30, cathodicEfficiency: 70, anodeDepletion: 45, aiRecommendation: 'Reduce operating temperature and schedule thermal inspection.' },
    { id: 'C-88', type: 'Compressor', healthScore: 48, status: 'HIGH RISK', threatType: 'Lubrication Leak', location: 'Sector 7', installationDate: '05 Nov 2012', operationalAge: 12, lastInspection: '30 Aug 2023', corrosionImpact: 8, thicknessLoss: 1.5, designLife: 20, healthTrend: [], srbRisk: 20, cathodicEfficiency: 80, anodeDepletion: 30, aiRecommendation: 'Replace oil seals and perform lubrication system flush immediately.' },
    { id: 'P-192', type: 'Pipeline', healthScore: 52, status: 'HIGH RISK', threatType: 'Coating Degradation', location: 'Sector 2', installationDate: '20 Jan 2008', operationalAge: 16, lastInspection: '12 Jul 2023', corrosionImpact: 17, thicknessLoss: 4.2, designLife: 25, healthTrend: [], srbRisk: 55, cathodicEfficiency: 40, anodeDepletion: 70, aiRecommendation: 'Recoat pipeline section and apply sacrificial anodes within 30 days.' },
  ];
  return assets.slice(0, limit);
}

// ── Asset Detail ──────────────────────────────────────────────────────────────

export async function apiGetAssetById(id: string): Promise<Asset> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/assets/${id}`)
  const allAssets = await apiGetCriticalAssets(10);
  const found = allAssets.find(a => a.id === id);
  if (found) {
    found.healthTrend = [
      { month: 'SEP', score: 70 }, { month: 'OCT', score: 62 }, { month: 'NOV', score: 55 },
      { month: 'DEC', score: 45 }, { month: 'JAN', score: 36 }, { month: 'FEB', score: 28 },
    ];
    return found;
  }
  // Generic fallback for unknown IDs
  return {
    id, type: 'Unknown Asset', healthScore: 60, status: 'MEDIUM', threatType: 'Unknown',
    location: 'Unknown', installationDate: '01 Jan 2015', operationalAge: 9,
    lastInspection: '01 Jan 2024', corrosionImpact: 15, thicknessLoss: 3.0, designLife: 20,
    healthTrend: [
      { month: 'SEP', score: 80 }, { month: 'OCT', score: 75 }, { month: 'NOV', score: 72 },
      { month: 'DEC', score: 68 }, { month: 'JAN', score: 64 }, { month: 'FEB', score: 60 },
    ],
    srbRisk: 30, cathodicEfficiency: 65, anodeDepletion: 40,
    aiRecommendation: 'Routine inspection recommended. Asset is within acceptable operational parameters.',
  };
}

// ── Risk Assessment ───────────────────────────────────────────────────────────

export async function apiGetRiskSummary(): Promise<RiskSummary> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/risk/summary`)
  return {
    portfolioScore: 71,
    assetsAnalyzed: 1420,
    sectorsAnalyzed: 42,
    assetsExceedingCorrosion: 18,
    urgentInspections: 7,
    aiInsight: 'Anomalies detected in Sector 4 gas-lift system may indicate structural fatigue. Recommend priority ultrasonic testing within 48 hours.',
    distribution: { low: 124, medium: 78, high: 31, critical: 15 },
  };
}

export async function apiGetRiskAssets(): Promise<RiskAsset[]> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/risk/assets`)
  return [
    { rank: 1, id: 'P-145', type: 'Pipeline', healthScore: 28, riskLevel: 'Critical', recommendedAction: 'Inspect Immediately' },
    { rank: 2, id: 'T-902', type: 'Storage Tank', healthScore: 34, riskLevel: 'High', recommendedAction: 'Schedule Maintenance' },
    { rank: 3, id: 'V-551', type: 'Control Valve', healthScore: 41, riskLevel: 'High', recommendedAction: 'Validate Sensor Data' },
    { rank: 4, id: 'C-882', type: 'Compressor', healthScore: 59, riskLevel: 'Medium', recommendedAction: 'Routine Inspection' },
  ];
}

// ── Maintenance ───────────────────────────────────────────────────────────────

export async function apiGetMaintenanceSummary(): Promise<MaintenanceSummary> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/maintenance/summary`)
  return {
    sevenDayCount: 24,
    thirtyDayCount: 118,
    maintenanceHealth: 94.2,
    meanTimeToRepair: 4.8,
    safetyIncidentFreeDays: 312,
  };
}

export async function apiGetCriticalMaintenanceItems(): Promise<MaintenanceCriticalItem[]> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/maintenance/critical`)
  return [
    { id: 'WO-001', assetId: 'P-145', title: 'Main Injection Pump Vibration', assignedTeam: 'Rapid Response A', riskLevel: 'Catastrophic', severity: 'CRITICAL' },
    { id: 'WO-002', assetId: 'MP-07', title: 'Pressure Relief Valve Fault', assignedTeam: 'Specialized Maintenance', riskLevel: 'High Hazard', severity: 'CRITICAL' },
  ];
}

export async function apiGetMaintenanceSchedule(page = 1, _view: '7-day' | '30-day' = '7-day'): Promise<{ tasks: MaintenanceTask[]; total: number }> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/maintenance/schedule?page=${page}&view=${_view}`)
  const tasks: MaintenanceTask[] = [
    { id: 'TRB-442', assetId: 'TRB-442', task: 'Turbine Blade Inspection (Level 2)', priority: 'MEDIUM', date: 'Oct 24, 2023', team: 'Team Sigma', status: 'In Progress' },
    { id: 'VAL-109', assetId: 'VAL-109', task: 'Routine Seal Replacement', priority: 'LOW', date: 'Oct 25, 2023', team: 'External Contractor B', status: 'Scheduled' },
    { id: 'P-145-VC', assetId: 'P-145', task: 'Vibration Sensor Calibration', priority: 'CRITICAL', date: 'Oct 24, 2023', team: 'Rapid Response A', status: 'Delayed' },
    { id: 'TNK-90', assetId: 'TNK-90', task: 'Corrosion Scan (Annual)', priority: 'MEDIUM', date: 'Oct 28, 2023', team: 'Corrosion Specialist', status: 'Scheduled' },
    { id: 'MP-07-VA', assetId: 'MP-07', task: 'Valve Actuator Diagnostics', priority: 'CRITICAL', date: 'Oct 24, 2023', team: 'Specialized Maint.', status: 'Awaiting Approval' },
  ];
  return { tasks, total: 118 };
}

export async function apiApproveWorkOrder(id: string): Promise<{ success: boolean }> {
  await delay(800);
  // DEAD API — replace with: return fetch(`${BASE_URL}/maintenance/${id}/approve`, { method: 'PATCH' })
  console.log('Approving work order:', id);
  return { success: true };
}

export async function apiRescheduleWorkOrder(id: string): Promise<{ success: boolean }> {
  await delay(800);
  // DEAD API — replace with: return fetch(`${BASE_URL}/maintenance/${id}/reschedule`, { method: 'PATCH' })
  console.log('Rescheduling work order:', id);
  return { success: true };
}

// ── Asset Registry / Uploads ──────────────────────────────────────────────────

export async function apiGetUploadedFiles(): Promise<UploadedFile[]> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/assets/uploads`)
  return [
    { id: '1', fileName: 'pipeline_S_branch_024.csv', type: 'Pipeline Integrity', status: 'Processed', date: '24 Oct 2023' },
    { id: '2', fileName: 'pump_SCADA_raw_X7.xlsx', type: 'Pump SCADA', status: 'Review Required', date: '23 Oct 2023' },
  ];
}

export async function apiUploadFile(file: File): Promise<UploadedFile> {
  await delay(1200);
  // DEAD API — replace with: FormData upload to POST `${BASE_URL}/assets/uploads`
  return {
    id: String(Date.now()),
    fileName: file.name,
    type: 'Pipeline Integrity',
    status: 'Processing',
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    progress: 0,
  };
}

// ── Reports ───────────────────────────────────────────────────────────────────

export async function apiGetReportSummary(): Promise<ReportSummary> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/reports/summary`)
  return {
    healthIndex: 71,
    activeAssets: 1245,
    trend: '+2.4%',
    primaryRiskVector: 'Corrosion',
    primaryRiskSeverity: 'High Severity (8.4/10)',
    mechanicalStress: 24,
    thermalLoad: 12,
    sparkline: [40, 55, 45, 65, 60, 71, 68, 71],
  };
}

export async function apiGetReports(): Promise<Report[]> {
  await delay();
  // DEAD API — replace with: return fetch(`${BASE_URL}/reports`)
  return [
    { id: 'RPT-001', name: 'Q3 Portfolio Health Assessment', type: 'Strategic Analysis', generatedDate: 'Oct 24, 2023', createdBy: 'Alex Thorne', createdByInitials: 'AT', status: 'READY', icon: 'file' },
    { id: 'RPT-002', name: 'Corrosion Risk Delta - Oct 23', type: 'Risk Monitoring', generatedDate: 'Oct 23, 2023', createdBy: 'System Agent', createdByInitials: 'AI', status: 'READY', icon: 'shield' },
    { id: 'RPT-003', name: 'Asset Maintenance Schedule v2', type: 'Operational Plan', generatedDate: 'Oct 21, 2023', createdBy: 'Sarah Danvers', createdByInitials: 'SD', status: 'EXPIRED', icon: 'package' },
  ];
}

export async function apiGenerateReport(): Promise<Report> {
  await delay(2000);
  // DEAD API — replace with: return fetch(`${BASE_URL}/reports/generate`, { method: 'POST' })
  return {
    id: 'RPT-' + Date.now(),
    name: 'Executive Report - ' + new Date().toLocaleDateString(),
    type: 'Executive Summary',
    generatedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    createdBy: 'System Agent',
    createdByInitials: 'AI',
    status: 'READY',
    icon: 'activity',
  };
}

export async function apiDownloadReport(id: string): Promise<void> {
  await delay(500);
  // DEAD API — replace with: window.open(`${BASE_URL}/reports/${id}/download`)
  console.log('Downloading report:', id);
  alert(`Download initiated for report ${id}. Connect to real backend to enable downloads.`);
}

// ── Work Orders ───────────────────────────────────────────────────────────────

export async function apiExecuteWorkOrder(assetId: string): Promise<{ workOrderId: string }> {
  await delay(1000);
  // DEAD API — replace with: return fetch(`${BASE_URL}/maintenance/work-orders`, { method: 'POST', body: JSON.stringify({ assetId }) })
  return { workOrderId: 'WO-' + Date.now() };
}
