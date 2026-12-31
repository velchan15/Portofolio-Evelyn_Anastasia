import type { EducationItem } from '$lib/types';

export const educationList: EducationItem[] = [
	{
		id: 'upi',
		date: '2023 – Present',
		badge: { en: 'Undergraduate', id: 'Sarjana (S1)' },
		degree: {
			en: 'Bachelor of Science in Telecommunication System',
			id: 'S1 Sistem Telekomunikasi'
		},
		school: 'Universitas Pendidikan Indonesia (UPI)',
		desc: {
			en: 'Focused on telecommunication network infrastructure, optical fiber systems, IoT hardware integration, machine learning, and data analytics.',
			id: 'Berfokus pada infrastruktur jaringan telekomunikasi, sistem serat optik, integrasi perangkat keras IoT, machine learning, dan analitik data.'
		}
	},
	{
		id: 'smk-gracia',
		date: '2019 – 2022',
		badge: { en: 'Vocational', id: 'SMK' },
		degree: {
			en: 'Software Engineering (Rekayasa Perangkat Lunak)',
			id: 'Rekayasa Perangkat Lunak (RPL)'
		},
		school: 'SMK Gracia Bandung',
		desc: {
			en: 'Built strong foundations in software architecture, database administration, and application development.',
			id: 'Membangun fondasi kuat pada arsitektur perangkat lunak, administrasi basis data, dan pengembangan aplikasi.'
		}
	}
];

export const scientificPaper = {
	title: '"Sistem Pendeteksi Asap Rokok dengan Sensor Gas untuk Pemantauan Lingkungan Publik"',
	href: 'assets/certificate/Scientific-Paper-Asap-Rokok.pdf',
	lightboxTitle: 'Scientific Paper — Evelyn Anastasia'
};
