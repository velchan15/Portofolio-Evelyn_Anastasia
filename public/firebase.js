import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  initializeFirestore,
  increment,
  serverTimestamp,
  setDoc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey:            "AIzaSyDlg97RpRHNLFslcyNr1ObDOjFmipqSe3o",
  authDomain:        "anstevelynnn.firebaseapp.com",
  projectId:         "anstevelynnn",
  storageBucket:     "anstevelynnn.firebasestorage.app",
  messagingSenderId: "506625072031",
  appId:             "1:506625072031:web:95fbf9b97bb0225965fbaa"
};

const app = initializeApp(firebaseConfig);
const db  = initializeFirestore(app, {
  experimentalForceLongPolling: true
});

/* ── 1. VISITOR COUNTER ── */
(async () => {
  const el = document.getElementById("visitor-pill");
  try {
    const ref  = doc(db, "analytics", "visitors");
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const nextTotal = (snap.data().total || 0) + 1;
      await updateDoc(ref, { total: increment(1), lastVisit: serverTimestamp() });
      if (el) el.textContent = `👁 ${nextTotal.toLocaleString()} visitors`;
    } else {
      await setDoc(ref, { total: 1, lastVisit: serverTimestamp() });
      if (el) el.textContent = "👁 1 visitor";
    }
  } catch (e) {
    console.error("Visitor counter error:", e);
    if (el) el.textContent = "👁 Portfolio";
  }
})();

/* ── 2. BLOG — Load dari Firestore ── */
window._loadBlog = async function () {
  const grid = document.getElementById("blog-grid");
  if (!grid) return;
  grid.innerHTML = `<div class="loading-line">⟳ Loading articles...</div>`;
  try {
    const snap = await getDocs(collection(db, "posts"));
    const posts = [];
    snap.forEach(d => {
      const data = d.data();
      if (!data.status || data.status === "published") {
        posts.push(data);
      }
    });

    posts.sort((a, b) => {
      const tA = a.createdAt?.toMillis?.() ?? 0;
      const tB = b.createdAt?.toMillis?.() ?? 0;
      return tB - tA;
    });

    if (posts.length === 0) {
      grid.innerHTML = `<div class="loading-line">No articles yet. Stay tuned! ✍️</div>`;
      return;
    }

    grid.innerHTML = "";
    posts.forEach(p => {
      const date = p.createdAt?.toDate?.()?.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }) ?? "—";

      const el = document.createElement("div");
      el.className = "blog-card";
      const imgHtml = p.coverUrl
        ? `<img class="blog-card-img" src="${p.coverUrl}" alt="${p.title}" loading="lazy">`
        : `<div class="blog-card-img-placeholder">📰</div>`;

      el.innerHTML = `${imgHtml}
        <div class="blog-card-body">
          <div class="blog-card-date">${date}</div>
          <div class="blog-card-title">${p.title}</div>
          <div class="blog-card-excerpt">${p.excerpt ?? p.content?.substring(0, 120) ?? ""}...</div>
          <span class="blog-tag">${p.category ?? "Article"}</span>
        </div>`;
      el.onclick = () => openBlog(p, date);
      grid.appendChild(el);
    });
  } catch (e) {
    console.error("Blog load error:", e);
    grid.innerHTML = `<div class="loading-line">Failed to load (${e.code || e.message}).</div>`;
  }
};

window.openBlog = function (p, date) {
  document.getElementById("blog-list-view").style.display = "none";
  document.getElementById("blog-detail-view").style.display = "block";
  document.getElementById("bd-cat").textContent   = p.category ?? "Article";
  document.getElementById("bd-title").textContent = p.title;
  document.getElementById("bd-meta").textContent  = `${date} — by Evelyn Anastasia`;
  document.getElementById("bd-content").innerHTML = p.content?.replace(/\n/g, "<br>") ?? "";

  const hero = document.getElementById("bd-hero");
  if (p.coverUrl) {
    hero.src = p.coverUrl;
    hero.style.display = "block";
  } else {
    hero.style.display = "none";
  }

  const vframe = document.getElementById("bd-video");
  if (p.videoUrl) {
    const ytId = p.videoUrl.match(/(?:youtu\.be\/|v=)([^&?]+)/)?.[1];
    vframe.src = ytId ? `https://www.youtube.com/embed/${ytId}` : p.videoUrl;
    vframe.style.display = "block";
  } else {
    vframe.style.display = "none";
    vframe.src = "";
  }

  const gal = document.getElementById("bd-gallery");
  gal.innerHTML = "";
  if (p.gallery?.length) {
    p.gallery.forEach(url => {
      const img = document.createElement("img");
      img.src = url;
      img.className = "media-thumb";
      img.loading = "lazy";
      img.onclick = () => openLightbox(url, p.title);
      gal.appendChild(img);
    });
  }

  document.getElementById("blog")?.scrollIntoView({ behavior: "smooth" });
};

window.closeBlog = function () {
  document.getElementById("blog-list-view").style.display = "block";
  document.getElementById("blog-detail-view").style.display = "none";
};

/* ── 3. CONTACT FORM → Firestore ── */
window.sendMsg = async function () {
  const name    = document.getElementById("c-name").value.trim();
  const email   = document.getElementById("c-email").value.trim();
  const subject = document.getElementById("c-subject").value.trim();
  const message = document.getElementById("c-message").value.trim();
  const status  = document.getElementById("c-status");
  const btn     = document.getElementById("c-btn");

  if (!name || !email || !message) {
    status.className = "form-status err";
    status.textContent = "✖ Name, email & message are required.";
    return;
  }
  btn.disabled = true;
  btn.textContent = "Sending...";
  try {
    await addDoc(collection(db, "messages"), {
      name,
      email,
      subject,
      message,
      createdAt: serverTimestamp(),
      isRead: false
    });
    status.className = "form-status ok";
    status.textContent = "✔ Message sent! Evelyn will reply soon.";
    ["c-name", "c-email", "c-subject", "c-message"].forEach(id => {
      document.getElementById(id).value = "";
    });
  } catch (e) {
    console.error("Send message error:", e);
    status.className = "form-status err";
    status.textContent = `✖ Failed to send (${e.code || "check Firebase connection"}).`;
  }
  btn.disabled = false;
  btn.textContent = "Send Message →";
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => window._loadBlog());
} else {
  window._loadBlog();
}

export { addDoc, collection, db, serverTimestamp };