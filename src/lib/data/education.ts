import type { EducationItem } from '$lib/types';

export const EDUCATION_ITEMS: EducationItem[] = [
	{
		id: 'upi',
		date: { en: '2023 – Present', id: '2023 – Sekarang' },
		badge: { en: 'Undergraduate', id: 'Sarjana' },
		title: {
			en: 'Bachelor of Science in Telecommunication System',
			id: 'Sarjana Sistem Telekomunikasi'
		},
		school: 'Universitas Pendidikan Indonesia (UPI)',
		desc: {
			en: 'Focused on telecommunication network infrastructure, optical fiber systems, IoT hardware integration, machine learning, and data analytics.',
			id: 'Berfokus pada infrastruktur jaringan telekomunikasi, sistem serat optik, integrasi perangkat keras IoT, pembelajaran mesin, dan analitik data.'
		}
	},
	{
		id: 'smk-gracia',
		date: { en: '2019 – 2022', id: '2019 – 2022' },
		badge: { en: 'Vocational', id: 'SMK / Vokasi' },
		title: {
			en: 'Software Engineering (Rekayasa Perangkat Lunak)',
			id: 'Rekayasa Perangkat Lunak (RPL)'
		},
		school: 'SMK Gracia Bandung',
		desc: {
			en: 'Built strong foundations in software architecture, database administration, and application development.',
			id: 'Membangun fondasi kuat dalam arsitektur perangkat lunak, administrasi basis data, dan pengembangan aplikasi.'
		}
	},
	{
		id: 'paper-asap-rokok',
		date: { en: 'Scientific Paper', id: 'Karya Ilmiah' },
		badge: { en: 'Publication', id: 'Publikasi' },
		title: {
			en: '"Sistem Pendeteksi Asap Rokok dengan Sensor Gas untuk Pemantauan Lingkungan Publik"',
			id: '"Sistem Pendeteksi Asap Rokok dengan Sensor Gas untuk Pemantauan Lingkungan Publik"'
		},
		paperHref: 'assets/certificate/Scientific-Paper-Asap-Rokok.pdf',
		paperCaption: 'Scientific Paper — Evelyn Anastasia'
	}
];
