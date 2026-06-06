import React, { useState, useEffect, useRef } from 'react';
import { CloudUpload, History, Activity, Info, Check, RefreshCw, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { apiGetUploadedFiles, apiUploadFile, type UploadedFile } from '../lib/api';

const PIPELINE_STEPS = [
  { label: 'Dataset Validated', desc: 'Rows verified for schema compliance.' },
  { label: 'Asset Type Identified', desc: 'Matched to known asset classification.' },
  { label: 'Integrity Metrics Calculated', desc: 'Correlating wall thickness loss with pressure data.' },
  { label: 'Risk Assessment Generated', desc: 'Awaiting metric calculation completion.' },
  { label: 'Maintenance Recommendations Generated', desc: 'Predictive scheduling based on risk score.' },
];

function statusPill(status: UploadedFile['status']) {
  switch (status) {
    case 'Processed': return <span className="inline-flex items-center px-sm py-xs bg-[#10B9811A] text-[#10B981] font-label-bold text-body-sm rounded-full"><span className="w-1.5 h-1.5 rounded-full bg-[#10B981] mr-1.5" />Processed</span>;
    case 'Review Required': return <span className="inline-flex items-center px-sm py-xs bg-[#F59E0B1A] text-[#F59E0B] font-label-bold text-body-sm rounded-full"><span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mr-1.5" />Review Required</span>;
    case 'Processing': return <span className="inline-flex items-center px-sm py-xs bg-[#3B82F61A] text-[#3B82F6] font-label-bold text-body-sm rounded-full"><span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mr-1.5 animate-pulse" />Processing</span>;
    default: return <span className="inline-flex items-center px-sm py-xs bg-error/10 text-error font-label-bold text-body-sm rounded-full"><span className="w-1.5 h-1.5 rounded-full bg-error mr-1.5" />Failed</span>;
  }
}

export default function AssetRegistry() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploads, setUploads] = useState<UploadedFile[]>([]);
  const [loadingFiles, setLoadingFiles] = useState(true);
  const [activeFile, setActiveFile] = useState<UploadedFile | null>(null);
  const [pipelineStep, setPipelineStep] = useState(-1);
  const [pipelineProgress, setPipelineProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    apiGetUploadedFiles().then(files => { setUploads(files); setLoadingFiles(false); });
  }, []);

  async function handleFile(file: File) {
    if (!file) return;
    setUploading(true);
    setActiveFile(null);
    setPipelineStep(-1);
    setPipelineProgress(0);

    try {
      const uploaded = await apiUploadFile(file);
      setUploads(prev => [uploaded, ...prev]);
      setActiveFile(uploaded);
      simulatePipeline(uploaded);
    } catch {
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }

  function simulatePipeline(file: UploadedFile) {
    let step = 0;
    let progress = 0;
    const stepDuration = 2200;

    const interval = setInterval(() => {
      progress += 100 / (PIPELINE_STEPS.length * (stepDuration / 100));
      setPipelineProgress(Math.min(Math.round(progress), 100));

      if (progress >= (step + 1) * (100 / PIPELINE_STEPS.length)) {
        step++;
        setPipelineStep(step - 1);
        if (step >= PIPELINE_STEPS.length) {
          clearInterval(interval);
          setPipelineProgress(100);
          setUploads(prev => prev.map(u => u.id === file.id ? { ...u, status: 'Processed' } : u));
        }
      }
    }, 100);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleBrowse() { fileInputRef.current?.click(); }
  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  }

  const isProcessing = activeFile && pipelineProgress < 100;

  return (
    <div className="space-y-lg fade-in-section">
      <div className="mb-sm">
        <h2 className="font-headline-md text-headline-md text-on-background">Dataset Upload & Intelligence</h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">Integrate industrial telemetry data for real-time asset health monitoring and predictive risk mitigation.</p>
      </div>

      <div className="grid grid-cols-12 gap-lg">
        {/* Left: Upload + File List */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-lg">
          {/* Drop Zone */}
          <div
            className={cn(
              "bg-white border p-xl rounded-xl flex flex-col items-center justify-center text-center group cursor-pointer transition-all",
              isDragging ? "border-primary bg-surface-container-low" : "border-outline-variant hover:border-secondary"
            )}
            onDragEnter={e => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={e => { e.preventDefault(); setIsDragging(false); }}
            onDragOver={e => e.preventDefault()}
            onDrop={handleDrop}
            onClick={handleBrowse}
          >
            <input ref={fileInputRef} type="file" accept=".csv,.xlsx,.xls" className="hidden" onChange={handleFileInput} />
            <div className="w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center mb-lg group-hover:scale-110 transition-transform">
              <CloudUpload className="text-primary w-10 h-10 stroke-1" />
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-xs">Drop telemetry datasets here</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-lg">Select CSV or XLSX files from your terminal. Data is encrypted in transit.</p>
            <div className="flex flex-wrap justify-center gap-sm mb-lg">
              {['Pipeline Integrity', 'Pump SCADA', 'Compressor Monitoring'].map(tag => (
                <span key={tag} className="px-md py-xs bg-surface-container-high text-on-surface-variant font-label-bold text-label-bold rounded-lg border border-outline-variant">{tag}</span>
              ))}
            </div>
            <button
              type="button"
              disabled={uploading}
              className="bg-primary text-on-primary font-label-bold text-label-bold px-xl py-md rounded transition-opacity active:opacity-80 disabled:opacity-50"
              onClick={e => { e.stopPropagation(); handleBrowse(); }}
            >
              {uploading ? 'UPLOADING...' : 'BROWSE FILES'}
            </button>
          </div>

          {/* File Repository */}
          <div className="bg-white border border-outline-variant rounded-xl overflow-hidden">
            <div className="px-lg py-md border-b border-outline-variant flex justify-between items-center bg-surface-container-low/50">
              <h4 className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Asset Data Repository</h4>
              <History className="text-on-surface-variant w-5 h-5" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[500px]">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant">
                    {['File Name', 'Type', 'Status', 'Date'].map((h, i) => (
                      <th key={h} className={`px-lg py-sm font-label-bold text-body-sm text-on-surface-variant ${i === 3 ? 'text-right' : ''}`}>{h.toUpperCase()}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {loadingFiles ? (
                    <tr><td colSpan={4} className="px-lg py-md text-center text-on-surface-variant font-body-sm text-body-sm">Loading...</td></tr>
                  ) : uploads.length === 0 ? (
                    <tr><td colSpan={4} className="px-lg py-md text-center text-on-surface-variant font-body-sm text-body-sm">No files uploaded yet.</td></tr>
                  ) : uploads.map(f => (
                    <tr key={f.id} className="hover:bg-surface-container-low transition-colors cursor-pointer" onClick={() => setActiveFile(f)}>
                      <td className="px-lg py-md font-data-mono text-body-sm text-on-surface truncate max-w-[200px]">{f.fileName}</td>
                      <td className="px-lg py-md font-body-sm text-body-sm text-on-surface-variant">{f.type}</td>
                      <td className="px-lg py-md">{statusPill(f.status)}</td>
                      <td className="px-lg py-md text-right font-data-mono text-body-sm text-on-surface-variant">{f.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Analysis Sidebar */}
        <div className="col-span-12 lg:col-span-5">
          <div className="bg-white border border-outline-variant rounded-xl h-full flex flex-col">
            <div className="p-lg border-b border-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 bg-primary-container text-secondary-fixed rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface">Processing Analysis</h4>
                  <p className={cn("font-body-sm text-body-sm font-medium", isProcessing ? 'text-[#10B981] loader-dots' : 'text-on-surface-variant')}>
                    {isProcessing ? 'Active Stream' : activeFile ? 'Complete' : 'Idle'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display-lg text-headline-md text-primary">{pipelineProgress}%</p>
              </div>
            </div>

            <div className="flex-1 p-lg bg-surface-container-low/30">
              {!activeFile ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-xl">
                  <CloudUpload className="w-12 h-12 text-outline-variant mb-md" />
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Upload a file to start the analysis pipeline.</p>
                </div>
              ) : (
                <>
                  <div className="mb-lg p-md bg-primary-container text-on-primary rounded-lg flex gap-md">
                    <Info className="text-secondary-fixed w-5 h-5 shrink-0" />
                    <p className="font-body-sm text-body-sm leading-relaxed">
                      {isProcessing ? `Analyzing ${activeFile.fileName}...` : `Analysis complete for ${activeFile.fileName}.`}
                    </p>
                  </div>

                  <div className="relative pl-8 space-y-xl">
                    <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-outline-variant"></div>
                    {PIPELINE_STEPS.map((step, i) => {
                      const done = i <= pipelineStep;
                      const active = i === pipelineStep + 1 && isProcessing;
                      const pending = !done && !active;
                      return (
                        <div key={i} className={cn("relative", pending && "opacity-40")}>
                          <div className={cn(
                            "absolute -left-[27px] top-0 w-6 h-6 rounded-full flex items-center justify-center z-10 border-4 border-white",
                            done ? "bg-[#10B981] text-white" : active ? "bg-primary text-secondary-fixed progress-pulse" : "bg-white border-2 border-outline-variant"
                          )}>
                            {done ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : active ? <RefreshCw className="w-3.5 h-3.5" /> : null}
                          </div>
                          <div className="pl-md">
                            <p className={cn("font-label-bold text-body-md", done ? "text-on-surface" : active ? "text-primary" : "text-on-surface")}>{step.label}</p>
                            <p className="font-body-sm text-body-sm text-on-surface-variant">{step.desc}</p>
                            {active && (
                              <div className="mt-sm w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                                <div className="h-full bg-secondary-fixed-dim rounded-full" style={{ width: `${(pipelineProgress % 20) * 5}%` }}></div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <div className="p-lg border-t border-outline-variant bg-surface-container-lowest">
              <div className="flex items-center justify-between mb-md">
                <span className="font-body-sm text-body-sm text-on-surface-variant italic">System utilizing Neural Engine v4.2</span>
                {isProcessing && <span className="font-data-mono text-body-sm text-on-surface-variant">Processing...</span>}
              </div>
              <div className="flex gap-sm">
                <button
                  onClick={() => { setActiveFile(null); setPipelineStep(-1); setPipelineProgress(0); }}
                  className="flex-1 border border-outline text-on-surface font-label-bold text-label-bold py-md rounded transition-colors hover:bg-surface-container-low"
                >
                  CANCEL
                </button>
                <button
                  disabled={!activeFile || isProcessing}
                  className="flex-1 bg-primary text-on-primary font-label-bold text-label-bold py-md rounded cursor-pointer disabled:bg-surface-container-highest disabled:text-on-surface-variant disabled:cursor-not-allowed transition-colors"
                >
                  VIEW REPORT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
