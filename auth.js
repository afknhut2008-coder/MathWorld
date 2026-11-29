/* ============================================================
 * MathWorld Unified Account & Activity System (MWAuth)
 * - Dùng chung cho Trang chủ (index.html) & tất cả các game!
 * - Hỗ trợ Đăng nhập Google & Facebook qua Firebase Auth +
 *   Đồng bộ đám mây Firestore, đồng thời tự lưu LocalStorage.
 * ============================================================ */
(function () {
    'use strict';

    // 🔐 Firebase Config cho MathWorld (mathworld-c9110) — Google Login + Firestore Cloud Save
    const FIREBASE_CONFIG = {
        apiKey: "AIzaSyB3cJ3XjXTFoZP08SEMa210NbZetQX1lkQ",
        authDomain: "mathworld-c9110.firebaseapp.com",
        projectId: "mathworld-c9110",
        storageBucket: "mathworld-c9110.firebasestorage.app",
        messagingSenderId: "854359087703",
        appId: "1:854359087703:web:e14787bdca4f5f1a5fe112"
    };

    const STORAGE_KEY = 'mw_account_v1';
    const DEFAULT_DATA = {
        uid: '',
        name: '',
        photo: '',
        provider: 'guest', // 'guest' | 'google' | 'facebook'
        xp: 0,
        stats: {
            duelWins: 0,
            duelClashes: 0,
            arenaWins: 0,
            arenaSolved: 0,
            adventureBest: 0
        },
        history: [] // [{ icon, text, xp, time }]
    };

    let data = loadLocal();
    let fbApp = null, fbAuth = null, fbDb = null;
    const listeners = new Set();

    function loadLocal() {
        try {
            const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
            return {
                ...DEFAULT_DATA,
                ...raw,
                stats: { ...DEFAULT_DATA.stats, ...(raw.stats || {}) },
                history: Array.isArray(raw.history) ? raw.history.slice(0, 12) : []
            };
        } catch (e) {
            return JSON.parse(JSON.stringify(DEFAULT_DATA));
        }
    }

    function saveLocal() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            if (data.name) localStorage.setItem('mwArenaName', data.name);
        } catch (e) {}
    }

    function notify() {
        listeners.forEach(fn => { try { fn(data); } catch (e) {} });
        updateNavWidget();
    }

    async function ensureFirebase() {
        if (!FIREBASE_CONFIG) return null;
        if (fbAuth) return { app: fbApp, auth: fbAuth, db: fbDb };
        const { initializeApp, getApps } = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js');
        const { getAuth, onAuthStateChanged } = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js');
        const { getFirestore, doc, getDoc, setDoc } = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js');
        fbApp = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
        fbAuth = getAuth(fbApp);
        fbDb = { fs: getFirestore(fbApp), doc, getDoc, setDoc };

        onAuthStateChanged(fbAuth, async user => {
            if (user) {
                data.uid = user.uid;
                data.name = (user.displayName || data.name || 'Người chơi').slice(0, 18);
                data.photo = user.photoURL || '';
                const pid = user.providerData && user.providerData[0] ? user.providerData[0].providerId : '';
                data.provider = pid.includes('facebook') ? 'facebook' : 'google';
                await pullCloud();
                saveLocal();
                notify();
            }
        });
        return { app: fbApp, auth: fbAuth, db: fbDb };
    }

    async function pullCloud() {
        if (!fbDb || !data.uid) return;
        try {
            const snap = await fbDb.getDoc(fbDb.doc(fbDb.fs, 'users', data.uid));
            if (snap.exists()) {
                const c = snap.data();
                data.xp = Math.max(data.xp || 0, c.xp || 0);
                if (c.stats) {
                    for (const k in DEFAULT_DATA.stats) {
                        data.stats[k] = Math.max(data.stats[k] || 0, c.stats[k] || 0);
                    }
                }
                if (Array.isArray(c.history) && c.history.length > data.history.length) {
                    data.history = c.history.slice(0, 12);
                }
            } else {
                await pushCloud();
            }
        } catch (e) {}
    }

    async function pushCloud() {
        if (!fbDb || !data.uid) return;
        try {
            await fbDb.setDoc(fbDb.doc(fbDb.fs, 'users', data.uid), {
                name: data.name,
                photo: data.photo,
                provider: data.provider,
                xp: data.xp,
                stats: data.stats,
                history: data.history.slice(0, 12),
                updatedAt: Date.now()
            }, { merge: true });
        } catch (e) {}
    }

    async function login(providerName) {
        if (!FIREBASE_CONFIG) {
            openModal(true);
            return { ok: false, needConfig: true };
        }
        try {
            await ensureFirebase();
            const { signInWithPopup, signInWithRedirect, GoogleAuthProvider, FacebookAuthProvider } = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js');
            const prov = providerName === 'facebook' ? new FacebookAuthProvider() : new GoogleAuthProvider();
            let res;
            try {
                res = await signInWithPopup(fbAuth, prov);
            } catch (popErr) {
                if (popErr && (popErr.code === 'auth/popup-blocked' || popErr.code === 'auth/operation-not-supported-in-this-environment')) {
                    await signInWithRedirect(fbAuth, prov);
                    return { ok: true, redirecting: true };
                }
                throw popErr;
            }
            if (res.user) {
                data.uid = res.user.uid;
                data.name = (res.user.displayName || 'Người chơi').slice(0, 18);
                data.photo = res.user.photoURL || '';
                data.provider = providerName;
                await pullCloud();
                saveLocal();
                notify();
                renderModalContent(false);
                return { ok: true, user: data };
            }
        } catch (err) {
            if (err && err.code === 'auth/operation-not-allowed' && providerName === 'facebook') {
                return { ok: false, error: 'Đăng nhập Google đã bật sẵn! Để bật thêm Facebook, cần thêm Facebook App ID trong Firebase Authentication.' };
            }
            if (err && err.code === 'auth/popup-closed-by-user') return { ok: false };
            return { ok: false, error: err.message || String(err) };
        }
        return { ok: false };
    }

    async function logout() {
        if (fbAuth) {
            try {
                const { signOut } = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js');
                await signOut(fbAuth);
            } catch (e) {}
        }
        data.uid = '';
        data.photo = '';
        data.provider = 'guest';
        saveLocal();
        notify();
    }

    function setName(name) {
        data.name = String(name || '').trim().slice(0, 18);
        saveLocal();
        pushCloud();
        notify();
    }

    function recordActivity(entry) {
        // entry: { icon, text, xp, statsDelta: { duelWins: 1, ... }, bestScore }
        const gain = Number(entry.xp || 0);
        data.xp = (data.xp || 0) + gain;
        if (entry.statsDelta) {
            for (const [k, v] of Object.entries(entry.statsDelta)) {
                data.stats[k] = (data.stats[k] || 0) + Number(v || 0);
            }
        }
        if (entry.bestScore && entry.bestScore > (data.stats.adventureBest || 0)) {
            data.stats.adventureBest = entry.bestScore;
        }
        const now = new Date();
        const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} ${now.getDate()}/${now.getMonth() + 1}`;
        data.history.unshift({
            icon: entry.icon || '🎮',
            text: entry.text || 'Hoạt động MathWorld',
            xp: gain,
            time: ts
        });
        data.history = data.history.slice(0, 12);
        saveLocal();
        pushCloud();
        notify();
    }

    function getLevel() {
        return 1 + Math.floor((data.xp || 0) / 100);
    }

    // ================== SHARED PROFILE & LOGIN MODAL UI ==================
    let modalEl = null;
    function injectStyles() {
        if (document.getElementById('mw-auth-css')) return;
        const st = document.createElement('style');
        st.id = 'mw-auth-css';
        st.textContent = `
            .mw-auth-pill{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px;border-radius:30px;border:1px solid rgba(0,242,255,.42);background:linear-gradient(135deg,rgba(0,242,255,.16),rgba(191,95,255,.16));color:#fff;font:700 .72rem 'Be Vietnam Pro',sans-serif;cursor:pointer;transition:.2s;white-space:nowrap}
            .mw-auth-pill:hover{filter:brightness(1.15);transform:translateY(-1px)}
            .mw-auth-pill img{width:22px;height:22px;border-radius:50%;object-fit:cover}
            .mw-auth-bg{position:fixed;inset:0;background:rgba(2,6,23,.82);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;z-index:9999;padding:14px}
            .mw-auth-bg.open{display:flex}
            .mw-auth-box{width:100%;max-width:460px;max-height:90vh;overflow-y:auto;background:#0a1226;border:1px solid rgba(0,242,255,.45);border-radius:22px;padding:20px;color:#e2e8f0;font-family:'Be Vietnam Pro',sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.7)}
            .mw-auth-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
            .mw-auth-top h3{margin:0;font-family:'Orbitron',monospace;font-size:1rem;color:#00f2ff}
            .mw-auth-x{background:rgba(255,255,255,.08);border:none;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;font-weight:800}
            .mw-prof-head{display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);margin-bottom:12px}
            .mw-prof-av{width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#00f2ff,#ff2d78);display:flex;align-items:center;justify-content:center;font-size:1.4rem;font-weight:900;color:#020617;overflow:hidden;flex-shrink:0}
            .mw-prof-av img{width:100%;height:100%;object-fit:cover}
            .mw-oauth-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
            .mw-obtn{padding:10px 8px;border-radius:12px;border:none;font:700 .78rem 'Be Vietnam Pro',sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:.2s}
            .mw-obtn.gg{background:#fff;color:#0f172a}
            .mw-obtn.fb{background:#1877f2;color:#fff}
            .mw-obtn:hover{filter:brightness(1.08);transform:translateY(-1px)}
            .mw-name-row{display:flex;gap:6px;margin-bottom:14px}
            .mw-name-row input{flex:1;padding:9px 11px;border-radius:10px;border:1px solid rgba(0,242,255,.3);background:#020617;color:#fff;font:600 .84rem 'Be Vietnam Pro',sans-serif}
            .mw-name-row button{padding:0 14px;border-radius:10px;border:none;background:#00f2ff;color:#020617;font:800 .78rem 'Be Vietnam Pro',sans-serif;cursor:pointer}
            .mw-stat-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:12px}
            .mw-st{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:9px 10px;font-size:.74rem}
            .mw-st b{display:block;font-size:1rem;color:#ffe500;font-family:'JetBrains Mono',monospace}
            .mw-hist{display:flex;flex-direction:column;gap:6px;max-height:150px;overflow-y:auto}
            .mw-hrow{display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.03);font-size:.73rem}
            .mw-cfg-note{margin-top:10px;padding:10px;border-radius:12px;background:rgba(255,229,0,.08);border:1px solid rgba(255,229,0,.3);font-size:.73rem;line-height:1.55;color:#fde68a;display:none}
            .mw-cfg-note.show{display:block}
        `;
        document.head.appendChild(st);
    }

    function ensureModal() {
        if (modalEl) return modalEl;
        injectStyles();
        modalEl = document.createElement('div');
        modalEl.className = 'mw-auth-bg';
        modalEl.innerHTML = `
            <div class="mw-auth-box">
                <div class="mw-auth-top">
                    <h3>👤 TÀI KHOẢN MATHWORLD</h3>
                    <button class="mw-auth-x" type="button">✕</button>
                </div>
                <div class="mw-prof-head">
                    <div class="mw-prof-av" id="mwaAv">🧮</div>
                    <div style="flex:1;min-width:0">
                        <div style="font-weight:800;font-size:.95rem;color:#fff" id="mwaName">Khách</div>
                        <div style="font-size:.74rem;color:#00ff9d" id="mwaLv">Cấp 1 · 0 XP</div>
                    </div>
                    <button id="mwaLogout" type="button" style="display:none;background:rgba(255,45,120,.2);border:1px solid #ff2d78;color:#ff8fb8;border-radius:10px;padding:6px 10px;font-size:.72rem;font-weight:700;cursor:pointer">Đăng xuất</button>
                </div>
                <div class="mw-oauth-row" id="mwaOauthRow">
                    <button class="mw-obtn gg" id="mwaGG" type="button">🔵 Đăng nhập Google</button>
                    <button class="mw-obtn fb" id="mwaFB" type="button">🔷 Đăng nhập Facebook</button>
                </div>
                <div class="mw-name-row">
                    <input id="mwaNameInp" maxlength="18" placeholder="Đặt tên hiển thị của bạn...">
                    <button id="mwaSaveName" type="button">Lưu tên</button>
                </div>
                <div class="mw-stat-grid">
                    <div class="mw-st">⚡ Thắng 1v1 Duel<b id="mwaDuelW">0</b></div>
                    <div class="mw-st">🧠 Thắng Đấu Toán<b id="mwaClashW">0</b></div>
                    <div class="mw-st">🏰 Thắng 2–4P Arena<b id="mwaArenaW">0</b></div>
                    <div class="mw-st">🎯 Câu Toán Đã Giải<b id="mwaSolved">0</b></div>
                </div>
                <div style="font-size:.74rem;font-weight:700;color:#94a3b8;margin-bottom:6px">🕒 HOẠT ĐỘNG GAME GẦN ĐÂY</div>
                <div class="mw-hist" id="mwaHist"></div>
                <div class="mw-cfg-note" id="mwaCfgNote">
                    <b>🔐 Để bật đăng nhập thật bằng Google &amp; Facebook trên GitHub Pages:</b><br>
                    1. Vào <b>console.firebase.google.com</b> → Tạo dự án miễn phí → Bật <b>Authentication</b> (Google &amp; Facebook) + <b>Firestore</b>.<br>
                    2. Thêm domain <code>afknhut2008-coder.github.io</code> vào <i>Authorized domains</i>.<br>
                    3. Dán <code>FIREBASE_CONFIG</code> vào file <code>auth.js</code> (1 chỗ duy nhất cho cả web!).<br>
                    <i>Hiện tại mọi thành tích &amp; lịch sử vẫn đang tự lưu trên máy của bạn!</i>
                </div>
            </div>
        `;
        document.body.appendChild(modalEl);
        modalEl.querySelector('.mw-auth-x').addEventListener('click', () => modalEl.classList.remove('open'));
        modalEl.addEventListener('click', e => { if (e.target === modalEl) modalEl.classList.remove('open'); });
        modalEl.querySelector('#mwaGG').addEventListener('click', async () => {
            const r = await login('google');
            if (r.error) alert('Lỗi đăng nhập Google: ' + r.error);
        });
        modalEl.querySelector('#mwaFB').addEventListener('click', async () => {
            const r = await login('facebook');
            if (r.error) alert('Lỗi đăng nhập Facebook: ' + r.error);
        });
        modalEl.querySelector('#mwaLogout').addEventListener('click', () => logout());
        modalEl.querySelector('#mwaSaveName').addEventListener('click', () => {
            setName(modalEl.querySelector('#mwaNameInp').value);
            renderModalContent();
        });
        return modalEl;
    }

    function renderModalContent(showCfgNote) {
        if (!modalEl) return;
        const lv = getLevel();
        const av = modalEl.querySelector('#mwaAv');
        av.innerHTML = data.photo ? `<img src="${data.photo}">` : '🧮';
        const tag = data.provider === 'google' ? ' (Google)' : data.provider === 'facebook' ? ' (Facebook)' : ' (Khách)';
        modalEl.querySelector('#mwaName').textContent = (data.name || 'Người chơi MathWorld') + tag;
        modalEl.querySelector('#mwaLv').textContent = `⭐ Cấp ${lv} · ${data.xp || 0} XP`;
        modalEl.querySelector('#mwaNameInp').value = data.name || '';
        const logged = data.provider === 'google' || data.provider === 'facebook';
        modalEl.querySelector('#mwaLogout').style.display = logged ? 'inline-block' : 'none';
        modalEl.querySelector('#mwaOauthRow').style.display = logged ? 'none' : 'grid';
        modalEl.querySelector('#mwaDuelW').textContent = data.stats.duelWins || 0;
        modalEl.querySelector('#mwaClashW').textContent = data.stats.duelClashes || 0;
        modalEl.querySelector('#mwaArenaW').textContent = data.stats.arenaWins || 0;
        modalEl.querySelector('#mwaSolved').textContent = (data.stats.arenaSolved || 0) + (data.stats.duelClashes || 0);

        const hist = modalEl.querySelector('#mwaHist');
        if (!data.history.length) {
            hist.innerHTML = '<div style="font-size:.74rem;color:#64748b;text-align:center;padding:12px">Chưa có hoạt động nào — vào chơi 1 trận để ghi nhận nhé!</div>';
        } else {
            hist.innerHTML = data.history.map(h => `<div class="mw-hrow"><span>${h.icon} ${h.text}</span><span style="color:#00ff9d;font-family:monospace">+${h.xp}XP · ${h.time}</span></div>`).join('');
        }
        modalEl.querySelector('#mwaCfgNote').classList.toggle('show', !!showCfgNote);
    }

    function openModal(showCfgNote) {
        ensureModal();
        renderModalContent(showCfgNote);
        modalEl.classList.add('open');
    }

    function updateNavWidget() {
        const btn = document.getElementById('mwNavAuthBtn');
        if (!btn) return;
        const lv = getLevel();
        if (data.photo) {
            btn.innerHTML = `<img src="${data.photo}"><span>${data.name || 'Tài khoản'}</span>`;
        } else if (data.name) {
            btn.innerHTML = `<span>👤 ${data.name} · Lv.${lv}</span>`;
        } else {
            btn.innerHTML = `<span>🔐 Đăng nhập</span>`;
        }
    }

    function mountNavButton(selector) {
        injectStyles();
        const host = document.querySelector(selector || 'nav .nav-menu');
        if (!host || document.getElementById('mwNavAuthBtn')) return;
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.id = 'mwNavAuthBtn';
        btn.type = 'button';
        btn.className = 'mw-auth-pill';
        btn.addEventListener('click', () => openModal(false));
        li.appendChild(btn);
        host.appendChild(li);
        updateNavWidget();
    }

    // Auto-init Firebase if configured
    if (FIREBASE_CONFIG) ensureFirebase().catch(() => {});

    window.MWAuth = {
        get: () => data,
        getLevel,
        login,
        logout,
        setName,
        recordActivity,
        openModal,
        mountNavButton,
        onChange: fn => { listeners.add(fn); return () => listeners.delete(fn); },
        hasFirebase: () => !!FIREBASE_CONFIG
    };
})();
