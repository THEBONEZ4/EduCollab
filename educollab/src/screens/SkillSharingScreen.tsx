import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { ScreenId, SkillArticle, SkillCategory, StudentProfile } from '../types';
import { AppShell } from '../components/AppShell';
import { Modal } from '../components/Modal';

interface SkillSharingScreenProps {
  onNavigate: (screen: ScreenId) => void;
  profile: StudentProfile;
  articles: SkillArticle[];
  onAddArticle: (article: Omit<SkillArticle, 'id'>) => void;
}

const CATEGORIES: ('Semua' | SkillCategory)[] = [
  'Semua',
  'Programming',
  'UI/UX & Desain',
  'Jaringan & Server',
];

export const SkillSharingScreen: React.FC<SkillSharingScreenProps> = ({
  onNavigate,
  profile,
  articles,
  onAddArticle,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | SkillCategory>('Semua');
  const [readingArticle, setReadingArticle] = useState<SkillArticle | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  // New skill sharing form
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Programming');
  const [readTime, setReadTime] = useState('6 menit baca');
  const [excerpt, setExcerpt] = useState('');
  const [contentBody, setContentBody] = useState('');

  const filtered = articles.filter((art) => {
    const matchesCat = selectedCategory === 'Semua' || art.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.author.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim()) return;
    const paragraphs = contentBody
      .split('\n')
      .map((p) => p.trim())
      .filter(Boolean);
    onAddArticle({
      title: title.trim(),
      category,
      readTime: readTime.trim() || '5 menit baca',
      excerpt: excerpt.trim(),
      author: profile.name,
      authorClass: profile.profileClass,
      content: paragraphs.length > 0 ? paragraphs : [excerpt.trim()],
    });
    setTitle('');
    setExcerpt('');
    setContentBody('');
    setCreateOpen(false);
  };

  return (
    <AppShell
      activeScreen="skill-sharing"
      onNavigate={onNavigate}
      profile={profile}
      mobileTitle="Skill Sharing"
      searchPlaceholder="Cari materi keahlian (Figma, JS, Mikrotik)..."
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
      primaryCtaLabel="Bagikan Keahlian"
      onPrimaryCtaClick={() => setCreateOpen(true)}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-[22px] sm:text-[26px] font-semibold text-[#102D50]">
              Skill Sharing &amp; Materi Siswa
            </h1>
            <p className="text-[14px] text-[#475569]">
              Pertukaran materi praktis yang ditulis oleh siswa PPLG, TJKT, dan DKV.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-lg bg-[#004AC6] px-3.5 py-2 text-[13px] font-semibold text-white shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Bagikan</span>
          </button>
        </div>

        <label className="relative lg:hidden">
          <span className="sr-only">Cari materi keahlian</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari materi keahlian (Figma, JS, Mikrotik)..."
            className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2.5 pl-10 pr-4 text-[14px] text-[#102D50] placeholder:text-[#64748B] focus:border-[#004AC6] focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#004AC6] text-white'
                    : 'border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#102D50]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Articles Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-xl border border-[#CBD5E1] bg-white p-8 text-center">
            <p className="font-display text-[16px] font-semibold text-[#102D50]">
              Materi keahlian belum ditemukan
            </p>
            <p className="mt-1 text-[14px] text-[#475569]">
              Coba kata kunci lain atau bagikan rangkuman belajarmu sendiri.
            </p>
          </div>
        ) : (
          filtered.map((article) => (
            <article
              key={article.id}
              className="rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      article.category === 'UI/UX & Desain'
                        ? 'bg-[#D8F6FF] text-[#003640]'
                        : article.category === 'Programming'
                          ? 'bg-[#E8EEF7] text-[#004AC6]'
                          : 'bg-[#102D50] text-white'
                    }`}
                  >
                    {article.category}
                  </span>
                  <span className="text-[12px] text-[#64748B]">
                    {article.readTime}
                  </span>
                </div>

                <h2 className="font-display text-[18px] font-semibold text-[#102D50] leading-snug">
                  {article.title}
                </h2>
                <p className="text-[14px] leading-[1.6] text-[#475569]">
                  {article.excerpt}
                </p>
              </div>

              <div className="border-t border-[#CBD5E1] pt-4 flex items-center justify-between gap-3">
                <span className="text-[12px] font-medium text-[#475569] truncate">
                  {article.author} · {article.authorClass}
                </span>
                <button
                  type="button"
                  onClick={() => setReadingArticle(article)}
                  className="shrink-0 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#004AC6] hover:bg-[#E8EEF7] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Baca Materi
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      {/* Article Reader Modal */}
      <Modal
        isOpen={Boolean(readingArticle)}
        onClose={() => setReadingArticle(null)}
        title={readingArticle?.title || ''}
        subtitle={
          readingArticle
            ? `${readingArticle.category} · ${readingArticle.author} (${readingArticle.authorClass}) · ${readingArticle.readTime}`
            : ''
        }
      >
        {readingArticle && (
          <div className="flex flex-col gap-4">
            {readingArticle.content.map((para, idx) => (
              <p key={idx} className="text-[14px] leading-[1.7] text-[#334155]">
                {para}
              </p>
            ))}
            <div className="pt-3 border-t border-[#CBD5E1] flex justify-end">
              <button
                type="button"
                onClick={() => setReadingArticle(null)}
                className="rounded-lg bg-[#004AC6] px-4 py-2 text-[14px] font-semibold text-white cursor-pointer"
              >
                Selesai Membaca
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Share Skill Modal */}
      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Bagikan Keahlian Baru"
        subtitle="Tulis panduan singkat agar siswa jurusan lain dapat mempelajarinya."
      >
        <form onSubmit={handleCreateSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#102D50]">
                Kategori
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SkillCategory)}
                className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-[14px] text-[#102D50]"
              >
                <option value="Programming">Programming</option>
                <option value="UI/UX & Desain">UI/UX &amp; Desain</option>
                <option value="Jaringan & Server">Jaringan &amp; Server</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#102D50]">
                Estimasi Baca
              </span>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="6 menit baca"
                className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-[14px] text-[#102D50]"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Judul Materi
            </span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Dasar Grid 8px di Figma untuk Programmer"
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Ringkasan Singkat
            </span>
            <textarea
              rows={2}
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Ringkas poin utama yang akan dipelajari pembaca..."
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[14px] text-[#102D50]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Isi Tutorial Lengkap (Opsional)
            </span>
            <textarea
              rows={4}
              value={contentBody}
              onChange={(e) => setContentBody(e.target.value)}
              placeholder="Tulis langkah-langkah praktis di sini..."
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[14px] text-[#102D50]"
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
              Publikasikan Materi
            </button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};
