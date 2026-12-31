import type { ProjectItem } from '$lib/types';

export const projects: ProjectItem[] = [
	{
		id: 'diskominfo-monitoring',
		category: 'systems',
		date: 'Agu – Des 2026',
		badge: 'Diskominfo Jabar',
		title: {
			en: 'End-to-End Synthetic Monitoring & WhatsApp Alerting System',
			id: 'End-to-End Synthetic Monitoring & WhatsApp Alerting System'
		},
		org: 'Bidang APTIKA — Dinas Komunikasi dan Informatika Provinsi Jawa Barat',
		summary: {
			en: 'Automated monitoring system powered by dual headless browsers (Playwright & Puppeteer) to test regional government web availability and response latency, integrated with WhatsApp Baileys alerts, APTIKA Tools dashboard, and SMKI asset modules.',
			id: 'Sistem pemantauan otomatis berbasis dual headless browser (Playwright & Puppeteer) untuk menguji ketersediaan serta waktu respons layanan web pemerintah daerah, dilengkapi peringatan otomatis via WhatsApp Baileys, dashboard APTIKA Tools, dan modul aset SMKI.'
		},
		tags: ['Playwright', 'Puppeteer', 'Node.js', 'Baileys', 'Railway'],
		sim: 'aptika',
		media: [],
		docs: []
	},
	{
		id: 'flyrank-ml',
		category: 'ml',
		date: 'Jul – Sep 2026',
		badge: 'FlyRank AI',
		title: {
			en: 'Automated Predictive Analytics & ML Data Pipeline',
			id: 'Automated Predictive Analytics & ML Data Pipeline'
		},
		org: 'FlyRank AI — Chicago, USA (Remote)',
		summary: {
			en: 'Built feature-processing pipelines and predictive ML models with Python and PyTorch for content performance classification and automated metric evaluation.',
			id: 'Pengembangan pipeline pemrosesan fitur dan pemodelan pembelajaran mesin menggunakan Python dan PyTorch untuk klasifikasi performa konten serta evaluasi metrik prediksi secara otomatis.'
		},
		tags: ['Python', 'PyTorch', 'Scikit-Learn', 'Data Preprocessing'],
		sim: 'flyrank',
		media: [],
		docs: [
			{
				label: { en: 'View Internship Cert', id: 'Lihat Sertifikat Magang' },
				href: 'assets/certificate/FlyRank_Internship.pdf',
				mode: 'lightbox'
			}
		]
	},
	{
		id: 'pln-dashboard',
		category: 'ml',
		date: 'Feb – Mar 2026',
		badge: 'Score: 90.9',
		title: {
			en: 'Monitoring Dashboard & 2023–2025 Outage Data Analysis',
			id: 'Dashboard Monitoring & Analisis Data Gangguan 2023–2025'
		},
		org: 'PT PLN (Persero) UP3 Bandung',
		summary: {
			en: 'Interactive 20kV distribution network reliability dashboard across 14 UP3 Bandung service areas, processing 3,500+ cable segments to map outage trends and cable composition (88.3% XLPE) for Dispatcher teams.',
			id: 'Sistem monitoring interaktif keandalan jaringan distribusi 20kV di 14 wilayah kerja UP3 Bandung. Mengolah 3.500+ segmen kabel untuk memetakan tren gangguan dan kondisi kabel (dominasi XLPE 88.3%) bagi tim Dispatcher.'
		},
		tags: ['Big Data Analytics', 'Looker Studio', 'Power Query', 'Excel'],
		sim: 'pln',
		media: [
			{
				type: 'image',
				src: 'assets/projects/dashboard-monitoring-pln/home-dashboard.png',
				alt: 'Dashboard Monitoring Data Gangguan 2023-2025'
			},
			{
				type: 'video',
				src: 'assets/experience/Monitoring Data Gangguan 2023-2025.mp4',
				alt: 'Demo Video Monitoring Data Gangguan',
				poster: 'assets/projects/dashboard-monitoring-pln/home-dashboard.png'
			}
		],
		docs: [
			{
				label: { en: 'Excel Data', id: 'Data Excel' },
				href: 'assets/projects/dashboard-monitoring-pln/DATA GANGGUAN 2023-2025.xlsx',
				mode: 'external'
			},
			{
				label: { en: 'View Report PDF', id: 'Lihat Laporan PDF' },
				href: 'assets/projects/dashboard-monitoring-pln/MONITORING_DATA_GANGGUAN_2023-2025.pdf',
				mode: 'lightbox'
			}
		]
	},
	{
		id: 'sentiment-youtube',
		category: 'ml',
		date: 'Nov – Des 2025',
		badge: 'Grade: A',
		title: {
			en: 'Lexicon-Based Sentiment Analysis on YouTube Comments',
			id: 'Lexicon-Based Sentiment Analysis on YouTube Comments'
		},
		org: 'Praktikum Sistem Telekomunikasi III — UPI',
		summary: {
			en: 'Comprehensive sentiment analysis of YouTube comments covering technology and environment topics via automated scraping pipelines and NLP scoring.',
			id: 'Analisis sentimen komprehensif pada komentar video YouTube bertema teknologi dan lingkungan menggunakan pipeline scraping otomatis dan pemrosesan bahasa alami.'
		},
		tags: ['Web Scraping', 'Python', 'Pandas', 'NLP', 'Matplotlib'],
		sim: 'sentiment',
		media: [
			{
				type: 'image',
				src: 'assets/projects/sentimen-lexicon/hasildata.jpg',
				alt: 'Lexicon-Based Sentiment Analysis'
			}
		],
		docs: [
			{
				label: { en: 'Download Notebook', id: 'Unduh Notebook' },
				href: 'assets/projects/sentimen-lexicon/2312101_EVELEYN_ANASTASIA_Tugas_Scraping_Data_Komentar_di_Youtube.ipynb',
				mode: 'download'
			}
		]
	},
	{
		id: 'purestream-iot',
		category: 'iot',
		date: 'Okt – Des 2025',
		badge: 'Grade: A-',
		title: {
			en: 'PureStream IoT — Real-Time Water Quality Monitoring',
			id: 'PureStream IoT — Pemantauan Kualitas Air Real-Time'
		},
		org: 'Internet of Things — UPI',
		summary: {
			en: 'Real-time water quality telemetry built on ESP32 integrating DS18B20 temperature, pH-4502C, and turbidity sensors connected to a Blynk IoT dashboard with automated alerts.',
			id: 'Sistem pemantauan kualitas air real-time berbasis ESP32 dengan integrasi sensor suhu DS18B20, pH-4502C, dan turbidity yang terhubung ke cloud dashboard Blynk IoT dengan peringatan otomatis.'
		},
		tags: ['ESP32', 'C++', 'Arduino IDE', 'Blynk IoT'],
		sim: 'purestream',
		media: [
			{
				type: 'image',
				src: 'assets/projects/purestream-iot/Skematik.jpg',
				alt: 'Skematik PureStream IoT'
			},
			{
				type: 'image',
				src: 'assets/projects/purestream-iot/InShot_20260122_082125944.jpg',
				alt: 'Rangkaian Hardware PureStream IoT'
			}
		],
		docs: []
	},
	{
		id: 'bahterra-web',
		category: 'web',
		date: 'Des 2024',
		badge: 'Grade: A-',
		title: {
			en: 'Website Bahterra — Class Administration Platform',
			id: 'Website Bahterra — Platform Administrasi Kelas'
		},
		org: 'Algoritma dan Pemrograman — UPI',
		summary: {
			en: 'Full-stack class administration and information hub built with Node.js, EJS template engine, and PostgreSQL database.',
			id: 'Platform administrasi dan pusat informasi kelas berbasis server Node.js, template engine EJS, dan basis data PostgreSQL.'
		},
		tags: ['Node.js', 'EJS', 'PostgreSQL'],
		sim: 'bahterra',
		media: [
			{
				type: 'image',
				src: 'assets/projects/bahtera-web/home.png',
				alt: 'Platform Bahterra'
			},
			{
				type: 'image',
				src: 'assets/projects/bahtera-web/login.png',
				alt: 'Autentikasi Bahterra'
			}
		],
		docs: []
	},
	{
		id: 'airsafe-house',
		category: 'iot',
		date: 'Des 2024',
		badge: 'Grade: A',
		title: {
			en: 'Air Safe House — Gas Leak Detection Prototype',
			id: 'Air Safe House — Sistem Pendeteksi Kebocoran Gas'
		},
		org: 'Microprocessor — UPI',
		summary: {
			en: 'System design and hardware prototype for detecting gas leaks using Arduino and MQ-135 sensor with LCD readout and automated buzzer alarm.',
			id: 'Perancangan sistem dan purwarupa perangkat keras pendeteksi kebocoran gas berbasis Arduino dan sensor MQ-135 dengan indikator LCD serta alarm suara otomatis.'
		},
		tags: ['Arduino', 'MQ-135', 'Wokwi', 'Hardware Prototype'],
		sim: 'airsafe',
		media: [
			{
				type: 'video',
				src: 'assets/projects/airsafe-house/airsafehouse.mp4',
				alt: 'Demo Air Safe House'
			},
			{
				type: 'video',
				src: 'assets/projects/airsafe-house/rangkaian.mp4',
				alt: 'Rangkaian Air Safe House'
			}
		],
		docs: []
	},
	{
		id: 'pendataan-spp',
		category: 'web',
		date: '2022',
		badge: 'Score: 88.5',
		title: {
			en: 'School Tuition (SPP) Data Management System',
			id: 'Sistem Pendataan SPP Sekolah'
		},
		org: 'SMK Gracia Bandung',
		summary: {
			en: 'Web application for recording and managing school tuition administration built with Laravel and MySQL.',
			id: 'Aplikasi pengelolaan dan pencatatan administrasi sumbangan pembinaan pendidikan (SPP) sekolah berbasis Laravel dan MySQL.'
		},
		tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
		sim: 'spp',
		media: [
			{
				type: 'image',
				src: 'assets/projects/pendataan-spp/Website Pendataan SPP_page-0001.jpg',
				alt: 'Sistem Pendataan SPP'
			}
		],
		docs: []
	}
];
