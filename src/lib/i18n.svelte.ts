import { browser } from '$app/environment';
import type { Lang } from './types';

class I18nStore {
	lang = $state<Lang>('en');

	hydrate() {
		if (!browser) return;
		try {
			const saved = localStorage.getItem('ea_lang');
			if (saved === 'en' || saved === 'id') {
				this.lang = saved;
			}
		} catch {
			// ignore storage errors
		}
		document.documentElement.lang = this.lang;
	}

	set(next: Lang) {
		this.lang = next;
		if (!browser) return;
		try {
			localStorage.setItem('ea_lang', next);
		} catch {
			// ignore storage errors
		}
		document.documentElement.lang = next;
	}

	toggle() {
		this.set(this.lang === 'en' ? 'id' : 'en');
	}

	pick<T>(text: Record<Lang, T>): T {
		return text[this.lang];
	}
}

export const i18n = new I18nStore();

export const ui = {
	nav: {
		about: { en: 'About', id: 'Tentang' },
		skills: { en: 'Skills', id: 'Keahlian' },
		projects: { en: 'Projects', id: 'Proyek' },
		experience: { en: 'Experience', id: 'Pengalaman' },
		org: { en: 'Organization', id: 'Organisasi' },
		certs: { en: 'Certificates', id: 'Sertifikat' },
		education: { en: 'Education', id: 'Pendidikan' },
		blog: { en: 'Blog', id: 'Blog' },
		contact: { en: 'Contact', id: 'Kontak' }
	},
	hero: {
		eyebrow: { en: 'Telecommunication System — UPI', id: 'Sistem Telekomunikasi — UPI' },
		greeting: { en: "Hi, I'm", id: 'Halo, aku' },
		badge: {
			en: '[ Network Operations, IoT & Data Analytics ]',
			id: '[ Operasi Jaringan, IoT & Analitik Data ]'
		},
		desc: {
			en: 'Engineering the nexus of telecommunication infrastructure and intelligent digital solutions. Focusing on network reliability analysis, real-time IoT systems, and data-driven insights for real-world impact.',
			id: 'Merancang jembatan antara infrastruktur telekomunikasi dan solusi digital cerdas. Berfokus pada analisis keandalan jaringan, sistem IoT real-time, serta insight berbasis data untuk dampak nyata.'
		},
		downloadCv: { en: 'Download CV', id: 'Unduh CV' },
		previewCv: { en: 'Preview CV', id: 'Pratinjau CV' },
		location: { en: 'Bandung, West Java', id: 'Bandung, Jawa Barat' },
		status: { en: 'Open to Opportunities', id: 'Terbuka untuk Peluang' },
		quickJump: { en: 'Quick Jump', id: 'Navigasi Cepat' }
	},
	about: {
		titlePrefix: { en: 'About', id: 'Tentang' },
		titleAccent: { en: 'Me', id: 'Saya' },
		subtitle: {
			en: 'Bridging telecommunication systems, IoT hardware, and analytical intelligence.',
			id: 'Menghubungkan sistem telekomunikasi, perangkat keras IoT, dan kecerdasan analitik.'
		},
		oscLabel: { en: 'Live Signal Scope', id: 'Osiloskop Sinyal' },
		highlightsTitle: { en: 'Field & Campus Highlights', id: 'Sorotan Lapangan & Kampus' },
		modeStack: { en: 'Polaroid Stack', id: 'Tumpukan Polaroid' },
		modeCarousel: { en: 'Carousel', id: 'Karusel' },
		prev: { en: '← Prev', id: '← Sebelumnya' },
		nextCard: { en: 'Next Card ↻', id: 'Berikutnya ↻' },
		zoom: { en: 'Zoom ↗', id: 'Perbesar ↗' },
		whoKicker: { en: 'Who I Am', id: 'Siapa Saya' },
		academicKicker: { en: 'Academic Profile', id: 'Profil Akademik' },
		cvKicker: { en: 'Curriculum Vitae', id: 'Curriculum Vitae' },
		softSkillsKicker: {
			en: 'Soft Skills & Core Strengths',
			id: 'Soft Skills & Keunggulan Utama'
		},
		universityLabel: { en: 'University', id: 'Universitas' },
		programLabel: { en: 'Program', id: 'Program Studi' },
		locationLabel: { en: 'Location', id: 'Lokasi' },
		cohortLabel: { en: 'Class of', id: 'Angkatan' }
	},
	skills: {
		titlePrefix: { en: 'Technical', id: 'Keahlian' },
		titleAccent: { en: 'Skills', id: 'Teknis' },
		subtitle: {
			en: 'From predictive algorithms and backend systems to telecommunication signals.',
			id: 'Dari algoritma prediktif dan sistem backend hingga sinyal telekomunikasi.'
		},
		toolsKicker: {
			en: 'Tools, Cloud & Analytics Ecosystem',
			id: 'Ekosistem Tools, Cloud & Analitik'
		},
		terminalKicker: {
			en: 'Interactive CLI Terminal',
			id: 'Terminal CLI Interaktif'
		},
		terminalHint: {
			en: 'Type "help" to explore projects, skills, language, or contact.',
			id: 'Ketik "help" untuk jelajahi proyek, skill, bahasa, atau kontak.'
		}
	},
	projects: {
		titlePrefix: { en: 'Featured', id: 'Proyek' },
		titleAccent: { en: 'Projects', id: 'Unggulan' },
		subtitle: {
			en: 'Engineering and analytical solutions built across internships and academic research. Click any card to launch its Interactive Lab.',
			id: 'Solusi rekayasa dan analitik dari magang serta riset akademik. Klik kartu mana pun untuk membuka Lab Interaktif.'
		},
		openLab: { en: 'Open Interactive Lab →', id: 'Buka Lab Interaktif →' },
		all: { en: 'All', id: 'Semua' },
		systems: { en: 'Systems & Infra', id: 'Sistem & Infra' },
		ml: { en: 'ML & Data', id: 'ML & Data' },
		iot: { en: 'IoT & Hardware', id: 'IoT & Hardware' },
		web: { en: 'Web App', id: 'Aplikasi Web' },
		mediaTitle: { en: 'Documentation & Media', id: 'Dokumentasi & Media' },
		simTitle: { en: 'Interactive Lab Simulator', id: 'Simulator Lab Interaktif' },
		docsTitle: { en: 'Files & Reports', id: 'Berkas & Laporan' },
		close: { en: 'Close', id: 'Tutup' }
	},
	experience: {
		titlePrefix: { en: 'Work', id: 'Pengalaman' },
		titleAccent: { en: 'Experience', id: 'Kerja' },
		subtitle: {
			en: 'Hands-on industry experience across systems engineering, machine learning, and network operations.',
			id: 'Pengalaman industri langsung di rekayasa sistem, machine learning, dan operasi jaringan.'
		},
		viewCert: { en: '↗ View Certificate', id: '↗ Lihat Sertifikat' },
		showLess: { en: 'Hide details', id: 'Ringkas' },
		showMore: { en: 'Show details', id: 'Lihat detail' }
	},
	org: {
		titlePrefix: { en: 'Organization &', id: 'Organisasi &' },
		titleAccent: { en: 'Community', id: 'Komunitas' },
		subtitle: {
			en: 'Tap any role or event card to inspect its official certificate.',
			id: 'Ketuk kartu peran atau kegiatan untuk melihat sertifikat resminya.'
		},
		studentHeading: { en: 'Student Organizations', id: 'Organisasi Kemahasiswaan' },
		eventHeading: { en: 'Events & Volunteering', id: 'Kegiatan & Kerelawanan' },
		tapHint: { en: '↗ Tap to view certificate', id: '↗ Ketuk untuk lihat sertifikat' }
	},
	certs: {
		titleAccent: { en: 'Certificates', id: 'Sertifikat' },
		subtitle: {
			en: 'Verified technical credentials, language proficiency, and seminar participations.',
			id: 'Kredensial teknis terverifikasi, kompetensi bahasa, dan partisipasi seminar.'
		},
		searchPlaceholder: {
			en: 'Search title, issuer, or credential ID...',
			id: 'Cari judul, penyelenggara, atau ID kredensial...'
		},
		all: { en: 'All', id: 'Semua' },
		it: { en: 'IT & Dev', id: 'IT & Dev' },
		language: { en: 'Language', id: 'Bahasa' },
		webinar: { en: 'Webinars', id: 'Webinar' },
		tapView: { en: '↗ Tap to view', id: '↗ Ketuk untuk lihat' },
		pathMissing: {
			en: 'PDF filename not linked yet in certificates.ts',
			id: 'Nama file PDF belum diisi di certificates.ts'
		},
		empty: {
			en: 'No certificates match your search.',
			id: 'Tidak ada sertifikat yang cocok dengan pencarian.'
		}
	},
	education: {
		titleAccent: { en: 'Education', id: 'Pendidikan' },
		titleSuffix: { en: '& Research', id: '& Riset' },
		subtitle: {
			en: 'Academic foundation and scientific inquiry.',
			id: 'Fondasi akademik dan publikasi ilmiah.'
		},
		readPaper: { en: '↗ Tap to read paper', id: '↗ Ketuk untuk baca paper' },
		paperBadge: { en: 'Scientific Paper', id: 'Karya Ilmiah' },
		pubBadge: { en: 'Publication', id: 'Publikasi' }
	},
	blog: {
		titlePrefix: { en: 'Editorial', id: 'Blog' },
		titleAccent: { en: 'Blog', id: 'Catatan' },
		subtitle: {
			en: 'Technical notes, engineering reflections, and field stories.',
			id: 'Catatan teknis, refleksi rekayasa, dan cerita lapangan.'
		},
		back: { en: '← Back to Articles', id: '← Kembali ke Artikel' },
		readMore: { en: 'Read article →', id: 'Baca artikel →' },
		seedNotice: {
			en: 'Showing local notes (connect Firestore in .env to load live blog posts).',
			id: 'Menampilkan catatan lokal (hubungkan Firestore di .env untuk memuat artikel live).'
		}
	},
	contact: {
		titlePrefix: { en: "Let's", id: 'Mari' },
		titleAccent: { en: 'Collaborate', id: 'Berkolaborasi' },
		subtitle: {
			en: 'Open for internships, research collaborations, and technology discussions.',
			id: 'Terbuka untuk magang, kolaborasi riset, dan diskusi teknologi.'
		},
		directKicker: { en: 'Direct Correspondence', id: 'Kontak Langsung' },
		availKicker: { en: 'Availability', id: 'Ketersediaan' },
		formKicker: { en: 'Send a Message', id: 'Kirim Pesan' },
		phone: { en: 'Phone', id: 'Telepon' },
		email: { en: 'Email', id: 'Email' },
		location: { en: 'Location', id: 'Lokasi' },
		nameLabel: { en: 'Full Name', id: 'Nama Lengkap' },
		namePh: { en: 'Your name', id: 'Nama kamu' },
		emailPh: { en: 'email@you.com', id: 'email@kamu.com' },
		subjectLabel: { en: 'Subject', id: 'Subjek' },
		subjectPh: { en: 'Message topic', id: 'Topik pesan' },
		msgLabel: { en: 'Message', id: 'Pesan' },
		msgPh: { en: 'Write your message...', id: 'Tulis pesan kamu...' },
		sendBtn: { en: 'Send Message →', id: 'Kirim Pesan →' },
		sending: { en: 'Sending...', id: 'Mengirim...' },
		sentOk: {
			en: 'Message saved! Thank you for reaching out.',
			id: 'Pesan terkirim! Terima kasih sudah menghubungi.'
		},
		sentMailto: {
			en: 'Firestore is not configured yet — opening your email app as fallback.',
			id: 'Firestore belum dikonfigurasi — membuka aplikasi email sebagai cadangan.'
		},
		requiredErr: {
			en: 'Please fill in name, email, and message first.',
			id: 'Mohon isi nama, email, dan pesan terlebih dahulu.'
		}
	},
	lightbox: {
		openNew: { en: 'Open File ↗', id: 'Buka File ↗' },
		download: { en: 'Download', id: 'Unduh' },
		close: { en: '✕ Close', id: '✕ Tutup' },
		fallbackMsg: {
			en: 'File could not be loaded from local or fallback host.',
			id: 'Berkas gagal dimuat dari lokal maupun host cadangan.'
		}
	},
	palette: {
		placeholder: {
			en: 'Jump to section, project, certificate, or toggle language...',
			id: 'Lompat ke bagian, proyek, sertifikat, atau ganti bahasa...'
		},
		empty: { en: 'No matching commands.', id: 'Tidak ada perintah yang cocok.' }
	},
	footer: {
		right: {
			en: 'Universitas Pendidikan Indonesia',
			id: 'Universitas Pendidikan Indonesia'
		}
	}
} as const;
