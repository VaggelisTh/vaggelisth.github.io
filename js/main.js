/* ============================================================
   VAGGELIS THANOPOULOS — main.js
   ============================================================ */

/* ── Translations ── */
const T = {
  en: {
    'nav-experience':'Experience','nav-projects':'Projects','nav-education':'Education',
    'nav-skills':'Skills','nav-contact':'Contact',
    'hero-tag':'Athens, Greece',
    'hero-h1-line1':'CS Student.','hero-h1-line2':'Teacher.','hero-h1-line3':'Builder.',
    'hero-sub':'Two teaching jobs, a PM internship, and an e-learning platform I built for my students — all running at the same time.',
    'hero-btn1':'See my work','hero-btn2':'Get in touch',
    'pill1-label':'Studies','pill1-val':'Digital Systems · UoP',
    'pill2-label':'Teaching','pill2-val':'2 Tutoring Centers',
    'pill3-label':'Internship','pill3-val':'Junior PM · Projectyou',
    'stat1':'Years Teaching','stat2':'Tutoring Centers','stat3':'Live Platform Built','stat4':'English Level',
    'about-pre':'About me','about-h':'I build things\nI actually need.',
    'about-p1':"I'm a Digital Systems student at the University of Piraeus, currently working two teaching jobs and a PM internship — not out of necessity, but because I genuinely enjoy all three.",
    'about-p2':"I teach AEPP to high school students preparing for Panhellenic Exams at two tutoring centers, and I support project delivery as a Junior PM at Projectyou. I also built my own e-learning platform from scratch that my students use every week.",
    'about-r1':'Junior PM Intern @ Projectyou — Mar 2026',
    'about-r2':'CS Teacher @ 2 Tutoring Centers — Mar 2026',
    'about-r3':'Private CS Tutor — Sept 2023',
    'about-r4':'BSc Digital Systems, UoP — 2021',
    'exp-pre':'Work history','exp-h':'Experience',
    'e1-title':'Junior Project Manager','e1-date':'Mar 2026 – Present','e1-org':'Projectyou · Marousi, Athens',
    'e1-b1':'Help plan and track consulting & training projects alongside the PM.',
    'e1-b2':'Handle logistics for training seminars — scheduling, materials, follow-ups.',
    'e1-b3':'First point of contact for clients, keeping everyone informed and unblocked.',
    'e1-b4':'Provide hands-on technical support and troubleshoot client issues.',
    'e2-title':'High School CS Teacher','e2-date':'Mar 2026 – Present','e2-org':'Sygxrono Frontistirio Voulas & Diakrotima · Athens',
    'e2-b1':'Teach the AEPP curriculum to B & C Lyceum students preparing for Panhellenic Exams.',
    'e2-b2':'Distribute personalised assignments via my own e-learning platform.',
    'e2-b3':"Track each student's progress and adapt lessons to their weak spots.",
    'e3-title':'Private CS Tutor','e3-date':'Sept 2023 – Present','e3-org':'Self-Employed · Athens',
    'e3-b1':"One-on-one CS sessions for Lyceum students, tailored to each student's level.",
    'e3-b2':'Built and deployed my e-learning platform to support these sessions.',
    'e4-title':'Admin & IT Support Assistant','e4-date':'Sept 2021 – Present','e4-org':'Protipo Frontistirio · Athens',
    'e4-b1':'Manage office operations, student records, and communications.',
    'e4-b2':'Tier-1 IT support — diagnose and fix issues fast.',
    'proj-pre':'What I built','proj-h':'Projects',
    'proj-live':'Live in production',
    'proj-name':'AEPP Notes\nE-Learning Platform',
    'proj-desc':"Built it because my students needed a better way to access materials and submit exercises. Now running live with real students across multiple class groups.",
    'proj-btn1':'Live Site',
    'pf1-t':'Role-based Access','pf1-d':'Separate views for students and instructors across different class groups.',
    'pf2-t':'Assignment Submission','pf2-d':'File upload with automated email notifications on submission.',
    'pf3-t':'Targeted Content','pf3-d':'Each student sees only the materials relevant to their group.',
    'pf4-t':'Progress Tracking','pf4-d':'Monitor submission status and activity in real time.',
    'edu-pre':'Education','edu-h':'Education',
    'edu-degree':'BSc Digital Systems','edu-school':'University of Piraeus (ΠΑΠΕΙ)',
    'edu-period':'2021 – Present · Athens',
    'edu-badge':'In Progress',
    'edu-body':'Covering programming (Python, C), databases, web development, network security, and AI — with hands-on assignments and team projects throughout.',
    'thesis-pre':"Bachelor's Thesis",
    'thesis-body':'Analysed the shift from process-based to value-driven project management and what it means for agile and hybrid teams in practice.',
    'skills-pre':'Toolkit','skills-h':'Skills',
    'skf-tech':'Technical','skf-prof':'Professional',
    'sk1-title':'Programming','sk2-title':'Web Dev','sk3-title':'Project Management',
    'sk4-title':'IT Support','sk5-title':'Teaching','sk6-title':'Soft Skills',
    'lang-en':'C2 — Proficient','lang-el':'Native',
    'contact-pre':'Get in touch','contact-h':"Let's talk",
    'cp-pre':'Direct contact','cp-h':'Drop me a message',
    'cp-sub':'Open to collaborations, opportunities, or just a chat about tech, PM, or education.',
    'cs-pre':'Online','cs-h':'Find me here','cs-sub':'My live platform, GitHub, and personal site.',
    'footer-copy':'© 2026 Vaggelis Thanopoulos','f-top':'Top',
  },
  el: {
    'nav-experience':'Εμπειρία','nav-projects':'Projects','nav-education':'Σπουδές',
    'nav-skills':'Skills','nav-contact':'Επικοινωνία',
    'hero-tag':'Αθήνα, Ελλάδα',
    'hero-h1-line1':'Φοιτητής.','hero-h1-line2':'Καθηγητής.','hero-h1-line3':'Δημιουργός.',
    'hero-sub':'Δύο δουλειές διδασκαλίας, μια πρακτική ως PM και μια πλατφόρμα που έχτισα για τους μαθητές μου — όλα μαζί, ταυτόχρονα.',
    'hero-btn1':'Δες τη δουλειά μου','hero-btn2':'Επικοινωνία',
    'pill1-label':'Σπουδές','pill1-val':'Ψηφιακά Συστήματα · ΠΑΠΕΙ',
    'pill2-label':'Διδασκαλία','pill2-val':'2 Φροντιστήρια',
    'pill3-label':'Πρακτική','pill3-val':'Junior PM · Projectyou',
    'stat1':'Χρόνια διδασκαλίας','stat2':'Φροντιστήρια','stat3':'Live πλατφόρμα','stat4':'Αγγλικά',
    'about-pre':'Λίγα λόγια','about-h':'Φτιάχνω πράγματα\nπου χρειάζομαι.',
    'about-p1':'Είμαι φοιτητής Ψηφιακών Συστημάτων στο Πανεπιστήμιο Πειραιώς, με δύο δουλειές διδασκαλίας και μια πρακτική ως Junior PM — όχι από ανάγκη, αλλά γιατί μ' αρέσουν και τα τρία.',
    'about-p2':'Διδάσκω ΑΕΠΠ σε μαθητές Λυκείου για Πανελλαδικές σε δύο φροντιστήρια, βοηθάω στην υλοποίηση projects στην Projectyou και έχω φτιάξει δική μου πλατφόρμα e-learning που τη χρησιμοποιούν οι μαθητές μου κάθε εβδομάδα.',
    'about-r1':'Junior PM Intern @ Projectyou — Μάρ 2026',
    'about-r2':'Καθηγητής @ 2 Φροντιστήρια — Μάρ 2026',
    'about-r3':'Ιδιαίτερα Μαθήματα — Σεπτ 2023',
    'about-r4':'Πτυχίο Ψηφιακών Συστημάτων, ΠΑΠΕΙ — 2021',
    'exp-pre':'Εργασιακή πορεία','exp-h':'Εμπειρία',
    'e1-title':'Junior Project Manager','e1-date':'Μάρ 2026 – Σήμερα','e1-org':'Projectyou · Μαρούσι, Αθήνα',
    'e1-b1':'Βοηθάω στον σχεδιασμό και παρακολούθηση consulting και εκπαιδευτικών projects.',
    'e1-b2':'Οργάνωση σεμιναρίων — χρονοδιαγράμματα, υλικό, follow-ups.',
    'e1-b3':'Κύρια επαφή με πελάτες — ενημερώσεις και άμεση επίλυση αποριών.',
    'e1-b4':'Τεχνική υποστήριξη και επίλυση τεχνικών προβλημάτων.',
    'e2-title':'Καθηγητής Πληροφορικής Λυκείου','e2-date':'Μάρ 2026 – Σήμερα','e2-org':'Σύγχρονο Φροντ. Βούλας & Διακρότημα · Αθήνα',
    'e2-b1':'Διδασκαλία ΑΕΠΠ σε μαθητές Β΄ & Γ΄ Λυκείου για Πανελλαδικές Εξετάσεις.',
    'e2-b2':'Μοιράζω εξατομικευμένες ασκήσεις μέσα από τη δική μου πλατφόρμα.',
    'e2-b3':'Παρακολουθώ την πρόοδο κάθε μαθητή και προσαρμόζω αναλόγως.',
    'e3-title':'Ιδιαίτερα Μαθήματα Πληροφορικής','e3-date':'Σεπτ 2023 – Σήμερα','e3-org':'Αυτοαπασχολούμενος · Αθήνα',
    'e3-b1':'Ατομικά μαθήματα πληροφορικής για μαθητές Λυκείου, προσαρμοσμένα σε κάθε επίπεδο.',
    'e3-b2':'Έχτισα δική μου πλατφόρμα e-learning για να υποστηρίζει τα μαθήματα.',
    'e4-title':'Βοηθός Διοίκησης & IT','e4-date':'Σεπτ 2021 – Σήμερα','e4-org':'Πρότυπο Φροντιστήριο · Αθήνα',
    'e4-b1':'Διαχείριση γραφείου, αρχείων μαθητών και καθημερινής επικοινωνίας.',
    'e4-b2':'IT υποστήριξη Tier-1 — γρήγορη διάγνωση και επίλυση προβλημάτων.',
    'proj-pre':'Τι έχω φτιάξει','proj-h':'Projects',
    'proj-live':'Σε λειτουργία',
    'proj-name':'AEPP Notes\nΠλατφόρμα E-Learning',
    'proj-desc':'Το έφτιαξα γιατί οι μαθητές μου χρειάζονταν καλύτερο τρόπο πρόσβασης σε υλικό. Τώρα τρέχει live με πραγματικούς μαθητές σε πολλαπλά τμήματα.',
    'proj-btn1':'Live Site',
    'pf1-t':'Πρόσβαση ανά ρόλο','pf1-d':'Ξεχωριστές προβολές για μαθητές και καθηγητές ανά τμήμα.',
    'pf2-t':'Υποβολή ασκήσεων','pf2-d':'Ανέβασμα αρχείων με αυτόματη ειδοποίηση στον καθηγητή.',
    'pf3-t':'Στοχευμένο υλικό','pf3-d':'Κάθε μαθητής βλέπει μόνο το υλικό του τμήματός του.',
    'pf4-t':'Παρακολούθηση προόδου','pf4-d':'Έλεγχος υποβολών και δραστηριότητας σε πραγματικό χρόνο.',
    'edu-pre':'Σπουδές','edu-h':'Εκπαίδευση',
    'edu-degree':'Πτυχίο Ψηφιακών Συστημάτων','edu-school':'Πανεπιστήμιο Πειραιώς (ΠΑΠΕΙ)',
    'edu-period':'2021 – Σήμερα · Αθήνα',
    'edu-badge':'Σε εξέλιξη',
    'edu-body':'Προγραμματισμός (Python, C), Βάσεις Δεδομένων, Web Development, Ασφάλεια Δικτύων και Τεχνητή Νοημοσύνη — με πολλά πρακτικά projects.',
    'thesis-pre':'Πτυχιακή εργασία',
    'thesis-body':'Ανάλυση της μετάβασης από process-based σε value-driven διαχείριση έργων — τι αλλάζει στην πράξη για agile και hybrid ομάδες.',
    'skills-pre':'Τεχνογνωσία','skills-h':'Skills',
    'skf-tech':'Τεχνικά','skf-prof':'Επαγγελματικά',
    'sk1-title':'Προγραμματισμός','sk2-title':'Web Dev','sk3-title':'Διαχείριση Έργων',
    'sk4-title':'IT Support','sk5-title':'Διδασκαλία','sk6-title':'Soft Skills',
    'lang-en':'C2 — Άριστη','lang-el':'Μητρική',
    'contact-pre':'Επικοινωνία','contact-h':'Ας μιλήσουμε',
    'cp-pre':'Άμεση επαφή','cp-h':'Στείλε μου μήνυμα',
    'cp-sub':'Ανοιχτός για συνεργασίες, ευκαιρίες ή απλά μια κουβέντα για τεχνολογία, PM ή εκπαίδευση.',
    'cs-pre':'Online','cs-h':'Βρες με εδώ','cs-sub':'Η live πλατφόρμα μου, GitHub και προσωπικό site.',
    'footer-copy':'© 2026 Βαγγέλης Θανόπουλος','f-top':'Πάνω',
  }
};

let lang  = localStorage.getItem('lang')  || 'en';
let theme = localStorage.getItem('theme') || 'light';

/* Apply theme immediately */
document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : '');

function applyLang(l) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = T[l][el.getAttribute('data-i18n')];
    if (v !== undefined) el.textContent = v;
  });
  document.getElementById('langBtn').textContent = l === 'en' ? 'ΕΛ' : 'EN';
  document.documentElement.lang = l === 'en' ? 'en' : 'el';
}

function toggleTheme() {
  theme = theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('theme', theme);
  document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : '');
  document.getElementById('themeIcon').className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

function toggleLang() {
  lang = lang === 'en' ? 'el' : 'en';
  localStorage.setItem('lang', lang);
  applyLang(lang);
}

document.addEventListener('DOMContentLoaded', () => {
  /* Set initial icon */
  document.getElementById('themeIcon').className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  applyLang(lang);

  document.getElementById('themeBtn').addEventListener('click', toggleTheme);
  document.getElementById('langBtn').addEventListener('click', toggleLang);

  /* Navbar scroll */
  const nav = document.querySelector('.navbar');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30), { passive: true });

  /* Mobile menu */
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.classList.remove('open');
  }));

  /* Active link */
  const secs  = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link[href^="#"]');
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' }).observe(document.querySelector('#hero') || secs[0]);
  secs.forEach(s => new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' }).observe(s));

  /* Fade-in on scroll */
  const els = document.querySelectorAll('.tl-card,.pf-item,.sk-card,.edu-card,.lang-card,.contact-primary,.contact-secondary,.project-card,.about-grid');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.45s ease ${(i % 5) * 0.07}s, transform 0.45s ease ${(i % 5) * 0.07}s`;
    obs.observe(el);
  });

  /* Smooth scroll */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.offsetTop - 72, behavior: 'smooth' });
    });
  });
});
