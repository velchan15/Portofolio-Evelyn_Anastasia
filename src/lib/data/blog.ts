import type { BlogPost } from '$lib/types';

export const fallbackPosts: BlogPost[] = [
	{
		id: 'dual-engine-monitoring',
		title: 'Dual Headless Browser Monitoring: Playwright vs Puppeteer',
		category: 'Engineering',
		date: 'Des 2026',
		readTime: '4 min read',
		excerpt:
			'Catatan arsitektur dari perancangan sistem synthetic monitoring otomatis untuk layanan web pemerintah daerah dengan alerting real-time via WhatsApp Baileys.',
		content: [
			'Memantau ratusan aplikasi web pemerintah daerah membutuhkan pendekatan synthetic monitoring yang tidak hanya melakukan ping HTTP, melainkan memverifikasi proses render nyata di sisi browser.',
			'Dalam eksperimen ini, dual engine (Playwright dan Puppeteer) dijalankan secara terjadwal untuk mengukur latency end-to-end sekaligus overhead CPU/RAM ketika terjadi kegagalan layanan.',
			'Ketika kondisi error terdeteksi, pesan peringatan langsung dikirim ke kanal WhatsApp melalui Baileys sehingga tim operasional dapat menindaklanjuti lebih cepat.'
		],
		isSeed: true
	},
	{
		id: 'pln-20kv-segment-profiling',
		title: 'Memetakan 3.500+ Segmen Kabel 20kV dari Data Gangguan 2023–2025',
		category: 'Data Analytics',
		date: 'Mar 2026',
		readTime: '3 min read',
		excerpt:
			'Bagaimana sinkronisasi data mentah dengan Power Query dan Looker Studio membantu tim Dispatcher memantau keandalan jaringan distribusi di 14 wilayah kerja.',
		content: [
			'Data histori gangguan listrik sering tersebar di beberapa file operasional dengan penamaan segmen yang belum seragam.',
			'Melalui pembersihan data terstruktur menggunakan Power Query serta segment profiling pada 3.500+ segmen kabel SKTM (dominasi XLPE 88,3%), tren gangguan menjadi mudah dibaca dalam dashboard interaktif Looker Studio.',
			'Pendekatan ini mempercepat evaluasi keandalan aset oleh tim perencanaan maupun ruang dispatcher.'
		],
		isSeed: true
	},
	{
		id: 'purestream-iot-calibration',
		title: 'Kalibrasi Sensor pH, Suhu & Turbidity pada Purwarupa PureStream IoT',
		category: 'IoT',
		date: 'Des 2025',
		readTime: '3 min read',
		excerpt:
			'Pembelajaran praktis menghubungkan ESP32 dengan sensor DS18B20, pH-4502C, dan sensor kekeruhan analog menuju dashboard Blynk IoT.',
		content: [
			'Mengintegrasikan tiga sensor sekaligus pada satu mikrokontroler ESP32 menuntut manajemen tegangan referensi dan kalibrasi pembacaan ADC yang cermat.',
			'Sensor suhu DS18B20 diuji terlebih dahulu untuk membantu kompensasi pembacaan pH, sementara sensor turbidity dikalibrasi menggunakan sampel air bening hingga keruh.',
			'Setelah stabil, data telemetri dikirim secara real-time ke Blynk IoT lengkap dengan batas ambang peringatan otomatis.'
		],
		isSeed: true
	}
];
