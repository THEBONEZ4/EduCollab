import {
  CollabProject,
  ForumThread,
  Mentor,
  SkillArticle,
  StudentProfile,
  StudyGroup,
} from '../types';

export const INITIAL_PROFILE: StudentProfile = {
  name: 'Raditya Caesa',
  initials: 'RC',
  sidebarClass: 'X PPLG 4',
  profileClass: 'XI PPLG 2',
  major: 'PPLG',
  semester: 'Semester Genap 2026',
  skills: ['HTML/CSS', 'JavaScript', 'UI Prototyping'],
  discussionsAnswered: 12,
  materialsWritten: 4,
  studyGroupsCount: 2,
  collabProjectsCount: 3,
  portfolio: [
    {
      id: 'port-1',
      title: 'Aplikasi Kantin Digital Sekolah',
      role: 'Frontend Lead',
      description: 'Kolaborasi PPLG × DKV untuk antarmuka pemesanan makanan siswa.',
    },
    {
      id: 'port-2',
      title: 'EduCollab Community Web',
      role: 'Full-Stack',
      description: 'Platform berbagi keahlian lintas jurusan berbasis HTML5, CSS3, dan JavaScript.',
    },
  ],
};

export const INITIAL_FORUM_THREADS: ForumThread[] = [
  {
    id: 'forum-1',
    major: 'PPLG',
    topicTag: 'Coding & Web',
    timeAgo: '15 menit lalu',
    title: 'Bagaimana cara menerjemahkan spacing Figma ke Tailwind CSS?',
    body: 'Saya sedang membuat komponen kartu dari desain tim DKV. Untuk menjaga padding dan gap konsisten dengan skala 8px, patokan class apa yang paling tepat?',
    author: 'Oleh Bagas (X PPLG 1)',
    replies: [
      {
        id: 'rep-1',
        author: 'Nadia (XII DKV 1)',
        content: 'Gunakan kelipatan 4px/8px di Figma, lalu petakan ke p-2 (8px), p-4 (16px), p-6 (24px) di Tailwind.',
      },
    ],
  },
  {
    id: 'forum-2',
    major: 'TJKT',
    topicTag: 'Jaringan & Server',
    timeAgo: '1 jam lalu',
    title: 'Tips konfigurasi VLAN dan port forwarding untuk demo proyek lokal',
    body: 'Tim kami ingin mendemokan web sekolah dari server lab TJKT agar bisa diakses dari laptop juri. Adakah konfigurasi firewall dasar yang aman?',
    author: 'Oleh Farhan (XI TJKT 3)',
    replies: [
      {
        id: 'rep-2',
        author: 'Dimas (XII TJKT 2)',
        content: 'Gunakan Nginx sebagai reverse proxy di port 80/443 dan batasi port database hanya untuk localhost.',
      },
    ],
  },
  {
    id: 'forum-3',
    major: 'DKV',
    topicTag: 'UI/UX Design',
    timeAgo: '3 jam lalu',
    title: 'Rekomendasi palet warna kontras tinggi untuk dashboard siswa',
    body: 'Apakah kombinasi Navy Blue dan Cyan tetap nyaman dibaca untuk tabel data yang padat?',
    author: 'Oleh Salsa (XII DKV 2)',
    replies: [],
  },
];

export const INITIAL_SKILL_ARTICLES: SkillArticle[] = [
  {
    id: 'skill-1',
    category: 'UI/UX & Desain',
    readTime: '8 menit baca',
    title: 'Dasar Wireframing & Auto-Layout Figma untuk PPLG',
    excerpt: 'Pelajari cara membaca spacing, frame grid, dan komponen Figma agar proses slicing ke HTML/CSS jauh lebih cepat.',
    author: 'Nadia Putri',
    authorClass: 'XII DKV 1',
    content: [
      'Saat menerima file Figma dari tim DKV, mulailah dengan mengecek pengaturan Auto-Layout di panel kanan: perhatikan direction (horizontal/vertical), gap antar elemen, dan padding container.',
      'Di sistem desain EduCollab, hampir semua komponen menggunakan kelipatan 4px dan 8px (8px, 16px, 24px, 32px). Nilai ini langsung sejajar dengan utilitas Tailwind CSS seperti p-4, p-6, dan gap-4.',
      'Untuk warna dan tipografi, manfaatkan bagian Inspect untuk menyalin hex code konsisten (#102D50 untuk teks utama dan #004AC6 untuk tombol aksi primer) tanpa menebak-nebak.',
    ],
  },
  {
    id: 'skill-2',
    category: 'Programming',
    readTime: '10 menit baca',
    title: 'DOM Manipulation & LocalStorage dengan JavaScript Vanilla',
    excerpt: 'Panduan praktis menyimpan state form dan daftar item di browser tanpa memerlukan backend database terlebih dahulu.',
    author: 'Raka Pratama',
    authorClass: 'XI PPLG 2',
    content: [
      'Ketika membuat prototipe aplikasi siswa, kalian dapat memakai localStorage untuk menjaga daftar pertanyaan forum, profil, maupun catatan study group tetap tersimpan saat halaman dimuat ulang.',
      'Gunakan JSON.stringify() saat menyimpan array/objek dan bungkus JSON.parse() di dalam blok try-catch agar aplikasi tetap aman bila data kosong atau korup.',
      'Pisahkan fungsi render UI dari fungsi mutasi state supaya setiap perubahan langsung memperbarui DOM secara konsisten.',
    ],
  },
  {
    id: 'skill-3',
    category: 'Jaringan & Server',
    readTime: '12 menit baca',
    title: 'Setup Nginx Reverse Proxy & SSL Lokal untuk Demo Web',
    excerpt: 'Langkah demi langkah mengarahkan domain lokal ke aplikasi web tim PPLG menggunakan Nginx di server laboratorium TJKT.',
    author: 'Dimas Saputra',
    authorClass: 'XII TJKT 2',
    content: [
      'Agar aplikasi React/Vite atau Node.js dari tim PPLG dapat diakses lewat port standar HTTP/HTTPS di jaringan sekolah, pasang Nginx sebagai reverse proxy di depan server aplikasi.',
      'Buat konfigurasi server block pada /etc/nginx/sites-available/educollab dengan proxy_pass menuju http://127.0.0.1:3000 serta header X-Forwarded-For.',
      'Terakhir, aktifkan sertifikat SSL lokal atau mkcert untuk pengujian HTTPS dan pastikan firewall UFW hanya membuka port 80 dan 443.',
    ],
  },
];

export const INITIAL_MENTORS: Mentor[] = [
  {
    id: 'mentor-1',
    initials: 'KA',
    name: 'Khollifah Az-Zahra',
    classLabel: 'XII DKV 1 · DKV',
    major: 'DKV',
    bio: 'Membantu siswa PPLG memahami hierarki visual, warna, dan prototyping.',
    skills: ['UI/UX Design', 'Figma', 'Design System'],
    avatarVariant: 'cyan',
    requested: false,
  },
  {
    id: 'mentor-2',
    initials: 'DS',
    name: 'Dimas Saputra',
    classLabel: 'XII TJKT 2 · TJKT',
    major: 'TJKT',
    bio: 'Siap mendampingi setup server lokal dan keamanan jaringan untuk proyek.',
    skills: ['Linux Server', 'Nginx', 'Mikrotik'],
    avatarVariant: 'navy',
    requested: false,
  },
  {
    id: 'mentor-3',
    initials: 'SS',
    name: 'Shaffan Sofyan',
    classLabel: 'XII PPLG 1 · PPLG',
    major: 'PPLG',
    bio: 'Berpengalaman membangun aplikasi web sekolah dan membimbing pemula.',
    skills: ['JavaScript', 'React', 'REST API'],
    avatarVariant: 'cobalt',
    requested: false,
  },
  {
    id: 'mentor-4',
    initials: 'SA',
    name: 'Salsa Aulia',
    classLabel: 'XII DKV 2 · DKV',
    major: 'DKV',
    bio: 'Berbagi ilmu identitas visual, logo vektor, dan aset grafis proyek.',
    skills: ['Branding', 'Ilustrasi SVG', 'Typography'],
    avatarVariant: 'cyan',
    requested: false,
  },
];

export const INITIAL_STUDY_GROUPS: StudyGroup[] = [
  {
    id: 'sg-1',
    schedule: 'Kamis, 15.30 WIB',
    membersCurrent: 12,
    membersMax: 15,
    title: 'UI/UX untuk Programmer',
    topic: 'Topik: Sistem Warna, Grid 8px & Figma Handoff',
    joined: false,
  },
  {
    id: 'sg-2',
    schedule: 'Sabtu, 09.00 WIB',
    membersCurrent: 9,
    membersMax: 12,
    title: 'Dasar Jaringan & Linux Server',
    topic: 'Topik: Deploy Web Statis, Nginx & SSL Lokal',
    joined: true,
  },
  {
    id: 'sg-3',
    schedule: 'Selasa, 15.30 WIB',
    membersCurrent: 11,
    membersMax: 15,
    title: 'JavaScript Vanilla & LocalStorage',
    topic: 'Topik: Membangun Fitur Interaktif Tanpa Framework',
    joined: false,
  },
];

export const INITIAL_PROJECTS: CollabProject[] = [
  {
    id: 'proj-1',
    initiator: 'Inisiator: Raka (PPLG)',
    title: 'Aplikasi Kantin Digital Sekolah',
    description: 'Sistem pemesanan makanan kantin berbasis web agar antrean istirahat lebih tertib.',
    neededRoles: ['TJKT (Deployment)', 'DKV (Ikon & UI)'],
    requested: false,
  },
  {
    id: 'proj-2',
    initiator: 'Inisiator: Nadia (DKV)',
    title: 'Portal Literasi Digital OSIS',
    description: 'Majalah dinding digital dan arsip artikel karya siswa SMK Telkom Purwokerto.',
    neededRoles: ['PPLG (Frontend JS)', 'DKV (Layout)'],
    requested: false,
  },
  {
    id: 'proj-3',
    initiator: 'Inisiator: Dimas (TJKT)',
    title: 'Monitoring Status Lab Komputer',
    description: 'Dashboard sederhana untuk mengecek ketersediaan perangkat dan jaringan ruang praktik.',
    neededRoles: ['PPLG (Dashboard)', 'TJKT (API Ping)'],
    requested: true,
  },
];
