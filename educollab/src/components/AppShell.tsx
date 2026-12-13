import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  FolderKanban,
  Globe,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Plus,
  Search,
  User,
  Users,
  X,
} from 'lucide-react';
import { ScreenId, StudentProfile } from '../types';
import { EduCollabLogo } from './EduCollabLogo';

interface AppShellProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  profile: StudentProfile;
  mobileTitle: string;
  desktopTitle?: string;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  showSdgBadge?: boolean;
  primaryCtaLabel?: string;
  onPrimaryCtaClick?: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'forum', label: 'Forum Diskusi', icon: MessageSquare },
  { id: 'skill-sharing', label: 'Skill Sharing', icon: BookOpen },
  { id: 'find-mentor', label: 'Cari Mentor', icon: Users },
  { id: 'study-group', label: 'Study Group', icon: Calendar },
  { id: 'project-collab', label: 'Proyek Kolaborasi', icon: FolderKanban },
  { id: 'profile', label: 'Profil Saya', icon: User },
];

export const AppShell: React.FC<AppShellProps> = ({
  activeScreen,
  onNavigate,
  profile,
  mobileTitle,
  desktopTitle,
  searchPlaceholder,
  searchValue = '',
  onSearchChange,
  showSdgBadge = true,
  primaryCtaLabel,
  onPrimaryCtaClick,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (screen: ScreenId) => {
    onNavigate(screen);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Desktop Persistent Sidebar (256px) */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r border-[#CBD5E1] bg-white p-6 sticky top-0 h-screen">
        <div className="flex flex-col gap-6">
          <EduCollabLogo onClick={() => onNavigate('dashboard')} />

          <nav aria-label="Menu utama dashboard" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors cursor-pointer text-left ${
                    isActive
                      ? 'bg-[#E8EEF7] text-[#004AC6] font-semibold'
                      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#102D50]'
                  }`}
                >
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 ${
                      isActive ? 'text-[#004AC6]' : 'text-[#64748B]'
                    }`}
                  />
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-3 pt-4 border-t border-[#CBD5E1]">
          <button
            type="button"
            onClick={() => handleNavClick('profile')}
            className="flex items-center gap-3 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 text-left hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#102D50] text-[12px] font-semibold text-white">
              {profile.initials}
            </div>
            <div className="min-w-0">
              <div className="truncate text-[13px] font-semibold text-[#102D50]">
                {profile.name}
              </div>
              <div className="truncate text-[12px] text-[#475569]">
                {profile.sidebarClass}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('landing')}
            className="flex items-center gap-2 px-2 py-1.5 text-[13px] font-medium text-[#475569] hover:text-[#004AC6] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile App Bar */}
        <header className="flex lg:hidden h-16 items-center justify-between border-b border-[#CBD5E1] bg-white/95 backdrop-blur-md px-4 sticky top-0 z-30">
          <div className="flex items-center gap-2.5">
            <EduCollabLogo size="sm" showTagline={false} onClick={() => onNavigate('dashboard')} />
            <span className="text-[#CBD5E1]" aria-hidden="true">/</span>
            <span className="font-display text-[15px] font-semibold text-[#102D50] truncate">
              {mobileTitle}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Buka menu navigasi"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#102D50] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        {/* Desktop Top Bar (80px) */}
        <header className="hidden lg:flex h-20 items-center justify-between gap-6 border-b border-[#CBD5E1] bg-white/95 backdrop-blur-md px-8 sticky top-0 z-20">
          {searchPlaceholder && onSearchChange ? (
            <label className="relative flex-1 max-w-md">
              <span className="sr-only">{searchPlaceholder}</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
              <input
                type="search"
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-[14px] text-[#102D50] placeholder:text-[#64748B] focus:border-[#004AC6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20 transition-colors"
              />
            </label>
          ) : (
            <h1 className="font-display text-[20px] font-semibold text-[#102D50] leading-7">
              {desktopTitle}
            </h1>
          )}

          <div className="flex items-center gap-3 shrink-0">
            {showSdgBadge && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EEF7] px-3 py-1.5 text-[12px] font-semibold text-[#004AC6] whitespace-nowrap">
                <Globe className="h-3.5 w-3.5" />
                <span>SDG 17 Aktif</span>
              </div>
            )}
            {primaryCtaLabel && onPrimaryCtaClick && (
              <button
                type="button"
                onClick={onPrimaryCtaClick}
                className="inline-flex items-center gap-2 rounded-lg bg-[#004AC6] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#003DA5] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
              >
                <Plus className="h-4 w-4 shrink-0" />
                <span>{primaryCtaLabel}</span>
              </button>
            )}
          </div>
        </header>

        {/* Viewport Body */}
        <main className="flex-1 w-full max-w-[1152px] p-4 sm:p-6 lg:p-8 flex flex-col gap-6 lg:gap-8">
          {children}
        </main>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi"
        >
          <div
            className="fixed inset-0 bg-[#0F172A]/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col justify-between bg-white p-5 shadow-xl border-r border-[#CBD5E1]">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <EduCollabLogo size="sm" showTagline={false} />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Tutup menu"
                  className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeScreen === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors cursor-pointer text-left ${
                        isActive
                          ? 'bg-[#E8EEF7] text-[#004AC6] font-semibold'
                          : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#102D50]'
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-[#CBD5E1]">
              <button
                type="button"
                onClick={() => handleNavClick('profile')}
                className="flex items-center gap-3 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 text-left"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#102D50] text-[12px] font-semibold text-white">
                  {profile.initials}
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-[#102D50]">
                    {profile.name}
                  </div>
                  <div className="text-[12px] text-[#475569]">
                    {profile.sidebarClass}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('landing')}
                className="flex items-center gap-2 px-2 py-1.5 text-[13px] font-medium text-[#475569] hover:text-[#004AC6]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
