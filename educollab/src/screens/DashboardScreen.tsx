import React, { useState } from 'react';
import {
  CollabProject,
  ForumThread,
  Mentor,
  ScreenId,
  StudentProfile,
  StudyGroup,
} from '../types';
import { AppShell } from '../components/AppShell';

interface DashboardScreenProps {
  onNavigate: (screen: ScreenId) => void;
  profile: StudentProfile;
  mentors: Mentor[];
  onToggleMentorRequest: (id: string) => void;
  studyGroups: StudyGroup[];
  onToggleStudyGroupJoin: (id: string) => void;
  projects: CollabProject[];
  onToggleProjectRequest: (id: string) => void;
  threads: ForumThread[];
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  onNavigate,
  profile,
  mentors,
  onToggleMentorRequest,
  studyGroups,
  onToggleStudyGroupJoin,
  projects,
  onToggleProjectRequest,
  threads,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const q = searchQuery.trim().toLowerCase();

  const visibleMentors = mentors
    .slice(0, 2)
    .filter(
      (m) =>
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.major.toLowerCase().includes(q) ||
        m.skills.some((s) => s.toLowerCase().includes(q))
    );

  const visibleGroups = studyGroups
    .slice(0, 2)
    .filter(
      (g) =>
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.topic.toLowerCase().includes(q)
    );

  const visibleProjects = projects
    .slice(0, 2)
    .filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.neededRoles.some((r) => r.toLowerCase().includes(q))
    );

  const visibleThreads = threads
    .slice(0, 2)
    .filter(
      (t) =>
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.major.toLowerCase().includes(q) ||
        t.author.toLowerCase().includes(q)
    );

  return (
    <AppShell
      activeScreen="dashboard"
      onNavigate={onNavigate}
      profile={profile}
      mobileTitle="Dashboard"
      searchPlaceholder="Cari diskusi, mentor, study group, atau proyek..."
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
      primaryCtaLabel="Mulai Kolaborasi"
      onPrimaryCtaClick={() => onNavigate('project-collab')}
    >
      {/* Welcome Section & User Profile Summary */}
      <section className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-[#E8EEF7] px-3 py-1 text-[12px] font-semibold text-[#004AC6]">
            {profile.major}
          </span>
          <span className="text-[12px] font-medium text-[#64748B]">
            {profile.semester}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-[22px] sm:text-[26px] font-semibold text-[#102D50] leading-tight">
            Selamat datang kembali !
          </h1>
          <p className="text-[14px] leading-[1.6] text-[#475569] max-w-2xl">
            Kamu terhubung dengan siswa PPLG, TJKT, dan DKV. Ada 2 rekomendasi
            mentor lintas jurusan dan 3 diskusi baru hari ini.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {profile.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-[#CBD5E1] bg-[#F1F5F9] px-2.5 py-1 text-[12px] font-medium text-[#102D50]"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Statistik aktivitas siswa */}
      <section
        aria-label="Statistik aktivitas siswa"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
      >
        <article className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5 flex flex-col gap-1">
          <span className="text-[13px] font-medium text-[#475569]">
            Diskusi Diikuti
          </span>
          <strong className="font-display text-[26px] sm:text-[30px] font-bold text-[#004AC6] tabular-nums leading-tight">
            {profile.discussionsAnswered}
          </strong>
          <span className="text-[12px] text-[#64748B]">+3 minggu ini</span>
        </article>

        <article className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5 flex flex-col gap-1">
          <span className="text-[13px] font-medium text-[#475569]">
            Materi Dibagikan
          </span>
          <strong className="font-display text-[26px] sm:text-[30px] font-bold text-[#00687A] tabular-nums leading-tight">
            {profile.materialsWritten}
          </strong>
          <span className="text-[12px] text-[#64748B]">182 kali dibaca</span>
        </article>

        <article className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5 flex flex-col gap-1">
          <span className="text-[13px] font-medium text-[#475569]">
            Study Group Aktif
          </span>
          <strong className="font-display text-[26px] sm:text-[30px] font-bold text-[#102D50] tabular-nums leading-tight">
            {studyGroups.filter((g) => g.joined).length + 1}
          </strong>
          <span className="text-[12px] text-[#64748B]">
            Jadwal Kamis &amp; Sabtu
          </span>
        </article>

        <article className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5 flex flex-col gap-1">
          <span className="text-[13px] font-medium text-[#475569]">
            Proyek Kolaborasi
          </span>
          <strong className="font-display text-[26px] sm:text-[30px] font-bold text-[#004AC6] tabular-nums leading-tight">
            {profile.collabProjectsCount}
          </strong>
          <span className="text-[12px] text-[#64748B]">Lintas PPLG &amp; DKV</span>
        </article>
      </section>

      {/* Rekomendasi Mentor & Diskusi Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Rekomendasi Mentor */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-semibold text-[#102D50]">
              Rekomendasi Mentor
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('find-mentor')}
              className="text-[13px] font-semibold text-[#004AC6] hover:underline cursor-pointer"
            >
              Lihat semua
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {visibleMentors.length === 0 ? (
              <div className="rounded-xl border border-[#CBD5E1] bg-white p-5 text-[14px] text-[#64748B]">
                Tidak ada mentor yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              visibleMentors.map((mentor) => (
                <article
                  key={mentor.id}
                  className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                        mentor.avatarVariant === 'cyan'
                          ? 'bg-[#D8F6FF] text-[#003640]'
                          : 'bg-[#102D50] text-white'
                      }`}
                    >
                      {mentor.initials}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-[15px] font-semibold text-[#102D50]">
                          {mentor.name}
                        </h3>
                        <span className="rounded-full bg-[#E8EEF7] px-2 py-0.5 text-[11px] font-semibold text-[#004AC6]">
                          {mentor.major}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#475569]">
                        {mentor.id === 'mentor-1'
                          ? 'UI/UX Wireframing & Figma Design System'
                          : 'Linux Server, Nginx & Deployment Web'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleMentorRequest(mentor.id)}
                    className={`shrink-0 rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      mentor.requested
                        ? 'bg-[#E8EEF7] text-[#004AC6]'
                        : 'bg-[#004AC6] text-white hover:bg-[#003DA5]'
                    }`}
                  >
                    {mentor.requested ? 'Permintaan Terkirim' : 'Ajukan Mentoring'}
                  </button>
                </article>
              ))
            )}
          </div>
        </section>

        {/* Diskusi Terbaru */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-semibold text-[#102D50]">
              Diskusi Terbaru
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('forum')}
              className="text-[13px] font-semibold text-[#004AC6] hover:underline cursor-pointer"
            >
              Buka forum
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {visibleThreads.length === 0 ? (
              <div className="rounded-xl border border-[#CBD5E1] bg-white p-5 text-[14px] text-[#64748B]">
                Tidak ada diskusi yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              visibleThreads.map((thread, index) => (
                <article
                  key={thread.id}
                  onClick={() => onNavigate('forum')}
                  className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5 flex flex-col gap-2 hover:border-[#004AC6] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        index === 0
                          ? 'bg-[#E8EEF7] text-[#004AC6]'
                          : 'bg-[#102D50] text-white'
                      }`}
                    >
                      {index === 0 ? 'PPLG × DKV' : thread.major}
                    </span>
                    <span className="text-[12px] text-[#64748B]">
                      {thread.timeAgo} · {index === 0 ? '8' : '5'} balasan
                    </span>
                  </div>
                  <h3 className="font-display text-[15px] font-semibold text-[#102D50] leading-snug">
                    {thread.title}
                  </h3>
                  <p className="text-[13px] text-[#475569]">
                    {index === 0
                      ? 'Ditanyakan oleh Bagas (X PPLG 1) · Sudah dijawab oleh Nadia (XII DKV)'
                      : 'Ditanyakan oleh Farhan (XI TJKT 3) · Terbuka untuk diskusi'}
                  </p>
                </article>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Study Group & Proyek Kolaborasi */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Study Group Aktif */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-semibold text-[#102D50]">
              Study Group Aktif
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('study-group')}
              className="text-[13px] font-semibold text-[#004AC6] hover:underline cursor-pointer"
            >
              Kelola kelompok
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {visibleGroups.length === 0 ? (
              <div className="rounded-xl border border-[#CBD5E1] bg-white p-5 text-[14px] text-[#64748B]">
                Tidak ada study group yang cocok.
              </div>
            ) : (
              visibleGroups.map((group) => (
                <article
                  key={group.id}
                  className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[15px] font-semibold text-[#102D50]">
                      {group.title}
                    </h3>
                    <p className="text-[13px] text-[#475569]">
                      Topik: {group.topic.replace('Topik: ', '')} ·{' '}
                      <span className="tabular-nums">
                        {group.membersCurrent}/{group.membersMax} anggota
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleStudyGroupJoin(group.id)}
                    className={`shrink-0 rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      group.joined
                        ? 'bg-[#E8EEF7] text-[#004AC6]'
                        : 'border border-[#CBD5E1] bg-white text-[#102D50] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {group.joined ? 'Sudah Gabung' : 'Gabung'}
                  </button>
                </article>
              ))
            )}
          </div>
        </section>

        {/* Proyek Kolaborasi */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-semibold text-[#102D50]">
              Proyek Kolaborasi
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('project-collab')}
              className="text-[13px] font-semibold text-[#004AC6] hover:underline cursor-pointer"
            >
              Semua proyek
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {visibleProjects.length === 0 ? (
              <div className="rounded-xl border border-[#CBD5E1] bg-white p-5 text-[14px] text-[#64748B]">
                Tidak ada proyek yang cocok.
              </div>
            ) : (
              visibleProjects.map((proj, index) => (
                <article
                  key={proj.id}
                  className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[15px] font-semibold text-[#102D50]">
                      {proj.title}
                    </h3>
                    <p className="text-[13px] text-[#475569]">
                      {index === 0
                        ? 'Butuh: 1 TJKT (Deployment) & 1 DKV (Ikon)'
                        : 'Butuh: 2 PPLG (Frontend JS) · Tim: DKV & PPLG'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleProjectRequest(proj.id)}
                    className={`shrink-0 rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      proj.requested
                        ? 'bg-[#E8EEF7] text-[#004AC6]'
                        : 'bg-[#004AC6] text-white hover:bg-[#003DA5]'
                    }`}
                  >
                    {proj.requested ? 'Permintaan Terkirim' : 'Ajukan Gabung'}
                  </button>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
};
