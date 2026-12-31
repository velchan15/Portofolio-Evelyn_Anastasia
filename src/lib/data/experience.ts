import type { ExperienceItem } from '$lib/types';

export const experiences: ExperienceItem[] = [
	{
		id: 'diskominfo-jabar',
		date: 'Agustus – Desember 2026',
		role: {
			en: 'Software & Systems Engineering Intern',
			id: 'Software & Systems Engineering Intern'
		},
		org: 'Dinas Komunikasi dan Informatika Provinsi Jawa Barat (Bidang APTIKA)',
		location: 'Bandung',
		bullets: [
			{
				en: 'Developed an End-to-End Synthetic Monitoring System using dual headless browsers (Playwright & Puppeteer) to automatically track availability and performance of regional government web apps.',
				id: 'Mengembangkan End-to-End Synthetic Monitoring System berbasis dual headless browser (Playwright & Puppeteer) untuk memantau ketersediaan dan performa aplikasi web pemerintah daerah secara otomatis.'
			},
			{
				en: 'Built real-time outage alerting integrated with WhatsApp via Baileys and cloud deployment on Railway.',
				id: 'Membangun sistem notifikasi peringatan gangguan real-time terintegrasi WhatsApp menggunakan Baileys serta deployment cloud pada Railway.'
			},
			{
				en: 'Delivered operational dashboard features for APTIKA Tools and information security asset management (SMKI) modules.',
				id: 'Mengembangkan fitur dashboard operasional APTIKA Tools dan modul manajemen aset keamanan informasi (SMKI).'
			}
		],
		tags: ['Node.js', 'Playwright', 'Puppeteer', 'WhatsApp Baileys', 'Railway']
	},
	{
		id: 'flyrank-ai',
		date: 'Juli – September 2026',
		role: {
			en: 'Machine Learning Engineering Intern',
			id: 'Machine Learning Engineering Intern'
		},
		org: 'FlyRank AI',
		location: 'Chicago, Illinois, USA',
		bullets: [
			{
				en: 'Designed and trained data-processing pipelines and predictive models for automated content optimization and analytics.',
				id: 'Merancang dan melatih pipeline pemrosesan data serta model prediktif untuk optimasi konten dan analitik otomatis.'
			},
			{
				en: 'Ran model evaluation experiments and large-scale preprocessing with Python and PyTorch.',
				id: 'Melakukan eksperimen evaluasi model dan pemrosesan data berskala besar menggunakan ekosistem Python dan PyTorch.'
			}
		],
		tags: ['Python', 'PyTorch', 'Machine Learning', 'Data Pipeline'],
		cert: {
			href: 'assets/certificate/FlyRank_Internship.pdf',
			title: 'Certificate of Completion — FlyRank AI'
		}
	},
	{
		id: 'pln-up3-bandung',
		date: 'Januari – Mei 2026',
		role: {
			en: 'Network Operations & Maintenance Intern',
			id: 'Network Operations & Maintenance Intern'
		},
		org: 'PT PLN (Persero) UP3 Bandung',
		bullets: [
			{
				en: 'Analyzed 20kV distribution network reliability across 14 service areas by synchronizing 2023–2025 Big Data outage logs.',
				id: 'Menganalisis keandalan jaringan distribusi 20kV di 14 wilayah kerja melalui sinkronisasi Big Data histori gangguan 2023–2025.'
			},
			{
				en: 'Profiled degradation across 3,500+ underground cable segments (SKTM) and built an interactive Looker Studio dashboard.',
				id: 'Memetakan degradasi 3.500+ segmen kabel SKTM melalui metode Segment Profiling dan membangun dashboard interaktif Looker Studio.'
			},
			{
				en: 'Monitored SCADA telemetry and supported underground cable fault localization in the field using Teleflex SX.',
				id: 'Melakukan pemantauan sistem SCADA serta lokalisasi titik gangguan kabel bawah tanah di lapangan menggunakan perangkat Teleflex SX.'
			}
		],
		tags: ['Looker Studio', 'SCADA', 'Teleflex SX', 'Power Query', 'Excel Advanced']
	},
	{
		id: 'gracia-tech',
		date: 'Januari – April 2022',
		role: {
			en: 'Web Development Intern & Technical Tutor',
			id: 'Web Development Intern & Technical Tutor'
		},
		org: 'Gracia Tech',
		location: 'Bandung',
		bullets: [
			{
				en: 'Designed and built a school database administration web app using Laravel & MySQL.',
				id: 'Merancang dan membangun aplikasi administrasi basis data sekolah menggunakan Laravel & MySQL.'
			},
			{
				en: 'Served as technical tutor for web development and Microsoft Office productivity training.',
				id: 'Menjadi tutor teknis pengembangan sistem web dan pelatihan produktivitas Microsoft Office.'
			}
		],
		tags: ['Laravel', 'MySQL', 'Tutoring'],
		cert: {
			href: 'assets/certificate/Sertifikat Uji Kompetensi Web Development.pdf',
			title: 'Sertifikat Uji Kompetensi — Gracia Tech'
		}
	},
	{
		id: 'cyberlabs',
		date: 'Agustus – November 2021',
		role: {
			en: 'Web Development Intern',
			id: 'Web Development Intern'
		},
		org: 'Cyberlabs',
		location: 'Bandung',
		bullets: [],
		summary: {
			en: 'Developed web application modules using Laravel and managed MySQL database schemas.',
			id: 'Mengembangkan modul aplikasi web berbasis framework Laravel serta pengelolaan skema database MySQL.'
		},
		tags: ['Laravel', 'PHP', 'MySQL']
	}
];
