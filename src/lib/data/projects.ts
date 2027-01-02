import type { ProjectItem } from '$lib/types';

export const PROJECTS: ProjectItem[] = [
	{
		index: 0,
		id: 'diskominfo',
		cat: 'systems',
		period: { en: 'Aug – Dec 2026', id: 'Agu – Des 2026' },
		badge: { en: 'Diskominfo Jabar', id: 'Diskominfo Jabar' },
		title: {
			en: 'End-to-End Synthetic Monitoring & WhatsApp Alerting System',
			id: 'Sistem Synthetic Monitoring End-to-End & Peringatan WhatsApp'
		},
		org: 'Bidang APTIKA — Dinas Komunikasi dan Informatika Provinsi Jawa Barat',
		desc: {
			en: 'Automated monitoring system powered by dual headless browsers (Playwright & Puppeteer) to test regional government web service availability and latency, complete with WhatsApp Baileys alerts, APTIKA Tools dashboard, and SMKI asset module.',
			id: 'Sistem pemantauan otomatis berbasis dual headless browser (Playwright & Puppeteer) untuk menguji ketersediaan serta waktu respons layanan web pemerintah daerah, dilengkapi peringatan otomatis via WhatsApp Baileys, dashboard APTIKA Tools, dan modul aset SMKI.'
		},
		tags: ['Playwright', 'Puppeteer', 'Node.js', 'Baileys', 'Railway'],
		sim: 'diskominfo',
		media: [],
		links: [
			{
				label: { en: '🌐 Live Web (Vercel)', id: '🌐 Live Web (Vercel)' },
				href: 'https://frontend-production-9f80d1e2.up.railway.app/'
			},
			{
				label: { en: '↗ GitHub Repo', id: '↗ Repo GitHub' },
				href: 'https://github.com/velchan15/Monitoring_System_APTIKA'
			},
			{
				label: { en: '↗ Internship Cert', id: '↗ Sertifikat Magang' },
				lightboxSrc: 'assets/certificate/Sertifikat_Magang_DISKOMINFO.pdf',
				lightboxCaption: 'Sertifikat Magang Divisi APTIKA — Diskominfo Provinsi Jawa Barat'
			}
		]
	},
	{
		index: 1,
		id: 'flyrank',
		cat: 'systems',
		period: { en: 'Jul – Sep 2026', id: 'Jul – Sep 2026' },
		badge: { en: 'FlyRank AI', id: 'FlyRank AI' },
		title: {
			en: 'Automated Predictive Analytics & ML Data Pipeline',
			id: 'Pipeline Analitik Prediktif Otomatis & Data ML'
		},
		org: 'FlyRank AI — Chicago, USA (Remote)',
		desc: {
			en: 'Developed a feature processing and machine learning modeling pipeline using Python and PyTorch for content performance classification and automated predictive metric evaluation.',
			id: 'Pengembangan pipeline pemrosesan fitur dan pemodelan pembelajaran mesin menggunakan Python dan PyTorch untuk klasifikasi performa konten serta evaluasi metrik prediksi secara otomatis.'
		},
		tags: ['Python', 'PyTorch', 'Scikit-Learn', 'Data Preprocessing'],
		sim: 'flyrank',
		media: [],
		links: [
			{
				label: { en: '↗ Internship Cert', id: '↗ Sertifikat Magang' },
				lightboxSrc: 'assets/certificate/FlyRank_Internship.pdf',
				lightboxCaption: 'Certificate of Completion — FlyRank AI'
			}
		]
	},
	{
		index: 2,
		id: 'pln',
		cat: 'data',
		period: { en: 'Feb – Mar 2026', id: 'Feb – Mar 2026' },
		badge: { en: 'Score: 90.9', id: 'Skor: 90.9' },
		title: {
			en: 'Outage Data Monitoring & Analysis Dashboard 2023–2025',
			id: 'Dashboard Monitoring & Analisis Data Gangguan 2023–2025'
		},
		org: 'PT PLN (Persero) UP3 Bandung',
		desc: {
			en: 'Interactive reliability monitoring system for 20kV distribution networks across 14 UP3 Bandung working areas, analyzing 3,500+ cable segments (XLPE dominant at 88.3%) for the Dispatcher team.',
			id: 'Sistem monitoring interaktif keandalan jaringan distribusi 20kV di 14 wilayah kerja UP3 Bandung. Mengolah 3.500+ segmen kabel untuk memetakan tren gangguan dan kondisi kabel (dominasi XLPE 88.3%) bagi tim Dispatcher.'
		},
		tags: ['Big Data Analytics', 'Looker Studio', 'Power Query', 'Excel'],
		sim: 'pln',
		media: [
			{
				type: 'image',
				src: 'assets/projects/dashboard-monitoring-pln/home-dashboard.png',
				alt: 'Dashboard PLN',
				label: 'Dashboard Monitoring Data Gangguan 2023-2025',
				icon: '📊'
			},
			{
				type: 'video',
				src: 'assets/experience/Monitoring Data Gangguan 2023-2025.mp4',
				poster: 'assets/projects/dashboard-monitoring-pln/home-dashboard.png',
				label: 'Monitoring Data Gangguan 2023-2025',
				icon: '🎬'
			}
		],
		links: [
			{
				label: { en: '📊 Excel Data', id: '📊 Data Excel' },
				href: 'assets/projects/dashboard-monitoring-pln/DATA GANGGUAN 2023-2025.xlsx'
			},
			{
				label: { en: '📄 View Report', id: '📄 Lihat Laporan' },
				lightboxSrc: 'assets/projects/dashboard-monitoring-pln/MONITORING_DATA_GANGGUAN_2023-2025.pdf',
				lightboxCaption: 'Monitoring Data Gangguan 2023-2025'
			}
		]
	},
	{
		index: 3,
		id: 'sentiment',
		cat: 'data',
		period: { en: 'Nov – Dec 2025', id: 'Nov – Des 2025' },
		badge: { en: 'Grade: A', id: 'Nilai: A' },
		title: {
			en: 'Lexicon-Based Sentiment Analysis on YouTube Comments',
			id: 'Analisis Sentimen Berbasis Leksikon pada Komentar YouTube'
		},
		org: 'Praktikum Sistem Telekomunikasi III — UPI',
		desc: {
			en: 'Comprehensive sentiment analysis on technology and environmental YouTube video comments using an automated scraping pipeline and natural language processing.',
			id: 'Analisis sentimen komprehensif pada komentar video YouTube bertema teknologi dan lingkungan menggunakan pipeline scraping otomatis dan pemrosesan bahasa alami.'
		},
		tags: ['Web Scraping', 'Python', 'Pandas', 'NLP', 'Matplotlib'],
		sim: 'sentiment',
		media: [
			{
				type: 'image',
				src: 'assets/projects/sentimen-lexicon/hasildata.jpg',
				alt: 'Hasil Data Sentimen',
				label: 'Lexicon-Based Sentiment Analysis',
				icon: '💬'
			}
		],
		links: [
			{
				label: { en: '📓 Download Notebook', id: '📓 Unduh Notebook' },
				href: 'assets/projects/sentimen-lexicon/2312101_EVELEYN_ANASTASIA_Tugas_Scraping_Data_Komentar_di_Youtube.ipynb',
				download: true
			}
		]
	},
	{
		index: 4,
		id: 'purestream',
		cat: 'iot',
		period: { en: 'Oct – Dec 2025', id: 'Okt – Des 2025' },
		badge: { en: 'Grade: A-', id: 'Nilai: A-' },
		title: {
			en: 'PureStream IoT — Real-Time Water Quality Monitoring',
			id: 'PureStream IoT — Pemantauan Kualitas Air Real-Time'
		},
		org: 'Internet of Things — UPI',
		desc: {
			en: 'Real-time water quality monitoring system built with ESP32 integrating DS18B20 temperature, pH-4502C, and turbidity sensors connected to a Blynk IoT cloud dashboard with automated alerts.',
			id: 'Sistem pemantauan kualitas air real-time berbasis ESP32 dengan integrasi sensor suhu DS18B20, pH-4502C, dan turbidity yang terhubung ke cloud dashboard Blynk IoT dengan peringatan otomatis.'
		},
		tags: ['ESP32', 'C++', 'Arduino IDE', 'Blynk IoT'],
		sim: 'purestream',
		media: [
			{
				type: 'image',
				src: 'assets/projects/purestream-iot/Skematik.jpg',
				alt: 'Skematik PureStream',
				label: 'Skematik PureStream IoT',
				icon: '💧'
			},
			{
				type: 'image',
				src: 'assets/projects/purestream-iot/InShot_20260122_082125944.jpg',
				alt: 'Rangkaian PureStream',
				label: 'Rangkaian Hardware PureStream IoT',
				icon: '🔌'
			}
		],
		links: []
	},
	{
		index: 5,
		id: 'bahterra',
		cat: 'data',
		period: { en: 'Dec 2024', id: 'Des 2024' },
		badge: { en: 'Grade: A-', id: 'Nilai: A-' },
		title: {
			en: 'Bahterra Website — Class Administration Platform',
			id: 'Website Bahterra — Platform Administrasi Kelas'
		},
		org: 'Algoritma dan Pemrograman — UPI',
		desc: {
			en: 'Class administration and information hub powered by a Node.js server, EJS template engine, and PostgreSQL database.',
			id: 'Platform administrasi dan pusat informasi kelas berbasis server Node.js, template engine EJS, dan basis data PostgreSQL.'
		},
		tags: ['Node.js', 'EJS', 'PostgreSQL'],
		sim: 'bahterra',
		media: [
			{
				type: 'image',
				src: 'assets/projects/bahtera-web/home.png',
				alt: 'Website Bahterra',
				label: 'Platform Bahterra',
				icon: '🌐'
			},
			{
				type: 'image',
				src: 'assets/projects/bahtera-web/login.png',
				alt: 'Login Bahterra',
				label: 'Autentikasi Bahterra',
				icon: '🔐'
			}
		],
		links: []
	},
	{
		index: 6,
		id: 'airsafe',
		cat: 'iot',
		period: { en: 'Dec 2024', id: 'Des 2024' },
		badge: { en: 'Grade: A', id: 'Nilai: A' },
		title: {
			en: 'Air Safe House — Gas Leak Detection System',
			id: 'Air Safe House — Sistem Pendeteksi Kebocoran Gas'
		},
		org: 'Microprocessor — UPI',
		desc: {
			en: 'Hardware prototype and system design for indoor gas leak detection using Arduino and an MQ-135 sensor with an LCD indicator and automatic buzzer alarm.',
			id: 'Perancangan sistem dan purwarupa perangkat keras pendeteksi kebocoran gas berbasis Arduino dan sensor MQ-135 dengan indikator LCD serta alarm suara otomatis.'
		},
		tags: ['Arduino', 'MQ-135', 'Wokwi', 'Hardware Prototype'],
		sim: 'airsafe',
		media: [
			{
				type: 'video',
				src: 'assets/projects/airsafe-house/airsafehouse.mp4',
				label: 'Demo Air Safe House',
				icon: '🎬'
			},
			{
				type: 'video',
				src: 'assets/projects/airsafe-house/rangkaian.mp4',
				label: 'Rangkaian Air Safe House',
				icon: '🎬'
			}
		],
		links: []
	},
	{
		index: 7,
		id: 'spp',
		cat: 'data',
		period: { en: '2022', id: '2022' },
		badge: { en: 'Score: 88.5', id: 'Skor: 88.5' },
		title: {
			en: 'School Tuition (SPP) Management System',
			id: 'Sistem Pendataan SPP Sekolah'
		},
		org: 'SMK Gracia Bandung',
		desc: {
			en: 'School tuition (SPP) administration and payment record web application built with Laravel and MySQL.',
			id: 'Aplikasi pengelolaan dan pencatatan administrasi sumbangan pembinaan pendidikan (SPP) sekolah berbasis Laravel dan MySQL.'
		},
		tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
		sim: 'spp',
		media: [
			{
				type: 'image',
				src: 'assets/projects/pendataan-spp/Website Pendataan SPP_page-0001.jpg',
				alt: 'Sistem SPP',
				label: 'Sistem Pendataan SPP',
				icon: '🧾'
			}
		],
		links: []
	}
];