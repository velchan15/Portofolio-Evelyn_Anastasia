import type { AboutPhoto, StatItem } from '$lib/types';

export const profile = {
	name: 'Evelyn Anastasia',
	shortBrand: 'Evelyn Anastasia',
	program: 'Telecommunication System',
	university: 'Indonesia University of Education',
	universityId: 'Universitas Pendidikan Indonesia (UPI)',
	cohort: '2023',
	location: 'Bandung, West Java',
	phone: '+62 895 1100 61066',
	email: 'anastasia20@upi.edu',
	avatar: 'assets/copy.jpg',
	cvPdf: 'assets/CV Evelyn Anastasia.pdf',
	cvDownloadName: 'CV_Evelyn_Anastasia.pdf',
	cvPreview: 'assets/cv_preview.png',
	socials: [
		{ label: 'Email', href: 'mailto:anastasia20@upi.edu', external: false },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/anstevelynnn/', external: true },
		{ label: 'GitHub', href: 'https://www.github.com/velchan15/', external: true },
		{ label: 'Instagram', href: 'https://www.instagram.com/ivurinnn_/', external: true }
	],
	availability: ['Internship', 'Collaboration', 'Remote', 'Hybrid', 'On-site'],
	bio: {
		en: [
			"Hello, I'm Evelyn Anastasia. I build at the intersection of network integration, programming, IoT, machine learning, and data analytics. As a Telecommunication System undergraduate student at Universitas Pendidikan Indonesia (UPI), my experience spans implementing IoT-based environmental monitoring, developing automated web synthetic monitoring systems, and optimizing 20kV distribution network reliability through data analysis during my internship at PT PLN (Persero) UP3 Bandung.",
			'Technology is more than just writing code; I focus on transforming complex data into actionable insights and actively contribute to mentoring the next generation of tech enthusiasts.'
		],
		id: [
			'Halo, saya Evelyn Anastasia. Saya berkarya di persimpangan integrasi jaringan, pemrograman, IoT, machine learning, dan analitik data. Sebagai mahasiswi Sistem Telekomunikasi di Universitas Pendidikan Indonesia (UPI), pengalaman saya mencakup implementasi pemantauan lingkungan berbasis IoT, pengembangan sistem synthetic monitoring web otomatis, hingga optimasi keandalan jaringan distribusi 20kV melalui analisis data saat magang di PT PLN (Persero) UP3 Bandung.',
			'Teknologi bagi saya lebih dari sekadar menulis kode; saya berfokus mengubah data kompleks menjadi insight yang dapat ditindaklanjuti serta aktif mendampingi generasi baru penggiat teknologi.'
		]
	},
	softSkills: [
		{ en: 'Analytical Thinking', id: 'Berpikir Analitis' },
		{ en: 'Problem Solving', id: 'Pemecahan Masalah' },
		{ en: 'Technical Mentorship', id: 'Mentoring Teknis' },
		{ en: 'Cross-functional Collaboration', id: 'Kolaborasi Lintas Tim' },
		{ en: 'Adaptability & Continuous Learning', id: 'Adaptif & Pembelajar Aktif' }
	]
};

export const stats: StatItem[] = [
	{ value: '5', label: { en: 'Internships', id: 'Magang' } },
	{ value: '20+', label: { en: 'Certificates', id: 'Sertifikat' } },
	{ value: '8+', label: { en: 'Projects', id: 'Proyek' } },
	{ value: '2023', label: { en: 'UPI Cohort', id: 'Angkatan UPI' } }
];

export const aboutPhotos: AboutPhoto[] = [
	{ src: 'assets/about/gardutblg.jpg', caption: 'Gardu TBIG', tag: { en: 'Field Visit', id: 'Kunjungan Lapangan' } },
	{ src: 'assets/about/kerja.jpg', caption: 'PLN Internship', tag: { en: 'Internship', id: 'Magang PLN' } },
	{ src: 'assets/about/mentoring-guru.jpg', caption: 'Mentoring Guru', tag: { en: 'Speaker', id: 'Pemateri' } },
	{ src: 'assets/about/gardu-upi.jpg', caption: 'Gardu UPI', tag: { en: 'Inspection', id: 'Inspeksi' } },
	{ src: 'assets/about/praktikum1.jpg', caption: 'Praktikum 1', tag: { en: 'Lab Work', id: 'Praktikum' } },
	{ src: 'assets/about/kerja2.jpg', caption: 'PLN Field', tag: { en: 'Field Work', id: 'Lapangan' } },
	{ src: 'assets/about/dispatcher.jpg', caption: 'Dispatcher', tag: { en: 'SCADA Room', id: 'Ruang Dispatcher' } },
	{ src: 'assets/about/praktikum2.jpg', caption: 'Praktikum 2', tag: { en: 'Lab Work', id: 'Praktikum' } },
	{ src: 'assets/about/mentoring-smk.jpg', caption: 'Mentoring Siswa', tag: { en: 'Mentor', id: 'Mentor' } }
];
