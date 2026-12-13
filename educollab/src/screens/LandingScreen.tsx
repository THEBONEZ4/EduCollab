import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  FolderKanban,
  Globe,
  Menu,
  MessageSquare,
  Users,
  X,
} from 'lucide-react';
import { ScreenId } from '../types';
import { EduCollabLogo } from '../components/EduCollabLogo';

interface LandingScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#102D50]">
      {/* Header - Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#CBD5E1] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 lg:h-20 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          <EduCollabLogo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#475569]"
          >
            <button
              type="button"
              onClick={() => scrollToSection('fitur')}
              className="hover:text-[#004AC6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Fitur
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('sdg17')}
              className="hover:text-[#004AC6] transition-colors cursor-pointer whitespace-nowrap"
            >
              SDG 17
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('kolaborasi')}
              className="hover:text-[#004AC6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Kolaborasi
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('komunitas')}
              className="hover:text-[#004AC6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Komunitas
            </button>
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#102D50] hover:bg-[#F8FAFC] transition-colors cursor-pointer whitespace-nowrap"
            >
              Explore Community
            </button>
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="rounded-lg bg-[#004AC6] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#003DA5] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              Join EduCollab
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Buka menu navigasi"
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#102D50] hover:bg-[#F1F5F9] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#CBD5E1] bg-white px-4 py-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => scrollToSection('fitur')}
                className="rounded-lg px-3 py-2 text-left text-[14px] font-medium text-[#102D50] hover:bg-[#F1F5F9]"
              >
                Fitur
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('sdg17')}
                className="rounded-lg px-3 py-2 text-left text-[14px] font-medium text-[#102D50] hover:bg-[#F1F5F9]"
              >
                SDG 17
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('kolaborasi')}
                className="rounded-lg px-3 py-2 text-left text-[14px] font-medium text-[#102D50] hover:bg-[#F1F5F9]"
              >
                Kolaborasi
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('komunitas')}
                className="rounded-lg px-3 py-2 text-left text-[14px] font-medium text-[#102D50] hover:bg-[#F1F5F9]"
              >
                Komunitas
              </button>
            </div>
            <div className="flex flex-col gap-2 pt-2 border-t border-[#CBD5E1]">
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="w-full rounded-lg bg-[#004AC6] px-4 py-2.5 text-[14px] font-semibold text-white"
              >
                Join EduCollab
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#102D50]"
              >
                Explore Community
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-[#CBD5E1] bg-white py-10 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E8EEF7] px-3.5 py-1.5 text-[12px] font-semibold text-[#004AC6]">
                <Globe className="h-3.5 w-3.5 shrink-0" />
                <span>SDG 17 · PPLG × TJKT × DKV</span>
              </div>

              <h1 className="font-display text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.15] tracking-[-0.02em] text-[#102D50]">
                Learn Together.
                <br />
                Create Together.
              </h1>

              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#475569] max-w-xl">
                EduCollab is a student-powered learning and collaboration platform
                that connects students through skills, knowledge, and creativity.
                Berbagi keahlian, temukan mentor sebaya, dan bangun proyek nyata
                lintas jurusan.
              </p>

              <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#004AC6] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#003DA5] transition-colors cursor-pointer shadow-xs"
                >
                  <span>Join EduCollab</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-6 py-3 text-[14px] font-semibold text-[#102D50] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  Explore Community
                </button>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#CBD5E1] bg-[#F1F5F9] p-4 sm:p-5 flex flex-col gap-4">
                <div className="overflow-hidden rounded-xl border border-[#CBD5E1]/70 bg-white">
                  <img
                    src="/images/hero-collab.png"
                    alt="Siswa PPLG, TJKT, dan DKV berkolaborasi bersama di ruang belajar digital EduCollab"
                    className="w-full h-[200px] sm:h-[280px] lg:h-[310px] object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  <div className="rounded-lg border border-[#CBD5E1] bg-white p-3">
                    <div className="font-mono-code text-[12px] font-semibold text-[#004AC6]">
                      PPLG
                    </div>
                    <div className="mt-0.5 text-[12px] font-medium text-[#475569] leading-4">
                      Web, App &amp; Logika
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#CBD5E1] bg-white p-3">
                    <div className="font-mono-code text-[12px] font-semibold text-[#00687A]">
                      DKV
                    </div>
                    <div className="mt-0.5 text-[12px] font-medium text-[#475569] leading-4">
                      UI/UX &amp; Visual
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#CBD5E1] bg-white p-3">
                    <div className="font-mono-code text-[12px] font-semibold text-[#102D50]">
                      TJKT
                    </div>
                    <div className="mt-0.5 text-[12px] font-medium text-[#475569] leading-4">
                      Server &amp; Jaringan
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Community Stats Section */}
        <section className="border-b border-[#CBD5E1] bg-[#F8FAFC] py-10 sm:py-12">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <article className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6">
              <div className="font-display text-[28px] sm:text-[32px] font-bold text-[#004AC6] tabular-nums leading-tight">
                148
              </div>
              <div className="mt-1 text-[14px] font-semibold text-[#102D50]">
                Siswa Aktif
              </div>
              <div className="mt-0.5 text-[12px] text-[#475569]">
                Tergabung dari kelas X–XII
              </div>
            </article>

            <article className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6">
              <div className="font-display text-[28px] sm:text-[32px] font-bold text-[#00687A] tabular-nums leading-tight">
                3
              </div>
              <div className="mt-1 text-[14px] font-semibold text-[#102D50]">
                Jurusan Terhubung
              </div>
              <div className="mt-0.5 text-[12px] text-[#475569]">
                PPLG, TJKT, dan DKV
              </div>
            </article>

            <article className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6">
              <div className="font-display text-[28px] sm:text-[32px] font-bold text-[#102D50] tabular-nums leading-tight">
                24
              </div>
              <div className="mt-1 text-[14px] font-semibold text-[#102D50]">
                Proyek Kolaborasi
              </div>
              <div className="mt-0.5 text-[12px] text-[#475569]">
                Karya lintas keahlian aktif
              </div>
            </article>

            <article className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6">
              <div className="font-display text-[28px] sm:text-[32px] font-bold text-[#004AC6] tabular-nums leading-tight">
                64
              </div>
              <div className="mt-1 text-[14px] font-semibold text-[#102D50]">
                Materi Keahlian
              </div>
              <div className="mt-0.5 text-[12px] text-[#475569]">
                Ditulis langsung oleh siswa
              </div>
            </article>
          </div>
        </section>

        {/* Features Preview Section */}
        <section id="fitur" className="bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 flex flex-col gap-8">
            <div className="max-w-[672px] flex flex-col gap-2">
              <h2 className="font-display text-[26px] sm:text-[34px] font-semibold leading-[1.24] tracking-[-0.01em] text-[#102D50]">
                Satu Ruang untuk Belajar, Bertanya, dan Berkarya Bersama
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#475569]">
                Lima fitur utama EduCollab dirancang agar siswa dapat saling
                melengkapi keahlian di luar batas ruang kelas masing-masing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
              {/* Feature 1 (Wide) */}
              <article
                onClick={() => onNavigate('forum')}
                className="md:col-span-3 rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col justify-between gap-4 hover:border-[#004AC6] transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8EEF7] text-[#004AC6]">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[#102D50] leading-7">
                    Discussion Forum
                  </h3>
                  <p className="text-[14px] leading-[1.57] text-[#475569]">
                    Ajukan pertanyaan teknis, bantu jawab kendala teman, dan filter
                    diskusi berdasarkan jurusan PPLG, TJKT, atau DKV.
                  </p>
                </div>
                <div className="font-mono-code text-[12px] font-medium text-[#004AC6]">
                  Tanya Jawab &amp; Komentar Terstruktur
                </div>
              </article>

              {/* Feature 2 (Wide) */}
              <article
                onClick={() => onNavigate('skill-sharing')}
                className="md:col-span-3 rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col justify-between gap-4 hover:border-[#00687A] transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D8F6FF] text-[#00687A]">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[#102D50] leading-7">
                    Skill Sharing
                  </h3>
                  <p className="text-[14px] leading-[1.57] text-[#475569]">
                    Bagikan rangkuman materi dan tutorial praktis: dari dasar Figma
                    untuk programmer hingga konfigurasi server Linux untuk desainer.
                  </p>
                </div>
                <div className="font-mono-code text-[12px] font-medium text-[#00687A]">
                  Pertukaran Ilmu Antarjurusan
                </div>
              </article>

              {/* Feature 3 */}
              <article
                onClick={() => onNavigate('find-mentor')}
                className="md:col-span-2 rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col justify-between gap-4 hover:border-[#004AC6] transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8EEF7] text-[#004AC6]">
                    <Users className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[#102D50] leading-7">
                    Find a Mentor
                  </h3>
                  <p className="text-[14px] leading-[1.57] text-[#475569]">
                    Temukan kakak tingkat atau teman sebaya sesuai keahlian yang
                    ingin kamu pelajari dan ajukan sesi mentoring.
                  </p>
                </div>
                <div className="font-mono-code text-[12px] font-medium text-[#475569]">
                  Bimbingan Sebaya
                </div>
              </article>

              {/* Feature 4 */}
              <article
                onClick={() => onNavigate('study-group')}
                className="md:col-span-2 rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col justify-between gap-4 hover:border-[#004AC6] transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8EEF7] text-[#004AC6]">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[#102D50] leading-7">
                    Study Group
                  </h3>
                  <p className="text-[14px] leading-[1.57] text-[#475569]">
                    Buat atau gabung kelompok belajar mingguan dengan topik
                    terfokus, lengkap dengan jadwal dan jumlah anggota.
                  </p>
                </div>
                <div className="font-mono-code text-[12px] font-medium text-[#475569]">
                  Belajar Terjadwal
                </div>
              </article>

              {/* Feature 5 */}
              <article
                onClick={() => onNavigate('project-collab')}
                className="md:col-span-2 rounded-xl border border-[#CBD5E1] bg-white p-6 flex flex-col justify-between gap-4 hover:border-[#00687A] transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D8F6FF] text-[#00687A]">
                    <FolderKanban className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[#102D50] leading-7">
                    Project Collaboration
                  </h3>
                  <p className="text-[14px] leading-[1.57] text-[#475569]">
                    Cari anggota tim dari jurusan lain untuk membangun aplikasi,
                    sistem jaringan, atau produk digital sekolah.
                  </p>
                </div>
                <div className="font-mono-code text-[12px] font-medium text-[#475569]">
                  Portofolio Lintas Jurusan
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SDG 17 Integration Section */}
        <section
          id="sdg17"
          className="py-14 sm:py-16 text-white"
          style={{
            background: 'linear-gradient(180deg, #102D50 0%, #2466B6 100%)',
          }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col items-start gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1C355C] px-3 py-1 text-[12px] font-semibold text-[#4CD7F6]">
                <Globe className="h-3.5 w-3.5" />
                <span>SDG 17 · Partnerships for the Goals</span>
              </div>

              <h2 className="font-display text-[26px] sm:text-[34px] font-semibold leading-[1.24] tracking-[-0.01em] text-white">
                Membangun Kemitraan Pelajar untuk Dampak Nyata
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#CBD5E1]">
                EduCollab mengadopsi semangat Sustainable Development Goals (SDGs)
                nomor 17 dengan menghubungkan keterampilan siswa lintas jurusan
                agar tidak berjalan sendiri-sendiri.
              </p>

              <div className="w-full border-t border-[#334155] pt-4 mt-2">
                <p className="text-[12px] leading-[1.5] text-[#94A3B8]">
                  Catatan: EduCollab adalah proyek inisiatif komunitas siswa
                  independen di SMK Telkom Purwokerto dan bukan program resmi PBB
                  atau lembaga pemerintah.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#334155] bg-[#142B4D] p-6 flex flex-col gap-1.5">
                <span className="font-mono-code text-[12px] font-medium text-[#4CD7F6]">
                  01 · Partnership
                </span>
                <h3 className="font-display text-[17px] font-semibold text-white">
                  Kolaborasi Antarsiswa
                </h3>
                <p className="text-[14px] leading-[1.55] text-[#CBD5E1]">
                  Menghubungkan siswa kelas X, XI, dan XII dalam kemitraan belajar
                  yang saling menghargai.
                </p>
              </div>

              <div className="rounded-xl border border-[#334155] bg-[#142B4D] p-6 flex flex-col gap-1.5">
                <span className="font-mono-code text-[12px] font-medium text-[#4CD7F6]">
                  02 · Knowledge Sharing
                </span>
                <h3 className="font-display text-[17px] font-semibold text-white">
                  Pertukaran Pengetahuan
                </h3>
                <p className="text-[14px] leading-[1.55] text-[#CBD5E1]">
                  PPLG berbagi logika pemrograman, DKV berbagi desain UI/UX, dan
                  TJKT berbagi infrastruktur jaringan.
                </p>
              </div>

              <div className="rounded-xl border border-[#334155] bg-[#142B4D] p-6 flex flex-col gap-1.5">
                <span className="font-mono-code text-[12px] font-medium text-[#4CD7F6]">
                  03 · Technology
                </span>
                <h3 className="font-display text-[17px] font-semibold text-white">
                  Pemanfaatan Teknologi
                </h3>
                <p className="text-[14px] leading-[1.55] text-[#CBD5E1]">
                  Platform digital ringan yang mudah diakses dari laptop maupun
                  smartphone di lingkungan sekolah.
                </p>
              </div>

              <div className="rounded-xl border border-[#334155] bg-[#142B4D] p-6 flex flex-col gap-1.5">
                <span className="font-mono-code text-[12px] font-medium text-[#4CD7F6]">
                  04 · Collaboration &amp; Capacity
                </span>
                <h3 className="font-display text-[17px] font-semibold text-white">
                  Proyek &amp; Kapasitas
                </h3>
                <p className="text-[14px] leading-[1.55] text-[#CBD5E1]">
                  Mengasah keterampilan kerja tim nyata melalui proyek lintas
                  jurusan dan pendampingan mentor.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Collaboration Activity Section */}
        <section
          id="kolaborasi"
          className="border-t border-b border-[#CBD5E1] bg-white py-14 sm:py-16"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-[24px] sm:text-[28px] font-semibold text-[#102D50]">
                  Aktivitas Kolaborasi Terbaru
                </h2>
                <p className="mt-1 text-[14px] sm:text-[15px] text-[#475569]">
                  Contoh nyata bagaimana siswa PPLG, TJKT, dan DKV saling membantu
                  di EduCollab.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="self-start sm:self-auto rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#102D50] hover:bg-[#F8FAFC] transition-colors cursor-pointer whitespace-nowrap"
              >
                Mulai Kolaborasi
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article
                onClick={() => onNavigate('project-collab')}
                className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-6 flex flex-col justify-between gap-4 hover:border-[#004AC6] transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E8EEF7] px-2.5 py-1 text-[12px] font-semibold text-[#004AC6]">
                      PPLG × DKV
                    </span>
                    <span className="text-[12px] font-medium text-[#64748B]">
                      2 jam lalu
                    </span>
                  </div>
                  <h3 className="font-display text-[16px] font-semibold text-[#102D50] leading-6">
                    Aplikasi Kantin Digital Sekolah
                  </h3>
                  <p className="text-[14px] leading-[1.57] text-[#475569]">
                    Raka (XI PPLG) dan Nadia (XI DKV) menyelesaikan prototipe alur
                    pemesanan dan antarmuka kasir berbasis web.
                  </p>
                </div>
                <div className="text-[12px] font-medium text-[#004AC6]">
                  Status: Mencari 1 siswa TJKT untuk deployment
                </div>
              </article>

              <article
                onClick={() => onNavigate('skill-sharing')}
                className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-6 flex flex-col justify-between gap-4 hover:border-[#00687A] transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#102D50] px-2.5 py-1 text-[12px] font-semibold text-white">
                      TJKT × PPLG
                    </span>
                    <span className="text-[12px] font-medium text-[#64748B]">
                      5 jam lalu
                    </span>
                  </div>
                  <h3 className="font-display text-[16px] font-semibold text-[#102D50] leading-6">
                    Setup Server Lokal &amp; Reverse Proxy
                  </h3>
                  <p className="text-[14px] leading-[1.57] text-[#475569]">
                    Dimas (XII TJKT) membagikan panduan Nginx dan konfigurasi port
                    forwarding untuk tim proyek aplikasi absensi.
                  </p>
                </div>
                <div className="text-[12px] font-medium text-[#00687A]">
                  Skill Sharing · 18 siswa terbantu
                </div>
              </article>

              <article
                onClick={() => onNavigate('study-group')}
                className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-6 flex flex-col justify-between gap-4 hover:border-[#102D50] transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#D8F6FF] px-2.5 py-1 text-[12px] font-semibold text-[#003640]">
                      DKV × PPLG
                    </span>
                    <span className="text-[12px] font-medium text-[#64748B]">
                      Kemarin
                    </span>
                  </div>
                  <h3 className="font-display text-[16px] font-semibold text-[#102D50] leading-6">
                    Study Group: UI/UX untuk Programmer
                  </h3>
                  <p className="text-[14px] leading-[1.57] text-[#475569]">
                    Salsa (XII DKV) membuka sesi pengenalan sistem warna, grid 8px,
                    dan tipografi agar kode frontend lebih rapi.
                  </p>
                </div>
                <div className="text-[12px] font-medium text-[#102D50]">
                  Study Group · 12/15 anggota bergabung
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="komunitas" className="bg-[#F8FAFC] py-8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <EduCollabLogo size="sm" showTagline={false} />
            <p className="text-[14px] text-[#475569]">
              Platform kolaborasi belajar siswa . Mendukung SDG 17.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[12px] font-medium text-[#475569]">
            <button
              type="button"
              onClick={() => scrollToSection('fitur')}
              className="hover:text-[#004AC6] cursor-pointer"
            >
              Fitur Utama
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('sdg17')}
              className="hover:text-[#004AC6] cursor-pointer"
            >
              SDG 17
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('kolaborasi')}
              className="hover:text-[#004AC6] cursor-pointer"
            >
              Aktivitas
            </button>
            <span>Keamanan &amp; Moderasi Komunitas Sekolah</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
