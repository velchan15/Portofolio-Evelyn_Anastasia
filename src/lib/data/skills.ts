import type { SkillCategory } from '$lib/types';

export const TOOL_LIST: string[] = [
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

export const SKILL_CATEGORIES: SkillCategory[] = [
	{
		id: 'data-science',
		title: { en: 'Data Science & Intelligence', id: 'Sains Data & Kecerdasan Buatan' },
		items: [
			{ name: 'Machine Learning & Predictive Analytics', pct: 87, jumpCat: 'systems' },
			{ name: 'Natural Language Processing (NLP)', pct: 85, jumpCat: 'data' },
			{ name: 'Sentiment Analysis (Matplotlib & Pandas)', pct: 87, jumpCat: 'data' },
			{ name: 'R Language & Data Science Foundations', pct: 80, jumpCat: 'data' },
			{ name: 'Web Scraping & Headless Browser Automation', pct: 92, jumpCat: 'systems' },
			{ name: 'Generative AI & Deep Learning (PyTorch)', pct: 85, jumpCat: 'systems' }
		]
	},
	{
		id: 'software-systems',
		title: { en: 'Software Systems & Databases', id: 'Sistem Perangkat Lunak & Basis Data' },
		items: [
			{ name: 'Laravel & PHP Backend', pct: 95, jumpCat: 'data' },
			{ name: 'Node.js, Express & Baileys Integration', pct: 92, jumpCat: 'systems' },
			{ name: 'Python & Automation Scripting', pct: 90, jumpCat: 'systems' },
			{ name: 'Playwright & Puppeteer Synthetic Testing', pct: 91, jumpCat: 'systems' },
			{ name: 'PostgreSQL, MySQL & Firebase', pct: 89, jumpCat: 'data' }
		]
	},
	{
		id: 'telecom-iot',
		title: { en: 'Telecommunication & IoT Engineering', id: 'Teknik Telekomunikasi & IoT' },
		items: [
			{ name: 'Network Operations & Reliability', pct: 95, jumpCat: 'data' },
			{ name: 'IoT Systems (ESP32 & Arduino IDE)', pct: 96, jumpCat: 'iot' },
			{ name: 'Fiber Optics (Terminasi ODP/VFL)', pct: 88, jumpCat: 'iot' },
			{ name: 'Electrical Maintenance & SCADA', pct: 87, jumpCat: 'data' },
			{ name: 'PCB Design (Proteus) & Network Security', pct: 86, jumpCat: 'iot' }
		]
	}
];
