import { Link, useRouterState } from '@tanstack/react-router'
import {
  LayoutDashboard,
  FileText,
  Settings,
  Image,
  Users,
  LogOut,
  Zap,
  Globe,
  ChevronRight,
  PenSquare,
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'

const navItems = [
  {
    label: 'Dashboard',
    to: '/admin',
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: 'Blog Posts',
    to: '/admin/blog',
    icon: FileText,
  },
  {
    label: 'Site Settings',
    to: '/admin/site-settings',
    icon: Settings,
  },
  {
    label: 'Media Library',
    to: '/admin/media',
    icon: Image,
  },
  {
    label: 'Subscribers',
    to: '/admin/subscribers',
    icon: Users,
  },
]

export function AdminSidebar() {
  const routerState = useRouterState()
  const currentPath = routerState.location.pathname

  const isActive = (to: string, exact?: boolean) => {
    if (exact) return currentPath === to
    return currentPath.startsWith(to)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-[#090909] flex flex-col border-r border-zinc-900">
      {/* Logo Wrapper */}
      <div className="h-16 flex items-center gap-3 px-5 border-b border-zinc-900">
        {/* UPDATED: Changed from amber-500 badge to bright neon brand accent */}
        <div className="w-8 h-8 rounded-lg bg-[#00FF87] flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(0,255,135,0.2)]">
          <Zap className="w-4 h-4 text-black font-black" />
        </div>
        <div>
          <p className="text-white font-bold text-sm tracking-tight leading-none">GeoFinance</p>
          <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-wider mt-1">Admin Panel</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <p className="text-zinc-600 text-[10px] font-mono uppercase tracking-widest px-2 mb-2">
          Main Matrix
        </p>
        <ul className="space-y-0.5">
          {navItems.map(({ label, to, icon: Icon, exact }) => (
            <li key={to}>
              <Link
                to={to as any}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border border-transparent',
                  // UPDATED: Active state uses subtle dark-green tint backdrop and neon borders/text
                  isActive(to, exact)
                    ? 'bg-[#00FF87]/5 text-[#00FF87] border-[#00FF87]/20 font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                )}
              >
                <Icon className={cn("w-4 h-4 flex-shrink-0", isActive(to, exact) ? "text-[#00FF87]" : "text-zinc-400")} />
                <span className="flex-1">{label}</span>
                {isActive(to, exact) && (
                  <ChevronRight className="w-3 h-3 text-[#00FF87]" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-6 border-t border-zinc-900">
          <p className="text-zinc-600 text-[10px] font-mono uppercase tracking-widest px-2 mb-2">
            Quick Actions
          </p>
          <ul className="space-y-0.5">
            <li>
              <Link
                to="/admin/blog/new"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-[#00FF87] hover:bg-zinc-900/60 border border-transparent hover:border-[#00FF87]/10 transition-all duration-200"
              >
                <PenSquare className="w-4 h-4 flex-shrink-0" />
                New Blog Post
              </Link>
            </li>
            <li>
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-[#00FF87] hover:bg-zinc-900/60 border border-transparent hover:border-[#00FF87]/10 transition-all duration-200"
              >
                <Globe className="w-4 h-4 flex-shrink-0" />
                View Website
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Footer / Sign Out Panel */}
      <div className="p-3 border-t border-zinc-900">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-500 hover:text-red-400 hover:bg-red-500/5 border border-transparent hover:border-red-500/10 transition-all duration-200"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
