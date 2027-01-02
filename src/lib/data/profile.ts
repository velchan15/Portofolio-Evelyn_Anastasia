import type { AboutPhoto, Bilingual, SoftSkillItem, StatItem } from '$lib/types';

export const PROFILE = {
	name: 'Evelyn Anastasia',
	monogram: 'EA',
	email: 'anastasia20@upi.edu',
	phone: '+62 823 1551 7254',
	location: 'Bandung, West Java',
	linkedInUrl: 'https://www.linkedin.com/in/anstevelynnn/',
	linkedInHandle: 'anstevelynnn',
	githubUrl: 'https://www.github.com/velchan15/',
	instagramUrl: 'https://www.instagram.com/ivurinnn_/'
};

export const ROLE_LISTS: Record<'en' | 'id', string[]> = {
	en: [
		'Network Operations & Reliability',
		'IoT Hardware & Embedded ESP32',
		'End-to-End Synthetic Monitoring',
		'Data Analytics & ML Pipelines'
	],
	id: [
		'Operasi & Keandalan Jaringan',
		'Perangkat IoT & ESP32',
		'Synthetic Monitoring End-to-End',
		'Analitik Data & Pipeline ML'
	]
};

export const SPEC_ROWS: { label: Bilingual; value: Bilingual }[] = [
	{ label: { en: 'University', id: 'Universitas' }, value: { en: 'Indonesia University of Education', id: 'Universitas Pendidikan Indonesia' } },
	{ label: { en: 'Program', id: 'Program Studi' }, value: { en: 'Telecommunication System', id: 'Sistem Telekomunikasi' } },
	{ label: { en: 'Cohort', id: 'Angkatan' }, value: { en: '2023', id: '2023' } },
	{ label: { en: 'Internships', id: 'Magang' }, value: { en: '5 Roles', id: '5 Pengalaman' } },
	{ label: { en: 'Certificates', id: 'Sertifikat' }, value: { en: '23 Verified', id: '23 Terverifikasi' } },
	{ label: { en: 'Projects', id: 'Proyek' }, value: { en: '8 Featured', id: '8 Unggulan' } },
	{ label: { en: 'Location', id: 'Lokasi' }, value: { en: 'Bandung, ID', id: 'Bandung, ID' } }
];

export const MARQUEE_ITEMS: Record<'en' | 'id', string[]> = {
	en: [
		'PT PLN (Persero) UP3 Bandung',
		'Diskominfo Jabar • APTIKA',
		'FlyRank AI • Chicago',
		'ESP32 & Arduino IDE',
		'Playwright & Puppeteer',
		'Looker Studio & Big Data',
		'PyTorch & NLP',
		'Fiber Optics & SCADA'
	],
	id: [
		'PT PLN (Persero) UP3 Bandung',
		'Diskominfo Jabar • APTIKA',
		'FlyRank AI • Chicago',
		'ESP32 & Arduino IDE',
		'Playwright & Puppeteer',
		'Looker Studio & Big Data',
		'PyTorch & NLP',
		'Serat Optik & SCADA'
	]
};

export const STATS: StatItem[] = [
	{ target: 5, label: { en: 'Internships', id: 'Magang' } },
	{ target: 23, label: { en: 'Certificates', id: 'Sertifikat' } },
	{ target: 8, label: { en: 'Projects', id: 'Proyek' } },
	{ target: 2023, label: { en: 'Indonesia University of Education Cohort', id: 'Angkatan Universitas Pendidikan Indonesia' } }
];

export const ACADEMIC_ROWS: { label: Bilingual; value: Bilingual }[] = [
	{
		label: { en: 'University', id: 'Universitas' },
		value: { en: 'Indonesia University of Education', id: 'Universitas Pendidikan Indonesia' }
	},
	{
		label: { en: 'Program', id: 'Program Studi' },
		value: { en: 'Telecommunication System', id: 'Sistem Telekomunikasi' }
	},
	{
		label: { en: 'Location', id: 'Lokasi' },
		value: { en: 'Bandung, West Java', id: 'Bandung, Jawa Barat' }
	},
	{
		label: { en: 'Class of', id: 'Angkatan' },
		value: { en: '2023', id: '2023' }
	}
];

export const ABOUT_PHOTOS: AboutPhoto[] = [
	{ src: 'assets/about/LastDay.jpg', title: { en: 'Last Day at DISKOMINFO Jabar', id: 'Hari Terakhir di DISKOMINFO Jabar' }, icon: '🏢' },
	{ src: 'assets/about/Teamwork.jpg', title: { en: 'DISKOMINFO Jabar Team', id: 'Tim DISKOMINFO Jabar' }, icon: '🤝' },
	{ src: 'assets/about/gardutblg.jpg', title: { en: 'TBLG Substation', id: 'Gardu TBLG' }, icon: '⚡' },
	{ src: 'assets/about/kerja.jpg', title: { en: 'PLN Internship', id: 'Magang PLN' }, icon: '💼' },
	{ src: 'assets/about/mentoring-guru.jpg', title: { en: 'Teacher Mentoring', id: 'Mentoring Guru' }, icon: '👩‍🏫' },
	{ src: 'assets/about/gardu-upi.jpg', title: { en: 'UPI Substation', id: 'Gardu UPI' }, icon: '🔌' },
	{ src: 'assets/about/praktikum1.jpg', title: { en: 'Lab Session 1', id: 'Praktikum 1' }, icon: '🔬' },
	{ src: 'assets/about/kerja2.jpg', title: { en: 'PLN Fieldwork', id: 'Kerja Lapangan PLN' }, icon: '🛠️' },
	{ src: 'assets/about/dispatcher.jpg', title: { en: 'PLN Dispatcher Room', id: 'Ruang Dispatcher PLN' }, icon: '🖥️' },
	{ src: 'assets/about/praktikum2.jpg', title: { en: 'Lab Session 2', id: 'Praktikum 2' }, icon: '⚙️' },
	{ src: 'assets/about/mentoring-smk.jpg', title: { en: 'Student Mentoring', id: 'Mentoring Siswa' }, icon: '💻' }
];

export const SOFT_SKILLS: SoftSkillItem[] = [
	{
		label: { en: 'Analytical Thinking', id: 'Berpikir Analitis' },
		insight: {
			en: 'Evaluated 3,500+ 20kV cable segments at PT PLN UP3 Bandung to isolate failure trends.',
			id: 'Mengevaluasi 3.500+ segmen kabel 20kV di PT PLN UP3 Bandung untuk memetakan tren gangguan.'
		}
	},
	{
		label: { en: 'Problem Solving', id: 'Pemecahan Masalah' },
		insight: {
			en: 'Diagnosed synthetic monitoring edge cases across Playwright & Puppeteer at Diskominfo Jabar.',
			id: 'Mendiagnosis edge case synthetic monitoring di Playwright & Puppeteer pada Diskominfo Jabar.'
		}
	},
	{
		label: { en: 'Technical Mentorship', id: 'Mentorship Teknis' },
		insight: {
			en: 'Mentored SMA YWKA students, SD Pasawahan Kidul teachers, and junior web developers.',
			id: 'Membimbing siswa SMA YWKA, guru SD Pasawahan Kidul, dan pengembang web pemula.'
		}
	},
	{
		label: { en: 'Cross-functional Collaboration', id: 'Kolaborasi Lintas Fungsi' },
		insight: {
			en: 'Collaborated across BEM REMA UPI, Diskominfo APTIKA, FlyRank AI remote team, and PLN dispatchers.',
			id: 'Berkolaborasi bersama BEM REMA UPI, Diskominfo APTIKA, tim jarak jauh FlyRank AI, dan dispatcher PLN.'
		}
	},
	{
		label: { en: 'Adaptability & Continuous Learning', id: 'Adaptabilitas & Belajar Berkelanjutan' },
		insight: {
			en: 'Earned 23 verified certifications spanning AI, IoT, Data Science, Cloud, and Cybersecurity.',
			id: 'Meraih 23 sertifikasi terverifikasi di bidang AI, IoT, Sains Data, Cloud, dan Keamanan Siber.'
		}
	}
];
