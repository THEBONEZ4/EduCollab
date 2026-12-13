import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { MajorType, Mentor, ScreenId, StudentProfile } from '../types';
import { AppShell } from '../components/AppShell';
import { Modal } from '../components/Modal';

interface FindMentorScreenProps {
  onNavigate: (screen: ScreenId) => void;
  profile: StudentProfile;
  mentors: Mentor[];
  onToggleMentorRequest: (id: string) => void;
}

const FILTERS: ('Semua' | MajorType)[] = ['Semua', 'PPLG', 'TJKT', 'DKV'];

export const FindMentorScreen: React.FC<FindMentorScreenProps> = ({
  onNavigate,
  profile,
  mentors,
  onToggleMentorRequest,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMajor, setSelectedMajor] = useState<'Semua' | MajorType>('Semua');
  const [activeMentor, setActiveMentor] = useState<Mentor | null>(null);
  const [topicNote, setTopicNote] = useState('');

  const filtered = mentors.filter((mentor) => {
    const matchesMajor = selectedMajor === 'Semua' || mentor.major === selectedMajor;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      mentor.name.toLowerCase().includes(q) ||
      mentor.bio.toLowerCase().includes(q) ||
      mentor.major.toLowerCase().includes(q) ||
      mentor.skills.some((s) => s.toLowerCase().includes(q));
    return matchesMajor && matchesQuery;
  });

  const handleActionClick = (mentor: Mentor) => {
    if (mentor.requested) {
      onToggleMentorRequest(mentor.id);
    } else {
      setTopicNote('');
      setActiveMentor(mentor);
    }
  };

  const handleConfirmRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMentor) return;
    onToggleMentorRequest(activeMentor.id);
    setActiveMentor(null);
  };

  return (
    <AppShell
      activeScreen="find-mentor"
      onNavigate={onNavigate}
      profile={profile}
      mobileTitle="Cari Mentor"
      searchPlaceholder="Cari nama mentor atau keahlian..."
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
      primaryCtaLabel={undefined}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-[22px] sm:text-[26px] font-semibold text-[#102D50]">
            Find a Mentor
          </h1>
          <p className="text-[14px] text-[#475569]">
            Temukan kakak tingkat atau rekan sebaya yang siap membimbing keahlian
            lintas jurusan.
          </p>
        </div>

        <label className="relative lg:hidden">
          <span className="sr-only">Cari nama mentor atau keahlian</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama mentor atau keahlian..."
            className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2.5 pl-10 pr-4 text-[14px] text-[#102D50] placeholder:text-[#64748B] focus:border-[#004AC6] focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => {
            const active = selectedMajor === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedMajor(filter)}
                className={`rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#004AC6] text-white'
                    : 'border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#102D50]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mentor Cards 3-Column Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-xl border border-[#CBD5E1] bg-white p-8 text-center">
            <p className="font-display text-[16px] font-semibold text-[#102D50]">
              Mentor tidak ditemukan
            </p>
            <p className="mt-1 text-[14px] text-[#475569]">
              Coba pilih filter jurusan lain atau ubah kata kunci keahlian.
            </p>
          </div>
        ) : (
          filtered.map((mentor) => (
            <article
              key={mentor.id}
              className="rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[14px] font-bold ${
                      mentor.avatarVariant === 'cyan'
                        ? 'bg-[#D8F6FF] text-[#003640]'
                        : mentor.avatarVariant === 'navy'
                          ? 'bg-[#102D50] text-white'
                          : 'bg-[#004AC6] text-white'
                    }`}
                  >
                    {mentor.initials}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-[17px] font-semibold text-[#102D50] truncate">
                      {mentor.name}
                    </h2>
                    <div className="text-[12px] font-medium text-[#64748B]">
                      {mentor.classLabel}
                    </div>
                  </div>
                </div>

                <p className="text-[14px] leading-[1.6] text-[#475569]">
                  {mentor.bio}
                </p>

                <div className="flex flex-wrap gap-2">
                  {mentor.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 text-[12px] font-medium text-[#102D50]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleActionClick(mentor)}
                className={`w-full rounded-lg py-2.5 text-[14px] font-semibold transition-colors cursor-pointer ${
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
      </section>

      <Modal
        isOpen={Boolean(activeMentor)}
        onClose={() => setActiveMentor(null)}
        title={`Ajukan Mentoring — ${activeMentor?.name || ''}`}
        subtitle={activeMentor?.classLabel}
      >
        <form onSubmit={handleConfirmRequest} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Topik yang Ingin Dipelajari
            </span>
            <textarea
              rows={3}
              required
              value={topicNote}
              onChange={(e) => setTopicNote(e.target.value)}
              placeholder="Contoh: Saya ingin belajar membaca grid 8px Figma dan konversi ke Tailwind CSS..."
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50] focus:border-[#004AC6] focus:outline-none"
            />
          </label>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setActiveMentor(null)}
              className="rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-[14px] font-semibold text-[#475569] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#004AC6] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#003DA5] cursor-pointer"
            >
              Kirim Permintaan
            </button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};
