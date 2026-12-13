import React, { useState } from 'react';
import { Flag, Plus, Search } from 'lucide-react';
import { ForumThread, MajorType, ScreenId, StudentProfile } from '../types';
import { AppShell } from '../components/AppShell';
import { Modal } from '../components/Modal';

interface ForumScreenProps {
  onNavigate: (screen: ScreenId) => void;
  profile: StudentProfile;
  threads: ForumThread[];
  onAddThread: (thread: Omit<ForumThread, 'id' | 'timeAgo' | 'replies'>) => void;
  onAddReply: (threadId: string, content: string) => void;
  onToggleReport: (threadId: string) => void;
}

const FILTERS: ('Semua' | MajorType)[] = ['Semua', 'PPLG', 'TJKT', 'DKV'];

export const ForumScreen: React.FC<ForumScreenProps> = ({
  onNavigate,
  profile,
  threads,
  onAddThread,
  onAddReply,
  onToggleReport,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMajor, setSelectedMajor] = useState<'Semua' | MajorType>('Semua');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [createOpen, setCreateOpen] = useState(false);

  // Create question form state
  const [newMajor, setNewMajor] = useState<MajorType>(profile.major);
  const [newTopic, setNewTopic] = useState('Coding & Web');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');

  const filteredThreads = threads.filter((thread) => {
    const matchesMajor = selectedMajor === 'Semua' || thread.major === selectedMajor;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      thread.title.toLowerCase().includes(q) ||
      thread.body.toLowerCase().includes(q) ||
      thread.topicTag.toLowerCase().includes(q) ||
      thread.author.toLowerCase().includes(q);
    return matchesMajor && matchesQuery;
  });

  const handleReplySubmit = (e: React.FormEvent, threadId: string) => {
    e.preventDefault();
    const text = (replyDrafts[threadId] || '').trim();
    if (!text) return;
    onAddReply(threadId, text);
    setReplyDrafts((prev) => ({ ...prev, [threadId]: '' }));
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    onAddThread({
      major: newMajor,
      topicTag: newTopic.trim() || 'Diskusi Umum',
      title: newTitle.trim(),
      body: newBody.trim(),
      author: `Oleh ${profile.name} (${profile.profileClass})`,
    });
    setNewTitle('');
    setNewBody('');
    setCreateOpen(false);
  };

  return (
    <AppShell
      activeScreen="forum"
      onNavigate={onNavigate}
      profile={profile}
      mobileTitle="Forum Diskusi"
      searchPlaceholder="Cari pertanyaan atau topik diskusi..."
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
      primaryCtaLabel="Buat Pertanyaan"
      onPrimaryCtaClick={() => setCreateOpen(true)}
    >
      {/* Header + Mobile Create CTA & Search */}
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-[22px] sm:text-[26px] font-semibold text-[#102D50]">
              Forum Diskusi Siswa
            </h1>
            <p className="text-[14px] text-[#475569]">
              Bertanya, berdiskusi, dan bantu teman lintas jurusan dengan sopan dan
              konstruktif.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-lg bg-[#004AC6] px-3.5 py-2 text-[13px] font-semibold text-white shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Pertanyaan</span>
          </button>
        </div>

        {/* Mobile search input */}
        <label className="relative lg:hidden">
          <span className="sr-only">Cari pertanyaan atau topik</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari pertanyaan atau topik..."
            className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2.5 pl-10 pr-4 text-[14px] text-[#102D50] placeholder:text-[#64748B] focus:border-[#004AC6] focus:outline-none"
          />
        </label>

        {/* Major Filter Pills */}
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

      {/* Daftar Diskusi */}
      <section aria-label="Daftar diskusi" className="flex flex-col gap-5">
        {filteredThreads.length === 0 ? (
          <div className="rounded-xl border border-[#CBD5E1] bg-white p-8 text-center">
            <p className="font-display text-[16px] font-semibold text-[#102D50]">
              Belum ada diskusi yang sesuai filter
            </p>
            <p className="mt-1 text-[14px] text-[#475569]">
              Ubah kata kunci pencarian atau buat pertanyaan baru untuk memulai
              diskusi.
            </p>
          </div>
        ) : (
          filteredThreads.map((thread) => (
            <article
              key={thread.id}
              className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 flex flex-col gap-4"
            >
              {/* Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                      thread.major === 'PPLG'
                        ? 'bg-[#E8EEF7] text-[#004AC6]'
                        : thread.major === 'TJKT'
                          ? 'bg-[#102D50] text-white'
                          : 'bg-[#D8F6FF] text-[#003640]'
                    }`}
                  >
                    {thread.major}
                  </span>
                  <span className="rounded-md bg-[#F1F5F9] px-2.5 py-0.5 font-medium text-[#475569]">
                    {thread.topicTag}
                  </span>
                  <span className="text-[#64748B]">{thread.timeAgo}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleReport(thread.id)}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                    thread.reported
                      ? 'bg-amber-50 text-amber-700'
                      : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#102D50]'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>{thread.reported ? 'Dilaporkan' : 'Laporkan'}</span>
                </button>
              </div>

              {/* Question Body */}
              <div className="flex flex-col gap-1.5">
                <h2 className="font-display text-[17px] sm:text-[18px] font-semibold text-[#102D50] leading-snug">
                  {thread.title}
                </h2>
                <p className="text-[14px] leading-[1.6] text-[#475569]">
                  {thread.body}
                </p>
                <span className="text-[12px] font-medium text-[#64748B] pt-1">
                  {thread.author}
                </span>
              </div>

              {/* Replies */}
              <div className="border-t border-[#CBD5E1] pt-4 flex flex-col gap-3">
                <div className="text-[13px] font-semibold text-[#102D50] tabular-nums">
                  {thread.replies.length} Jawaban / Komentar
                </div>

                {thread.replies.map((reply) => (
                  <div
                    key={reply.id}
                    className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3 text-[13px] leading-[1.55] text-[#475569]"
                  >
                    <strong className="font-semibold text-[#102D50]">
                      {reply.author}:
                    </strong>{' '}
                    {reply.content}
                  </div>
                ))}

                <form
                  onSubmit={(e) => handleReplySubmit(e, thread.id)}
                  className="flex items-center gap-2.5 pt-1"
                >
                  <input
                    type="text"
                    value={replyDrafts[thread.id] || ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({
                        ...prev,
                        [thread.id]: e.target.value,
                      }))
                    }
                    placeholder="Tulis jawaban atau komentar..."
                    className="flex-1 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[13px] text-[#102D50] placeholder:text-[#6B7280] focus:border-[#004AC6] focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#004AC6] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#003DA5] transition-colors cursor-pointer shrink-0"
                  >
                    Balas
                  </button>
                </form>
              </div>
            </article>
          ))
        )}
      </section>

      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Buat Pertanyaan Baru"
        subtitle="Ajukan kendala teknis atau ide kolaborasi ke komunitas siswa."
      >
        <form onSubmit={handleCreateSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#102D50]">
                Kategori Jurusan
              </span>
              <select
                value={newMajor}
                onChange={(e) => setNewMajor(e.target.value as MajorType)}
                className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-[14px] text-[#102D50] focus:border-[#004AC6] focus:outline-none"
              >
                <option value="PPLG">PPLG</option>
                <option value="TJKT">TJKT</option>
                <option value="DKV">DKV</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#102D50]">
                Topik
              </span>
              <input
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder="Contoh: Coding & Web"
                className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-[14px] text-[#102D50] focus:border-[#004AC6] focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Judul Pertanyaan
            </span>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Tulis pertanyaan secara jelas dan ringkas"
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50] focus:border-[#004AC6] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-[#102D50]">
              Detail Pertanyaan
            </span>
            <textarea
              rows={4}
              required
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              placeholder="Jelaskan konteks atau kendala yang sedang kamu hadapi..."
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50] focus:border-[#004AC6] focus:outline-none"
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
              Kirim Pertanyaan
            </button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
};
