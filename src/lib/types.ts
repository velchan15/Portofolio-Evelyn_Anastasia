export type Lang = 'en' | 'id';

export interface Bilingual {
	en: string;
	id: string;
}

export interface AboutPhoto {
	src: string;
	caption: string;
	tag: Bilingual;
}

export interface StatItem {
	value: string;
	label: Bilingual;
}

export interface SkillItem {
	name: string;
	level: number;
}

export interface SkillCategory {
	id: string;
	title: Bilingual;
	skills: SkillItem[];
}

export interface MediaAsset {
	type: 'image' | 'video';
	src: string;
	alt: string;
	poster?: string;
}

export interface DocLink {
	label: Bilingual;
	href: string;
	mode: 'lightbox' | 'download' | 'external';
}

export type ProjectCategory = 'all' | 'systems' | 'ml' | 'iot' | 'web';

export type SimulatorId =
	| 'aptika'
	| 'flyrank'
	| 'pln'
	| 'sentiment'
	| 'purestream'
	| 'bahterra'
	| 'airsafe'
	| 'spp';

export interface ProjectItem {
	id: string;
	category: Exclude<ProjectCategory, 'all'>;
	date: string;
	badge: string;
	title: Bilingual;
	org: string;
	summary: Bilingual;
	tags: string[];
	sim: SimulatorId;
	media: MediaAsset[];
	docs: DocLink[];
}

export interface ExperienceItem {
	id: string;
	date: string;
	role: Bilingual;
	org: string;
	location?: string;
	bullets: Bilingual[];
	summary?: Bilingual;
	tags: string[];
	cert?: {
		href: string;
		title: string;
	};
}

export interface OrgItem {
	id: string;
	group: 'student' | 'event';
	date: string;
	role: Bilingual;
	org?: string;
	desc?: Bilingual;
	certHref: string;
	certTitle: string;
}

export type CertCategory = 'all' | 'it' | 'language' | 'webinar';

export interface CertItem {
	id: string;
	category: Exclude<CertCategory, 'all'>;
	icon: string;
	date: string;
	title: string;
	issuer: string;
	credentialId?: string;
	href: string;
	incompletePath?: boolean;
}

export interface EducationItem {
	id: string;
	date: string;
	badge: Bilingual;
	degree: Bilingual;
	school: string;
	desc: Bilingual;
}

export interface BlogPost {
	id: string;
	title: string;
	category: string;
	date: string;
	readTime: string;
	excerpt: string;
	content: string[];
	heroImage?: string;
	videoEmbed?: string;
	gallery?: string[];
	isSeed?: boolean;
}

export interface LightboxState {
	open: boolean;
	src: string;
	title: string;
	kind: 'image' | 'pdf';
}
