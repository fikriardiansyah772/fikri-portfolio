function savePreference(key, value) { try { localStorage.setItem(key, value); } catch {} }
function readPreference(key, allowed, fallback) { try { const value = localStorage.getItem(key); return allowed.includes(value) ? value : fallback; } catch { return fallback; } }
const translations = {
  "en": {
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "hero.badge": "Available for new roles",
    "hero.role": "IT Infrastructure, Networking & Support",
    "hero.sub": "I support office and warehouse IT, troubleshoot network and device issues, and automate routine tasks. My work covers infrastructure monitoring, endpoint support, and network administration.",
    "hero.cta1": "View experience",
    "hero.cta2": "Get in touch",
    "focus.a.label": "Networking",
    "focus.a.sub": "Routing, switching & monitoring",
    "focus.b.label": "IT Support",
    "focus.b.sub": "Helpdesk & system maintenance",
    "focus.c.label": "Automation",
    "focus.c.sub": "Ansible & scripted backups",
    "about.eyebrow": "Profile",
    "about.title": "About",
    "about.body": "I work in IT infrastructure and support, with experience at Jababeka and Shopee warehouse operations. I studied Computer and Network Engineering at vocational school and completed a diploma in Informatics Management at Politeknik Negeri Malang. I enjoy solving practical IT problems and building automation that makes daily operations easier.",
    "edu.eyebrow": "Background",
    "edu.title": "Education",
    "edu.smk": "Computer and Network Engineering",
    "edu.poltek": "Diploma in Informatics Management",
    "cert.eyebrow": "Credentials",
    "cert.title": "Certifications",
    "cert.by": "Certified by",
    "exp.eyebrow": "Track record",
    "exp.title": "Experience",
    "exp.now": "Now",
    "exp.jan2026": "Jan 2026",
    "exp.jababeka2Role": "IT Server and Network",
    "exp.jababeka2": "Monitor and analyse network traffic using ntopng, configure SPAN ports to capture traffic across multiple VLANs, and leverage ClickHouse for flow analysis. Investigate suspicious traffic patterns and security alerts to help identify potential network threats and vulnerabilities. Configure and fine-tune alerting to support daily infrastructure operations and incident investigation.",
    "exp.shopee": "Installed and restored Windows images, managed IT tickets and asset transfers, and resolved laptop and printer issues. Provided remote support through BeyondTrust and monitored warehouse networks with Grafana and Cisco Meraki.",
    "exp.jababekaRole": "IT Helpdesk Support & Internet Monitoring Support",
    "exp.jababeka": "Monitored internet usage with PRTG and prepared traffic reports. Configured MikroTik routers, automated security hardening with Ansible, and scheduled backups on Ubuntu using cron.",
    "exp.dosenRole": "Assistant English Lecturer",
    "exp.dosen": "Supported the lecturer by reviewing assignments, recording midterm results, and evaluating student performance.",
    "exp.provRole": "Provisioning",
    "exp.prov": "Configured switches, prepared Cat 6 network cabling, and installed access points.",
    "skills.eyebrow": "Toolkit",
    "skills.title": "Skills",
    "skills.software": "Software & tools",
    "skills.hard": "Hard skills",
    "skills.soft": "Soft skills",
    "skills.lang": "Languages",
    "skills.hard1": "Networking",
    "skills.hard2": "Routing",
    "skills.hard3": "Switching",
    "skills.hard4": "Network monitoring",
    "skills.hard5": "UTP cable crimping",
    "skills.hard6": "Troubleshooting",
    "skills.hard7": "IT administration",
    "skills.soft1": "Communication",
    "skills.soft2": "Teamwork",
    "skills.soft3": "High initiative",
    "skills.langId": "Indonesian (native)",
    "skills.langEn": "English (TOEIC 765)",
    "contact.eyebrow": "Say hello",
    "contact.title": "Get in touch",
    "contact.body": "For work opportunities or questions about my experience, contact me by email, WhatsApp, or LinkedIn.",
    "contact.emailLabel": "Email",
    "contact.phoneLabel": "Phone",
    "contact.emailSub": "Send me an email",
    "contact.emailBtn": "Send Email",
    "contact.waSub": "Message me on WhatsApp",
    "contact.waBtn": "Open Chat",
    "contact.liSub": "View my experience",
    "contact.liBtn": "View profile",
    "cert.view": "View certificate",
    "cert.note": "Select a certificate to view the document in a new tab."
  },
  "id": {
    "nav.about": "Tentang",
    "nav.experience": "Pengalaman",
    "nav.skills": "Keahlian",
    "nav.contact": "Kontak",
    "hero.badge": "Terbuka untuk peluang baru",
    "hero.role": "Infrastruktur IT, Jaringan & Support",
    "hero.sub": "Saya menangani kebutuhan IT kantor dan gudang, mengatasi masalah jaringan dan perangkat, serta mengotomatisasi pekerjaan rutin. Pekerjaan saya mencakup monitoring infrastruktur, dukungan pengguna, dan administrasi jaringan.",
    "hero.cta1": "Lihat pengalaman",
    "hero.cta2": "Hubungi saya",
    "focus.a.label": "Jaringan",
    "focus.a.sub": "Routing, switching & monitoring",
    "focus.b.label": "IT Support",
    "focus.b.sub": "Helpdesk & pemeliharaan sistem",
    "focus.c.label": "Otomatisasi",
    "focus.c.sub": "Ansible & backup terjadwal",
    "about.eyebrow": "Profil",
    "about.title": "Tentang Saya",
    "about.body": "Saya bekerja di bidang infrastruktur dan dukungan IT, dengan pengalaman di Jababeka dan operasional gudang Shopee. Saya menempuh pendidikan Teknik Komputer dan Jaringan di SMK, kemudian menyelesaikan D3 Manajemen Informatika di Politeknik Negeri Malang. Saya senang menyelesaikan masalah IT dan membuat otomatisasi yang membantu pekerjaan sehari hari.",
    "edu.eyebrow": "Latar belakang",
    "edu.title": "Pendidikan",
    "edu.smk": "Teknik Komputer dan Jaringan",
    "edu.poltek": "D3 Manajemen Informatika",
    "cert.eyebrow": "Sertifikasi",
    "cert.title": "Sertifikasi",
    "cert.by": "Disertifikasi oleh",
    "exp.eyebrow": "Rekam jejak",
    "exp.title": "Pengalaman Kerja",
    "exp.now": "Sekarang",
    "exp.jan2026": "Jan 2026",
    "exp.jababeka2Role": "IT Server and Network",
    "exp.jababeka2": "Memantau dan menganalisis trafik jaringan menggunakan ntopng, mengonfigurasi port SPAN untuk menangkap trafik dari beberapa VLAN, serta memanfaatkan ClickHouse untuk analisis flow. Menyelidiki pola trafik mencurigakan dan alert keamanan untuk membantu mengidentifikasi potensi ancaman serta kerentanan jaringan. Mengatur dan menyempurnakan alert untuk mendukung operasional infrastruktur dan investigasi insiden.",
    "exp.shopee": "Melakukan instalasi dan pemulihan image Windows, mengelola tiket serta perpindahan aset IT, dan menangani masalah laptop maupun printer. Memberikan dukungan jarak jauh melalui BeyondTrust serta memantau jaringan gudang dengan Grafana dan Cisco Meraki.",
    "exp.jababekaRole": "IT Helpdesk Support & Internet Monitoring Support",
    "exp.jababeka": "Memantau penggunaan internet dengan PRTG dan menyusun laporan trafik. Mengonfigurasi router MikroTik, mengotomatisasi hardening dengan Ansible, dan menjadwalkan backup di Ubuntu menggunakan cron.",
    "exp.dosenRole": "Asisten Dosen Bahasa Inggris",
    "exp.dosen": "Membantu dosen memeriksa tugas, mencatat nilai UTS, dan mengevaluasi hasil belajar mahasiswa.",
    "exp.provRole": "Provisioning",
    "exp.prov": "Mengonfigurasi switch, menyiapkan kabel jaringan Cat 6, dan memasang access point.",
    "skills.eyebrow": "Perangkat",
    "skills.title": "Keahlian",
    "skills.software": "Software & tools",
    "skills.hard": "Hard skills",
    "skills.soft": "Soft skills",
    "skills.lang": "Bahasa",
    "skills.hard1": "Networking",
    "skills.hard2": "Routing",
    "skills.hard3": "Switching",
    "skills.hard4": "Network monitoring",
    "skills.hard5": "Crimping kabel UTP",
    "skills.hard6": "Troubleshooting",
    "skills.hard7": "Administrasi IT",
    "skills.soft1": "Komunikasi",
    "skills.soft2": "Kerja sama tim",
    "skills.soft3": "Inisiatif tinggi",
    "skills.langId": "Bahasa Indonesia (bahasa ibu)",
    "skills.langEn": "Bahasa Inggris (TOEIC 765)",
    "contact.eyebrow": "Sapa saya",
    "contact.title": "Hubungi Saya",
    "contact.body": "Untuk peluang kerja atau pertanyaan tentang pengalaman saya, silakan hubungi saya melalui email, WhatsApp, atau LinkedIn.",
    "contact.emailLabel": "Email",
    "contact.phoneLabel": "Telepon",
    "contact.emailSub": "Kirim pesan melalui email",
    "contact.emailBtn": "Kirim Email",
    "contact.waSub": "Kirim pesan melalui WhatsApp",
    "contact.waBtn": "Buka Chat",
    "contact.liSub": "Lihat pengalaman saya",
    "contact.liBtn": "Lihat profil",
    "cert.view": "Lihat sertifikat",
    "cert.note": "Pilih sertifikat untuk membuka dokumen di tab baru."
  }
};
  const root = document.documentElement;
  const langBtn = document.getElementById('langToggle');
  const themeBtn = document.getElementById('themeToggle');

  function applyLang(lang){
    root.setAttribute('lang', lang);
    root.setAttribute('data-lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if(translations[lang][key] !== undefined){
        el.textContent = translations[lang][key];
      }
    });
    langBtn.setAttribute('aria-checked', lang === 'id');
    savePreference('lang', lang);
  }

  function applyTheme(theme){
    root.setAttribute('data-theme', theme);
    themeBtn.setAttribute('aria-checked', theme === 'light');
    savePreference('theme', theme);
  }

  langBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-lang');
    applyLang(current === 'en' ? 'id' : 'en');
  });

  themeBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  const savedLang = readPreference('lang', ['en', 'id'], 'en');
  const savedTheme = readPreference('theme', ['dark', 'light'], 'dark');
  applyLang(savedLang);
  applyTheme(savedTheme);

  const clock = document.getElementById('clock');
  function tick(){
    const now = new Date();
    clock.textContent = now.toLocaleString('en-GB', { hour12:false });
  }
  tick();
  setInterval(tick, 1000);
