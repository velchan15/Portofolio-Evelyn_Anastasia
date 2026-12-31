import { browser } from '$app/environment';
import type { BlogPost } from './types';

function readFirebaseConfig() {
	return {
		apiKey: (import.meta.env.VITE_FIREBASE_API_KEY as string | undefined) || '',
		authDomain: (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined) || '',
		projectId: (import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined) || '',
		storageBucket: (import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined) || '',
		messagingSenderId: (import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined) || '',
		appId: (import.meta.env.VITE_FIREBASE_APP_ID as string | undefined) || ''
	};
}

export function isFirebaseConfigured(): boolean {
	const cfg = readFirebaseConfig();
	return Boolean(cfg.apiKey && cfg.projectId && cfg.appId);
}

let dbPromise: Promise<import('firebase/firestore').Firestore | null> | null = null;

async function getDb() {
	if (!browser || !isFirebaseConfigured()) return null;
	if (!dbPromise) {
		dbPromise = (async () => {
			const [{ initializeApp, getApps }, { getFirestore }] = await Promise.all([
				import('firebase/app'),
				import('firebase/firestore')
			]);
			const existing = getApps();
			const app = existing.length ? existing[0] : initializeApp(readFirebaseConfig());
			return getFirestore(app);
		})().catch(() => null);
	}
	return dbPromise;
}

export async function incrementVisitorCount(): Promise<number | null> {
	const db = await getDb();
	if (!db) return null;
	try {
		const { doc, getDoc, setDoc, increment } = await import('firebase/firestore');
		const ref = doc(db, 'meta', 'visitors');
		const counted = sessionStorage.getItem('ea_visited');
		if (!counted) {
			await setDoc(ref, { count: increment(1) }, { merge: true });
			sessionStorage.setItem('ea_visited', '1');
		}
		const snap = await getDoc(ref);
		return snap.exists() ? Number(snap.data()?.count ?? 1) : null;
	} catch {
		return null;
	}
}

export async function fetchBlogPosts(): Promise<BlogPost[] | null> {
	const db = await getDb();
	if (!db) return null;
	try {
		const { collection, getDocs, orderBy, query } = await import('firebase/firestore');
		const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
		const snap = await getDocs(q);
		if (snap.empty) return [];
		return snap.docs.map((d) => {
			const data = d.data();
			const rawContent = data.content ?? '';
			const paragraphs = Array.isArray(rawContent)
				? rawContent.map(String)
				: String(rawContent)
						.split(/\n\n+/)
						.map((p) => p.trim())
						.filter(Boolean);
			return {
				id: d.id,
				title: String(data.title ?? 'Untitled'),
				category: String(data.category ?? 'Article'),
				date: String(data.date ?? ''),
				readTime: String(data.readTime ?? '3 min read'),
				excerpt: String(data.excerpt ?? paragraphs[0] ?? '').slice(0, 180),
				content: paragraphs,
				heroImage: data.heroImage ? String(data.heroImage) : undefined,
				videoEmbed: data.videoEmbed ? String(data.videoEmbed) : undefined,
				gallery: Array.isArray(data.gallery) ? data.gallery.map(String) : undefined
			} satisfies BlogPost;
		});
	} catch {
		return null;
	}
}

export async function submitContactMessage(payload: {
	name: string;
	email: string;
	subject: string;
	message: string;
}): Promise<boolean> {
	const db = await getDb();
	if (!db) return false;
	try {
		const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
		await addDoc(collection(db, 'messages'), {
			...payload,
			createdAt: serverTimestamp()
		});
		return true;
	} catch {
		return false;
	}
}
