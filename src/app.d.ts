declare global {
	namespace App {}
	interface Window {
		openLightbox?: (src: string, caption?: string) => void;
		closeLightbox?: () => void;
		closeBlog?: () => void;
		sendMsg?: () => void;
		triggerSakuraBurst?: () => void;
	}
}

export {};
