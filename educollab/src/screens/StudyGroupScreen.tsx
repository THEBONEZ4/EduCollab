import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { ScreenId, StudentProfile, StudyGroup } from '../types';
import { AppShell } from '../components/AppShell';
import { Modal } from '../components/Modal';

interface StudyGroupScreenProps {
  onNavigate: (screen: ScreenId) => void;
  profile: StudentProfile;
  groups: StudyGroup[];
  onToggleJoin: (id: string) => void;
  onAddGroup: (group: Omit<StudyGroup, 'id' | 'joined'>) => void;
}

export const StudyGroupScreen: React.FC<StudyGroupScreenProps> = ({
  onNavigate,
  profile,
  groups,
  onToggleJoin,
  onAddGroup,
}) => {
  const [createOpen, setCreateOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [schedule, setSchedule] = useState('Jumat, 15.30 WIB');
  const [membersMax, setMembersMax] = useState(15);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !topic.trim()) return;
    onAddGroup({
      title: title.trim(),
      topic: topic.trim().startsWith('Topik:') ? topic.trim() : `Topik: ${topic.trim()}`,
      schedule: schedule.trim() || 'Jumat, 15.30 WIB',
      membersCurrent: 1,
      membersMax: Number(membersMax) || 15,
    });
    setTitle('');
    setTopic('');
    setCreateOpen(false);
  };

  return (
    <AppShell
      activeScreen="study-group"
      onNavigate={onNavigate}
      profile={profile}
      mobileTitle="Study Group"
      desktopTitle="Study Group"
      primaryCtaLabel="Buat Kelompok Belajar"
      onPrimaryCtaClick={() => setCreateOpen(true)}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-[22px] sm:text-[26px] font-semibold text-[#102D50]">
            Kelompok Belajar Aktif
          </h2>
          <p className="text-[14px] text-[#475569]">
            Belajar rutin bersama teman lintas jurusan dengan topik terarah.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="lg:hidden inline-flex items-center gap-1.5 rounded-lg bg-[#004AC6] px-3.5 py-2 text-[13px] font-semibold text-white shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Buat</span>
        </button>
      </div>

      {/* Study Groups Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => (
          <article
            key={group.id}
            className="rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 font-medium text-[#102D50]">
                  {group.schedule}
                </span>
                <span className="font-medium text-[#64748B] tabular-nums">
                  {group.membersCurrent}/{group.membersMax} anggota
                </span>
              </div>

              <h3 className="font-display text-[18px] font-semibold text-[#102D50] leading-snug">
                {group.title}
              </h3>

              <p className="text-[14px] leading-[1.57] text-[#475569]">
                {group.topic}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleJoin(group.id)}
              className={`w-full rounded-lg py-2.5 text-[14px] font-semibold transition-colors cursor-pointer ${
                group.joined
                  ? 'bg-[#E8EEF7] text-[#004AC6]'
                  : 'bg-[#004AC6] text-white hover:bg-[#003DA5]'
              }`}
            >
              {group.joined ? 'Sudah Bergabung' : 'Gabung Kelompok'}
            </button>
          </article>
        ))}
      </section>

      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Buat Kelompok Belajar Baru"
        subtitle="Ajak teman lintas jurusan belajar bersama secara terjadwal."
      >
        <form onSubmit={handleCreate} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Nama Kelompok Belajar
            </span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Desain Sistem & Prototyping"
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Topik Pembahasan
            </span>
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Contoh: Komponen Reaktif & Aksesibilitas Web"
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50]"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#102D50]">
                Jadwal Rutin
              </span>
              <input
                type="text"
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
                placeholder="Jumat, 15.30 WIB"
                className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[14px] text-[#102D50]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#102D50]">
                Kuota Maksimal
              </span>
              <input
                type="number"
                min={2}
                max={30}
                value={membersMax}
                onChange={(e) => setMembersMax(Number(e.target.value))}
                className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[14px] text-[#102D50]"
              />
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-[14px] font-semibold text-[#475569] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#004AC6] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#003DA5] cursor-pointer"
            >
              Buat Kelompok
            </button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};
