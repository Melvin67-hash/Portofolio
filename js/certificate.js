(function () {
  const root = document.getElementById('certShowcaseSection');
  if (!root) return;

  const courses = [
    {
      uni: "NASA ARSET",
      code: '<img src="logo/logo_nasa.jpg" alt="Logo NASA" style="width:100%;height:100%;object-fit:contain;border-radius:12px;">',
      title: "Fundamentals of Remote Sensing for Air Quality Applications",
      desc: "Sertifikat resmi dari NASA Applied Remote Sensing Training Program yang mencakup pemanfaatan data penginderaan jauh satelit untuk memantau, menganalisis, dan mengevaluasi kualitas udara serta polusi atmosfer.",
      grad: "linear-gradient(135deg,#7fb5d6,#3b6f94 55%,#c46a2b)",
      img: "certificate/Nasa.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Remote Sensing", "teal", 0, -115, 1],
        ["Air Quality", "pink", -115, -45, .95],
        ["Atmospheric Data", "purple", 115, 60, .95],
        ["Pollution Monitoring", "gold", -105, 110, .95],
        ["Environmental Science", "ghost", 10, 165, .95]
      ]
    },
    {
      uni: "Google",
      code: '<img src="logo/logo_google.jpg" alt="Google">',
      title: "AI-Powered Performance Ads Certification",
      desc: "Sertifikat resmi Google dalam optimalisasi iklan berbasis kecerdasan buatan dan strategi periklanan digital modern.",
      grad: "linear-gradient(135deg,#5b1d55,#a8246f)",
      img: "certificate/google.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Google Ads", "ghost", 85, -65, .95],
        ["AI Performance", "pink", -110, -30, .95],
        ["Digital Marketing", "purple", 115, 60, .95],
        ["Ad Optimization", "teal", -105, 110, .95],
        ["Campaign Strategy", "gold", 10, 165, .95]
      ]
    },
    {
      uni: "HP LIFE / HP Foundation",
      code: '<img src="logo/logo_hp.jpg" alt="HP">',
      title: "Critical Thinking in the AI Era",
      desc: "Sertifikat pelatihan pengembangan kemampuan berpikir kritis di era AI, menyikapi bias informasi, serta verifikasi data.",
      grad: "linear-gradient(135deg,#136e68,#2aa58d)",
      img: "certificate/hp.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Critical Thinking", "teal", 95, -55, .95],
        ["AI Era", "pink", 75, 30, .95],
        ["Fact-Checking", "purple", 55, 130, .95],
        ["Decision Making", "gold", -110, -15, .95],
        ["Digital Literacy", "ghost", -105, 100, .95]
      ]
    },
    {
      uni: "Tohoku University & gacco",
      code: '<img src="logo/logo_tohoku.jpg" alt="Tohoku">',
      title: "AI in Society (社会の中のAI)",
      desc: "Sertifikat akademis mengenai perkembangan teknologi kecerdasan buatan, dampak sosial, dan masa depan hubungan manusia dengan AI.",
      grad: "linear-gradient(135deg,#0f6f6b,#3fb59a)",
      img: "certificate/tohoku.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Artificial Intelligence", "teal", -110, -40, .95],
        ["AI & Society", "purple", 95, 15, .95],
        ["Future Tech", "pink", -100, 130, .95],
        ["Ethics & Impact", "gold", 25, 165, .95],
        ["Tohoku Univ", "ghost", 100, -75, .9]
      ]
    },

    // <-- Baris Dua -->
    {
      uni: "Hacktiv8 x IBM",
      code: '<img src="logo/logo_hacktiv8.png" alt="Hacktiv8">',
      title: "IT - AI Agent for Programming",
      desc: "Sertifikat pencapaian program IBM SkillsBuild University Education yang diselenggarakan oleh Hacktiv8 Indonesia atas keberhasilan menyelesaikan proyek pembuatan AI Agent untuk pemrograman.",
      grad: "linear-gradient(135deg,#0f6f6b,#3fb59a)",
      img: "certificate/hacktiub-x-ibm.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["AI Agent", "teal", -110, -40, .95],
        ["Programming", "purple", 95, 15, .95],
        ["IBM SkillsBuild", "pink", -100, 130, .95],
        ["Hacktiv8", "gold", 25, 165, .95],
        ["Software Dev", "ghost", 100, -75, .9]
      ]
    },
    {
      uni: "ADBI Institute",
      code: '<img src="logo/logo_adbi.png" alt="ADBI">',
      title: "Cybersecurity",
      desc: "Sertifikat kursus dari Asian Development Bank Institute (ADBI) yang mencakup pemahaman mendalam seputar prinsip-prinsip keamanan siber dan mitigasi ancaman digital.",
      grad: "linear-gradient(135deg,#136e68,#2aa58d)",
      img: "certificate/adbi-institute.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Cybersecurity", "teal", 95, -55, .95],
        ["Threat Mitigation", "pink", 75, 30, .95],
        ["Digital Defense", "purple", 55, 130, .95],
        ["ADBI E-Learning", "gold", -110, -15, .95],
        ["IT Security", "ghost", -105, 100, .95]
      ]
    },
    {
      uni: "Gacco x Google",
      code: '<img src="logo/logo_gacco-x-google.png" alt="Gacco">',
      title: "はじめてのサイバーセキュリティ (Introduction to Cybersecurity)",
      desc: "Sertifikat kolaborasi gacco dan Grow with Google atas penyelesaian kursus dasar keamanan siber untuk melindungi data dan privasi di dunia digital.",
      grad: "linear-gradient(135deg,#5b1d55,#a8246f)",
      img: "certificate/gacco-x-google.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Cybersecurity", "ghost", 85, -65, .95],
        ["Data Protection", "pink", -110, -30, .95],
        ["Grow with Google", "purple", 115, 60, .95],
        ["Security Basics", "teal", -105, 110, .95],
        ["Digital Safety", "gold", 10, 165, .95]
      ]
    },
    {
      uni: "UKRI / CLOSER",
      code: '<img src="logo/logo_ukri.png" alt="UKRI">',
      title: "An Introduction to Research Data, Metadata Management, and the FAIR Principles",
      desc: "Sertifikat penyelesaian pelatihan mengenai pengenalan data penelitian, manajemen metadata, serta penerapan prinsip FAIR (Findable, Accessible, Interoperable, and Reusable).",
      grad: "linear-gradient(135deg,#7fb5d6,#3b6f94 55%,#c46a2b)",
      img: "certificate/ukri.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Research Data", "teal", 0, -115, 1],
        ["Metadata", "pink", -115, -45, .95],
        ["FAIR Principles", "purple", 115, 60, .95],
        ["Data Management", "gold", -105, 110, .95],
        ["CLOSER", "ghost", 10, 165, .95]
      ]
    },

    // <-- Baris Tiga -->
    {
      uni: "University of Bristol",
      code: '<img src="logo/logo_bristol.png" alt="Bristol">',
      title: "AI Fundamentals: Unleash Your Potential",
      desc: "Sertifikat dari University of Bristol yang membahas dasar-dasar kecerdasan buatan, cara kerjanya tanpa rumus rumit, penerapan di berbagai industri, serta etika dan dampaknya terhadap masyarakat.",
      grad: "linear-gradient(135deg,#8b0000,#dc143c)",
      img: "certificate/bristol.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["AI Fundamentals", "teal", 0, -115, 1],
        ["AI & Society", "pink", -115, -45, .95],
        ["Critical Thinking", "purple", 115, 60, .95],
        ["Ethics in AI", "gold", -105, 110, .95],
        ["Bristol Univ", "ghost", 10, 165, .95]
      ]
    },
    {
      uni: "Sungkyunkwan University",
      code: '<img src="logo/logo_sungkyunkwan.jpg" alt="SKKU">',
      title: "Pengantar Tekno-Geopolitik Rantai Nilai Semikonduktor",
      desc: "Sertifikat dari Sungkyunkwan University (SKKU) yang mengupas tuntas dinamika global, rantai pasok, serta aspek tekno-geopolitik industri semikonduktor dunia.",
      grad: "linear-gradient(135deg,#003865,#006699)",
      img: "certificate/sungkyunkwan.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Semiconductors", "teal", 95, -55, .95],
        ["Tech Geopolitics", "pink", 75, 30, .95],
        ["Supply Chain", "purple", 55, 130, .95],
        ["Global Industry", "gold", -110, -15, .95],
        ["SKKU Korea", "ghost", -105, 100, .95]
      ]
    },
    {
      uni: "Universität Wien (iMooX)",
      code: '<img src="logo/logo_wien.png" alt="Wien">',
      title: "Digital Teaching Made Easy",
      desc: "Sertifikat penyelesaian kursus daring dari Universität Wien melalui iMooX mengenai integrasi teknologi, pengelolaan eCampus, serta metode pengajaran digital yang efektif di ruang kelas.",
      grad: "linear-gradient(135deg,#005b94,#4682b4)",
      img: "certificate/wien.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Digital Teaching", "teal", 85, -65, .95],
        ["eCampus", "pink", -110, -30, .95],
        ["EdTech", "purple", 115, 60, .95],
        ["Classroom Tech", "teal", -105, 110, .95],
        ["Online Learning", "gold", 10, 165, .95]
      ]
    },
    {
      uni: "OPSWAT Academy",
      code: '<img src="logo/logo_swat.jpg" alt="OPSWAT">',
      title: "Introduction to Critical Infrastructure Protection (ICIP)",
      desc: "Sertifikat pelatihan dari OPSWAT Academy mengenai pengenalan perlindungan infrastruktur kritis (CIP), keamanan siber industrial, dan mitigasi ancaman aset vital.",
      grad: "linear-gradient(135deg,#1b365d,#002060)",
      img: "certificate/swat.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Critical Infrastructure", "teal", -110, -40, .95],
        ["Cybersecurity", "purple", 95, 15, .95],
        ["OPSWAT ICIP", "pink", -100, 130, .95],
        ["Asset Protection", "gold", 25, 165, .95],
        ["Security Standards", "ghost", 100, -75, .9]
      ]
    },

    // <-- Baris Empat -->
    {
      uni: "OpenLearning",
      code: '<img src="logo/logo_open.jpg" alt="OpenLearning">',
      title: "AI-Robust Assessment",
      desc: "Sertifikat penyelesaian kursus mengenai perancangan asesmen yang andal dan tahan terhadap manipulasi kecerdasan buatan (AI) di platform OpenLearning.",
      grad: "linear-gradient(135deg,#ff5722,#ff9800)",
      img: "certificate/open.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["AI Assessment", "teal", -110, -40, .95],
        ["OpenLearning", "purple", 95, 15, .95],
        ["Robust Design", "pink", -100, 130, .95],
        ["Education Tech", "gold", 25, 165, .95],
        ["Evaluation", "ghost", 100, -75, .9]
      ]
    },
    {
      uni: "Gacco x Google for Education",
      code: '<img src="logo/logo_gacco-x-google.png" alt="Gacco">',
      title: "Google for Education: Core Apps (Google Forms)",
      desc: "Sertifikat pelatihan kolaborasi gacco dan Grow with Google atas penguasaan aplikasi inti Google for Education, khususnya pemanfaatan Google Forms untuk pembelajaran.",
      grad: "linear-gradient(135deg,#4285f4,#ea4335)",
      img: "certificate/gacco-education.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Google Forms", "teal", 85, -65, .95],
        ["EdTech", "pink", -110, -30, .95],
        ["Grow with Google", "purple", 115, 60, .95],
        ["Core Apps", "teal", -105, 110, .95],
        ["Classroom Tools", "gold", 10, 165, .95]
      ]
    },
    {
      uni: "MinnaLearn & Univ. of Helsinki",
      code: '<img src="logo/logo_helenski.png" alt="Helsinki">',
      title: "Elements of AI",
      desc: "Sertifikat kursus online senilai 2 ECTS credits dari MinnaLearn dan University of Helsinki mengenai dasar-dasar kecerdasan buatan, metode machine learning, dan dampaknya.",
      grad: "linear-gradient(135deg,#3f51b5,#00bcd4)",
      img: "certificate/elemen.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Elements of AI", "teal", 95, -55, .95],
        ["Univ. of Helsinki", "pink", 75, 30, .95],
        ["Machine Learning", "purple", 55, 130, .95],
        ["MinnaLearn", "gold", -110, -15, .95],
        ["AI Basics", "ghost", -105, 100, .95]
      ]
    },
    {
      uni: "IBM SkillsBuild",
      code: '<img src="logo/logo_ibm.png" alt="IBM">',
      title: "Intelligent by Design: Build an AI Agent",
      desc: "Sertifikat penyelesaian program IBM SkillsBuild atas keberhasilan merancang dan membangun agen kecerdasan buatan (AI Agent) secara cerdas.",
      grad: "linear-gradient(135deg,#0f62fe,#002d9c)",
      img: "certificate/ibm-build-an-ai-agent.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["AI Agent", "teal", 0, -115, 1],
        ["IBM SkillsBuild", "pink", -115, -45, .95],
        ["Intelligent Design", "purple", 115, 60, .95],
        ["Automation", "gold", -105, 110, .95],
        ["Development", "ghost", 10, 165, .95]
      ]
    },

    // <-- Baris Lima -->
    {
      uni: "Speak-Up Academy Hub",
      code: '<img src="logo/logo_speak.png" alt="Speak-Up">',
      title: "Basic Public Speaking: Kuasai Diri, Kuasai Panggung",
      desc: "Sertifikat Program Belajar Nasional Basic Public Speaking yang diselenggarakan oleh Speak-Up Academy Hub untuk melatih rasa percaya diri dan teknik berbicara di depan audiens.",
      grad: "linear-gradient(135deg,#7b1fa2,#ba68c8)",
      img: "certificate/speak.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 16 Nov 2026", "🏅 Verified"],
      chips: [
        ["Public Speaking", "teal", 0, -115, 1],
        ["Self-Growth", "pink", -115, -45, .95],
        ["Voice & Leadership", "purple", 115, 60, .95],
        ["Confidence", "gold", -105, 110, .95],
        ["Speak-Up Hub", "ghost", 10, 165, .95]
      ]
    },
    {
      uni: "HP LIFE / HP Foundation",
      code: '<img src="logo/logo_hp.jpg" alt="HP">',
      title: "Agile Project Management",
      desc: "Sertifikat pelatihan dari HP LIFE mengenai penerapan metodologi Agile, pengelolaan proyek iteratif dan inkremental, serta pemanfaatan framework Scrum dan Kanban dalam tim.",
      grad: "linear-gradient(135deg,#0096D6,#003366)",
      img: "certificate/hp-agile.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Agile Management", "teal", 95, -55, .95],
        ["Scrum & Kanban", "pink", 75, 30, .95],
        ["Product Dev", "purple", 55, 130, .95],
        ["HP LIFE", "gold", -110, -15, .95],
        ["Project Planning", "ghost", -105, 100, .95]
      ]
    },
    {
      uni: "The Open University",
      code: '<img src="logo/logo_the-open.jpg" alt="Open University">',
      title: "Introduction to Cyber Security",
      desc: "Sertifikat dari The Open University yang terakreditasi oleh National Cyber Security Centre mengenai dasar-dasar keamanan siber, manajemen risiko informasi, kriptografi, dan perlindungan data.",
      grad: "linear-gradient(135deg,#660066,#990099)",
      img: "certificate/the-open.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Cyber Security", "teal", 85, -65, .95],
        ["Risk Management", "pink", -110, -30, .95],
        ["Cryptography", "purple", 115, 60, .95],
        ["Network Security", "teal", -105, 110, .95],
        ["The Open University", "gold", 10, 165, .95]
      ]
    },
    {
      uni: "Sungkyunkwan University",
      code: '<img src="logo/logo_sungkyunkwan.jpg" alt="SKKU">',
      title: "추천 시스템을 위한 머신 러닝 (Machine Learning for Recommendation Systems)",
      desc: "Sertifikat dari Sungkyunkwan University (SKKU) mengenai penerapan algoritma dan model machine learning khusus untuk membangun dan mengoptimalkan sistem rekomendasi.",
      grad: "linear-gradient(135deg,#003865,#006699)",
      img: "certificate/machine-learning.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Recommendation Sys", "teal", -110, -40, .95],
        ["Machine Learning", "purple", 95, 15, .95],
        ["SKKU Korea", "pink", -100, 130, .95],
        ["Algorithms", "gold", 25, 165, .95],
        ["Data Science", "ghost", 100, -75, .9]
      ]
    },

    // <-- Baris Enam -->
    {
      uni: "OPSWAT Academy",
      code: '<img src="logo/logo_swat.jpg" alt="OPSWAT">',
      title: "OPSWAT Cybersecurity Fundamentals Associate (OCFA)",
      desc: "Sertifikat resmi dari OPSWAT Academy yang mengesahkan kompetensi dasar dalam bidang keamanan siber, proteksi infrastruktur, dan manajemen ancaman digital.",
      grad: "linear-gradient(135deg,#1b365d,#002060)",
      img: "certificate/swat-cyber.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Cybersecurity", "teal", -110, -40, .95],
        ["OCFA Associate", "purple", 95, 15, .95],
        ["Threat Management", "pink", -100, 130, .95],
        ["OPSWAT Academy", "gold", 25, 165, .95],
        ["Security Basics", "ghost", 100, -75, .9]
      ]
    },
    {
      uni: "Graz University of Technology (iMooX)",
      code: '<img src="logo/logo_graz.png" alt="TU Graz">',
      title: "Level-Up: A Peek into Computer Science",
      desc: "Sertifikat kursus dari Graz University of Technology (TU Graz) mengenai pengenalan ilmu komputer, dasar pemrograman Python, kecerdasan buatan, dan pengolahan data.",
      grad: "linear-gradient(135deg,#e3000f,#333333)",
      img: "certificate/graz.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Computer Science", "teal", 85, -65, .95],
        ["Python Programming", "pink", -110, -30, .95],
        ["TU Graz", "purple", 115, 60, .95],
        ["Data Structures", "teal", -105, 110, .95],
        ["Algorithms", "gold", 10, 165, .95]
      ]
    },
    {
      uni: "Hasso Plattner Institute (openHPI)",
      code: '<img src="logo/logo_hasso.png" alt="openHPI">',
      title: "Introduction to Enterprise Applications",
      desc: "Sertifikat dari openHPI (Hasso Plattner Institute) mengenai digitalisasi proses bisnis, sistem ERP, manajemen rantai pasok, CRM, serta platform cloud perusahaan.",
      grad: "linear-gradient(135deg,#0055a5,#002855)",
      img: "certificate/hasso.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Enterprise Apps", "teal", 95, -55, .95],
        ["ERP Systems", "pink", 75, 30, .95],
        ["Business Processes", "purple", 55, 130, .95],
        ["openHPI", "gold", -110, -15, .95],
        ["Cloud Platforms", "ghost", -105, 100, .95]
      ]
    },
    {
      uni: "Gacco x Grow with Google",
      code: '<img src="logo/logo_gacco-x-google.png" alt="Gacco">',
      title: "はじめてのデジタル変革 (自治体編) - Digital Transformation",
      desc: "Sertifikat kolaborasi gacco dan Grow with Google atas penyelesaian kursus pengenalan transformasi digital khusus sektor publik dan pemerintahan daerah (自治体編).",
      grad: "linear-gradient(135deg,#ea4335,#4285f4)",
      img: "certificate/gacco-digital.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Digital Transformation", "teal", 0, -115, 1],
        ["Public Sector", "pink", -115, -45, .95],
        ["Grow with Google", "purple", 115, 60, .95],
        ["Gov Tech", "gold", -105, 110, .95],
        ["Innovation", "ghost", 10, 165, .95]
      ]
    },

    // <-- Baris Tujuh -->
    {
      uni: "IBM SkillsBuild",
      code: '<img src="logo/logo_ibm.png" alt="IBM">',
      title: "Lab: Troubleshoot Your Code Using IBM Bob",
      desc: "Sertifikat praktikum IBM SkillsBuild mengenai teknik pemecahan masalah dan perbaikan kode pemrograman (troubleshooting) menggunakan asisten IBM Bob.",
      grad: "linear-gradient(135deg,#0f62fe,#002d9c)",
      img: "certificate/ibm-lab.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Troubleshooting", "teal", 0, -115, 1],
        ["IBM Bob", "pink", -115, -45, .95],
        ["Code Debugging", "purple", 115, 60, .95],
        ["IBM SkillsBuild", "gold", -105, 110, .95],
        ["Programming Lab", "ghost", 10, 165, .95]
      ]
    },
    {
      uni: "IBM SkillsBuild",
      code: '<img src="logo/logo_ibm.png" alt="IBM">',
      title: "Introduction to Large Language Models",
      desc: "Sertifikat penyelesaian program IBM SkillsBuild yang membahas pengenalan dasar mengenai Large Language Models (LLM) dan aplikasinya.",
      grad: "linear-gradient(135deg,#0f62fe,#002d9c)",
      img: "certificate/ibm-large.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Large Language Models", "teal", 95, -55, .95],
        ["IBM SkillsBuild", "pink", 75, 30, .95],
        ["AI Technology", "purple", 55, 130, .95],
        ["Natural Language", "gold", -110, -15, .95],
        ["Innovation", "ghost", -105, 100, .95]
      ]
    },
    {
      uni: "HP LIFE / HP Foundation",
      code: '<img src="logo/logo_hp.jpg" alt="HP">',
      title: "Introduction to Cybersecurity Awareness",
      desc: "Sertifikat pelatihan dari HP LIFE mengenai pengenalan ancaman umum keamanan siber serta cara dasar menjaga keamanan data dan informasi secara online.",
      grad: "linear-gradient(135deg,#0096D6,#003366)",
      img: "certificate/hp-cyber.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Cyber Awareness", "teal", 85, -65, .95],
        ["Data Security", "pink", -110, -30, .95],
        ["Threats Protection", "purple", 115, 60, .95],
        ["HP LIFE", "teal", -105, 110, .95],
        ["Online Safety", "gold", 10, 165, .95]
      ]
    },
    {
      uni: "Hasso Plattner Institute (openHPI)",
      code: '<img src="logo/logo_hasso.png" alt="openHPI">',
      title: "Efficient AI for Weather Forecasting",
      desc: "Sertifikat dari openHPI mengenai fondasi peramalan cuaca berbasis AI, dataset CERRA, fine-tuning model cuaca menggunakan LoRA, WeatherBench2, dan model Pangu.",
      grad: "linear-gradient(135deg,#0055a5,#002855)",
      img: "certificate/hasso2.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["AI Weather", "teal", -110, -40, .95],
        ["CERRA Dataset", "purple", 95, 15, .95],
        ["LoRA Fine-Tuning", "pink", -100, 130, .95],
        ["openHPI", "gold", 25, 165, .95],
        ["WeatherBench2", "ghost", 100, -75, .9]
      ]
    },

    // <-- Baris Delapan -->
    {
      uni: "IBM SkillsBuild",
      code: '<img src="logo/logo_ibm.png" alt="IBM">',
      title: "Craft Precise Prompt for AI Models",
      desc: "Sertifikat penyelesaian program IBM SkillsBuild mengenai teknik dan strategi menyusun prompt yang presisi dan efektif untuk model kecerdasan buatan.",
      grad: "linear-gradient(135deg,#0f62fe,#002d9c)",
      img: "certificate/ibm6.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Prompt Engineering", "teal", -110, -40, .95],
        ["AI Models", "purple", 95, 15, .95],
        ["IBM SkillsBuild", "pink", -100, 130, .95],
        ["Precision Design", "gold", 25, 165, .95],
        ["AI Interaction", "ghost", 100, -75, .9]
      ]
    },
    {
      uni: "IBM SkillsBuild",
      code: '<img src="logo/logo_ibm.png" alt="IBM">',
      title: "The Rise of Multiagent Systems",
      desc: "Sertifikat program IBM SkillsBuild yang mengupas tuntas perkembangan, arsitektur, dan ekosistem sistem multi-agen (multiagent systems) dalam teknologi AI.",
      grad: "linear-gradient(135deg,#0f62fe,#002d9c)",
      img: "certificate/ibm7.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Multiagent Systems", "teal", 85, -65, .95],
        ["AI Architecture", "pink", -110, -30, .95],
        ["IBM SkillsBuild", "purple", 115, 60, .95],
        ["Autonomous Agents", "teal", -105, 110, .95],
        ["Advanced Tech", "gold", 10, 165, .95]
      ]
    },
    {
      uni: "IBM SkillsBuild",
      code: '<img src="logo/logo_ibm.png" alt="IBM">',
      title: "Web Development Basics",
      desc: "Sertifikat pelatihan dasar-dasar pengembangan web dari IBM SkillsBuild, mencakup fondasi pembuatan halaman web dan teknologi web esensial.",
      grad: "linear-gradient(135deg,#0f62fe,#002d9c)",
      img: "certificate/ibm4.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Web Development", "teal", 95, -55, .95],
        ["HTML/CSS Basics", "pink", 75, 30, .95],
        ["Frontend Skills", "purple", 55, 130, .95],
        ["IBM SkillsBuild", "gold", -110, -15, .95],
        ["Coding Foundation", "ghost", -105, 100, .95]
      ]
    },
    {
      uni: "IBM SkillsBuild",
      code: '<img src="logo/logo_ibm.png" alt="IBM">',
      title: "Enterprise Design Thinking Co-Creator",
      desc: "Sertifikat resmi dari IBM SkillsBuild sebagai Co-Creator dalam Enterprise Design Thinking, berfokus pada kolaborasi, inovasi, dan pemecahan masalah yang berpusat pada pengguna.",
      grad: "linear-gradient(135deg,#0f62fe,#002d9c)",
      img: "certificate/ibm5.png",
      badge: "Sertifikat Resmi",
      meta: ["📅 2026", "🏅 Verified"],
      chips: [
        ["Design Thinking", "teal", 0, -115, 1],
        ["Co-Creator", "pink", -115, -45, .95],
        ["Enterprise Innovation", "purple", 115, 60, .95],
        ["IBM SkillsBuild", "gold", -105, 110, .95],
        ["User-Centric", "ghost", 10, 165, .95]
      ]
    }
  ];

  // =========================================================================
  // DATA ACHIEVEMENT (LOMBA / PENGHARGAAN)
  // =========================================================================
  // PANDUAN MENGISI CARD ACHIEVEMENT JIKA SUDAH MENANG LOMBA NANTI:
  // 1. Siapkan 2 gambar:
  //    - Logo penyelenggara lomba -> simpan di folder "logo/" (contoh: "logo/logo_lomba.png")
  //    - Foto sertifikat / piala -> simpan di folder "certificate/" (contoh: "certificate/juara1.png")
  // 2. Copy-paste template di bawah ini ke dalam kurung siku `const achievements = [ ... ];`
  // 3. Hapus tanda `//` di depan baris template tersebut lalu isi datanya:
  //
  // {
  //   uni: "Nama Penyelenggara Lomba",
  //   code: '<img src="logo/nama_logo.png" alt="Logo Penyelenggara">',
  //   title: "Juara 1 Web Design Competition 2026",
  //   desc: "Deskripsi singkat mengenai lomba dan karya yang memenangkan juara.",
  //   grad: "linear-gradient(135deg,#c8102e,#ff7d92)",
  //   img: "certificate/foto_sertifikat_lomba.png",
  //   badge: "Juara 1 Nasional",
  //   meta: ["📅 Nov 2026", "🏆 Winner"],
  //   chips: [
  //     ["Web Design", "teal", 0, -115, 1],
  //     ["Juara 1", "pink", -115, -45, .95],
  //     ["UI/UX", "purple", 115, 60, .95],
  //     ["Competition", "gold", -105, 110, .95],
  //     ["National", "ghost", 10, 165, .95]
  //   ]
  // },
  // =========================================================================
  const achievements = [
    // Paste objek achievement kamu di sini nanti
  ];

  function getCategory(course) {
    const u = course.uni.toLowerCase();
    if (u.includes('nasa')) return 'Nasa';
    if (u.includes('ibm')) return 'IBM';
    if (u === 'google') return 'Google';
    if (u.includes('hp')) return 'Hp';
    if (u.includes('tohoku')) return 'Tohoku University';
    if (u.includes('gacco')) return 'Google x Gacco';
    if (u.includes('helsinki')) return 'University Of Helsinki';
    if (u.includes('the open university')) return 'The Open University';
    if (u.includes('opswat')) return 'OPSWAT';
    if (u.includes('openhpi')) return 'openHPI';
    if (u.includes('sungkyunkwan')) return 'Sungkyunkwan Univ';
    if (u.includes('adbi')) return 'ADBI Institute';
    if (u.includes('ukri')) return 'UKRI / CLOSER';
    if (u.includes('bristol')) return 'University of Bristol';
    if (u.includes('wien')) return 'Universität Wien';
    if (u.includes('openlearning')) return 'OpenLearning';
    if (u.includes('speak-up')) return 'Speak-Up Hub';
    if (u.includes('graz')) return 'TU Graz';
    return course.uni;
  }

  const filterArea = root.querySelector('#csFilterArea');
  const switcherBtns = root.querySelectorAll('.cs-main-switcher .cs-banner');
  const filterTabs = root.querySelector('#csFilterTabs');
  const grid = root.querySelector('#csGrid');
  const showMoreWrap = root.querySelector('#csShowMoreWrap');
  const showMoreBtn = root.querySelector('#csShowMoreBtn');

  let activeMode = 'courses'; // 'courses' | 'achievements'
  let activeCategory = 'All';
  let isExpanded = false;
  let isTabsExpanded = false;

  function getActiveDataset() {
    return activeMode === 'courses' ? courses : achievements;
  }

  function getCategoriesForMode() {
    if (activeMode === 'achievements') {
      return ['All']; // Di tab achievement hanya menampilkan 'All'
    }
    return ['All', ...new Set(courses.map(getCategory))];
  }

  function getInitialTabsLimit() {
    return window.innerWidth <= 640 ? 5 : 7;
  }

  function getTwoRowsLimit() {
    return window.innerWidth <= 640 ? 6 : 8;
  }

  function renderTabs() {
    const categories = getCategoriesForMode();
    const limit = getInitialTabsLimit();
    const hasMoreTabs = categories.length > limit;
    const visibleTabs = isTabsExpanded ? categories : categories.slice(0, limit);
    const remainingTabs = categories.length - limit;

    let html = visibleTabs.map(cat => `
      <button
        type="button"
        class="cs-filter-btn ${cat === activeCategory ? 'cs-active' : ''}"
        data-cat="${cat}"
      >
        ${cat}
      </button>
    `).join('');

    if (hasMoreTabs) {
      html += `
        <button type="button" class="cs-filter-more-btn" id="csFilterMoreBtn">
          ${isTabsExpanded ? 'Show Less ▴' : `Show More (+${remainingTabs}) ▾`}
        </button>
      `;
    }

    filterTabs.innerHTML = html;
  }

  function renderCards() {
    const dataset = getActiveDataset();
    const filtered = activeCategory === 'All'
      ? dataset
      : dataset.filter(c => getCategory(c) === activeCategory);

    // Jika data kosong (seperti di achievement saat belum ada juara), tampilkan Not Found
    if (filtered.length === 0) {
      grid.classList.add('cs-grid-empty');
      grid.innerHTML = `
        <div class="cs-empty-state">
          <div class="cs-empty-icon">
              <img src="img/spidey.jpg" alt="gambar spidey">
          </div>
          <h3 class="cs-empty-title">Not Found</h3>
          <p class="cs-empty-desc">Belum ada data achievement atau sertifikat lomba yang ditambahkan saat ini.</p>
        </div>
      `;
      showMoreWrap.style.display = 'none';
      return;
    }

    grid.classList.remove('cs-grid-empty');
    const limit = getTwoRowsLimit();
    const visibleItems = isExpanded ? filtered : filtered.slice(0, limit);

    grid.innerHTML = visibleItems.map(c => `
      <article class="cs-card" tabindex="0">
        <div class="cs-thumb" style="--cs-g:${c.grad}">
          ${c.img ? `<img src="${c.img}" alt="${c.title}">` : ''}
          ${c.badge ? `<span class="cs-badge">🏅 ${c.badge}</span>` : ''}
        </div>
        <div class="cs-body">
          <div class="cs-logo">${c.code}</div>
          <div class="cs-uni">${c.uni}</div>
          <h3 class="cs-title">${c.title}</h3>
          <p class="cs-desc">${c.desc}</p>
          <div class="cs-meta">${c.meta.map(m => `<span>${m}</span>`).join('')}</div>
          <span class="cs-cta">Lihat sertifikat →</span>
        </div>
        <div class="cs-chips" aria-hidden="true">
          ${c.chips.map(([t, col, x, y, s], i) =>
            `<span class="cs-chip cs-c-${col}" data-orig-x="${x}" style="--cs-x:${x}px;--cs-y:${y}px;--cs-s:${s};--cs-i:${i}">${t}</span>`
          ).join('')}
        </div>
      </article>
    `).join('');

    if (filtered.length > limit) {
      showMoreWrap.style.display = 'flex';
      const remaining = filtered.length - limit;
      showMoreBtn.textContent = isExpanded
        ? 'Show Less ↑'
        : `Show More (+${remaining}) ↓`;
    } else {
      showMoreWrap.style.display = 'none';
    }

    adjustChipBounds();
  }

  // Event klik berpindah antara "course certificate" dan "achievement"
  switcherBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextMode = btn.dataset.mode;
      if (nextMode === activeMode) return;

      activeMode = nextMode;
      activeCategory = 'All';
      isExpanded = false;
      isTabsExpanded = false;

      switcherBtns.forEach(b => {
        const isCurrent = b.dataset.mode === activeMode;
        b.classList.toggle('cs-banner-active', isCurrent);
        b.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });

      renderTabs();
      renderCards();
    });
  });

  filterTabs.addEventListener('click', (e) => {
    const moreBtn = e.target.closest('#csFilterMoreBtn');
    if (moreBtn) {
      isTabsExpanded = !isTabsExpanded;
      renderTabs();
      return;
    }

    const btn = e.target.closest('.cs-filter-btn');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    isExpanded = false;
    renderTabs();
    renderCards();
  });

  showMoreBtn.addEventListener('click', () => {
    isExpanded = !isExpanded;
    renderCards();
    if (!isExpanded && filterArea) {
      filterArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  function adjustChipBounds() {
    const cards = root.querySelectorAll('.cs-card');
    const viewportWidth = window.innerWidth;
    const isMobile = viewportWidth <= 640;
    const safeMargin = isMobile ? 8 : 16;
    const estimatedHalfChip = isMobile ? 52 : 75;

    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (!rect.width) return;

      const widthScale = Math.min(1.1, Math.max(0.42, rect.width / 270));
      card.style.setProperty('--cs-scale', widthScale.toFixed(2));

      const cardCenterX = rect.left + rect.width / 2;
      const chips = card.querySelectorAll('.cs-chip');

      chips.forEach(chip => {
        const origX = parseFloat(chip.dataset.origX) || 0;
        const scaledX = origX * widthScale;

        if (cardCenterX + scaledX - estimatedHalfChip < safeMargin) {
          const clampedX = (safeMargin + estimatedHalfChip - cardCenterX) / widthScale;
          chip.style.setProperty('--cs-x', `${Math.round(clampedX)}px`);
        } else if (cardCenterX + scaledX + estimatedHalfChip > viewportWidth - safeMargin) {
          const clampedX = (viewportWidth - safeMargin - estimatedHalfChip - cardCenterX) / widthScale;
          chip.style.setProperty('--cs-x', `${Math.round(clampedX)}px`);
        } else {
          chip.style.setProperty('--cs-x', `${origX}px`);
        }
      });
    });
  }

  renderTabs();
  renderCards();

  window.addEventListener('load', adjustChipBounds);
  window.addEventListener('resize', () => {
    if (!isTabsExpanded) renderTabs();
    if (!isExpanded) renderCards();
    adjustChipBounds();
  });
})();