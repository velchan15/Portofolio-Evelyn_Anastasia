import type { SkillCategory } from '$lib/types';

export const skillCategories: SkillCategory[] = [
	{
		id: 'data',
		title: { en: 'Data Science & Intelligence', id: 'Sains Data & Kecerdasan' },
		skills: [
			{ name: 'Machine Learning & Predictive Analytics', level: 87 },
			{ name: 'Natural Language Processing (NLP)', level: 85 },
			{ name: 'Sentiment Analysis (Matplotlib & Pandas)', level: 87 },
			{ name: 'R Language & Data Science Foundations', level: 80 },
			{ name: 'Web Scraping & Headless Browser Automation', level: 92 },
			{ name: 'Generative AI & Deep Learning (PyTorch)', level: 85 }
		]
	},
	{
		id: 'software',
		title: { en: 'Software Systems & Databases', id: 'Sistem Perangkat Lunak & Basis Data' },
		skills: [
			{ name: 'Laravel & PHP Backend', level: 95 },
			{ name: 'Node.js, Express & Baileys Integration', level: 92 },
			{ name: 'Python & Automation Scripting', level: 90 },
			{ name: 'Playwright & Puppeteer Synthetic Testing', level: 91 },
			{ name: 'PostgreSQL, MySQL & Firebase', level: 89 }
		]
	},
	{
		id: 'telco',
		title: { en: 'Telecommunication & IoT Engineering', id: 'Telekomunikasi & Rekayasa IoT' },
		skills: [
			{ name: 'Network Operations & Reliability', level: 95 },
			{ name: 'IoT Systems (ESP32 & Arduino IDE)', level: 96 },
			{ name: 'Fiber Optics (Terminasi ODP/VFL)', level: 88 },
			{ name: 'Electrical Maintenance & SCADA', level: 87 },
			{ name: 'PCB Design (Proteus) & Network Security', level: 86 }
		]
	}
];

export const toolTags: string[] = [
	'Looker Studio',
	'Advanced Excel',
	'Power Query',
	'Playwright',
	'Puppeteer',
	'PyTorch',
	'MATLAB',
	'Google Cloud',
	'Firebase Hosting',
	'Railway',
	'Git / GitHub',
	'PostgreSQL',
	'Selenium',
	'Proteus',
	'Fritzing',
	'Wokwi'
];
