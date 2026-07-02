const footerText = {
  en: {
    tagline: "Learning by building websites, electronics, and robot projects.",
    nav: { home: "Home", about: "About", projects: "Projects", contact: "Contact" },
    rights: "All rights reserved.",
  },
  id: {
    tagline: "Belajar lewat membuat website, elektronik, dan proyek robot.",
    nav: { home: "Beranda", about: "Tentang", projects: "Proyek", contact: "Kontak" },
    rights: "Hak cipta dilindungi.",
  },
  ja: {
    tagline: "Web、電子工作、ロボットを作りながら学んでいます。",
    nav: { home: "ホーム", about: "自己紹介", projects: "プロジェクト", contact: "連絡" },
    rights: "All rights reserved.",
  },
};

const socialLinks = [
  { href: "https://github.com/Lukikato101", icon: "ri-github-fill", label: "GitHub" },
  { href: "https://www.instagram.com/sofianzz_z", icon: "ri-instagram-fill", label: "Instagram" },
  {
    href: "https://www.linkedin.com/in/sofian-hidayat-a8052b282?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: "ri-linkedin-fill",
    label: "LinkedIn",
  },
  { href: "https://www.youtube.com/@Sofihiday", icon: "ri-youtube-fill", label: "YouTube" },
];

const Footer = ({ lang = "en" }) => {
  const text = footerText[lang] || footerText.en;

  return (
    <footer className="mt-32 border-t border-zinc-800 bg-[#0b0b12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-extrabold">
              My <span className="text-violet-500">Portfolio</span>
            </h1>
            <p className="text-zinc-400 mt-2 text-sm max-w-sm">{text.tagline}</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm sm:text-base font-medium">
            <a href="#home" className="text-zinc-300 hover:text-violet-400 transition-colors duration-300">
              {text.nav.home}
            </a>
            <a href="#about" className="text-zinc-300 hover:text-violet-400 transition-colors duration-300">
              {text.nav.about}
            </a>
            <a href="#projects" className="text-zinc-300 hover:text-violet-400 transition-colors duration-300">
              {text.nav.projects}
            </a>
            <a href="#contact" className="text-zinc-300 hover:text-violet-400 transition-colors duration-300">
              {text.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-11 h-11 flex items-center justify-center rounded-full bg-zinc-800 hover:bg-violet-700 transition-all duration-300"
              >
                <i className={`${link.icon} text-xl`}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-8 pt-6 text-center">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Sofian Portfolio. {text.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
