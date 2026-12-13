import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { CollabProject, ScreenId, StudentProfile } from '../types';
import { AppShell } from '../components/AppShell';
import { Modal } from '../components/Modal';

interface ProjectCollabScreenProps {
  onNavigate: (screen: ScreenId) => void;
  profile: StudentProfile;
  projects: CollabProject[];
  onToggleRequest: (id: string) => void;
  onAddProject: (project: Omit<CollabProject, 'id' | 'requested'>) => void;
}

export const ProjectCollabScreen: React.FC<ProjectCollabScreenProps> = ({
  onNavigate,
  profile,
  projects,
  onToggleRequest,
  onAddProject,
}) => {
  const [createOpen, setCreateOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [rolesText, setRolesText] = useState('DKV (UI/UX), TJKT (Deployment)');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    const roles = rolesText
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean);
    onAddProject({
      initiator: `Inisiator: ${profile.name} (${profile.major})`,
      title: title.trim(),
      description: description.trim(),
      neededRoles: roles.length > 0 ? roles : ['PPLG', 'DKV'],
    });
    setTitle('');
    setDescription('');
    setCreateOpen(false);
  };

  return (
    <AppShell
      activeScreen="project-collab"
      onNavigate={onNavigate}
      profile={profile}
      mobileTitle="Proyek Kolaborasi"
      desktopTitle="Project Collaboration"
      primaryCtaLabel="Buat Proyek"
      onPrimaryCtaClick={() => setCreateOpen(true)}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-[22px] sm:text-[26px] font-semibold text-[#102D50]">
            Proyek Lintas Jurusan
          </h2>
          <p className="text-[14px] text-[#475569]">
            Cari anggota tim atau ajukan permintaan bergabung ke proyek teknologi
            sekolah.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="lg:hidden inline-flex items-center gap-1.5 rounded-lg bg-[#004AC6] px-3.5 py-2 text-[13px] font-semibold text-white shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Buat Proyek</span>
        </button>
      </div>

      {/* Projects Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <article
            key={project.id}
            className="rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col gap-3">
              <span className="text-[12px] font-medium text-[#64748B]">
                {project.initiator}
              </span>

              <h3 className="font-display text-[18px] font-semibold text-[#102D50] leading-snug">
                {project.title}
              </h3>

              <p className="text-[14px] leading-[1.6] text-[#475569]">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.neededRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 text-[12px] font-medium text-[#102D50]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleRequest(project.id)}
              className={`w-full rounded-lg py-2.5 text-[14px] font-semibold transition-colors cursor-pointer ${
                project.requested
                  ? 'bg-[#E8EEF7] text-[#004AC6]'
                  : 'bg-[#004AC6] text-white hover:bg-[#003DA5]'
              }`}
            >
              {project.requested
                ? 'Permintaan Bergabung Terkirim'
                : 'Ajukan Bergabung'}
            </button>
          </article>
        ))}
      </section>

      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Buat Proyek Kolaborasi"
        subtitle="Ajak siswa PPLG, TJKT, dan DKV berkolaborasi membangun karya nyata."
      >
        <form onSubmit={handleCreate} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Nama Proyek
            </span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Aplikasi Peminjaman Alat Lab"
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Deskripsi Singkat
            </span>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan tujuan proyek dan manfaatnya untuk siswa atau sekolah..."
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[14px] text-[#102D50]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Peran yang Dibutuhkan (pisahkan dengan koma)
            </span>
            <input
              type="text"
              value={rolesText}
              onChange={(e) => setRolesText(e.target.value)}
              placeholder="DKV (UI/UX), TJKT (Deployment)"
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50]"
            />
          </label>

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
              Terbitkan Proyek
            </button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};
