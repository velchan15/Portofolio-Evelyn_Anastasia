export type Lang = 'en' | 'id';

export interface Bilingual {
	en: string;
	id: string;
}

export interface AboutPhoto {
	src: string;
	title: Bilingual;
	icon: string;
}

export interface StatItem {
	target: number;
	label: Bilingual;
}

export interface SoftSkillItem {
	label: Bilingual;
	insight: Bilingual;
}

export type ProjectCategory = 'all' | 'systems' | 'data' | 'iot';

export type SimulatorId =
	| 'diskominfo'
	| 'flyrank'
	| 'pln'
	| 'sentiment'
	| 'purestream'
	| 'bahterra'
	| 'airsafe'
	| 'spp';

export interface SkillItem {
	name: string;
	pct: number;
	jumpCat: Exclude<ProjectCategory, 'all'>;
}

export interface SkillCategory {
	id: string;
	title: Bilingual;
	items: SkillItem[];
}

export interface MediaAsset {
	type: 'image' | 'video';
	src: string;
	label: string;
	alt?: string;
	poster?: string;
	icon?: string;
}

export interface ProjectLink {
	label: Bilingual;
	href?: string;
	download?: boolean;
	lightboxSrc?: string;
	lightboxCaption?: string;
}

export interface ProjectItem {
	index: number;
	id: string;
	cat: Exclude<ProjectCategory, 'all'>;
	period: Bilingual;
	badge: Bilingual;
	title: Bilingual;
	org: string;
	desc: Bilingual;
	tags: string[];
	sim: SimulatorId;
	media: MediaAsset[];
	links: ProjectLink[];
}

export interface ExperienceItem {
	id: string;
	date: Bilingual;
	title: Bilingual;
	org: string;
	bullets?: Bilingual[];
	text?: Bilingual;
	tags?: string[];
	cert?: {
		href: string;
		caption: string;
		btnLabel: Bilingual;
	};
}

export interface OrgItem {
	id: string;
	group: 'student' | 'event';
	date: Bilingual;
	title: Bilingual;
	org?: string;
	desc?: Bilingual;
	certHref: string;
	certCaption: string;
}

export type CertCategory = 'all' | 'it' | 'lang' | 'webinar';

export interface CertItem {
	id: string;
	cat: Exclude<CertCategory, 'all'>;
	icon: string;
	year: string;
	title: string;
	issuer: string;
	path: string;
	caption: string;
	incompletePath?: boolean;
}

export interface EducationItem {
	id: string;
	date: Bilingual;
	badge: Bilingual;
	title: Bilingual;
	school?: string;
	desc?: Bilingual;
	paperHref?: string;
	paperCaption?: string;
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

export type SfxType = 'ping' | 'alarm' | 'click' | 'tick';

export interface LightboxState {
	open: boolean;
	src: string;
	caption: string;
}
