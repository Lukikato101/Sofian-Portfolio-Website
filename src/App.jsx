// App.jsx
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import DataImage, { listProyek, listTools, listProyekExtra, listEducation, skills } from "./data";
import AIChess from "./components/AIChess";
import Footer from "./components/Footer";

const translations = {
  en: {
    nav: { home: "Home", about: "About", profile: "Profile", projects: "Projects", play: "Play", contact: "Contact" },
    heroBadge: "Building practical software and robotics solutions with focus, clarity, and measurable impact.",
    heroTitle: "Hi, I’m Sofian",
    heroDesc: "I develop practical technical solutions through software engineering, robotics, and hands-on experimentation. My work is guided by structure, continuous learning, and a strong interest in building reliable systems that solve real problems.",
    ctaPrimary: "Contact Me",
    ctaSecondary: "View Projects",
    aboutTitle: "About Me",
    aboutText: "I am interested in turning ideas into dependable systems through careful design, clear implementation, and steady iteration. My focus is on software, robotics, and creating solutions that are useful in practice.",
    statsCompleted: "Completed Projects",
    statsExperience: "Years of Practice",
    toolsTitle: "Stack & Tools",
    projectsTitle: "Projects",
    projectsDesc: "Selected work that reflects a structured approach to engineering, problem solving, and execution.",
    projectButton: "View Project",
    moreProjects: "More Projects",
    moreProjectsLink: "https://github.com/Lukikato101?tab=repositories",
    contactTitle: "Contact Me",
    contactDesc: "Open to collaboration, technical projects, and professional opportunities.",
    formName: "Full Name",
    formEmail: "Email",
    formMessage: "Message",
    formSubmit: "Send Message",
    socialLabel: "Connect",
    profileTitle: "Profile",
    profileDesc: "Education, certifications, and language/technical skills presented clearly.",
    educationTitle: "Education",
    skillsTitle: "Skills & Languages",
    certificationsTitle: "Certifications",
    certificationLink: "View certificate",
    featuredLabel: "Featured",
    playTitle: "Play Chess — Interactive Board",
    playDesc: "Play a focused board game with thinking indicators, game sounds, and interactive move suggestions.",
  },
  id: {
    nav: { home: "Beranda", about: "Tentang", profile: "Profil", projects: "Proyek", play: "Main", contact: "Kontak" },
    heroBadge: "Membangun solusi perangkat lunak dan robotika yang praktis, terstruktur, dan berdampak nyata.",
    heroTitle: "Halo, saya Sofian",
    heroDesc: "Saya mengembangkan solusi teknis yang praktis melalui rekayasa perangkat lunak, robotika, dan eksperimen langsung. Karya saya dibangun dengan struktur, pembelajaran berkelanjutan, dan fokus pada sistem yang andal serta berguna.",
    ctaPrimary: "Hubungi Saya",
    ctaSecondary: "Lihat Proyek",
    aboutTitle: "Tentang Saya",
    aboutText: "Saya tertarik mengubah ide menjadi sistem yang dapat diandalkan melalui desain yang cermat, implementasi yang jelas, dan iterasi yang konsisten. Fokus saya berada pada software, robotika, dan solusi yang bermanfaat dalam praktik.",
    statsCompleted: "Proyek Selesai",
    statsExperience: "Tahun Praktik",
    toolsTitle: "Stack & Alat",
    projectsTitle: "Proyek",
    projectsDesc: "Karya pilihan yang mencerminkan pendekatan terstruktur dalam engineering, pemecahan masalah, dan eksekusi.",
    projectButton: "Lihat Proyek",
    moreProjects: "Proyek Lainnya",
    moreProjectsLink: "https://github.com/Lukikato101?tab=repositories",
    contactTitle: "Hubungi Saya",
    contactDesc: "Terbuka untuk kolaborasi, proyek teknis, dan kesempatan profesional.",
    formName: "Nama Lengkap",
    formEmail: "Email",
    formMessage: "Pesan",
    formSubmit: "Kirim Pesan",
    socialLabel: "Terhubung",
    profileTitle: "Profil",
    profileDesc: "Pendidikan, sertifikasi, dan keterampilan bahasa/teknis yang disajikan dengan rapi.",
    educationTitle: "Pendidikan",
    skillsTitle: "Keterampilan & Bahasa",
    certificationsTitle: "Sertifikasi",
    certificationLink: "Lihat sertifikat",
    featuredLabel: "Unggulan",
    playTitle: "Main Catur — Main Interaktif",
    playDesc: "Main catur dengan indikator berpikir, suara permainan, dan saran langkah interaktif — langsung hadapi lawan di papan.",
  },
  ja: {
    nav: { home: "ホーム", about: "自己紹介", profile: "プロフィール", projects: "プロジェクト", play: "プレイ", contact: "お問い合わせ" },
    heroBadge: "実用性・明確さ・継続的な改善を重視した、ソフトウェアとロボティクスの実装を展開しています。",
    heroTitle: "こんにちは、Sofianです",
    heroDesc: "私はソフトウェア開発、ロボティクス、実践的な実験を通じて、実用的な技術ソリューションを構築しています。整理された方法論、継続的な学習、そして現実の課題を解決する信頼性の高いシステム開発に重点を置いています。",
    ctaPrimary: "お問い合わせ",
    ctaSecondary: "プロジェクトを見る",
    aboutTitle: "自己紹介",
    aboutText: "私は、慎重な設計、明確な実装、継続的な反復を通じて、アイデアを信頼できるシステムへ変えることに関心があります。主な関心分野は、ソフトウェア、ロボティクス、実務で役立つソリューションの構築です。",
    statsCompleted: "完了したプロジェクト",
    statsExperience: "実務年数",
    toolsTitle: "技術スタックとツール",
    projectsTitle: "プロジェクト",
    projectsDesc: "技術的な設計、課題解決、実装における構造的なアプローチを反映した代表作です。",
    projectButton: "プロジェクトを見る",
    moreProjects: "その他のプロジェクト",
    moreProjectsLink: "https://github.com/Lukikato101?tab=repositories",
    contactTitle: "お問い合わせ",
    contactDesc: "コラボレーション、技術プロジェクト、職務上の機会についてお問い合わせください。",
    formName: "氏名",
    formEmail: "メールアドレス",
    formMessage: "メッセージ",
    formSubmit: "送信する",
    socialLabel: "つながる",
    profileTitle: "プロフィール",
    profileDesc: "学歴、認定、および言語/技術スキルを整理して表示します。",
    educationTitle: "学歴",
    skillsTitle: "スキル＆言語",
    certificationsTitle: "認定",
    certificationLink: "証明書を表示",
    featuredLabel: "注目",
    playTitle: "チェスをプレイ",
    playDesc: "思考インジケーター、サウンド、手の提案つきのインタラクティブなチェス盤で対局できます。",
  },
};

void translations;

const siteText = {
  en: {
    nav: { home: "Home", about: "About", profile: "Profile", projects: "Projects", play: "Play", contact: "Contact" },
    heroBadge: "I like building small but useful things with code, electronics, and robots.",
    heroTitle: "Hi, I'm Sofian",
    heroDesc: "I'm a vocational school student who enjoys software, robotics, and trying ideas directly through projects. Most of what I make starts from curiosity, then I keep improving it until it works better.",
    ctaPrimary: "Contact Me",
    ctaSecondary: "View Projects",
    aboutTitle: "About Me",
    aboutText: "I learn best by making things. I work with web development, embedded systems, robotics, and a bit of design when a project needs it. I am still learning, but I try to make every project cleaner than the last one.",
    statsCompleted: "Projects Made",
    statsExperience: "Year Learning",
    toolsTitle: "Stack & Tools",
    projectsTitle: "Projects",
    projectsDesc: "Some projects I made while learning software, electronics, and robotics.",
    projectButton: "View Project",
    moreProjects: "More Projects",
    moreProjectsLink: "https://github.com/Lukikato101?tab=repositories",
    contactTitle: "Contact Me",
    contactDesc: "Want to talk about a project, collaboration, or opportunity? Send me a message.",
    formName: "Full Name",
    formEmail: "Email",
    formMessage: "Message",
    formSubmit: "Send Message",
    socialLabel: "Connect",
    profileTitle: "Profile",
    profileDesc: "A quick look at my school, skills, and certificates.",
    educationTitle: "Education",
    skillsTitle: "Skills & Languages",
    certificationsTitle: "Certifications",
    certificationLink: "Open LinkedIn",
    certificationDesc: "I keep my certificate proof on LinkedIn so it is easier to check.",
    languagesLabel: "Languages",
    technicalLabel: "Technical",
    currentSchool: "Currently studying here",
    featuredLabel: "Featured",
    playTitle: "Play Chess",
    playDesc: "A simple chess board I added for fun, with move hints and sound.",
  },
  id: {
    nav: { home: "Beranda", about: "Tentang", profile: "Profil", projects: "Proyek", play: "Main", contact: "Kontak" },
    heroBadge: "Saya suka membuat hal kecil yang berguna dengan kode, elektronik, dan robot.",
    heroTitle: "Halo, saya Sofian",
    heroDesc: "Saya siswa SMK yang suka belajar software, robotika, dan mencoba ide langsung lewat proyek. Biasanya saya mulai dari rasa penasaran, lalu saya perbaiki pelan-pelan sampai hasilnya lebih rapi.",
    ctaPrimary: "Hubungi Saya",
    ctaSecondary: "Lihat Proyek",
    aboutTitle: "Tentang Saya",
    aboutText: "Saya paling nyaman belajar dengan cara membuat sesuatu. Saya tertarik pada web development, embedded system, robotika, dan sedikit desain kalau proyeknya membutuhkan. Saya masih terus belajar, tapi saya selalu berusaha membuat proyek berikutnya lebih baik dari sebelumnya.",
    statsCompleted: "Proyek Dibuat",
    statsExperience: "Tahun Belajar",
    toolsTitle: "Stack & Alat",
    projectsTitle: "Proyek",
    projectsDesc: "Beberapa proyek yang saya buat sambil belajar software, elektronik, dan robotika.",
    projectButton: "Lihat Proyek",
    moreProjects: "Proyek Lainnya",
    moreProjectsLink: "https://github.com/Lukikato101?tab=repositories",
    contactTitle: "Hubungi Saya",
    contactDesc: "Kalau ingin membahas proyek, kolaborasi, atau kesempatan lain, silakan kirim pesan.",
    formName: "Nama Lengkap",
    formEmail: "Email",
    formMessage: "Pesan",
    formSubmit: "Kirim Pesan",
    socialLabel: "Terhubung",
    profileTitle: "Profil",
    profileDesc: "Ringkasan singkat tentang sekolah, kemampuan, dan sertifikat saya.",
    educationTitle: "Pendidikan",
    skillsTitle: "Keterampilan & Bahasa",
    certificationsTitle: "Sertifikasi",
    certificationLink: "Buka LinkedIn",
    certificationDesc: "Bukti sertifikat saya taruh di LinkedIn supaya lebih mudah dicek.",
    languagesLabel: "Bahasa",
    technicalLabel: "Teknis",
    currentSchool: "Masih bersekolah di sini",
    featuredLabel: "Unggulan",
    playTitle: "Main Catur",
    playDesc: "Papan catur sederhana yang saya tambahkan untuk hiburan, lengkap dengan hint dan suara.",
  },
  ja: {
    nav: { home: "ホーム", about: "自己紹介", profile: "プロフィール", projects: "プロジェクト", play: "遊ぶ", contact: "連絡" },
    heroBadge: "コード、電子工作、ロボットで役に立つものを作るのが好きです。",
    heroTitle: "こんにちは、Sofianです",
    heroDesc: "私はソフトウェアやロボットが好きな専門学校の学生です。気になったことを小さなプロジェクトで試しながら、少しずつ形にしています。",
    ctaPrimary: "連絡する",
    ctaSecondary: "作品を見る",
    aboutTitle: "自己紹介",
    aboutText: "私は作りながら学ぶタイプです。Web開発、組み込み、ロボット、必要なときはデザインにも触れています。まだ勉強中ですが、前より少し良いものを作れるように続けています。",
    statsCompleted: "作ったプロジェクト",
    statsExperience: "学習年数",
    toolsTitle: "使っているツール",
    projectsTitle: "プロジェクト",
    projectsDesc: "ソフトウェア、電子工作、ロボットを学びながら作ったものです。",
    projectButton: "プロジェクトを見る",
    moreProjects: "ほかのプロジェクト",
    moreProjectsLink: "https://github.com/Lukikato101?tab=repositories",
    contactTitle: "連絡",
    contactDesc: "プロジェクトやコラボなどについて話したい場合は、気軽にメッセージを送ってください。",
    formName: "名前",
    formEmail: "メール",
    formMessage: "メッセージ",
    formSubmit: "送信",
    socialLabel: "リンク",
    profileTitle: "プロフィール",
    profileDesc: "学校、スキル、証明書を簡単にまとめました。",
    educationTitle: "学歴",
    skillsTitle: "スキルと言語",
    certificationsTitle: "証明書",
    certificationLink: "LinkedInを開く",
    certificationDesc: "証明書は確認しやすいようにLinkedInにまとめています。",
    languagesLabel: "言語",
    technicalLabel: "技術",
    currentSchool: "現在在学中",
    featuredLabel: "注目",
    playTitle: "チェスで遊ぶ",
    playDesc: "ヒントと音を入れた、シンプルなチェスボードです。",
  },
};

const toolTypeText = {
  en: {
    "Code Editor": "Code editor",
    Framework: "Frontend library",
    "Programming Language": "Programming language",
    "EDA Software": "PCB design",
    "Robot Simulation": "Robot simulation",
    "Javascript Runtime": "JavaScript runtime",
    Repository: "Code repository",
    "Robot Operating System": "Robot framework",
    "Design App": "Design tool",
    "Mechanical CAD Design": "3D/CAD design",
  },
  id: {
    "Code Editor": "Editor kode",
    Framework: "Library frontend",
    "Programming Language": "Bahasa pemrograman",
    "EDA Software": "Desain PCB",
    "Robot Simulation": "Simulasi robot",
    "Javascript Runtime": "Runtime JavaScript",
    Repository: "Repositori kode",
    "Robot Operating System": "Framework robot",
    "Design App": "Alat desain",
    "Mechanical CAD Design": "Desain 3D/CAD",
  },
  ja: {
    "Code Editor": "コードエディタ",
    Framework: "フロントエンド",
    "Programming Language": "プログラミング言語",
    "EDA Software": "PCB設計",
    "Robot Simulation": "ロボットシミュレーション",
    "Javascript Runtime": "JavaScript実行環境",
    Repository: "コード管理",
    "Robot Operating System": "ロボット用フレームワーク",
    "Design App": "デザインツール",
    "Mechanical CAD Design": "3D/CAD設計",
  },
};

const projectText = {
  en: {
    1: "A simple autonomous trash collector robot prototype. I focused on the PCB, mechanical layout, and basic movement control.",
    2: "A company profile website project for WeversAI. It includes service sections, team information, and a clean portfolio-style layout.",
    3: "An automatic plant watering project using Arduino and ESP8266. It reads soil moisture, turns the pump on when needed, and sends data to Blynk.",
    4: "A drone simulation project using Python, OpenCV, and MediaPipe for line following, gesture control, color detection, and pose-based interaction.",
    5: "A compact ESP32 board design for wireless and expandable embedded projects.",
    6: "An Arduino line follower robot with five sensors, motor control, recovery logic, documentation, and a Webots simulation.",
    7: "Coming soon: an AMR concept for warehouse tasks, focused on navigation, simulation, and a practical robot workflow.",
  },
  id: {
    1: "Prototipe robot pengumpul sampah otomatis sederhana. Fokus saya ada di PCB, bentuk mekanik, dan kontrol gerak dasarnya.",
    2: "Website company profile untuk WeversAI. Isinya bagian layanan, informasi tim, dan layout portfolio yang bersih.",
    3: "Sistem penyiram tanaman otomatis memakai Arduino dan ESP8266. Sistem membaca kelembapan tanah, menyalakan pompa saat perlu, dan mengirim data ke Blynk.",
    4: "Simulasi drone dengan Python, OpenCV, dan MediaPipe untuk line following, kontrol gestur, deteksi warna, dan interaksi berbasis pose.",
    5: "Desain board ESP32 yang ringkas untuk proyek embedded yang butuh koneksi wireless dan mudah dikembangkan.",
    6: "Robot line follower berbasis Arduino dengan lima sensor, kontrol motor, logika recovery, dokumentasi, dan simulasi Webots.",
    7: "Segera hadir: konsep AMR untuk tugas gudang, dengan fokus pada navigasi, simulasi, dan alur kerja robot yang praktis.",
  },
  ja: {
    1: "自動でゴミを集めるロボットの簡単な試作です。PCB、機械レイアウト、基本的な移動制御を中心に作りました。",
    2: "WeversAI向けの会社紹介サイトです。サービス、チーム情報、ポートフォリオ風のレイアウトを入れています。",
    3: "ArduinoとESP8266を使った自動水やりシステムです。土の湿度を読み取り、必要なときにポンプを動かし、Blynkへデータを送ります。",
    4: "Python、OpenCV、MediaPipeを使ったドローンシミュレーションです。ライントレース、ジェスチャー操作、色検出、ポーズ認識を試しました。",
    5: "無線通信や拡張をしやすいESP32ベースの小型ボード設計です。",
    6: "Arduinoのライントレースロボットです。5つのセンサー、モーター制御、復帰処理、ドキュメント、Webotsシミュレーションを入れています。",
    7: "近日公開予定: 倉庫作業向けAMRのコンセプトです。ナビゲーション、シミュレーション、実用的なロボットの流れを意識しています。",
  },
};

const projectDisplay = {
  en: {
    2: { nama: "Wevers - Company Profile Website", tools: ["ReactJS", "Frontend", "Web Design"] },
  },
  id: {
    2: { nama: "Wevers - Website Company Profile", tools: ["ReactJS", "Frontend", "Desain Web"] },
  },
  ja: {
    2: { nama: "Wevers - 会社紹介サイト", tools: ["ReactJS", "フロントエンド", "Webデザイン"] },
  },
};

const statusText = {
  en: { "Coming Soon": "Coming soon" },
  id: { "Coming Soon": "Segera hadir" },
  ja: { "Coming Soon": "近日公開" },
};

const languageSkillText = {
  en: {
    English: { name: "English", level: "Strong passive / conversational active" },
    Indonesian: { name: "Indonesian", level: "Native", notes: "Used every day" },
    Japanese: { name: "Japanese", level: "JLPT N3", notes: "Still learning and practicing" },
  },
  id: {
    English: { name: "Inggris", level: "Pasif kuat / aktif percakapan" },
    Indonesian: { name: "Indonesia", level: "Bahasa utama", notes: "Dipakai sehari-hari" },
    Japanese: { name: "Jepang", level: "JLPT N3", notes: "Masih terus belajar dan latihan" },
  },
  ja: {
    English: { name: "英語", level: "読む・聞く強め / 会話レベル" },
    Indonesian: { name: "インドネシア語", level: "母語", notes: "日常で使っています" },
    Japanese: { name: "日本語", level: "JLPT N3", notes: "今も勉強と練習を続けています" },
  },
};

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState("en");
  const t = siteText[language] || siteText.en;
  const translatedTools = listTools.map((tool) => ({
    ...tool,
    ket: toolTypeText[language]?.[tool.ket] || toolTypeText.en[tool.ket] || tool.ket,
  }));
  const translatedProjects = listProyek.map((project) => ({
    ...project,
    ...(projectDisplay[language]?.[project.id] || projectDisplay.en[project.id] || {}),
    desk: projectText[language]?.[project.id] || projectText.en[project.id] || project.desk,
  }));
  const translatedFeaturedProjects = listProyekExtra.map((project) => ({
    ...project,
    ...(projectDisplay[language]?.[project.id] || projectDisplay.en[project.id] || {}),
    desk: projectText[language]?.[project.id] || projectText.en[project.id] || project.desk,
    status: statusText[language]?.[project.status] || statusText.en[project.status] || project.status,
  }));
  const translatedEducation = listEducation.map((item) => ({
    ...item,
    note: item.note ? t.currentSchool : item.note,
  }));
  const translatedLanguages = skills.languages.map((item) => ({
    ...item,
    ...(languageSkillText[language]?.[item.name] || languageSkillText.en[item.name] || {}),
  }));

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-in-out",
    });

    // Handle hash navigation
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    handleHashChange(); // Handle initial load
    window.addEventListener('hashchange', handleHashChange);

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: "#home" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.profile, href: "#profile" },
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.play, href: "#play" },
    { name: t.nav.contact, href: "#contact" },
  ];

  const socialLinks = [
    { href: "https://github.com/Lukikato101", icon: "ri-github-fill", label: "GitHub" },
    { href: "https://www.instagram.com/sofianzz_z", icon: "ri-instagram-fill", label: "Instagram" },
    { href: "https://www.linkedin.com/in/sofian-hidayat-a8052b282?utm_source=share_via&utm_content=profile&utm_medium=member_android", icon: "ri-linkedin-fill", label: "LinkedIn" },
    { href: "https://www.youtube.com/@Sofihiday", icon: "ri-youtube-fill", label: "YouTube" },
  ];

  return (
    <div className="bg-[#0b0b12] text-white min-h-screen overflow-x-hidden">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#0b0b12]/90 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-20 gap-4">
            <a
              href="#home"
              className="text-2xl md:text-3xl font-extrabold tracking-tight"
            >
              My <span className="text-violet-500">Portfolio</span>
            </a>

            <div className="hidden md:flex items-center gap-4">
              <ul className="flex items-center gap-8 text-base font-medium">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="hover:text-violet-400 transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/80 p-1">
                {(["en", "id", "ja"]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLanguage(code)}
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${language === code ? "bg-violet-600 text-white" : "text-zinc-300 hover:text-white"}`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 md:hidden">
              <div className="flex items-center gap-1 rounded-full border border-zinc-700 bg-zinc-900/80 p-1">
                {(["en", "id", "ja"]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLanguage(code)}
                    className={`rounded-full px-2 py-1 text-xs font-semibold transition ${language === code ? "bg-violet-600 text-white" : "bg-zinc-800 text-zinc-300 hover:text-white"}`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex flex-col gap-1.5"
                aria-label="Toggle Menu"
              >
                <span className="w-6 h-0.5 bg-white"></span>
                <span className="w-6 h-0.5 bg-white"></span>
                <span className="w-6 h-0.5 bg-white"></span>
              </button>
            </div>
          </nav>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden bg-[#11111a] border-t border-zinc-800 transition-all duration-300 overflow-hidden ${
            isOpen ? "max-h-80" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col px-6 py-4 gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-lg hover:text-violet-400"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <div className="flex items-center gap-2 pt-2">
                {(["en", "id", "ja"]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLanguage(code)}
                    className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${language === code ? "bg-violet-600 text-white" : "bg-zinc-800 text-zinc-300"}`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </header>

      <main className="pt-24">
        {/* HERO */}
        <section
          id="home"
          className="min-h-screen flex items-center"
        >
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              {/* LEFT */}
              <div
                data-aos="fade-right"
                className="order-2 lg:order-1 text-center lg:text-left"
              >
                <div className="inline-flex mx-auto lg:mx-0 items-center gap-4 bg-zinc-800/70 border border-zinc-700 px-4 sm:px-6 py-4 rounded-2xl mb-8 max-w-full">
                  <img
                    src={DataImage.HeroImage}
                    alt="Profile"
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl object-cover shrink-0"
                    loading="lazy"
                  />
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {t.heroBadge}
                  </p>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-6">
                  {t.heroTitle.split("Sofian")[0]}
                  <span className="text-violet-500">Sofian</span>
                </h1>

                <p className="text-zinc-400 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-10">
                  {t.heroDesc}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a
                    href="#contact"
                    className="bg-violet-700 hover:bg-violet-600 px-8 py-4 rounded-2xl font-semibold text-center transition-all duration-300"
                  >
                    {t.ctaPrimary}
                  </a>

                  <a
                    href="#projects"
                    className="bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 px-8 py-4 rounded-2xl font-semibold text-center transition-all duration-300"
                  >
                    {t.ctaSecondary}
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <span className="text-sm text-zinc-400">{t.socialLabel}</span>
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/80 text-lg text-zinc-300 transition hover:border-violet-500 hover:text-violet-400"
                      aria-label={link.label}
                    >
                      <i className={link.icon}></i>
                    </a>
                  ))}
                </div>
              </div>

              {/* RIGHT */}
              <div
                data-aos="fade-left"
                className="order-1 lg:order-2 flex justify-center"
              >
                <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
                  <img
                    src={DataImage.HeroImage}
                    alt="Hero"
                    className="w-full h-auto rounded-[2rem] object-cover shadow-2xl"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 md:p-12"
              data-aos="fade-up"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                {t.aboutTitle}
              </h2>

              <p className="text-zinc-400 leading-relaxed text-base sm:text-lg max-w-4xl mb-12">
                {t.aboutText}
              </p>

              {/* STATS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
                <div className="bg-zinc-800 rounded-2xl p-6">
                  <h3 className="text-4xl font-bold">
                    5<span className="text-violet-500">+</span>
                  </h3>
                  <p className="text-zinc-400 mt-2">{t.statsCompleted}</p>
                </div>

                <div className="bg-zinc-800 rounded-2xl p-6">
                  <h3 className="text-4xl font-bold">
                    1<span className="text-violet-500">+</span>
                  </h3>
                  <p className="text-zinc-400 mt-2">{t.statsExperience}</p>
                </div>
              </div>

              {/* TOOLS */}
              <h3 className="text-2xl sm:text-3xl font-bold mb-8">
                {t.toolsTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {translatedTools.map((tool) => (
                  <div
                    key={tool.id}
                    className="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-2xl p-5 flex items-center gap-4 transition-all duration-300"
                  >
                    <img
                      src={tool.gambar}
                      alt={tool.nama}
                      className="w-12 h-12 object-contain shrink-0"
                      loading="lazy"
                    />

                    <div>
                      <h4 className="font-semibold">{tool.nama}</h4>
                      <p className="text-sm text-zinc-400">{tool.ket}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-5xl font-bold mb-4">
                {t.projectsTitle}
              </h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">
                {t.projectsDesc}
              </p>
            </div>

            {/* Featured project */}
            {translatedFeaturedProjects.find(p => p.featured) && (
              <div className="mb-8">
                {(() => {
                  const fp = translatedFeaturedProjects.find(p => p.featured);
                  return (
                    <article key={fp.id} className="bg-gradient-to-br from-violet-800/20 to-zinc-900 border border-violet-500 rounded-4xl overflow-hidden p-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                        <div className="md:col-span-1">
                          <img src={fp.featuredImage || fp.gambar} alt={fp.nama} className="w-full h-56 object-cover rounded-2xl" />
                        </div>
                        <div className="md:col-span-2">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="px-3 py-1 rounded-full bg-violet-600 text-sm font-semibold">{t.featuredLabel}</span>
                            <h3 className="text-3xl font-bold">{fp.nama}</h3>
                          </div>
                          <p className="text-zinc-300 mb-4">{fp.desk}</p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {fp.tools.map((tool) => (
                              <span key={tool} className="bg-zinc-800 border border-zinc-700 px-3 py-1 rounded-lg text-sm">{tool}</span>
                            ))}
                          </div>
                          <div className="flex gap-3">
                            <a href={fp.link || "#"} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-violet-500 bg-violet-500/10 px-6 py-3 font-semibold text-violet-200 transition hover:bg-violet-500/20">{t.projectButton}</a>
                            <span className="text-zinc-400 self-center">{fp.status}</span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })()}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {translatedProjects.filter(p => !p.featured).map((proyek) => (
                <article
                  key={proyek.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300"
                >
                  <img
                    src={proyek.gambar}
                    alt={proyek.nama}
                    className="w-full h-52 object-cover"
                    loading="lazy"
                  />

                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3">
                      {proyek.nama}
                    </h3>

                    <p className="text-zinc-400 mb-5 leading-relaxed">
                      {proyek.desk}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {proyek.tools.map((tool, index) => (
                        <span
                          key={index}
                          className="bg-zinc-800 border border-zinc-700 px-3 py-1 rounded-lg text-sm"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <a
                      href={proyek.link || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center bg-violet-700 hover:bg-violet-600 py-3 rounded-2xl font-semibold"
                    >
                      {t.projectButton}
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <a
                href={t.moreProjectsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-violet-500 bg-violet-500/10 px-6 py-3 font-semibold text-violet-200 transition hover:bg-violet-500/20"
              >
                {t.moreProjects}
              </a>
            </div>
          </div>
        </section>

        {/* PROFILE - Education / Skills / Certifications */}
        <section id="profile" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14" data-aos="fade-up">
              <h2 className="text-3xl sm:text-5xl font-bold mb-4">{t.profileTitle}</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">{t.profileDesc}</p>
            </div>

            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-3 lg:gap-8 lg:items-start">
              <div
                className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-violet-950/20 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-lg shadow-violet-950/10"
                data-aos="fade-up"
              >
                <div className="flex items-center gap-3 mb-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600/20 text-violet-300">
                    <i className="ri-graduation-cap-line text-xl" />
                  </span>
                  <h3 className="text-2xl font-bold">{t.educationTitle}</h3>
                </div>

                <div className="relative pl-2 sm:pl-3">
                  <div
                    className="pointer-events-none absolute left-[1.15rem] top-6 bottom-6 w-[2px] rounded-full bg-gradient-to-b from-violet-400 via-violet-600/50 to-zinc-700/30"
                    aria-hidden="true"
                  />

                  <div className="space-y-1">
                    {translatedEducation.map((ed, idx) => {
                      const isCurrent = Boolean(ed.note);
                      const levelIcons = ["ri-book-open-line", "ri-book-2-line", "ri-school-line"];
                      const isLast = idx === translatedEducation.length - 1;

                      return (
                        <div
                          key={ed.id}
                          className={`relative ${isLast ? "pb-0" : "pb-8"}`}
                          data-aos="fade-up"
                          data-aos-delay={idx * 100}
                        >
                          <div
                            className={`absolute left-0 top-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 transition-all duration-500 ${
                              isCurrent
                                ? "border-violet-300 bg-violet-600 text-white shadow-lg shadow-violet-500/40 ring-4 ring-violet-500/20"
                                : "border-zinc-600 bg-zinc-900 text-violet-300 group-hover:border-violet-500/50"
                            }`}
                          >
                            <i className={`${levelIcons[idx] || "ri-book-line"} text-base`} />
                          </div>

                          {!isLast && (
                            <div
                              className="pointer-events-none absolute left-0 top-[3.6rem] h-[calc(100%-2.5rem)] w-[2px] -translate-x-1/2 bg-gradient-to-b from-violet-500/30 to-transparent"
                              aria-hidden="true"
                            />
                          )}

                          <div
                            className={`group ml-7 sm:ml-8 rounded-2xl border p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                              isCurrent
                                ? "border-violet-500/50 bg-gradient-to-br from-violet-950/60 via-zinc-950/80 to-zinc-950 shadow-md shadow-violet-900/25"
                                : "border-zinc-800/80 bg-zinc-950/50 hover:border-violet-500/30 hover:bg-zinc-950/80 hover:shadow-violet-950/10"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${
                                    isCurrent
                                      ? "bg-violet-600/40 text-violet-100"
                                      : "bg-zinc-800 text-zinc-400"
                                  }`}
                                >
                                  {ed.level}
                                </span>
                                {isCurrent && (
                                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                                    <span className="relative flex h-2 w-2">
                                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                                    </span>
                                    {ed.note}
                                  </span>
                                )}
                              </div>
                              <span className="text-xs font-medium text-zinc-500 tabular-nums">{ed.period}</span>
                            </div>

                            <h4 className="font-semibold text-white leading-snug group-hover:text-violet-100 transition-colors">
                              {ed.school}
                            </h4>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div
                className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="flex items-center gap-3 mb-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-600/20 text-sky-300">
                    <i className="ri-translate-2 text-xl" />
                  </span>
                  <h3 className="text-2xl font-bold">{t.skillsTitle}</h3>
                </div>

                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
                  {t.languagesLabel}
                </h4>
                <div className="mb-8 space-y-3">
                  {translatedLanguages.map((l) => (
                    <div
                      key={l.id}
                      className="group rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-950"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <span className="font-semibold text-white group-hover:text-violet-200 transition-colors">
                            {l.name}
                          </span>
                          {l.notes && <p className="mt-1 text-xs text-zinc-500">{l.notes}</p>}
                        </div>
                        <span className="inline-flex w-fit rounded-full border border-zinc-700 bg-zinc-800/80 px-3 py-1 text-xs text-zinc-300">
                          {l.level || `${l.passive} passive / ${l.active} active`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
                  {t.technicalLabel}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills.technical.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-zinc-700 bg-zinc-800/80 px-3.5 py-1.5 text-sm text-zinc-200 transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="bg-gradient-to-br from-zinc-900 to-violet-950/10 border border-zinc-800 rounded-3xl p-6 sm:p-8"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="flex items-center gap-3 mb-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-600/20 text-amber-300">
                    <i className="ri-award-line text-xl" />
                  </span>
                  <h3 className="text-2xl font-bold">{t.certificationsTitle}</h3>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 text-center transition hover:border-zinc-700">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600/15 text-violet-300">
                    <i className="ri-medal-line text-3xl" />
                  </div>
                  <p className="mb-6 text-sm leading-relaxed text-zinc-400">{t.certificationDesc}</p>
                  <a
                    href="https://www.linkedin.com/in/sofian-hidayat-a8052b282?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-900/30"
                  >
                    <i className="ri-linkedin-fill" />
                    {t.certificationLink}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-5xl font-bold mb-4">
                {t.contactTitle}
              </h2>

              <p className="text-zinc-400">
                {t.contactDesc}
              </p>
            </div>

            <form
              action="https://api.formsubmits.com/api/submissions/eae4ddc8-6682-4606-a65d-91ccb6362b40"
              method="POST"
              autoComplete="off"
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={t.formName}
                  className="w-full p-4 rounded-2xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-violet-500"
                />

                <input
                  type="email"
                  name="email"
                  required
                  placeholder={t.formEmail}
                  className="w-full p-4 rounded-2xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-violet-500"
                />

                <textarea
                  name="message"
                  rows="5"
                  required
                  placeholder={t.formMessage}
                  className="w-full p-4 rounded-2xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-violet-500 resize-none"
                ></textarea>

                <button
                  type="submit"
                  className="bg-violet-700 hover:bg-violet-600 py-4 rounded-2xl font-semibold transition-all duration-300"
                >
                  {t.formSubmit}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <section id="play" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">{t.playTitle}</h2>
            <p className="text-zinc-400 mb-6">{t.playDesc}</p>

            <div className="bg-zinc-800 rounded-2xl p-4">
              <AIChess lang={language} title={t.playTitle} desc={t.playDesc} />
            </div>
          </div>
        </div>
      </section>
      <Footer lang={language} />
    </div>
  );
}

export default App;
