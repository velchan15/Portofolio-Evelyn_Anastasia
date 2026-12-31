<script lang="ts">
	import { onMount } from 'svelte';
	import { profile } from '$lib/data/profile';
	import { projects } from '$lib/data/projects';
	import { isPdfPath } from '$lib/config';
	import { incrementVisitorCount } from '$lib/firebase';
	import type { LightboxState, ProjectItem } from '$lib/types';

	import PortfolioLayout from '$lib/components/templates/PortfolioLayout.svelte';
	import SectionBlock from '$lib/components/templates/SectionBlock.svelte';

	import FloatingNavbar from '$lib/components/organisms/FloatingNavbar.svelte';
	import HeroBanner from '$lib/components/organisms/HeroBanner.svelte';
	import AboutSection from '$lib/components/organisms/AboutSection.svelte';
	import SkillsSection from '$lib/components/organisms/SkillsSection.svelte';
	import ProjectsSection from '$lib/components/organisms/ProjectsSection.svelte';
	import ProjectDrawer from '$lib/components/organisms/ProjectDrawer.svelte';
	import ExperienceTimeline from '$lib/components/organisms/ExperienceTimeline.svelte';
	import OrganizationSection from '$lib/components/organisms/OrganizationSection.svelte';
	import CertificatesVault from '$lib/components/organisms/CertificatesVault.svelte';
	import EducationSection from '$lib/components/organisms/EducationSection.svelte';
	import BlogSection from '$lib/components/organisms/BlogSection.svelte';
	import ContactSection from '$lib/components/organisms/ContactSection.svelte';
	import LightboxModal from '$lib/components/organisms/LightboxModal.svelte';
	import CommandPalette from '$lib/components/organisms/CommandPalette.svelte';

	let activeProject = $state<ProjectItem | null>(null);
	let paletteOpen = $state(false);
	let visitorText = $state('👁 local');
	let lightbox = $state<LightboxState>({
		open: false,
		src: '',
		title: '',
		kind: 'image'
	});

	function openLightbox(src: string, title: string, kind?: 'image' | 'pdf') {
		lightbox = {
			open: true,
			src,
			title,
			kind: kind ?? (isPdfPath(src) ? 'pdf' : 'image')
		};
	}

	function closeLightbox() {
		lightbox = { ...lightbox, open: false };
	}

	function openPdf(href: string, title: string) {
		openLightbox(href, title, isPdfPath(href) ? 'pdf' : 'image');
	}

	function openProjectById(id: string) {
		const found = projects.find((p) => p.id === id || p.id.includes(id));
		if (found) activeProject = found;
	}

	function jumpTo(sectionId: string) {
		const el = document.getElementById(sectionId);
		if (el) el.scrollIntoView({ behavior: 'smooth' });
	}

	function previewCv() {
		openLightbox(profile.cvPdf, 'Curriculum Vitae — Evelyn Anastasia', 'pdf');
	}

	onMount(() => {
		incrementVisitorCount().then((count) => {
			if (count !== null) visitorText = `👁 ${count.toLocaleString('id-ID')}`;
		});

		const onKey = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				paletteOpen = !paletteOpen;
			}
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});
</script>

<PortfolioLayout>
	{#snippet navbar()}
		<FloatingNavbar {visitorText} onOpenPalette={() => (paletteOpen = true)} />
	{/snippet}

	<HeroBanner onPreviewCv={previewCv} onOpenPalette={() => (paletteOpen = true)} />

	<SectionBlock id="about">
		<AboutSection
			onOpenImage={(src, title) => openLightbox(src, title, 'image')}
			onPreviewCv={previewCv}
		/>
	</SectionBlock>

	<SectionBlock id="skills">
		<SkillsSection onJump={jumpTo} onOpenProject={openProjectById} />
	</SectionBlock>

	<SectionBlock id="projects">
		<ProjectsSection onOpenProject={(p) => (activeProject = p)} />
	</SectionBlock>

	<SectionBlock id="experience">
		<ExperienceTimeline {onOpenPdf} />
	</SectionBlock>

	<SectionBlock id="org">
		<OrganizationSection {onOpenPdf} />
	</SectionBlock>

	<SectionBlock id="certs">
		<CertificatesVault onOpenCert={openLightbox} />
	</SectionBlock>

	<SectionBlock id="education">
		<EducationSection {onOpenPdf} />
	</SectionBlock>

	<SectionBlock id="blog">
		<BlogSection />
	</SectionBlock>

	<SectionBlock id="contact">
		<ContactSection />
	</SectionBlock>
</PortfolioLayout>

<ProjectDrawer
	project={activeProject}
	onClose={() => (activeProject = null)}
	onOpenLightbox={openLightbox}
/>

<LightboxModal state={lightbox} onClose={closeLightbox} />

<CommandPalette
	open={paletteOpen}
	onClose={() => (paletteOpen = false)}
	onJump={jumpTo}
	onOpenProject={openProjectById}
	onPreviewCv={previewCv}
	onOpenCert={(href, title) => openPdf(href, title)}
/>
