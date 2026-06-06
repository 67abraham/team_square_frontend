import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  PlayCircle, 
  ShieldCheck, 
  Droplet, 
  Factory, 
  Menu, 
  Zap,
  Activity,
  AlertTriangle,
  BarChart2,
  CheckCircle2,
  Download
} from 'lucide-react';

export default function Landing() {
  return (
    <div className="bg-background text-on-surface font-body-md">
      {/* TopNavBar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-surface border-b border-outline-variant h-16">
        <nav className="max-w-[1440px] mx-auto px-lg flex justify-between items-center h-full">
          <div className="flex items-center gap-md">
            <span className="font-headline-md text-headline-md font-bold text-on-surface">PetroGuard AI</span>
          </div>
          <div className="hidden md:flex items-center gap-xl">
            <a className="font-body-md text-body-md text-primary font-bold border-b-2 border-primary pb-1" href="#">Solutions</a>
            <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors pb-1" href="#">Platform</a>
            <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors pb-1" href="#">Case Studies</a>
            <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors pb-1" href="#">Pricing</a>
          </div>
          <div className="flex items-center gap-md">
            <Link to="/login" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">Login</Link>
            <button className="bg-primary text-on-primary px-md py-sm rounded-lg font-label-bold text-label-bold hover:opacity-80 transition-all">Sign Up</button>
          </div>
        </nav>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#f8f9ff] to-[#e5eeff] relative overflow-hidden py-xl md:py-32">
          <div className="max-w-[1440px] mx-auto px-lg grid md:grid-cols-2 gap-xl items-center">
            <div className="z-10">
              <span className="inline-block bg-secondary-container text-on-secondary-container px-sm py-xs rounded text-body-sm font-label-bold mb-md">
                MISSION-CRITICAL AI
              </span>
              <h1 className="font-display-lg text-display-lg text-on-surface mb-md">
                Transform Raw Data into Asset Integrity.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-xl">
                PetroGuard AI uses advanced predictive models to identify high-risk oil and gas assets before they fail. Prioritize maintenance, reduce costs, and ensure operational safety.
              </p>
              <div className="flex flex-wrap gap-md">
                <button className="bg-primary text-on-primary px-xl py-md rounded-lg font-headline-sm text-headline-sm hover:opacity-90 transition-all flex items-center gap-sm">
                  Login
                  <ArrowRight className="w-6 h-6" />
                </button>
                <button className="border border-outline text-on-surface px-xl py-md rounded-lg font-headline-sm text-headline-sm hover:bg-surface-container transition-all flex items-center gap-sm">
                  
                  Sign Up
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-2xl border border-outline-variant bg-white">
                <img 
                  alt="Offshore asset integrity visualization" 
                  className="w-full h-auto object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmTQQGje7wB6_qhTeeakPZXnTuernCgJAqUJdN1KueARHdOoqVDQ3QshXkyB2jawf_c8IgD-GzVX8EiNoFti5MvJeNGG4TrHJrxkhBqX6AxfXCIT-7ro7KtemcwOos7N-MXSplsyB_6mIswe2rsc9AmVpUNQ5Uh832EaqDAs4Hn9ZOWmixGNXAhc5ABsUa9ZzmCj0MTYZB4kOpsL6MRrD510y7U78pnUdRhory_vF3TiijUvD3z61eRhT40h_S7vFXwM6Pl6eGQ1c"
                />
                <div className="absolute top-md right-md flex flex-col gap-sm">
                  <div className="bg-white/70 backdrop-blur-md border border-outline-variant p-sm rounded-lg flex items-center gap-sm">
                    <span className="w-3 h-3 rounded-full bg-secondary"></span>
                    <span className="font-label-bold text-label-bold text-on-surface">Compressor A4: Healthy</span>
                  </div>
                  <div className="bg-white/70 backdrop-blur-md border border-outline-variant p-sm rounded-lg flex items-center gap-sm">
                    <span className="w-3 h-3 rounded-full bg-error animate-pulse"></span>
                    <span className="font-label-bold text-label-bold text-on-surface">Pipeline Sec 12: Critical</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-xl bg-surface border-y border-outline-variant">
          <div className="max-w-[1440px] mx-auto px-lg">
            <p className="text-center font-label-bold text-label-bold text-outline uppercase tracking-widest mb-xl">Trusted by Global Operators</p>
            <div className="flex flex-wrap justify-center items-center gap-xl opacity-50 grayscale">
              <div className="flex items-center gap-xs font-bold text-headline-sm"><ShieldCheck className="w-6 h-6"/> ENERGI CORP</div>
              <div className="flex items-center gap-xs font-bold text-headline-sm"><Droplet className="w-6 h-6"/> BLUE STREAM</div>
              <div className="flex items-center gap-xs font-bold text-headline-sm"><Factory className="w-6 h-6"/> GLOBAL REFINE</div>
              <div className="flex items-center gap-xs font-bold text-headline-sm"><Menu className="w-6 h-6"/> PETROSYNTH</div>
              <div className="flex items-center gap-xs font-bold text-headline-sm"><Zap className="w-6 h-6"/> NORTHERN GRID</div>
            </div>
          </div>
        </section>

        {/* Key Value Propositions */}
        <section className="py-32 bg-white">
          <div className="max-w-[1440px] mx-auto px-lg">
            <div className="text-center mb-24">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-md">Engineered for Reliability</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Our platform bridges the gap between massive industrial datasets and actionable field decisions.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-xl">
              <div className="p-xl border border-outline-variant rounded-xl hover:border-primary transition-colors group">
                <div className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center text-primary mb-lg group-hover:bg-primary-container group-hover:text-on-primary-container transition-all">
                  <Activity className="w-8 h-8" />
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-sm text-on-surface">AI-Powered Integrity</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Automated analysis of pipeline, SCADA, and compressor data using deep neural networks trained on decades of failure history.</p>
              </div>
              <div className="p-xl border border-outline-variant rounded-xl hover:border-primary transition-colors group">
                <div className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center text-primary mb-lg group-hover:bg-primary-container group-hover:text-on-primary-container transition-all">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-sm text-on-surface">Risk-Based Prioritization</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Stop drowning in alerts. We identify the critical 5% of assets that need immediate attention before catastrophic failure occurs.</p>
              </div>
              <div className="p-xl border border-outline-variant rounded-xl hover:border-primary transition-colors group">
                <div className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center text-primary mb-lg group-hover:bg-primary-container group-hover:text-on-primary-container transition-all">
                  <BarChart2 className="w-8 h-8" />
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-sm text-on-surface">Executive Visibility</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Real-time portfolio health scores and exportable audit-ready reports that satisfy regulatory requirements and stakeholders.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid: The Engine */}
        <section className="py-32 bg-surface-container-lowest border-t border-outline-variant/30">
          <div className="max-w-[1440px] mx-auto px-lg">
            <div className="mb-xl">
              <h2 className="font-display-lg text-display-lg text-on-surface mb-sm">The Engine of Modern Asset Integrity</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">Specialized models for every aspect of your infrastructure.</p>
            </div>
            
            <div className="grid grid-cols-12 gap-md">
              {/* Pipeline Integrity - Main Feature */}
              <div className="col-span-12 md:col-span-8 bg-white border border-outline-variant p-xl rounded-xl flex flex-col md:flex-row gap-xl">
                <div className="flex-1">
                  <span className="font-label-bold text-label-bold text-secondary uppercase tracking-wider mb-sm block">Integrity Modeling</span>
                  <h3 className="font-headline-md text-headline-md mb-md text-on-surface">Pipeline Integrity</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-xl">Our models correlate multi-year wall thinning data and corrosion patterns with environmental variables to predict structural breaches months in advance.</p>
                  <ul className="space-y-sm">
                    <li className="flex items-center gap-sm text-body-sm"><CheckCircle2 className="w-5 h-5 text-secondary" /> Ultrasonic Data Correlation</li>
                    <li className="flex items-center gap-sm text-body-sm"><CheckCircle2 className="w-5 h-5 text-secondary" /> Soil Chemistry Analysis</li>
                    <li className="flex items-center gap-sm text-body-sm"><CheckCircle2 className="w-5 h-5 text-secondary" /> Cathodic Protection Monitoring</li>
                  </ul>
                </div>
                <div className="md:w-64 flex-shrink-0 bg-surface-container p-md rounded-lg flex flex-col justify-center gap-md text-center">
                  <div>
                    <p className="font-label-bold text-label-bold text-outline">RISK LEVEL</p>
                    <p className="font-display-lg text-display-lg text-error leading-none mt-2 mb-1">94%</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Critical Alert</p>
                  </div>
                  <div className="h-2 bg-outline-variant rounded-full overflow-hidden w-full">
                    <div className="h-full bg-error w-[94%]"></div>
                  </div>
                </div>
              </div>

              {/* Pump SCADA Analysis */}
              <div className="col-span-12 md:col-span-4 bg-primary-container text-on-primary-container p-xl rounded-xl border border-primary flex flex-col justify-between">
                <div>
                  <Activity className="w-10 h-10 text-secondary-fixed mb-md" />
                  <h3 className="font-headline-sm text-headline-sm mb-sm text-on-primary">Pump SCADA Analysis</h3>
                  <p className="font-body-sm text-body-sm opacity-80">Detect vibration and thermal anomalies early by analyzing high-frequency SCADA streams and historical sensor drifts.</p>
                </div>
                <div className="mt-xl pt-xl border-t border-white/10">
                  <span className="font-label-bold text-label-bold text-secondary-fixed-dim">LIVE METRIC: 0.04mm/s P-P</span>
                </div>
              </div>

              {/* Compressor Monitoring */}
              <div className="col-span-12 md:col-span-6 bg-white border border-outline-variant p-xl rounded-xl">
                <div className="flex justify-between items-start mb-xl">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">Compressor Monitoring</h3>
                  <span className="bg-surface-container text-on-surface px-sm py-xs rounded text-body-sm font-label-bold">ROTATING EQUIPMENT</span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-xl">Predictive failure modeling for rotating equipment. We track bearing temperatures and oil pressure variances to optimize lubrication schedules and overhaul timing.</p>
                <div className="grid grid-cols-2 gap-md">
                  <div className="bg-surface p-sm rounded border border-outline-variant">
                    <p className="font-label-bold text-label-bold text-outline">MTBF IMPROVEMENT</p>
                    <p className="font-headline-md text-headline-md text-on-surface">+28%</p>
                  </div>
                  <div className="bg-surface p-sm rounded border border-outline-variant">
                    <p className="font-label-bold text-label-bold text-outline">PREDICTION ACCURACY</p>
                    <p className="font-headline-md text-headline-md text-on-surface">99.2%</p>
                  </div>
                </div>
              </div>

              {/* Dashboard Preview / Reports */}
              <div className="col-span-12 md:col-span-6 bg-surface-container-high border border-outline-variant p-xl rounded-xl relative overflow-hidden group">
                <div className="relative z-10">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-sm">Audit-Ready Reporting</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-xl ">Generate comprehensive PDF reports that detail every risk score, providing full transparency for regulatory bodies.</p>
                  <button className="bg-white text-primary border border-outline-variant px-md py-sm rounded-lg font-label-bold text-label-bold hover:shadow-md transition-all flex items-center gap-sm">
                    <Download className="w-5 h-5" /> Export Sample Report
                  </button>
                </div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:scale-125 transition-transform"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 bg-primary-container text-on-primary">
          <div className="max-w-[1440px] mx-auto px-lg text-center">
            <h2 className="font-display-lg text-display-lg mb-md text-on-primary">Ready to secure your assets?</h2>
            <p className="font-body-lg text-body-lg text-on-primary-container  mx-auto mb-xl">Join the world's leading oil and gas operators in modernizing asset integrity management with PetroGuard AI.</p>
            <div className="flex flex-col md:flex-row justify-center gap-md">
              <Link to="/login" className="bg-secondary-container text-on-secondary-container px-xl py-md rounded-lg font-headline-sm text-headline-sm hover:brightness-110 transition-all font-bold">
                Start your assessment today
              </Link>
              <button className="bg-transparent border border-white/30 text-on-primary px-xl py-md rounded-lg font-headline-sm text-headline-sm hover:bg-white/10 transition-all">
                Contact Sales Team
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-xl px-lg bg-primary-container border-t border-white/10">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-md">
          <div className="flex flex-col gap-xs items-center md:items-start text-center md:text-left">
            <span className="font-headline-sm text-headline-sm font-bold text-on-primary">PetroGuard AI</span>
            <p className="font-body-sm text-body-sm text-on-primary-container">© 2024 PetroGuard AI. All rights reserved. Industrial Grade Asset Integrity.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-xl">
            <a className="font-body-sm text-body-sm text-on-primary-container hover:text-on-primary transition-colors" href="#">Privacy Policy</a>
            <a className="font-body-sm text-body-sm text-on-primary-container hover:text-on-primary transition-colors" href="#">Terms of Service</a>
            <a className="font-body-sm text-body-sm text-on-primary-container hover:text-on-primary transition-colors" href="#">Security</a>
            <a className="font-body-sm text-body-sm text-on-primary-container hover:text-on-primary transition-colors" href="#">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
