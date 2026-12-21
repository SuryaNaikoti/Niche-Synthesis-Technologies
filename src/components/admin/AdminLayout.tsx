import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Search,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  ExternalLink,
} from 'lucide-react';
import { useAdminAuth } from './AdminAuthContext';

export type AdminSection =
  | 'overview'
  | 'research'
  | 'articles'
  | 'categories'
  | 'media'
  | 'seo'
  | 'settings';

const NAV_ITEMS: Array<{ id: AdminSection; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'research', label: 'Research Topics', icon: Compass },
  { id: 'articles', label: 'Articles', icon: FileText },
  { id: 'categories', label: 'Categories', icon: FolderKanban },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'seo', label: 'SEO Overview', icon: Search },
  { id: 'settings', label: 'Editorial Settings', icon: Settings },
];

const SECTION_TITLES: Record<AdminSection, string> = {
  overview: 'Editorial Overview',
  research: 'Research Topics',
  articles: 'Articles',
  categories: 'Categories',
  media: 'Media Library',
  seo: 'SEO Overview',
  settings: 'Editorial Settings',
};

interface AdminLayoutProps {
  active: AdminSection;
  onSelect: (section: AdminSection) => void;
  children: ReactNode;
}

export function AdminLayout({ active, onSelect, children }: AdminLayoutProps) {
  const { user, logout } = useAdminAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const today = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  const initials = (user?.email || 'NS').slice(0, 2).toUpperCase();

  const handleNav = (id: AdminSection) => {
    onSelect(id);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-[#DEDBC8] flex">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/70 lg:hidden cursor-pointer"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-[#1F1F1F] bg-[#090909] flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-[#1F1F1F] flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-sm font-bold tracking-tight text-[#DEDBC8]">
              <span>NicheSynthesis</span>
              <span className="rounded border border-[#2C2C2C] bg-[#141414] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#9A978A]">
                CMS
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="lg:hidden text-[#8B887D] hover:text-[#DEDBC8] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav aria-label="Admin sections" className="p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#171717] text-[#DEDBC8] border border-[#2A2A2A]'
                      : 'text-[#9A978A] hover:text-[#DEDBC8] hover:bg-[#111111] border border-transparent'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-[#1F1F1F] space-y-1">
          <Link
            to="/blog"
            className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#9A978A] hover:text-[#DEDBC8] hover:bg-[#111111] transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>View Public Blog</span>
          </Link>
          <button
            type="button"
            onClick={() => void logout()}
            className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#C7A19A] hover:text-[#F2B8B0] hover:bg-[#1A100E] transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 border-b border-[#1F1F1F] bg-[#050505]/95 backdrop-blur px-4 md:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden rounded-lg border border-[#262626] p-2 text-[#A6A396] hover:text-[#DEDBC8] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="text-base md:text-lg font-bold tracking-tight truncate">
              {SECTION_TITLES[active]}
            </h1>
          </div>

          <div className="flex items-center gap-3 md:gap-5 shrink-0">
            <span className="hidden sm:inline text-xs text-[#7D7B72]">{today}</span>
            <button
              type="button"
              aria-label="No notifications"
              title="No notifications"
              className="rounded-lg border border-[#222222] bg-[#0E0E0E] p-2 text-[#7D7B72] hover:text-[#DEDBC8] transition-colors cursor-pointer"
            >
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2.5 pl-2 border-l border-[#1F1F1F]">
              <div className="h-8 w-8 rounded-full border border-[#2E2E2E] bg-[#161616] flex items-center justify-center text-[11px] font-semibold text-[#DEDBC8]">
                {initials}
              </div>
              <span className="hidden md:inline max-w-[180px] truncate text-xs text-[#A6A396]">
                {user?.email}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
