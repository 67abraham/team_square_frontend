import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Database, 
  ShieldAlert, 
  CalendarClock, 
  FileText, 
  Settings,
  Search,
  Bell,
  HelpCircle,
  LogOut,
  X,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../lib/auth';

const sidebarLinks = [
  { name: 'Dashboard', path: '/app', icon: LayoutDashboard, exact: true },
  { name: 'Asset Registry', path: '/app/registry', icon: Database },
  { name: 'Risk Assessment', path: '/app/risk', icon: ShieldAlert },
  { name: 'Maintenance Planner', path: '/app/maintenance', icon: CalendarClock },
  { name: 'Reports', path: '/app/reports', icon: FileText },
];

// ── Notification Panel ────────────────────────────────────────────────────────

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'Critical: P-145 threshold exceeded', time: '2m ago', unread: true, severity: 'critical' },
  { id: 2, title: 'AI Scan Complete: 12 new anomalies', time: '14m ago', unread: true, severity: 'warning' },
  { id: 3, title: 'Work Order WO-001 approved', time: '1h ago', unread: false, severity: 'info' },
  { id: 4, title: 'Report: Q3 Assessment ready', time: '3h ago', unread: false, severity: 'info' },
];

function NotificationPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-surface border border-outline-variant rounded-xl shadow-xl z-50 overflow-hidden">
      <div className="flex justify-between items-center px-md py-sm border-b border-outline-variant bg-surface-container-low">
        <span className="font-label-bold text-label-bold text-on-surface uppercase tracking-wider">Notifications</span>
        <button onClick={onClose} className="p-1 hover:bg-surface rounded text-on-surface-variant"><X className="w-4 h-4" /></button>
      </div>
      <div className="divide-y divide-outline-variant max-h-80 overflow-y-auto">
        {MOCK_NOTIFICATIONS.map(n => (
          <div key={n.id} className={cn('px-md py-sm hover:bg-surface-container-low cursor-pointer flex items-start gap-sm transition-colors', n.unread && 'bg-surface-container-low/50')}>
            <div className={cn('w-2 h-2 rounded-full mt-1.5 shrink-0', n.severity === 'critical' ? 'bg-error animate-pulse' : n.severity === 'warning' ? 'bg-tertiary-fixed-dim' : 'bg-outline-variant')} />
            <div className="flex-1 min-w-0">
              <p className={cn('font-body-sm text-body-sm', n.unread ? 'text-on-surface font-medium' : 'text-on-surface-variant')}>{n.title}</p>
              <p className="font-label-bold text-[10px] text-outline mt-0.5">{n.time}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="px-md py-sm border-t border-outline-variant bg-surface-container-low/50 text-center">
        <button className="font-label-bold text-label-bold text-primary hover:underline">View all notifications</button>
      </div>
    </div>
  );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────

export function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-[240px] bg-primary-container flex flex-col py-lg z-50">
      <div className="px-lg mb-xl">
        <h1 className="font-headline-sm text-headline-sm font-bold text-on-primary tracking-tight">PetroGuard AI</h1>
        <p className="font-body-sm text-body-sm text-on-primary-container opacity-80 uppercase tracking-widest mt-1">Asset Command Center</p>
      </div>
      
      <nav className="flex-1 space-y-1">
        {sidebarLinks.map((link) => (
          <NavLink
             key={link.path}
             to={link.path}
             end={link.exact}
             className={({ isActive }) => cn(
               "flex items-center px-lg py-3 hover:bg-white/5 transition-colors group",
               isActive 
                 ? "border-l-4 border-secondary-fixed bg-white/10 text-on-primary-fixed"
                 : "text-on-primary-container opacity-70"
             )}
          >
            <link.icon className={cn("mr-3 w-5 h-5", "group-hover:text-white")} />
            <span className="font-body-md text-body-md">{link.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-lg mt-auto pt-lg border-t border-white/10 space-y-3">
        <NavLink
            to="/app/settings"
            className={({ isActive }) => cn(
              "flex items-center py-3 hover:bg-white/5 transition-colors group",
              isActive 
                ? "border-l-4 border-secondary-fixed bg-white/10 text-on-primary-fixed -ml-lg pl-[calc(1.5rem-4px)] pr-lg"
                : "text-on-primary-container opacity-70"
            )}
        >
          <Settings className={cn("mr-3 w-5 h-5", "group-hover:text-white")} />
          <span className="font-body-md text-body-md">Settings</span>
        </NavLink>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 min-w-0">
            <img 
              src={user?.avatarUrl ?? `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name ?? 'User')}&background=0d1c32&color=6ffbbe&bold=true`}
              alt="User Profile" 
              className="w-10 h-10 rounded-full border border-white/20 shrink-0"
            />
            <div className="overflow-hidden">
              <p className="text-white font-label-bold text-label-bold truncate">{user?.name ?? 'Engineer'}</p>
              <p className="text-on-primary-container font-body-sm text-body-sm opacity-60 truncate">{user?.sector ?? ''}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Sign out"
            className="p-2 text-on-primary-container opacity-60 hover:opacity-100 hover:bg-white/10 rounded transition-all shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

// ── Header ────────────────────────────────────────────────────────────────────

export function Header() {
  const [query, setQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = MOCK_NOTIFICATIONS.filter(n => n.unread).length;

  return (
    <header className="flex justify-between items-center w-full px-lg h-16 bg-surface border-b border-outline-variant sticky top-0 z-40">
      <div className="flex items-center flex-1">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search assets, risks, or reports..." 
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full bg-surface-container-low border border-outline-variant pl-10 pr-4 py-2 font-body-sm text-body-sm rounded-lg focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
          />
          {query && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-surface border border-outline-variant rounded-lg shadow-lg z-50 p-sm">
              <p className="font-body-sm text-body-sm text-on-surface-variant px-sm py-xs">
                Searching for "<strong className="text-on-surface">{query}</strong>" — connect to real backend to enable search.
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center space-x-md relative">
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(v => !v)}
            className="text-on-surface-variant hover:text-primary transition-all p-2 relative"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
            )}
          </button>
          {showNotifications && <NotificationPanel onClose={() => setShowNotifications(false)} />}
        </div>
        <button className="text-on-surface-variant hover:text-primary transition-all p-2">
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}

// ── Layout ────────────────────────────────────────────────────────────────────

export function Layout() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 ml-[240px] flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 p-lg overflow-x-hidden">
          <div className="max-w-[1440px] mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
