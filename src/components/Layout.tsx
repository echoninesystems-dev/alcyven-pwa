import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV = [
  { to: '/',              label: 'Today',         icon: '◉' },
  { to: '/forecast',      label: 'Forecast',      icon: '≋' },
  { to: '/compatibility', label: 'Sync',          icon: '⊕' },
  { to: '/settings',      label: 'Settings',      icon: '⊙' },
];

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export default function Layout({ children, title }: LayoutProps) {
  const { profile } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh flex flex-col max-w-lg mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-safe pt-5 pb-4">
        <button
          onClick={() => navigate('/')}
          className="flex flex-col leading-none"
        >
          <span className="text-teal font-semibold text-xs tracking-[0.3em] uppercase">ALCYVEN</span>
          {title && <span className="text-textBase font-medium text-lg mt-0.5">{title}</span>}
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs text-textSub border border-border rounded-full px-2.5 py-0.5 capitalize">
            {profile?.subscription_tier ?? 'pulse'}
          </span>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 px-5 pb-28 overflow-y-auto">
        {children}
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-surface/95 backdrop-blur-sm border-t border-border pb-safe">
        <div className="flex items-center justify-around py-3">
          {NAV.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 px-4 py-1 transition-colors ${
                  isActive ? 'text-teal' : 'text-muted'
                }`
              }
            >
              <span className="text-xl leading-none">{icon}</span>
              <span className="text-[10px] font-medium tracking-wide">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
