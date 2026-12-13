import React, { useState } from 'react';
import { Check, Eye, EyeOff, Globe, Lock, Mail, User } from 'lucide-react';
import { MajorType, ScreenId, StudentProfile } from '../types';
import { EduCollabLogo } from '../components/EduCollabLogo';
import { Modal } from '../components/Modal';

interface LoginScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onLoginSuccess: (updates?: Partial<StudentProfile>) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onNavigate,
  onLoginSuccess,
}) => {
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [emailOrNis, setEmailOrNis] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Registration state
  const [regName, setRegName] = useState('');
  const [regClass, setRegClass] = useState('XI PPLG 2');
  const [regMajor, setRegMajor] = useState<MajorType>('PPLG');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess();
    onNavigate('dashboard');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = regName.trim() || 'Raditya Caesa';
    const initials = trimmedName
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('');
    onLoginSuccess({
      name: trimmedName,
      initials: initials || 'RC',
      sidebarClass: regClass.trim() || `XI ${regMajor} 1`,
      profileClass: regClass.trim() || `XI ${regMajor} 1`,
      major: regMajor,
    });
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] flex flex-col lg:grid lg:grid-cols-12">
      {/* Mobile Top Compact Brand Banner */}
      <header
        className="lg:hidden px-6 py-5 flex flex-col gap-2 text-white"
        style={{
          background: 'linear-gradient(180deg, #102D50 0%, #2466B6 100%)',
        }}
      >
        <EduCollabLogo darkText onClick={() => onNavigate('landing')} />
      </header>

      {/* Desktop Left Brand & SDG 17 Panel */}
      <aside
        className="hidden lg:flex lg:col-span-6 flex-col justify-between p-12 text-white min-h-screen"
        style={{
          background: 'linear-gradient(180deg, #102D50 0%, #2466B6 100%)',
        }}
      >
        <div className="flex flex-col items-start gap-8">
          <EduCollabLogo darkText onClick={() => onNavigate('landing')} />

          <div className="flex flex-col items-start gap-4 max-w-lg mt-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1C355C] px-3 py-1 text-[12px] font-medium text-[#4CD7F6] font-mono-code">
              <Globe className="h-3.5 w-3.5" />
              <span>SDG 17</span>
            </div>

            <h1 className="font-display text-[34px] font-semibold leading-[1.24] tracking-[-0.01em] text-white">
              Masuk ke Ruang
              <br />
              Kolaborasi Lintas Jurusan
            </h1>

            <p className="text-[16px] leading-[1.6] text-[#CBD5E1]">
              Terhubung dengan siswa PPLG, TJKT, dan DKV untuk berdiskusi,
              berbagi keahlian, mencari mentor sebaya, dan membangun proyek
              teknologi bersama.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 w-full max-w-lg">
            <div className="rounded-lg border border-[#334155] bg-[#142B4D] p-4">
              <div className="font-mono-code text-[12px] font-medium text-[#4CD7F6]">
                PPLG
              </div>
              <div className="mt-1 text-[12px] font-medium text-[#CBD5E1]">
                Software &amp; Gim
              </div>
            </div>
            <div className="rounded-lg border border-[#334155] bg-[#142B4D] p-4">
              <div className="font-mono-code text-[12px] font-medium text-[#4CD7F6]">
                TJKT
              </div>
              <div className="mt-1 text-[12px] font-medium text-[#CBD5E1]">
                Jaringan &amp; Server
              </div>
            </div>
            <div className="rounded-lg border border-[#334155] bg-[#142B4D] p-4">
              <div className="font-mono-code text-[12px] font-medium text-[#4CD7F6]">
                DKV
              </div>
              <div className="mt-1 text-[12px] font-medium text-[#CBD5E1]">
                UI/UX &amp; Visual
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#334155] pt-4 max-w-lg">
          <p className="text-[12px] font-medium leading-[1.5] text-[#94A3B8]">
            Khusus lingkungan komunitas belajar siswa . Jaga etika diskusi dan
            keamanan data pribadi.
          </p>
        </div>
      </aside>

      {/* Right Centered Auth Card */}
      <main className="flex-1 lg:col-span-6 flex flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-[448px] rounded-2xl border border-[#CBD5E1] bg-white p-6 sm:p-8 shadow-xs flex flex-col gap-6">
          {/* Segmented Tablist */}
          <div
            role="tablist"
            aria-label="Pilihan autentikasi"
            className="grid grid-cols-2 rounded-lg border border-[#CBD5E1] bg-[#F1F5F9] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={authTab === 'login'}
              onClick={() => setAuthTab('login')}
              className={`rounded-md py-2 text-[14px] font-semibold transition-all cursor-pointer ${
                authTab === 'login'
                  ? 'bg-white text-[#102D50] shadow-xs'
                  : 'text-[#475569] hover:text-[#102D50]'
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authTab === 'register'}
              onClick={() => setAuthTab('register')}
              className={`rounded-md py-2 text-[14px] font-semibold transition-all cursor-pointer ${
                authTab === 'register'
                  ? 'bg-white text-[#102D50] shadow-xs'
                  : 'text-[#475569] hover:text-[#102D50]'
              }`}
            >
              Daftar Siswa
            </button>
          </div>

          {authTab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-[20px] font-semibold text-[#102D50] leading-7">
                  Selamat Datang Kembali
                </h2>
                <p className="text-[14px] leading-[1.57] text-[#475569]">
                  Gunakan email sekolah atau NIS simulasi untuk masuk ke EduCollab.
                </p>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-[#102D50]">
                  Email Sekolah / NIS
                </span>
                <div className="relative flex items-center">
                  <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#64748B]" />
                  <input
                    type="text"
                    value={emailOrNis}
                    onChange={(e) => setEmailOrNis(e.target.value)}
                    placeholder="Email/NIS"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2.5 pl-10 pr-3.5 text-[14px] text-[#102D50] placeholder:text-[#64748B] focus:border-[#004AC6] focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-[#102D50]">
                  Kata Sandi
                </span>
                <div className="relative flex items-center">
                  <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#64748B]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2.5 pl-10 pr-11 text-[14px] text-[#102D50] placeholder:text-[#64748B] focus:border-[#004AC6] focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Tampilkan kata sandi"
                    className="absolute right-2.5 p-1.5 text-[#64748B] hover:text-[#102D50] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </label>

              <div className="flex items-center justify-between gap-4 pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={rememberMe}
                    onClick={() => setRememberMe((prev) => !prev)}
                    className={`flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border transition-colors cursor-pointer ${
                      rememberMe
                        ? 'border-[#004AC6] bg-[#004AC6] text-white'
                        : 'border-[#CBD5E1] bg-white text-transparent'
                    }`}
                  >
                    <Check className="h-3 w-3 stroke-[3]" />
                  </button>
                  <span className="text-[12px] font-medium text-[#475569]">
                    Ingat sesi saya
                  </span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setForgotSent(false);
                    setForgotModalOpen(true);
                  }}
                  className="text-[12px] font-semibold text-[#004AC6] hover:underline cursor-pointer"
                >
                  Lupa kata sandi?
                </button>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#004AC6] py-3 text-[14px] font-semibold text-white hover:bg-[#003DA5] transition-colors cursor-pointer shadow-xs"
              >
                Masuk ke EduCollab
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-[20px] font-semibold text-[#102D50] leading-7">
                  Daftar Akun Siswa
                </h2>
                <p className="text-[14px] leading-[1.57] text-[#475569]">
                  Lengkapi profil belajarmu untuk berkolaborasi lintas jurusan.
                </p>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-[#102D50]">
                  Nama Lengkap
                </span>
                <div className="relative flex items-center">
                  <User className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#64748B]" />
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Contoh: Raditya Caesa"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2.5 pl-10 pr-3.5 text-[14px] text-[#102D50] placeholder:text-[#64748B] focus:border-[#004AC6] focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20"
                  />
                </div>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[14px] font-semibold text-[#102D50]">
                    Jurusan
                  </span>
                  <select
                    value={regMajor}
                    onChange={(e) => setRegMajor(e.target.value as MajorType)}
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-[14px] text-[#102D50] focus:border-[#004AC6] focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20"
                  >
                    <option value="PPLG">PPLG</option>
                    <option value="TJKT">TJKT</option>
                    <option value="DKV">DKV</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[14px] font-semibold text-[#102D50]">
                    Kelas
                  </span>
                  <input
                    type="text"
                    value={regClass}
                    onChange={(e) => setRegClass(e.target.value)}
                    placeholder="XI PPLG 2"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-[14px] text-[#102D50] focus:border-[#004AC6] focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-[#102D50]">
                  Email Sekolah / NIS
                </span>
                <input
                  type="text"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="nis@student.smktelkom-pwt.sch.id"
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50] placeholder:text-[#64748B] focus:border-[#004AC6] focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-[#102D50]">
                  Kata Sandi
                </span>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50] placeholder:text-[#64748B] focus:border-[#004AC6] focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#004AC6] py-3 text-[14px] font-semibold text-white hover:bg-[#003DA5] transition-colors cursor-pointer shadow-xs"
              >
                Daftar &amp; Masuk ke EduCollab
              </button>
            </form>
          )}

          {/* Secondary Link to Landing Page */}
          <div className="flex items-center justify-between border-t border-[#CBD5E1] pt-4 text-[12px]">
            <button
              type="button"
              onClick={() => {
                onLoginSuccess();
                onNavigate('dashboard');
              }}
              className="font-medium text-[#475569] hover:text-[#102D50] cursor-pointer"
            >
              Masuk Dengan Tamu
            </button>
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="font-semibold text-[#004AC6] hover:underline cursor-pointer"
            >
              Lihat Beranda
            </button>
          </div>
        </div>
      </main>

      <Modal
        isOpen={forgotModalOpen}
        onClose={() => setForgotModalOpen(false)}
        title="Reset Kata Sandi"
        subtitle="Masukkan email sekolah atau NIS untuk menerima tautan pemulihan."
      >
        {forgotSent ? (
          <div className="flex flex-col gap-4">
            <div className="rounded-xl border border-[#CBD5E1] bg-[#E8EEF7] p-4 text-[14px] text-[#102D50]">
              Permintaan pemulihan untuk{' '}
              <span className="font-semibold">{forgotEmail || 'akun Anda'}</span>{' '}
              telah dicatat. Silakan gunakan email/NIS atau masuk sebagai tamu untuk
              melanjutkan eksplorasi.
            </div>
            <button
              type="button"
              onClick={() => setForgotModalOpen(false)}
              className="rounded-lg bg-[#004AC6] px-4 py-2.5 text-[14px] font-semibold text-white cursor-pointer"
            >
              Tutup
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setForgotSent(true);
            }}
            className="flex flex-col gap-4"
          >
            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] font-semibold text-[#102D50]">
                Email Sekolah / NIS
              </span>
              <input
                type="text"
                required
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="contoh: 541261248@student.smktelkom-pwt.sch.id"
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#102D50] focus:border-[#004AC6] focus:outline-none"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                className="rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-[14px] font-semibold text-[#475569] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#004AC6] px-4 py-2 text-[14px] font-semibold text-white cursor-pointer"
              >
                Kirim Tautan
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
