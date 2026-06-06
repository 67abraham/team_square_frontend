import React, { useEffect, useState } from 'react';
import { ChevronRight, Download, Edit2, TrendingDown, Bot, Wrench, Info, AlertCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { apiGetAssetById, apiExecuteWorkOrder, type Asset } from '../lib/api';

function HealthGauge({ score }: { score: number }) {
  const pct = score / 100;
  const circumference = 2 * Math.PI * 88;
  const offset = circumference - pct * circumference;
  const color = score < 40 ? '#ba1a1a' : score < 70 ? '#b87500' : '#006c49';
  const label = score < 40 ? 'Critical' : score < 70 ? 'High Risk' : 'Healthy';

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
        <circle className="text-surface-container-highest" cx="100" cy="100" fill="transparent" r="88" stroke="currentColor" strokeWidth="12" />
        <circle cx="100" cy="100" fill="transparent" r="88" stroke={color} strokeDasharray={circumference} strokeDashoffset={offset} strokeWidth="12" strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease' }} />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-display-lg text-display-lg" style={{ color }}>{score}</span>
        <span className="font-label-bold text-label-bold px-sm py-xs rounded-full uppercase mt-1 text-[10px]" style={{ background: `${color}1A`, color }}>{label}</span>
      </div>
    </div>
  );
}

export default function AssetDetail() {
  const { id } = useParams<{ id: string }>();
  const [asset, setAsset] = useState<Asset | null>(null);
  const [loading, setLoading] = useState(true);
  const [executing, setExecuting] = useState(false);
  const [workOrderId, setWorkOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    apiGetAssetById(id).then(setAsset).finally(() => setLoading(false));
  }, [id]);

  async function handleExecuteWorkOrder() {
    if (!asset) return;
    setExecuting(true);
    try {
      const { workOrderId: wid } = await apiExecuteWorkOrder(asset.id);
      setWorkOrderId(wid);
    } finally {
      setExecuting(false);
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!asset) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-md text-on-surface-variant">
      <AlertCircle className="w-12 h-12" />
      <p className="font-headline-sm text-headline-sm">Asset not found.</p>
      <Link to="/app/registry" className="text-primary hover:underline font-label-bold">Back to Registry</Link>
    </div>
  );

  const trendColor = asset.healthScore < 40 ? '#ba1a1a' : asset.healthScore < 70 ? '#b87500' : '#006c49';

  // Build SVG path from health trend
  const trend = asset.healthTrend;
  let svgPath = '';
  if (trend.length > 1) {
    const maxScore = Math.max(...trend.map(t => t.score));
    const pts = trend.map((t, i) => {
      const x = (i / (trend.length - 1)) * 1000;
      const y = 400 - (t.score / maxScore) * 360;
      return `${x},${y}`;
    });
    svgPath = `M${pts.join(' L')}`;
  }

  return (
    <div className="space-y-lg fade-in-section">
      {/* Breadcrumbs & Actions */}
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-xs text-on-surface-variant font-label-bold text-label-bold mb-xs">
            <Link to="/app/registry" className="hover:underline">ASSET REGISTRY</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-primary">{asset.id}</span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface">{asset.type} {asset.id} ({asset.location})</h2>
        </div>
        <div className="flex gap-sm">
          <button className="flex items-center px-md py-sm border border-outline font-label-bold text-label-bold rounded-lg hover:bg-surface-container-low transition-colors">
            <Download className="w-[18px] h-[18px] mr-xs" /> EXPORT DATA
          </button>
          <button className="flex items-center px-md py-sm bg-primary text-on-primary font-label-bold text-label-bold rounded-lg hover:opacity-90 transition-opacity">
            <Edit2 className="w-[18px] h-[18px] mr-xs" /> EDIT ASSET
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Health Gauge + Metadata */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-lg">
          <div className="bg-white border border-outline-variant p-md rounded-xl flex flex-col items-center text-center">
            <span className="font-label-bold text-label-bold text-on-surface-variant mb-sm uppercase">Current Health Score</span>
            <HealthGauge score={asset.healthScore} />
          </div>

          <div className="bg-white border border-outline-variant p-md rounded-xl space-y-md">
            <h3 className="font-label-bold text-label-bold text-on-surface-variant">ASSET METADATA</h3>
            <div className="space-y-sm">
              {[
                { label: 'Installation Date', value: asset.installationDate },
                { label: 'Operational Age', value: `${asset.operationalAge} Years` },
                { label: 'Last Inspection', value: asset.lastInspection },
                { label: 'Location', value: asset.location },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between py-xs border-b border-outline-variant last:border-0">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">{label}</span>
                  <span className="font-data-mono text-data-mono">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Health Trend Chart */}
        <div className="col-span-12 lg:col-span-8 bg-white border border-outline-variant p-lg rounded-xl flex flex-col">
          <div className="flex justify-between items-center mb-lg">
            <h3 className="font-label-bold text-label-bold text-on-surface-variant">HEALTH SCORE TREND (6 MONTHS)</h3>
            <div className="flex gap-sm">
              <span className="flex items-center gap-xs font-label-bold text-label-bold text-on-surface-variant">
                <span className="w-3 h-3 rounded-full" style={{ background: trendColor }} /> Score
              </span>
            </div>
          </div>
          <div className="flex-1 relative min-h-[300px]">
            <div className="absolute inset-0 flex items-end justify-between px-md">
              <div className="w-full h-full border-b border-outline flex flex-col justify-end relative">
                {trend.length > 1 && (
                  <svg className="w-full h-[80%] absolute bottom-0 drop-shadow-lg" viewBox="0 0 1000 400" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={trendColor} stopOpacity="0.15" />
                        <stop offset="100%" stopColor={trendColor} stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d={svgPath} fill="none" stroke={trendColor} strokeLinecap="round" strokeWidth="4" />
                    {trend.map((t, i) => {
                      const maxScore = Math.max(...trend.map(p => p.score));
                      const x = (i / (trend.length - 1)) * 1000;
                      const y = 400 - (t.score / maxScore) * 360;
                      return <circle key={i} cx={x} cy={y} fill={trendColor} r="6" />;
                    })}
                  </svg>
                )}
                <div className="flex justify-between mt-auto mb-[-24px] text-on-surface-variant font-body-sm text-body-sm z-10 w-full px-2">
                  {trend.map(t => <span key={t.month}>{t.month}</span>)}
                </div>
              </div>
            </div>
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 py-[40px]">
              <div className="border-b border-outline-variant w-full h-0" />
              <div className="border-b border-outline-variant w-full h-0" />
              <div className="border-b border-outline-variant w-full h-0" />
            </div>
          </div>
          <div className="mt-xl p-md bg-error-container/20 border border-error/10 rounded-lg flex items-center gap-md">
            <TrendingDown className="w-6 h-6 text-error shrink-0" />
            <p className="font-body-md text-body-md text-on-error-container">
              Health has declined over the last 90 days due to accelerating external corrosion patterns.
            </p>
          </div>
        </div>

        {/* Sub-metrics */}
        <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-lg">
          {[
            { label: 'Corrosion Impact', value: asset.corrosionImpact, unit: '%', warn: asset.corrosionImpact > 15 },
            { label: 'Thickness Loss', value: asset.thicknessLoss, unit: 'mm', warn: asset.thicknessLoss > 5, note: `Threshold: 5.0mm` },
            { label: 'Asset Age', value: asset.operationalAge, unit: 'yrs', note: `Design Life: ${asset.designLife} Years` },
          ].map(({ label, value, unit, warn, note }) => (
            <div key={label} className="bg-white border border-outline-variant p-lg rounded-xl">
              <span className="font-label-bold text-label-bold text-on-surface-variant block mb-md uppercase tracking-wider">{label}</span>
              <div className="flex items-baseline gap-xs">
                <span className="font-display-lg text-display-lg text-on-surface">{value}</span>
                <span className="font-headline-sm text-headline-sm text-on-surface-variant">{unit}</span>
              </div>
              {warn !== undefined && (
                <div className="w-full bg-surface-container-highest h-1 rounded-full mt-md">
                  <div className={`${warn ? 'bg-error animate-pulse' : 'bg-secondary'} h-full rounded-full`} style={{ width: `${Math.min(value * 4, 100)}%` }} />
                </div>
              )}
              {note && <p className={`font-body-sm text-body-sm mt-md ${warn ? 'text-error font-medium' : 'text-on-surface-variant'}`}>{note}</p>}
            </div>
          ))}
        </div>

        {/* AI Recommendation */}
        <div className="col-span-12 lg:col-span-4">
          <div className="bg-primary-container text-on-primary p-lg rounded-xl h-full flex flex-col justify-between border border-primary">
            <div className="space-y-md">
              <div className="flex items-center gap-sm">
                <Bot className="w-6 h-6 text-secondary-fixed" />
                <h3 className="font-label-bold text-label-bold text-secondary-fixed uppercase tracking-widest">AI RECOMMENDATION</h3>
              </div>
              <h4 className="font-headline-sm text-headline-sm">Immediate inspection and repair</h4>
              <p className="font-body-md text-body-md text-on-primary-container">{asset.aiRecommendation}</p>
              {workOrderId && (
                <div className="p-sm bg-secondary-fixed/20 rounded-lg text-secondary-fixed font-label-bold text-[10px]">
                  ✓ Work Order {workOrderId} created
                </div>
              )}
            </div>
            <div className="mt-xl space-y-sm">
              <button
                onClick={handleExecuteWorkOrder}
                disabled={executing || !!workOrderId}
                className="w-full py-md bg-secondary-fixed text-on-secondary-fixed font-label-bold text-label-bold rounded-lg hover:opacity-90 transition-opacity flex justify-center items-center gap-sm disabled:opacity-60"
              >
                <Wrench className="w-[18px] h-[18px]" />
                {executing ? 'PROCESSING...' : workOrderId ? 'WORK ORDER CREATED' : 'EXECUTE WORK ORDER'}
              </button>
              <button className="w-full py-md border border-on-primary-container text-on-primary font-label-bold text-label-bold rounded-lg hover:bg-white/5 transition-colors">
                IGNORE ALERT (REQUIRES AUTH)
              </button>
            </div>
          </div>
        </div>

        {/* Material Degradation */}
        <div className="col-span-12 bg-white border border-outline-variant rounded-xl overflow-hidden flex flex-col lg:flex-row shadow-sm">
          <div className="lg:w-1/2 h-[400px] relative bg-surface-container-highest">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ8KFCZV7UMTlvDu-UrX-NhRhK8-vngcRBmEOZ28SgkvHXs9VLnonVba7FWqzXYg3AoechlGyzzzH4SRLuTGn_ifXWVTWw3YSiXEh5EVFo-cI_HzL1lyQAWwSfx-qJ05NjhZ98B2TuKw50BlZduU_ASOuDpVoT8jCQX83f8hQlgs_B3ykKksNj_r8kK8s0IIFodSqxgRy3EZ6PToPriWpeomXL2HUiEFSg-7Ot0F3h7eyjMbJqE9hebm5dmjlwEsPktjFfD3EgCFk"
              alt="Pipeline Analysis"
              className="w-full h-full object-cover mix-blend-multiply opacity-80"
            />
            <div className="absolute top-lg left-lg bg-primary/90 text-on-primary px-md py-sm rounded-lg backdrop-blur-sm shadow-md">
              <span className="font-label-bold text-label-bold">SENSOR FEED: CAM-04</span>
            </div>
            <div className="absolute top-1/2 left-1/3 w-8 h-8 border-2 border-error rounded-full animate-ping" />
            <div className="absolute top-1/2 left-1/3 w-8 h-8 border-2 border-error rounded-full flex items-center justify-center z-10">
              <div className="w-2 h-2 bg-error rounded-full" />
            </div>
            <div className="absolute top-2/3 left-1/2 w-8 h-8 border-2 border-error rounded-full animate-ping" />
            <div className="absolute top-2/3 left-1/2 w-8 h-8 border-2 border-error rounded-full flex items-center justify-center z-10">
              <div className="w-2 h-2 bg-error rounded-full" />
            </div>
          </div>
          <div className="lg:w-1/2 p-lg space-y-lg flex flex-col justify-center">
            <h3 className="font-headline-sm text-headline-sm">Material Degradation Analysis</h3>
            <div className="space-y-md">
              {[
                { label: 'Sulphate-Reducing Bacteria (SRB) Risk', value: asset.srbRisk, level: asset.srbRisk > 70 ? 'HIGH' : 'MEDIUM', color: asset.srbRisk > 70 ? '#ba1a1a' : '#b87500' },
                { label: 'Cathodic Protection System Efficiency', value: asset.cathodicEfficiency, level: `${asset.cathodicEfficiency}%`, color: asset.cathodicEfficiency < 30 ? '#ba1a1a' : '#006c49' },
                { label: 'Anode Depletion Level', value: asset.anodeDepletion, level: asset.anodeDepletion > 80 ? 'CRITICAL' : `${asset.anodeDepletion}%`, color: asset.anodeDepletion > 80 ? '#ba1a1a' : '#b87500' },
              ].map(({ label, value, level, color }) => (
                <div key={label}>
                  <div className="flex justify-between mb-xs">
                    <span className="font-body-md text-body-md">{label}</span>
                    <span className="font-data-mono text-data-mono font-medium" style={{ color }}>{level}</span>
                  </div>
                  <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${value}%`, background: color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-lg border-t border-outline-variant flex items-start gap-md">
              <Info className="w-5 h-5 text-on-surface-variant flex-shrink-0" />
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                The cathodic protection system for this sector is failing to meet the required potential of -850mV. Accelerated galvanic corrosion is the primary driver of current degradation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
