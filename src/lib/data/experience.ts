import type { ExperienceItem } from '$lib/types';

export const EXPERIENCES: ExperienceItem[] = [
	{
		id: 'diskominfo',
		date: { en: 'August – December 2026', id: 'Agustus – Desember 2026' },
		title: {
			en: 'Software & Systems Engineering Intern',
			id: 'Magang Software & Systems Engineering'
		},
		org: 'Dinas Komunikasi dan Informatika Provinsi Jawa Barat (Bidang APTIKA) • Bandung',
		bullets: [
			{
				en: 'Developed an <strong>End-to-End Synthetic Monitoring System</strong> using <em>dual headless browsers</em> (Playwright &amp; Puppeteer) to automatically track availability and performance of regional government web apps.',
				id: 'Mengembangkan <strong>End-to-End Synthetic Monitoring System</strong> berbasis <em>dual headless browser</em> (Playwright &amp; Puppeteer) untuk memantau ketersediaan dan performa aplikasi web pemerintah daerah secara otomatis.'
			},
			{
				en: 'Built a real-time incident alert notification service integrated with WhatsApp via Baileys and deployed to the cloud on Railway.',
				id: 'Membangun sistem notifikasi peringatan gangguan real-time terintegrasi WhatsApp menggunakan Baileys serta deployment cloud pada Railway.'
			},
			{
				en: 'Engineered operational dashboard features for <strong>APTIKA Tools</strong> and an information security asset management module (SMKI).',
				id: 'Mengembangkan fitur dashboard operasional <strong>APTIKA Tools</strong> dan modul manajemen aset keamanan informasi (SMKI).'
			}
		],
		tags: ['Node.js', 'Playwright', 'Puppeteer', 'WhatsApp Baileys', 'Railway']
	},
	{
		id: 'flyrank',
		date: { en: 'July – September 2026', id: 'Juli – September 2026' },
		title: {
			en: 'Machine Learning Engineering Intern',
			id: 'Magang Machine Learning Engineering'
		},
		org: 'FlyRank AI • Chicago, Illinois, USA',
		bullets: [
			{
				en: 'Designed and trained data processing pipelines and predictive models for automated content optimization and analytics.',
				id: 'Merancang dan melatih pipeline pemrosesan data serta model prediktif untuk optimasi konten dan analitik otomatis.'
			},
			{
				en: 'Conducted model evaluation experiments and large-scale data preprocessing using the Python and PyTorch ecosystem.',
				id: 'Melakukan eksperimen evaluasi model dan pemrosesan data berskala besar menggunakan ekosistem Python dan PyTorch.'
			}
		],
		tags: ['Python', 'PyTorch', 'Machine Learning', 'Data Pipeline'],
		cert: {
			href: 'assets/certificate/FlyRank_Internship.pdf',
			caption: 'Certificate of Completion — FlyRank AI',
			btnLabel: { en: '↗ View Certificate', id: '↗ Lihat Sertifikat' }
		}
	},
	{
		id: 'pln',
		date: { en: 'January – May 2026', id: 'Januari – Mei 2026' },
		title: {
			en: 'Network Operations & Maintenance Intern',
			id: 'Magang Network Operations & Maintenance'
		},
		org: 'PT PLN (Persero) UP3 Bandung',
		bullets: [
			{
				en: 'Analyzed 20kV distribution network reliability across 14 working areas by synchronizing Big Data outage histories from 2023–2025.',
				id: 'Menganalisis keandalan jaringan distribusi 20kV di 14 wilayah kerja melalui sinkronisasi Big Data histori gangguan 2023–2025.'
			},
			{
				en: 'Mapped degradation across 3,500+ underground SKTM cable segments using Segment Profiling and built interactive Looker Studio dashboards.',
				id: 'Memetakan degradasi 3.500+ segmen kabel SKTM melalui metode Segment Profiling dan membangun dashboard interaktif Looker Studio.'
			},
			{
				en: 'Monitored SCADA systems and performed field underground cable fault localization using Teleflex SX equipment.',
				id: 'Melakukan pemantauan sistem SCADA serta lokalisasi titik gangguan kabel bawah tanah di lapangan menggunakan perangkat Teleflex SX.'
			}
		],
		tags: ['Looker Studio', 'SCADA', 'Teleflex SX', 'Power Query', 'Excel Advanced']
	},
	{
		id: 'gracia-tech',
		date: { en: 'January – April 2022', id: 'Januari – April 2022' },
		title: {
			en: 'Web Development Intern & Technical Tutor',
			id: 'Magang Web Development & Tutor Teknis'
		},
		org: 'Gracia Tech • Bandung',
		bullets: [
			{
				en: 'Designed and built a school database administration web application using Laravel & MySQL.',
				id: 'Merancang dan membangun aplikasi administrasi basis data sekolah menggunakan Laravel & MySQL.'
			},
			{
				en: 'Served as a technical tutor for web development fundamentals and Microsoft Office productivity training.',
				id: 'Menjadi tutor teknis pengembangan sistem web dan pelatihan produktivitas Microsoft Office.'
			}
		],
		cert: {
			href: 'assets/certificate/Sertifikat Uji Kompetensi Web Development.pdf',
			caption: 'Sertifikat Uji Kompetensi — Gracia Tech',
			btnLabel: { en: '↗ View Certificate', id: '↗ Lihat Sertifikat' }
		}
	},
	{
		id: 'cyberlabs',
		date: { en: 'August – November 2021', id: 'Agustus – November 2021' },
		title: {
			en: 'Web Development Intern',
			id: 'Magang Web Development'
		},
		org: 'Cyberlabs • Bandung',
		text: {
			en: 'Developed web application modules using the Laravel framework and managed MySQL database schemas.',
			id: 'Mengembangkan modul aplikasi web berbasis framework Laravel serta pengelolaan skema database MySQL.'
		},
		tags: ['Laravel', 'PHP', 'MySQL']
	}
];
