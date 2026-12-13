import React, { useState } from 'react';
import { Pencil } from 'lucide-react';
import { MajorType, ScreenId, StudentProfile } from '../types';
import { AppShell } from '../components/AppShell';
import { Modal } from '../components/Modal';

interface ProfileScreenProps {
  onNavigate: (screen: ScreenId) => void;
  profile: StudentProfile;
  onUpdateProfile: (updates: Partial<StudentProfile>) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  onNavigate,
  profile,
  onUpdateProfile,
}) => {
  const [editOpen, setEditOpen] = useState(false);
  const [name, setName] = useState(profile.name);
  const [major, setMajor] = useState<MajorType>(profile.major);
  const [profileClass, setProfileClass] = useState(profile.profileClass);
  const [skillsText, setSkillsText] = useState(profile.skills.join(', '));

  const openEdit = () => {
    setName(profile.name);
    setMajor(profile.major);
    setProfileClass(profile.profileClass);
    setSkillsText(profile.skills.join(', '));
    setEditOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim() || profile.name;
    const initials = trimmedName
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('');
    const skills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onUpdateProfile({
      name: trimmedName,
      initials: initials || profile.initials,
      major,
      profileClass: profileClass.trim() || profile.profileClass,
      sidebarClass: profileClass.trim() || profile.sidebarClass,
      skills: skills.length > 0 ? skills : profile.skills,
    });
    setEditOpen(false);
  };

  return (
    <AppShell
      activeScreen="profile"
      onNavigate={onNavigate}
      profile={profile}
      mobileTitle="Profil Siswa"
      desktopTitle="Profil Siswa"
      showSdgBadge={false}
      primaryCtaLabel="Edit Profil"
      onPrimaryCtaClick={openEdit}
    >
      {/* Identity Header Card */}
      <section className="rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-full bg-[#102D50] font-display text-[22px] font-bold text-white">
            {profile.initials}
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-display text-[22px] sm:text-[24px] font-semibold text-[#102D50]">
              {profile.name}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#E8EEF7] px-2.5 py-0.5 text-[12px] font-semibold text-[#004AC6]">
                {profile.major}
              </span>
              <span className="text-[13px] font-medium text-[#475569]">
                {profile.profileClass}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[#CBD5E1] bg-[#F1F5F9] px-2.5 py-1 text-[12px] font-medium text-[#102D50]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={openEdit}
          className="lg:hidden self-start inline-flex items-center gap-1.5 rounded-lg bg-[#004AC6] px-4 py-2 text-[13px] font-semibold text-white cursor-pointer"
        >
          <Pencil className="h-3.5 w-3.5" />
          <span>Edit Profil</span>
        </button>
      </section>

      {/* Kontribusi & Portofolio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col gap-4">
          <h3 className="font-display text-[18px] font-semibold text-[#102D50]">
            Kontribusi Komunitas
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 flex flex-col gap-1">
              <strong className="font-display text-[28px] font-bold text-[#004AC6] tabular-nums leading-tight">
                {profile.discussionsAnswered}
              </strong>
              <span className="text-[13px] font-medium text-[#475569]">
                Diskusi Dijawab
              </span>
            </div>

            <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 flex flex-col gap-1">
              <strong className="font-display text-[28px] font-bold text-[#00687A] tabular-nums leading-tight">
                {profile.materialsWritten}
              </strong>
              <span className="text-[13px] font-medium text-[#475569]">
                Materi Ditulis
              </span>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col gap-4">
          <h3 className="font-display text-[18px] font-semibold text-[#102D50]">
            Portofolio Proyek
          </h3>
          <div className="flex flex-col gap-3">
            {profile.portfolio.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 flex flex-col gap-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="font-display text-[15px] font-semibold text-[#102D50]">
                    {item.title}
                  </strong>
                  <span className="rounded-full bg-[#E8EEF7] px-2.5 py-0.5 text-[11px] font-semibold text-[#004AC6]">
                    {item.role}
                  </span>
                </div>
                <p className="text-[13px] leading-[1.55] text-[#475569]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <Modal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Profil Siswa"
        subtitle="Perbarui informasi identitas jurusan dan keahlianmu."
      >
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Nama Lengkap
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50]"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#102D50]">
                Jurusan
              </span>
              <select
                value={major}
                onChange={(e) => setMajor(e.target.value as MajorType)}
                className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-[14px] text-[#102D50]"
              >
                <option value="PPLG">PPLG</option>
                <option value="TJKT">TJKT</option>
                <option value="DKV">DKV</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#102D50]">
                Kelas
              </span>
              <input
                type="text"
                required
                value={profileClass}
                onChange={(e) => setProfileClass(e.target.value)}
                className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50]"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Keahlian (pisahkan dengan koma)
            </span>
            <input
              type="text"
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              placeholder="HTML/CSS, JavaScript, UI Prototyping"
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50]"
            />
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-[14px] font-semibold text-[#475569] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#004AC6] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#003DA5] cursor-pointer"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};
