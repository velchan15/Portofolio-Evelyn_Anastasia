<script lang="ts">
	import PortfolioLayout from '$lib/components/templates/PortfolioLayout.svelte';
	import HeroBanner from '$lib/components/organisms/HeroBanner.svelte';
	import AboutSection from '$lib/components/organisms/AboutSection.svelte';
	import SkillsSection from '$lib/components/organisms/SkillsSection.svelte';
	import ProjectsSection from '$lib/components/organisms/ProjectsSection.svelte';
	import ExperienceTimeline from '$lib/components/organisms/ExperienceTimeline.svelte';
	import OrganizationSection from '$lib/components/organisms/OrganizationSection.svelte';
	import CertificatesVault from '$lib/components/organisms/CertificatesVault.svelte';
	import EducationSection from '$lib/components/organisms/EducationSection.svelte';
	import BlogSection from '$lib/components/organisms/BlogSection.svelte';
	import ContactSection from '$lib/components/organisms/ContactSection.svelte';

	let expRailPct = $state(0);
</script>

<PortfolioLayout onRailUpdate={(pct) => (expRailPct = pct)}>
	<HeroBanner />
	<AboutSection />
	<SkillsSection />
	<ProjectsSection />
	<ExperienceTimeline railPct={expRailPct} />
	<OrganizationSection />
	<CertificatesVault />
	<EducationSection />
	<BlogSection />
	<ContactSection />
</PortfolioLayout>
