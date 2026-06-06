import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, Factory, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { apiLogin } from '../lib/api';
import { useAuth } from '../lib/auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiLogin(email, password);
      login(res.token, res.user);
      navigate('/app');
    } catch (err: any) {
      setError(err.message ?? 'Sign in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-surface-container-lowest font-body-md text-on-surface">
      {/* Left Panel */}
      <div className="hidden lg:flex w-[45%] lg:w-[40%] xl:w-[45%] bg-primary-container relative flex-col justify-between p-12 overflow-hidden shadow-2xl z-10">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU0TB10sVQNMFDRE52aC1IxEd9R6sSPH9T5YVRf5XONm5GsDhN50QYRUpIU3wy_Rd690WASyO-a3hYhCvMN9l53zezBuDreCpWTimC648SwvTbZBdgeMO_O4pUlDoBUERkQawjvQFflqS180lUXjDv-KFPt55JFHvSyDa-A2sw828lydk_uU4YRUs6yCm0KVn_i8SfGpU5jLG7ktdPY1KDjq_UZodLXk8DS8taYId2xa3mvR1SSEQtTzKsGbCyxIrYB97wg0-MkRI"
            alt="Offshore Rig"
            className="w-full h-full object-cover opacity-[0.15] mix-blend-luminosity grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-[#0d1c32]/80 to-transparent" />
        </div>
        <div className="relative z-10 flex items-center gap-3 text-white">
          <Factory className="w-8 h-8 text-secondary-fixed" />
          <span className="font-headline-md text-2xl font-bold tracking-tight">PetroGuard AI</span>
        </div>
        <div className="relative z-10 max-w-lg mb-20 space-y-6">
          <h1 className="font-display-lg text-4xl xl:text-5xl font-bold text-white leading-tight">
            Transforming Raw Data into Asset Integrity.
          </h1>
          <p className="font-body-lg text-[16px] text-inverse-primary leading-relaxed pb-4">
            Empowering engineers with predictive intelligence to safeguard critical infrastructure and optimize operational performance in real-time.
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-4">
          <div className="h-0.5 w-12 bg-secondary-fixed mt-0.5"></div>
          <span className="text-secondary-fixed font-label-bold text-xs tracking-[0.2em] uppercase font-bold">Enterprise Command Center</span>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 sm:p-12 lg:p-24 relative bg-surface-container-lowest">
        <div className="absolute top-8 left-8 flex lg:hidden items-center gap-2 text-primary">
          <Factory className="w-6 h-6 text-primary" />
          <span className="font-headline-sm font-bold tracking-tight">PetroGuard AI</span>
        </div>

        <div className="w-full max-w-[440px]">
          <div className="mb-10">
            <h2 className="font-display-lg text-[32px] font-bold text-primary mb-2">Sign In</h2>
            <p className="font-body-md text-body-lg text-on-surface-variant flex gap-1">
              New to PetroGuard? <Link to="/register" className="font-label-bold text-primary hover:underline font-bold">Create an account</Link>
            </p>
          </div>

          {error && (
            <div className="mb-6 px-md py-sm bg-error-container border border-error/20 rounded-lg text-on-error-container font-body-sm text-body-sm">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="font-label-bold text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 border border-outline-variant rounded-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-outline-variant font-medium text-primary"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="font-label-bold text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">Password</label>
                <a href="#" className="font-label-bold text-xs text-primary hover:underline font-bold">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full pl-12 pr-12 py-3 border border-outline-variant rounded-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-outline-variant font-medium text-primary"
                />
                <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input type="checkbox" id="remember" checked={remember} onChange={e => setRemember(e.target.checked)} className="w-[18px] h-[18px] rounded border-outline-variant text-primary focus:ring-primary border-2 cursor-pointer" />
              <label htmlFor="remember" className="font-body-sm text-sm text-on-surface-variant cursor-pointer select-none">Keep me signed in for 30 days</label>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-on-primary font-label-bold text-sm tracking-wide rounded hover:bg-primary/90 transition-colors shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'SIGNING IN...' : 'SIGN IN'}
                {!loading && <ArrowRight className="w-4 h-4 ml-1" strokeWidth={3} />}
              </button>
            </div>
          </form>

          <div className="mt-8">
            <hr className="border-t border-outline-variant mb-8" />
            <div className="flex items-center gap-3 p-4 bg-surface-container-low/50 rounded justify-center text-center">
              <ShieldCheck className="w-4 h-4 text-on-secondary-container" />
              <p className="font-body-sm text-[13px] text-on-surface-variant">Secure, encrypted connection enabled.</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-6 text-xs text-on-surface-variant font-medium">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <span className="opacity-50">© 2024 PetroGuard AI</span>
        </div>
      </div>
    </div>
  );
}
