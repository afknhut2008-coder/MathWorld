/* ============================================================
 * MathWorld Account & Activity System (MWAuth)
 * - Tạo tài khoản & Đăng nhập đơn giản bằng Tên + Mật khẩu
 * - Lưu đồng bộ đám mây trên Firestore (mathworld-c9110)
 * ============================================================ */
(function () {
    'use strict';

    const FIREBASE_CONFIG = {
        apiKey: "AIzaSyB3cJ3XjXTFoZP08SEMa210NbZetQX1lkQ",
        authDomain: "mathworld-c9110.firebaseapp.com",
        projectId: "mathworld-c9110",
        storageBucket: "mathworld-c9110.firebasestorage.app",
        messagingSenderId: "854359087703",
        appId: "1:854359087703:web:e14787bdca4f5f1a5fe112"
    };

    const STORAGE_KEY = 'mw_user_v2';
    const DEFAULT_SKIN = { body: 'potato', hair: 'none', shirt: 'none', pants: 'none', set: 'none' };
    const DEFAULT_OWNED = ['body:potato', 'hair:none', 'shirt:none', 'pants:none', 'set:none'];
    const EMPTY_USER = {
        username: '',
        name: '',
        xp: 0,
        rp: 0,
        coins: 150,
        skin: { ...DEFAULT_SKIN },
        ownedSkins: [...DEFAULT_OWNED],
        skinTiers: {},
        redeemedCodes: [],
        friends: [],
        stats: { duelWins: 0, duelClashes: 0, arenaWins: 0, arenaSolved: 0 },
        history: []
    };

    let user = loadLocal();
    let fbDb = null;
    const listeners = new Set();
    let activeRoomCtx = null;

    function loadLocal() {
        try {
            const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
            return {
                ...EMPTY_USER,
                ...raw,
                rp: typeof raw.rp === 'number' ? raw.rp : Math.floor((raw.xp || 0) * 0.5),
                coins: typeof raw.coins === 'number' ? raw.coins : 150,
                skin: { ...DEFAULT_SKIN, ...(raw.skin || {}) },
                ownedSkins: Array.isArray(raw.ownedSkins) ? Array.from(new Set([...DEFAULT_OWNED, ...raw.ownedSkins])) : [...DEFAULT_OWNED],
                skinTiers: (raw.skinTiers && typeof raw.skinTiers === 'object') ? { ...raw.skinTiers } : {},
                redeemedCodes: Array.isArray(raw.redeemedCodes) ? raw.redeemedCodes : [],
                friends: Array.isArray(raw.friends) ? raw.friends : [],
                stats: { ...EMPTY_USER.stats, ...(raw.stats || {}) },
                history: Array.isArray(raw.history) ? raw.history.slice(0, 12) : []
            };
        } catch (e) {
            return JSON.parse(JSON.stringify(EMPTY_USER));
        }
    }

    function saveLocal() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
            if (user.name) localStorage.setItem('mwArenaName', user.name);
        } catch (e) {}
    }

    function notify() {
        listeners.forEach(fn => { try { fn(user); } catch (e) {} });
        updateNavWidget();
    }

    function normalizeUsername(raw) {
        return String(raw || '').trim().toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 18);
    }

    async function hashPass(pass) {
        const buf = new TextEncoder().encode('mw_salt_2026:' + pass);
        const hash = await crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
    }

    async function getDb() {
        if (fbDb) return fbDb;
        const { initializeApp, getApps } = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js');
        const { getFirestore, doc, getDoc, setDoc, deleteDoc, collection, getDocs, query, orderBy, limit } = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js');
        const app = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
        const fs = getFirestore(app);
        fbDb = { fs, db: fs, doc, getDoc, setDoc, deleteDoc, collection, getDocs, query, orderBy, limit };
        return fbDb;
    }

    async function loadCustomSkins() {
        try {
            const db = await getDb();
            const snap = await db.getDocs(db.collection(db.fs, 'custom_skins'));
            const list = [];
            snap.forEach(d => list.push({ id: d.id, ...d.data() }));
            if (window.MWSkins) MWSkins.registerCustomSkins(list);
            notify();
            return list;
        } catch (e) { return []; }
    }

    async function redeemCode(rawCode) {
        const code = String(rawCode || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
        if (code.length < 3) return { ok: false, error: 'Vui lòng nhập mã Giftcode hợp lệ!' };
        if (user.redeemedCodes.includes(code)) return { ok: false, error: 'Bạn đã nhập mã Giftcode này rồi!' };
        try {
            const db = await getDb();
            const ref = db.doc(db.fs, 'giftcodes', code);
            const snap = await db.getDoc(ref);
            if (!snap.exists()) return { ok: false, error: 'Mã Giftcode không tồn tại hoặc đã hết hạn!' };
            const gc = snap.data();
            if (gc.expiresAt && Date.now() > Number(gc.expiresAt)) return { ok: false, error: 'Mã Giftcode này đã hết hạn sử dụng!' };
            const used = gc.usedCount || 0;
            const maxUses = gc.maxUses || 9999;
            if (used >= maxUses) return { ok: false, error: 'Mã Giftcode này đã hết lượt sử dụng!' };

            // Grant rewards!
            const rewards = [];
            if (gc.coins > 0) { user.coins = (user.coins || 0) + gc.coins; rewards.push(`+${gc.coins} Xu 🪙`); }
            if (gc.xp > 0) { user.xp = (user.xp || 0) + gc.xp; rewards.push(`+${gc.xp} XP ⭐`); }
            if (gc.skinId && gc.skinId !== 'none') {
                const key = `set:${gc.skinId}`;
                if (!user.ownedSkins.includes(key)) user.ownedSkins.push(key);
                user.skin.set = gc.skinId;
                const tier = Math.max(1, Math.min(10, Number(gc.skinTier || 1)));
                if (!user.skinTiers || typeof user.skinTiers !== 'object') user.skinTiers = {};
                if (tier > (user.skinTiers[gc.skinId] || 1)) user.skinTiers[gc.skinId] = tier;
                rewards.push(`Trang phục ${gc.skinName || gc.skinId}${tier > 1 ? ` (+${tier})` : ''} 🎁`);
            }
            user.redeemedCodes.push(code);
            await db.setDoc(ref, { usedCount: used + 1 }, { merge: true });
            recordActivity({ icon: '🎁', text: `Nhập code ${code}`, xp: 0, coins: 0 });
            saveLocal();
            pushCloud();
            notify();
            return { ok: true, msg: '🎉 Nhận thành công: ' + (rewards.join(' · ') || 'Quà đặc biệt!') };
        } catch (err) {
            return { ok: false, error: 'Lỗi kiểm tra mã: ' + (err.message || err) };
        }
    }

    async function fetchLeaderboard() {
        const db = await getDb();
        const q = db.query(db.collection(db.fs, 'accounts'), db.orderBy('xp', 'desc'), db.limit(30));
        const snap = await db.getDocs(q);
        const list = [];
        snap.forEach(d => {
            const v = d.data() || {};
            const st = v.stats || {};
            list.push({
                username: d.id,
                name: v.name || d.id,
                xp: v.xp || 0,
                duelWins: st.duelWins || 0,
                solved: (st.arenaSolved || 0) + (st.duelClashes || 0)
            });
        });
        return list;
    }

    async function syncFromCloud() {
        if (!user.username) return;
        try {
            const db = await getDb();
            const snap = await db.getDoc(db.doc(db.fs, 'accounts', user.username));
            if (snap.exists()) {
                const c = snap.data();
                const cloudSkins = Array.isArray(c.ownedSkins) ? c.ownedSkins : [];
                const mergedSkins = Array.from(new Set([...DEFAULT_OWNED, ...(user.ownedSkins || []), ...cloudSkins]));
                const cloudCodes = Array.isArray(c.redeemedCodes) ? c.redeemedCodes : [];
                const mergedCodes = Array.from(new Set([...(user.redeemedCodes || []), ...cloudCodes]));
                const cloudFriends = Array.isArray(c.friends) ? c.friends : [];
                const mergedFriends = Array.from(new Set([...(user.friends || []), ...cloudFriends]));

                user.name = c.name || user.name;
                user.xp = Math.max(user.xp || 0, c.xp || 0);
                if (typeof c.rp === 'number') user.rp = Math.max(user.rp || 0, c.rp);
                if (typeof c.coins === 'number') user.coins = Math.max(user.coins || 0, c.coins);
                if (c.skin) user.skin = { ...DEFAULT_SKIN, ...c.skin };
                user.ownedSkins = mergedSkins;
                const mergedTiers = { ...(user.skinTiers || {}) };
                if (c.skinTiers && typeof c.skinTiers === 'object') {
                    for (const [k, v] of Object.entries(c.skinTiers)) {
                        mergedTiers[k] = Math.max(Number(mergedTiers[k] || 1), Number(v || 1));
                    }
                }
                user.skinTiers = mergedTiers;
                user.redeemedCodes = mergedCodes;
                user.friends = mergedFriends;
                if (c.stats) {
                    for (const k in EMPTY_USER.stats) {
                        user.stats[k] = Math.max(user.stats[k] || 0, c.stats[k] || 0);
                    }
                }
                if (Array.isArray(c.history) && c.history.length >= user.history.length) {
                    user.history = c.history.slice(0, 12);
                }
                saveLocal();
                notify();
                // If this device had skins/codes/RP/coins not yet on Cloud, push merged union back immediately!
                if (mergedSkins.length > cloudSkins.length || mergedCodes.length > cloudCodes.length || (user.xp || 0) > (c.xp || 0) || (user.rp || 0) > (c.rp || 0)) {
                    pushCloud();
                }
            }
        } catch (e) {}
    }

    async function pushCloud(exactTiers) {
        if (!user.username) return;
        try {
            const db = await getDb();
            const ref = db.doc(db.fs, 'accounts', user.username);
            // Safe 2-way union before writing so 2 active devices NEVER overwrite each other's skins!
            let cloudSkins = [], cloudCodes = [], cloudFriends = [], cloudTiers = {};
            try {
                const snap = await db.getDoc(ref);
                if (snap.exists()) {
                    const c = snap.data() || {};
                    if (Array.isArray(c.ownedSkins)) cloudSkins = c.ownedSkins;
                    if (Array.isArray(c.redeemedCodes)) cloudCodes = c.redeemedCodes;
                    if (Array.isArray(c.friends)) cloudFriends = c.friends;
                    if (c.skinTiers && typeof c.skinTiers === 'object') cloudTiers = c.skinTiers;
                }
            } catch (e) {}
            user.ownedSkins = Array.from(new Set([...DEFAULT_OWNED, ...(user.ownedSkins || []), ...cloudSkins]));
            const mergedTiers = { ...cloudTiers };
            if (user.skinTiers && typeof user.skinTiers === 'object') {
                for (const [k, v] of Object.entries(user.skinTiers)) {
                    mergedTiers[k] = exactTiers ? Number(v || 1) : Math.max(Number(mergedTiers[k] || 1), Number(v || 1));
                }
            }
            user.skinTiers = mergedTiers;
            user.redeemedCodes = Array.from(new Set([...(user.redeemedCodes || []), ...cloudCodes]));
            user.friends = Array.from(new Set([...(user.friends || []), ...cloudFriends]));
            saveLocal();
            await db.setDoc(ref, {
                name: user.name || user.username,
                xp: Number(user.xp || 0),
                rp: Number(user.rp || 0),
                coins: Number(user.coins || 0),
                skin: { ...DEFAULT_SKIN, ...(user.skin || {}) },
                ownedSkins: user.ownedSkins,
                skinTiers: user.skinTiers,
                redeemedCodes: user.redeemedCodes,
                friends: user.friends,
                lastSeen: Date.now(),
                stats: { ...EMPTY_USER.stats, ...(user.stats || {}) },
                history: Array.isArray(user.history) ? user.history.slice(0, 12) : [],
                updatedAt: Date.now()
            }, { merge: true });
        } catch (e) { console.error('[MWAuth pushCloud]', e); }
    }

    async function register(rawUsername, pass) {
        const uname = normalizeUsername(rawUsername);
        const disp = String(rawUsername || '').trim().slice(0, 18);
        if (uname.length < 3) return { ok: false, error: 'Tên tài khoản cần ít nhất 3 ký tự (chữ không dấu, số hoặc _).' };
        if (String(pass || '').length < 4) return { ok: false, error: 'Mật khẩu cần ít nhất 4 ký tự.' };
        try {
            const db = await getDb();
            const ref = db.doc(db.fs, 'accounts', uname);
            const snap = await db.getDoc(ref);
            if (snap.exists()) return { ok: false, error: 'Tên tài khoản này đã có người dùng! Hãy chọn tên khác hoặc chuyển sang Đăng nhập.' };
            const passHash = await hashPass(pass);
            const fresh = {
                username: uname,
                name: disp || uname,
                passHash,
                xp: user.username ? 0 : (user.xp || 0),
                rp: user.username ? 0 : (user.rp || 0),
                coins: user.username ? 150 : (user.coins || 150),
                skin: user.username ? { ...DEFAULT_SKIN } : { ...user.skin },
                ownedSkins: user.username ? [...DEFAULT_OWNED] : [...(user.ownedSkins || DEFAULT_OWNED)],
                redeemedCodes: user.username ? [] : [...(user.redeemedCodes || [])],
                friends: [],
                stats: user.username ? { ...EMPTY_USER.stats } : { ...user.stats },
                history: user.username ? [] : user.history.slice(0, 12),
                createdAt: Date.now(),
                updatedAt: Date.now()
            };
            await db.setDoc(ref, fresh);
            user = { username: fresh.username, name: fresh.name, xp: fresh.xp, rp: fresh.rp, coins: fresh.coins, skin: fresh.skin, ownedSkins: fresh.ownedSkins, redeemedCodes: fresh.redeemedCodes, friends: fresh.friends, stats: fresh.stats, history: fresh.history };
            saveLocal();
            notify();
            return { ok: true };
        } catch (err) {
            return { ok: false, error: 'Lỗi kết nối máy chủ: ' + (err.message || err) };
        }
    }

    async function login(rawUsername, pass) {
        const uname = normalizeUsername(rawUsername);
        if (uname.length < 3) return { ok: false, error: 'Nhập tên tài khoản hợp lệ (ít nhất 3 ký tự).' };
        if (!pass) return { ok: false, error: 'Vui lòng nhập mật khẩu.' };
        try {
            const db = await getDb();
            const snap = await db.getDoc(db.doc(db.fs, 'accounts', uname));
            if (!snap.exists()) return { ok: false, error: 'Không tìm thấy tài khoản này! Hãy bấm tab Tạo tài khoản.' };
            const acc = snap.data();
            if (acc.banned) return { ok: false, error: '🔒 Tài khoản này đã bị tạm khóa bởi Quản trị viên!' };
            const passHash = await hashPass(pass);
            if (acc.passHash !== passHash) return { ok: false, error: 'Mật khẩu không đúng!' };
            user = {
                username: uname,
                name: acc.name || uname,
                xp: acc.xp || 0,
                rp: Number(acc.rp || 0),
                coins: typeof acc.coins === 'number' ? acc.coins : 150,
                skin: { ...DEFAULT_SKIN, ...(acc.skin || {}) },
                ownedSkins: Array.isArray(acc.ownedSkins) ? Array.from(new Set([...DEFAULT_OWNED, ...acc.ownedSkins])) : [...DEFAULT_OWNED],
                skinTiers: (acc.skinTiers && typeof acc.skinTiers === 'object') ? { ...acc.skinTiers } : {},
                redeemedCodes: Array.isArray(acc.redeemedCodes) ? [...acc.redeemedCodes] : [],
                friends: Array.isArray(acc.friends) ? [...acc.friends] : [],
                stats: { ...EMPTY_USER.stats, ...(acc.stats || {}) },
                history: Array.isArray(acc.history) ? acc.history.slice(0, 12) : []
            };
            saveLocal();
            notify();
            return { ok: true };
        } catch (err) {
            return { ok: false, error: 'Lỗi kết nối máy chủ: ' + (err.message || err) };
        }
    }

    function logout() {
        user = JSON.parse(JSON.stringify(EMPTY_USER));
        saveLocal();
        notify();
    }

    let serverCfg = { bannerOn: false, bannerText: '', bannerColor: 'gold', eventX2Until: 0, gachaPrice: 150, gachaSkinRate: 14 };
    function isX2Active() { return Number(serverCfg.eventX2Until || 0) > Date.now(); }
    function getSkinLevel(skinId) {
        const id = skinId || 'none';
        return Math.max(1, Math.min(10, Number((user.skinTiers && user.skinTiers[id]) || 1)));
    }
    function getSkinTier(skinId) {
        const lv = getSkinLevel(skinId);
        return lv >= 10 ? 4 : (lv >= 7 ? 3 : (lv >= 4 ? 2 : 1));
    }

    // ================== CHARACTER FORGE (+1 -> +10 WITH DROP RISK!) ==================
    const FORGE_TABLE = {
        1: { cost: 40,  rate: 0.90, canDrop: false, minDrop: 1, protectCost: 0   },
        2: { cost: 65,  rate: 0.80, canDrop: false, minDrop: 2, protectCost: 0   },
        3: { cost: 95,  rate: 0.68, canDrop: true,  minDrop: 1, protectCost: 70  },
        4: { cost: 130, rate: 0.58, canDrop: true,  minDrop: 1, protectCost: 95  },
        5: { cost: 175, rate: 0.48, canDrop: true,  minDrop: 2, protectCost: 130 },
        6: { cost: 230, rate: 0.38, canDrop: true,  minDrop: 2, protectCost: 170 },
        7: { cost: 300, rate: 0.30, canDrop: true,  minDrop: 3, protectCost: 220 },
        8: { cost: 390, rate: 0.22, canDrop: true,  minDrop: 3, protectCost: 290 },
        9: { cost: 500, rate: 0.15, canDrop: true,  minDrop: 4, protectCost: 380 }
    };
    function getForgeInfo(skinId) {
        const id = skinId || 'none';
        const lv = getSkinLevel(id);
        if (lv >= 10) return { level: 10, lv: 10, maxed: true, max: true };
        const r = FORGE_TABLE[lv] || FORGE_TABLE[9];
        return { level: lv, lv, maxed: false, max: false, nextLv: lv + 1, cost: r.cost, rate: Math.round(r.rate * 100), canDrop: r.canDrop, minDrop: r.minDrop, protectCost: r.protectCost };
    }
    function enhanceSkin(skinId, useProtect) {
        const id = skinId || 'none';
        const key = `set:${id}`;
        if (id !== 'none' && !(user.ownedSkins || []).includes(key)) return { ok: false, error: 'Bạn chưa sở hữu nhân vật này!' };
        const lv = getSkinLevel(id);
        if (lv >= 10) return { ok: false, error: 'Nhân vật đã đạt cấp Tối Thượng (+10)!' };
        const rule = FORGE_TABLE[lv] || FORGE_TABLE[9];
        const shieldOn = !!(useProtect && rule.canDrop);
        const totalCost = rule.cost + (shieldOn ? rule.protectCost : 0);
        if ((user.coins || 0) < totalCost) return { ok: false, error: `Không đủ Xu! Cần ${totalCost}🪙.` };

        user.coins -= totalCost;
        if (!user.skinTiers || typeof user.skinTiers !== 'object') user.skinTiers = {};
        const success = Math.random() < rule.rate;
        let nextLv = lv;
        let dropped = false;
        if (success) {
            nextLv = lv + 1;
            user.skinTiers[id] = nextLv;
            if (nextLv === 5 || nextLv === 8 || nextLv === 10) {
                recordActivity({ icon: '🔨', text: `Đập thành công ${id === 'none' ? 'CHIẾN BINH TOÁN' : id.toUpperCase()} lên +${nextLv}!`, xp: nextLv * 12, coins: 0 });
            }
        } else if (rule.canDrop && !shieldOn) {
            // Randomly drop to any level between minDrop and lv - 1!
            const maxD = Math.max(rule.minDrop, lv - 1);
            nextLv = rule.minDrop + Math.floor(Math.random() * (maxD - rule.minDrop + 1));
            user.skinTiers[id] = nextLv;
            dropped = nextLv < lv;
        }
        saveLocal();
        pushCloud(true);
        notify();
        return { ok: true, success, dropped, protected: !success && shieldOn, prevLv: lv, nextLv, totalCost };
    }

    function renderGlobalBanner() {
        try {
            const p = (location.pathname || '').toLowerCase();
            if (/game(-duel|-online|-royale)?\.html$|admin\.html$/.test(p)) return;
            const old = document.getElementById('mwGlobalBanner');
            const x2 = isX2Active();
            const showBanner = serverCfg.bannerOn && serverCfg.bannerText;
            if (!showBanner && !x2) { if (old) old.remove(); return; }
            const themes = {
                gold:  { bg: 'linear-gradient(90deg,rgba(255,229,0,0.18),rgba(255,140,0,0.16))', bd: 'rgba(255,229,0,0.55)', fg: '#ffe500' },
                pink:  { bg: 'linear-gradient(90deg,rgba(255,45,120,0.2),rgba(191,95,255,0.18))', bd: 'rgba(255,45,120,0.55)', fg: '#ff8fb8' },
                cyan:  { bg: 'linear-gradient(90deg,rgba(0,242,255,0.18),rgba(0,255,157,0.15))', bd: 'rgba(0,242,255,0.55)', fg: '#00f2ff' },
                green: { bg: 'linear-gradient(90deg,rgba(0,255,157,0.18),rgba(16,185,129,0.16))', bd: 'rgba(0,255,157,0.55)', fg: '#00ff9d' }
            };
            const th = themes[serverCfg.bannerColor] || themes.gold;
            const el = old || document.createElement('div');
            el.id = 'mwGlobalBanner';
            el.style.cssText = `position:relative;z-index:9800;width:100%;padding:7px 36px 7px 14px;background:${th.bg};border-bottom:1px solid ${th.bd};color:${th.fg};font:700 0.78rem 'Be Vietnam Pro',sans-serif;text-align:center;line-height:1.4;backdrop-filter:blur(8px);`;
            const x2Tag = x2 ? `<span style="display:inline-block;padding:1px 7px;margin-right:6px;border-radius:99px;background:#ffe500;color:#020617;font:800 0.68rem 'Chakra Petch',sans-serif">🔥 X2 XU &amp; XP</span>` : '';
            const safeTxt = String(serverCfg.bannerText || (x2 ? 'Sự kiện Giờ Vàng đang diễn ra! Mọi hoạt động đều nhận gấp đôi Xu & XP!' : '')).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
            el.innerHTML = `${x2Tag}<span>${safeTxt}</span><button type="button" aria-label="Đóng" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:none;color:inherit;font-size:0.95rem;cursor:pointer;opacity:0.75">✕</button>`;
            el.querySelector('button').onclick = () => el.remove();
            if (!old && document.body) document.body.insertBefore(el, document.body.firstChild);
        } catch (e) {}
    }

    async function loadServerConfig() {
        try {
            const db = await getDb();
            const snap = await db.getDoc(db.doc(db.fs, 'config', 'server'));
            if (snap.exists()) {
                serverCfg = { ...serverCfg, ...(snap.data() || {}) };
                renderGlobalBanner();
            }
        } catch (e) {}
    }

    function recordActivity(entry) {
        const mult = isX2Active() ? 2 : 1;
        const gain = Number(entry.xp || 0) * mult;
        const baseCoins = typeof entry.coins === 'number' ? entry.coins : Math.max(10, Math.round(Number(entry.xp || 0) * 0.8));
        const coinGain = baseCoins * mult;
        const rpGain = typeof entry.rp === 'number' ? entry.rp
            : (entry.statsDelta && (entry.statsDelta.duelWins || entry.statsDelta.arenaWins)) ? 45
            : Math.round(gain * 0.25);
        user.xp = (user.xp || 0) + gain;
        user.rp = Math.max(0, (user.rp || 0) + rpGain);
        user.coins = (user.coins || 0) + coinGain;
        if (entry.statsDelta) {
            for (const [k, v] of Object.entries(entry.statsDelta)) {
                user.stats[k] = (user.stats[k] || 0) + Number(v || 0);
            }
        }
        const now = new Date();
        const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} ${now.getDate()}/${now.getMonth() + 1}`;
        user.history.unshift({
            icon: entry.icon || '🎮',
            text: `${entry.text || 'Hoạt động'} (+${coinGain}🪙)`,
            xp: gain,
            time: ts
        });
        user.history = user.history.slice(0, 12);
        saveLocal();
        pushCloud();
        notify();
    }

    function buyOrEquipSkin(cat, id, price) {
        const key = `${cat}:${id}`;
        if (!user.ownedSkins.includes(key)) {
            if ((user.coins || 0) < price) return { ok: false, error: 'Không đủ Xu! Chơi thêm game để tích Xu nhé.' };
            user.coins -= price;
            user.ownedSkins.push(key);
        }
        if (cat === 'set') {
            user.skin.set = id;
        } else if (cat === 'pet') {
            user.skin.pet = id;
        } else {
            user.skin.set = 'none'; // switch to custom mix-and-match when picking individual parts
            user.skin[cat] = id;
        }
        saveLocal();
        pushCloud();
        notify();
        return { ok: true };
    }

    function getLevel() {
        return 1 + Math.floor((user.xp || 0) / 100);
    }

    const RANKS = [
        { id: 'bronze',  minRp: 0,    nextRp: 300,  name: 'Đồng',      ico: '🥉', col: '#cd7f32', title: 'Tân Binh' },
        { id: 'silver',  minRp: 300,  nextRp: 800,  name: 'Bạc',       ico: '🥈', col: '#cbd5e1', title: 'Học Giả' },
        { id: 'gold',    minRp: 800,  nextRp: 1600, name: 'Vàng',      ico: '🥇', col: '#ffe500', title: 'Chiến Binh' },
        { id: 'diamond', minRp: 1600, nextRp: 3000, name: 'Kim Cương', ico: '💎', col: '#00f2ff', title: 'Bậc Thầy' },
        { id: 'master',  minRp: 3000, nextRp: 5000, name: 'Cao Thủ',   ico: '🔥', col: '#ff2d78', title: 'Cao Thủ Toán' },
        { id: 'god',     minRp: 5000, nextRp: 5000, name: 'Thần Toán', ico: '👑', col: '#c084fc', title: 'Thần Toán' }
    ];
    function getRank(rpIn) {
        const val = typeof rpIn === 'number' ? rpIn : (user.rp || 0);
        let cur = RANKS[0];
        for (const r of RANKS) if (val >= r.minRp) cur = r;
        // Sub-tier III -> II -> I for Bronze..Diamond!
        let sub = '';
        if (cur.id !== 'master' && cur.id !== 'god') {
            const span = Math.max(1, cur.nextRp - cur.minRp);
            const pct = (val - cur.minRp) / span;
            sub = pct >= 0.66 ? ' I' : pct >= 0.33 ? ' II' : ' III';
        }
        const progress = cur.id === 'god' ? 100 : Math.min(100, Math.max(0, Math.round(((val - cur.minRp) / (cur.nextRp - cur.minRp)) * 100)));
        return { ...cur, fullName: cur.name + sub, rp: val, progress };
    }
    function addRankPoints(delta) {
        const prev = getRank(user.rp || 0);
        user.rp = Math.max(0, (user.rp || 0) + Math.round(delta));
        const next = getRank(user.rp);
        saveLocal();
        notify();
        pushCloud();
        return { prev, next, promoted: next.id !== prev.id && next.minRp > prev.minRp };
    }

    // ================== CLEAN MODAL UI ==================
    let modalEl = null;
    let authMode = 'login'; // 'login' | 'register'

    function injectStyles() {
        if (document.getElementById('mw-auth-css')) return;
        const st = document.createElement('style');
        st.id = 'mw-auth-css';
        st.textContent = `
            .mw-auth-pill{display:inline-flex;align-items:center;gap:5px;height:34px;padding:0 12px;border-radius:30px;border:1px solid rgba(0,242,255,.45);background:linear-gradient(135deg,rgba(0,242,255,.16),rgba(191,95,255,.16));color:#fff;font:700 .72rem 'Be Vietnam Pro',sans-serif;cursor:pointer;transition:.2s;white-space:nowrap;max-width:160px;overflow:hidden;text-overflow:ellipsis}
            .mw-auth-pill:hover{filter:brightness(1.15);transform:translateY(-1px)}
            @media(max-width:640px){.mw-auth-pill{height:30px;padding:0 8px;font-size:.62rem;max-width:86px}.mw-auth-box{padding:16px 14px;border-radius:18px}.mw-f input{font-size:16px}}
            .mw-auth-bg{position:fixed;inset:0;background:rgba(2,6,23,.82);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;z-index:9999;padding:14px}
            .mw-auth-bg.open{display:flex}
            .mw-auth-box{width:100%;max-width:430px;max-height:90vh;overflow-y:auto;background:#0a1226;border:1px solid rgba(0,242,255,.45);border-radius:22px;padding:20px;color:#e2e8f0;font-family:'Be Vietnam Pro',sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.7)}
            .mw-auth-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
            .mw-auth-top h3{margin:0;font-family:'Chakra Petch',monospace;font-size:.98rem;color:#00f2ff}
            .mw-auth-x{background:rgba(255,255,255,.08);border:none;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;font-weight:800}
            .mw-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px}
            .mw-tab{padding:9px;border-radius:11px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#94a3b8;font:700 .78rem 'Be Vietnam Pro',sans-serif;cursor:pointer}
            .mw-tab.on{background:rgba(0,242,255,.18);border-color:#00f2ff;color:#fff}
            .mw-f{margin-bottom:10px}
            .mw-f label{display:block;font-size:.72rem;color:#94a3b8;margin-bottom:4px;font-weight:600}
            .mw-f input{width:100%;padding:10px 12px;border-radius:11px;border:1px solid rgba(0,242,255,.3);background:#020617;color:#fff;font:600 .86rem 'Be Vietnam Pro',sans-serif;outline:none;box-sizing:border-box}
            .mw-f input:focus{border-color:#00f2ff}
            .mw-sub{width:100%;padding:11px;border-radius:12px;border:none;background:linear-gradient(135deg,#00f2ff,#10b981);color:#020617;font:800 .84rem 'Chakra Petch',monospace;cursor:pointer;margin-top:4px}
            .mw-sub:disabled{opacity:.5;cursor:wait}
            .mw-msg{min-height:18px;font-size:.74rem;text-align:center;margin:8px 0 4px}
            .mw-msg.err{color:#ff6b9a}
            .mw-msg.ok{color:#00ff9d}
            .mw-prof-head{display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);margin-bottom:12px}
            .mw-prof-av{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#00f2ff,#ff2d78);display:flex;align-items:center;justify-content:center;font-size:1.25rem;font-weight:900;color:#020617;flex-shrink:0}
            .mw-stat-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:12px}
            .mw-st{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:9px 10px;font-size:.74rem}
            .mw-st b{display:block;font-size:1rem;color:#ffe500;font-family:'JetBrains Mono',monospace}
            .mw-hist{display:flex;flex-direction:column;gap:6px;max-height:160px;overflow-y:auto}
            .mw-hrow{display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.03);font-size:.73rem}
            .mw-lb-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:10px}
            .mw-lb-tab{padding:7px 4px;border-radius:9px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:#94a3b8;font:700 .7rem 'Be Vietnam Pro',sans-serif;cursor:pointer}
            .mw-lb-tab.on{background:rgba(255,229,0,.16);border-color:#ffe500;color:#ffe500}
            .mw-lb-list{display:flex;flex-direction:column;gap:6px;max-height:290px;overflow-y:auto}
            .mw-lb-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07);font-size:.78rem}
            .mw-lb-row.me{border-color:#00f2ff;background:rgba(0,242,255,.1)}
            .mw-lb-rk{width:26px;font-weight:900;text-align:center;font-family:'JetBrains Mono',monospace}
            .mw-tabs-3{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:12px}
            .mw-fr-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);margin-bottom:6px}
            .mw-fr-dot{width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:6px;flex-shrink:0}
            .mw-fr-dot.on{background:#00ff9d;box-shadow:0 0 8px #00ff9d}
            .mw-fr-dot.off{background:#64748b}
            .mw-inv-toast{position:fixed;top:16px;right:16px;z-index:100001;width:min(330px,calc(100vw - 24px));background:linear-gradient(145deg,#0f172a,#1e1b4b);border:1.5px solid #00f2ff;border-radius:18px;padding:14px 16px;box-shadow:0 18px 45px rgba(0,0,0,.75),0 0 25px rgba(0,242,255,.3);color:#f8fafc;font-family:'Be Vietnam Pro',sans-serif;animation:mwInvIn .25s ease}
            @keyframes mwInvIn{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}
            .mw-sk-prev{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border-radius:16px;background:rgba(2,6,23,.75);border:1px solid rgba(0,242,255,.25);margin-bottom:10px}
            .mw-sk-cats{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-bottom:8px}
            .mw-sk-cat{padding:6px 2px;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#94a3b8;font:700 .64rem 'Be Vietnam Pro',sans-serif;cursor:pointer}
            .mw-sk-cat.on{background:rgba(0,242,255,.18);border-color:#00f2ff;color:#fff}
            .mw-sk-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;max-height:220px;overflow-y:auto}
            .mw-sk-item{padding:8px;border-radius:11px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);cursor:pointer;text-align:left;transition:.15s;color:#e2e8f0}
            .mw-sk-item.eq{border-color:#00ff9d;background:rgba(0,255,157,.12)}
            .mw-sk-item:hover{background:rgba(255,255,255,.08)}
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
                    <h3>👤 MATHWORLD</h3>
                    <button class="mw-auth-x" type="button">✕</button>
                </div>

                <!-- TOP VIEW SWITCH: ACCOUNT / FRIENDS / SKINS / LEADERBOARD -->
                <div class="mw-tabs-3">
                    <button class="mw-tab on" id="mwaViewAcc" type="button" style="font-size:.7rem;padding:7px 2px">👤 Tài khoản</button>
                    <button class="mw-tab" id="mwaViewFr" type="button" style="font-size:.7rem;padding:7px 2px">👥 Bạn bè</button>
                    <button class="mw-tab" id="mwaViewSkin" type="button" style="font-size:.7rem;padding:7px 2px">🎨 Nhân vật</button>
                    <button class="mw-tab" id="mwaViewLb" type="button" style="font-size:.7rem;padding:7px 2px">🏆 Top 10</button>
                </div>

                <div id="mwaAccPane">
                <!-- GUEST: LOGIN / REGISTER FORM -->
                <div id="mwaFormWrap">
                    <div class="mw-tabs">
                        <button class="mw-tab on" id="mwaTabLogin" type="button">🔑 Đăng nhập</button>
                        <button class="mw-tab" id="mwaTabReg" type="button">✨ Tạo tài khoản</button>
                    </div>
                    <div class="mw-f">
                        <label>Tên tài khoản (không dấu, VD: minhnhut12b2)</label>
                        <input id="mwaUserInp" maxlength="18" autocomplete="username" placeholder="Nhập tên tài khoản...">
                    </div>
                    <div class="mw-f">
                        <label>Mật khẩu (tối thiểu 4 ký tự)</label>
                        <input id="mwaPassInp" type="password" maxlength="32" autocomplete="current-password" placeholder="Nhập mật khẩu...">
                    </div>
                    <button class="mw-sub" id="mwaSubmit" type="button">ĐĂNG NHẬP</button>
                    <div class="mw-msg" id="mwaMsg"></div>
                </div>

                <!-- LOGGED IN: PROFILE + STATS + HISTORY -->
                <div id="mwaProfWrap" style="display:none">
                    <div class="mw-prof-head">
                        <div class="mw-prof-av" id="mwaAv">⚡</div>
                        <div style="flex:1;min-width:0">
                            <div style="font-weight:800;font-size:.95rem;color:#fff" id="mwaName">Người chơi</div>
                            <div style="font-size:.74rem;color:#00ff9d" id="mwaLv">Cấp 1 · 0 XP</div>
                        </div>
                        <button id="mwaLogout" type="button" style="background:rgba(255,45,120,.2);border:1px solid #ff2d78;color:#ff8fb8;border-radius:10px;padding:6px 10px;font-size:.72rem;font-weight:700;cursor:pointer">Đăng xuất</button>
                    </div>
                    <div class="mw-stat-grid">
                        <div class="mw-st">⚡ Thắng 1v1 Duel<b id="mwaDuelW">0</b></div>
                        <div class="mw-st">🧠 Thắng Đấu Toán<b id="mwaClashW">0</b></div>
                        <div class="mw-st">🏰 Thắng 2–4P Arena<b id="mwaArenaW">0</b></div>
                        <div class="mw-st">🎯 Câu Toán Đã Giải<b id="mwaSolved">0</b></div>
                    </div>
                    <div style="font-size:.74rem;font-weight:700;color:#94a3b8;margin-bottom:6px">🕒 HOẠT ĐỘNG GAME GẦN ĐÂY</div>
                    <div class="mw-hist" id="mwaHist"></div>
                </div>
                </div>

                <!-- SKIN WARDROBE PANE (BROTATO CHARACTER CUSTOMIZER) -->
                <div id="mwaSkinPane" style="display:none">
                    <div class="mw-sk-prev">
                        <canvas id="mwaSkinCv" width="96" height="96" style="width:82px;height:82px;flex-shrink:0"></canvas>
                        <div style="flex:1;min-width:0">
                            <div style="font-weight:800;font-size:.88rem;color:#fff" id="mwaSkinTitle">Nhân vật của bạn</div>
                            <div style="font-size:.72rem;color:#94a3b8;margin:2px 0 6px" id="mwaSkinSub">Mua bằng Xu tích từ mọi game!</div>
                            <div style="display:inline-block;padding:4px 10px;border-radius:99px;background:rgba(255,229,0,.14);border:1px solid rgba(255,229,0,.4);color:#ffe500;font:800 .8rem 'JetBrains Mono',monospace">🪙 <span id="mwaCoins">150</span> Xu</div>
                        </div>
                    </div>
                    <div class="mw-sk-cats">
                        <button class="mw-sk-cat on" data-cat="set" type="button">🎁 Cả Bộ</button>
                        <button class="mw-sk-cat" data-cat="body" type="button">🥔 Thân</button>
                        <button class="mw-sk-cat" data-cat="hair" type="button">💇 Tóc</button>
                        <button class="mw-sk-cat" data-cat="shirt" type="button">👕 Áo</button>
                        <button class="mw-sk-cat" data-cat="pants" type="button">👖 Quần</button>
                    </div>
                    <div class="mw-sk-grid" id="mwaSkinGrid"></div>
                    <div class="mw-msg" id="mwaSkinMsg"></div>
                </div>

                <!-- FRIENDS & LIVE INVITE PANE -->
                <div id="mwaFrPane" style="display:none">
                    <div id="mwaFrCtx" style="display:none;margin-bottom:10px;padding:8px 10px;border-radius:11px;background:rgba(0,255,157,.12);border:1px solid rgba(0,255,157,.4);font-size:.75rem;color:#00ff9d;font-weight:700"></div>
                    <div id="mwaFrModeBox" style="margin-bottom:10px">
                        <div style="font-size:.7rem;color:#94a3b8;font-weight:700;margin-bottom:5px">🎮 Chọn chế độ khi bấm Mời bạn bè:</div>
                        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px">
                            <button type="button" class="mw-lb-tab on mwa-mode-btn" data-mode="coop">🥔 Co-op</button>
                            <button type="button" class="mw-lb-tab mwa-mode-btn" data-mode="duel">⚡ Đấu 1v1</button>
                            <button type="button" class="mw-lb-tab mwa-mode-btn" data-mode="arena">🏰 2–4P</button>
                        </div>
                    </div>
                    <div style="display:flex;gap:6px;margin-bottom:8px">
                        <input id="mwaFrInp" maxlength="18" placeholder="Nhập tên tài khoản bạn bè..." style="flex:1;min-width:0;padding:9px 11px;border-radius:10px;border:1px solid rgba(0,242,255,.35);background:#020617;color:#fff;font:600 .82rem 'Be Vietnam Pro',sans-serif">
                        <button id="mwaFrAddBtn" type="button" style="padding:9px 12px;border-radius:10px;border:none;background:linear-gradient(135deg,#00f2ff,#00ff9d);color:#020617;font:800 .74rem 'Be Vietnam Pro',sans-serif;cursor:pointer;white-space:nowrap">📩 Gửi kết bạn</button>
                    </div>
                    <div class="mw-msg" id="mwaFrMsg" style="margin:4px 0 8px"></div>
                    <div id="mwaFrReqBox" style="margin-bottom:8px"></div>
                    <div id="mwaFrList" style="max-height:245px;overflow-y:auto"></div>
                </div>

                <!-- GLOBAL LEADERBOARD PANE -->
                <div id="mwaLbPane" style="display:none">
                    <div class="mw-lb-tabs">
                        <button class="mw-lb-tab on" data-sort="xp" type="button">⭐ Tổng XP</button>
                        <button class="mw-lb-tab" data-sort="duelWins" type="button">⚡ Thắng 1v1</button>
                        <button class="mw-lb-tab" data-sort="solved" type="button">🧠 Giải Toán</button>
                    </div>
                    <div class="mw-lb-list" id="mwaLbList"></div>
                </div>
            </div>
        `;
        document.body.appendChild(modalEl);
        modalEl.querySelector('.mw-auth-x').addEventListener('click', () => modalEl.classList.remove('open'));
        modalEl.addEventListener('click', e => { if (e.target === modalEl) modalEl.classList.remove('open'); });

        const tabL = modalEl.querySelector('#mwaTabLogin');
        const tabR = modalEl.querySelector('#mwaTabReg');
        const subBtn = modalEl.querySelector('#mwaSubmit');
        const msgEl = modalEl.querySelector('#mwaMsg');
        const setMode = m => {
            authMode = m;
            tabL.classList.toggle('on', m === 'login');
            tabR.classList.toggle('on', m === 'register');
            subBtn.textContent = m === 'login' ? 'ĐĂNG NHẬP' : 'TẠO TÀI KHOẢN';
            msgEl.textContent = '';
        };
        tabL.addEventListener('click', () => setMode('login'));
        tabR.addEventListener('click', () => setMode('register'));

        const doSubmit = async () => {
            const u = modalEl.querySelector('#mwaUserInp').value;
            const p = modalEl.querySelector('#mwaPassInp').value;
            subBtn.disabled = true;
            msgEl.className = 'mw-msg';
            msgEl.textContent = '⏳ Đang xử lý...';
            const res = authMode === 'login' ? await login(u, p) : await register(u, p);
            subBtn.disabled = false;
            if (res.ok) {
                modalEl.querySelector('#mwaPassInp').value = '';
                msgEl.className = 'mw-msg ok';
                msgEl.textContent = '✅ Thành công!';
                renderModal();
            } else {
                msgEl.className = 'mw-msg err';
                msgEl.textContent = '❌ ' + (res.error || 'Có lỗi xảy ra.');
            }
        };
        subBtn.addEventListener('click', doSubmit);
        modalEl.querySelector('#mwaPassInp').addEventListener('keydown', e => { if (e.key === 'Enter') doSubmit(); });
        modalEl.querySelector('#mwaLogout').addEventListener('click', () => { logout(); renderModal(); });

        // Top view switch: Account vs Global Leaderboard
        let lbSort = 'xp', lbCache = null;
        async function loadAndRenderLb() {
            const listEl = modalEl.querySelector('#mwaLbList');
            listEl.innerHTML = '<div style="text-align:center;padding:18px;font-size:.78rem;color:#94a3b8">⏳ Đang tải Bảng Xếp Hạng...</div>';
            try {
                lbCache = await fetchLeaderboard();
                renderLbRows();
            } catch (e) {
                listEl.innerHTML = '<div style="text-align:center;padding:16px;font-size:.76rem;color:#ff6b9a">❌ Không tải được Bảng Xếp Hạng.</div>';
            }
        }
        function renderLbRows() {
            const listEl = modalEl.querySelector('#mwaLbList');
            if (!lbCache || !lbCache.length) {
                listEl.innerHTML = '<div style="text-align:center;padding:18px;font-size:.76rem;color:#64748b">Chưa có cao thủ nào — hãy tạo tài khoản &amp; chơi 1 trận để lên Top 1!</div>';
                return;
            }
            const sorted = lbCache.slice().sort((a, b) => (b[lbSort] - a[lbSort]) || (b.xp - a.xp)).slice(0, 10);
            const medals = ['🥇', '🥈', '🥉'];
            listEl.innerHTML = sorted.map((r, i) => {
                const isMe = user.username && r.username === user.username;
                const valTxt = lbSort === 'xp' ? `${r.xp} XP` : lbSort === 'duelWins' ? `${r.duelWins} Thắng` : `${r.solved} câu`;
                return `<div class="mw-lb-row${isMe ? ' me' : ''}">
                    <div style="display:flex;align-items:center;gap:8px;min-width:0">
                        <span class="mw-lb-rk">${medals[i] || ('#' + (i + 1))}</span>
                        <span style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r.name}${isMe ? ' (Bạn)' : ''}</span>
                    </div>
                    <span style="font-family:'JetBrains Mono',monospace;font-weight:800;color:#ffe500;flex-shrink:0">${valTxt}</span>
                </div>`;
            }).join('');
        }
        // Skin Wardrobe Renderer (Live Canvas Preview + 44 Items & Sets)
        let skinCat = 'set', skinRaf = null;
        function renderSkinPreview() {
            if (!modalEl.classList.contains('open') || modalEl.querySelector('#mwaSkinPane').style.display === 'none') {
                skinRaf = null; return;
            }
            const cv = modalEl.querySelector('#mwaSkinCv');
            if (cv && window.MWSkins) {
                const cx = cv.getContext('2d');
                cx.clearRect(0, 0, cv.width, cv.height);
                MWSkins.drawCharacter(cx, 48, 54, 24, user.skin, { time: performance.now() / 1000, moving: true });
            }
            skinRaf = requestAnimationFrame(renderSkinPreview);
        }
        function renderSkinPane() {
            modalEl.querySelector('#mwaCoins').textContent = user.coins || 0;
            const grid = modalEl.querySelector('#mwaSkinGrid');
            const msg = modalEl.querySelector('#mwaSkinMsg');
            if (!window.MWSkins) {
                grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:#94a3b8;font-size:.76rem;padding:12px">Đang tải bộ skin...</div>';
                return;
            }
            const map = { set: MWSkins.SETS, body: MWSkins.BODIES, hair: MWSkins.HAIRS, shirt: MWSkins.SHIRTS, pants: MWSkins.PANTS };
            const list = map[skinCat] || [];
            const curVal = user.skin[skinCat] || 'none';
            grid.innerHTML = '';
            list.forEach(item => {
                const key = `${skinCat}:${item.id}`;
                const owned = item.price === 0 || user.ownedSkins.includes(key);
                const equipped = (skinCat === 'set' ? curVal === item.id : (user.skin.set === 'none' && curVal === item.id));
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'mw-sk-item' + (equipped ? ' eq' : '');
                const badge = equipped ? '<span style="color:#00ff9d">✓ Đang mặc</span>' : owned ? '<span style="color:#38bdf8">Mặc ngay</span>' : `<span style="color:#ffe500">🪙 ${item.price}</span>`;
                btn.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:4px"><b style="font-size:.74rem">${item.ico ? item.ico + ' ' : ''}${item.name}</b><small style="font-family:monospace;font-weight:800">${badge}</small></div>${item.desc ? `<div style="font-size:.64rem;color:#94a3b8;margin-top:3px;line-height:1.3">${item.desc}</div>` : ''}`;
                btn.addEventListener('click', () => {
                    const r = buyOrEquipSkin(skinCat, item.id, item.price);
                    msg.className = 'mw-msg ' + (r.ok ? 'ok' : 'err');
                    msg.textContent = r.ok ? `✅ Đã chọn ${item.name}!` : ('❌ ' + r.error);
                    renderSkinPane();
                });
                grid.appendChild(btn);
            });
            if (!skinRaf) skinRaf = requestAnimationFrame(renderSkinPreview);
        }
        modalEl.querySelectorAll('.mw-sk-cat').forEach(b => {
            b.addEventListener('click', () => {
                skinCat = b.dataset.cat;
                modalEl.querySelectorAll('.mw-sk-cat').forEach(x => x.classList.toggle('on', x === b));
                renderSkinPane();
            });
        });

        // Friends & Live Invite Renderer (with Real Friend Requests + Accept/Decline!)
        async function sendFriendRequest(rawU) {
            if (!user.username) return { ok: false, error: 'Hãy đăng nhập tài khoản trước để gửi kết bạn!' };
            const u = normalizeUsername(rawU);
            if (!u || u.length < 3) return { ok: false, error: 'Tên tài khoản không hợp lệ!' };
            if (u === user.username) return { ok: false, error: 'Không thể tự kết bạn với chính mình!' };
            if ((user.friends || []).includes(u)) return { ok: false, error: 'Người này đã là bạn bè của bạn rồi!' };
            try {
                const db = await getDb();
                const ref = db.doc(db.fs, 'accounts', u);
                const snap = await db.getDoc(ref);
                if (!snap.exists()) return { ok: false, error: `Không tìm thấy tài khoản "${u}"!` };
                const target = snap.data() || {};
                const reqs = Array.isArray(target.friendRequests) ? target.friendRequests : [];
                if (!reqs.some(r => r.fromUser === user.username)) {
                    reqs.push({ fromUser: user.username, fromName: user.name || user.username, at: Date.now() });
                    await db.setDoc(ref, { friendRequests: reqs }, { merge: true });
                }
                return { ok: true, name: target.name || u };
            } catch (e) {
                return { ok: false, error: 'Lỗi gửi kết bạn: ' + (e.message || e) };
            }
        }

        async function acceptFriendRequest(fromUser) {
            try {
                const db = await getDb();
                const myRef = db.doc(db.fs, 'accounts', user.username);
                const mySnap = await db.getDoc(myRef);
                const myData = mySnap.exists() ? mySnap.data() : {};
                const nextReqs = (Array.isArray(myData.friendRequests) ? myData.friendRequests : []).filter(r => r.fromUser !== fromUser);
                user.friends = Array.from(new Set([...(user.friends || []), fromUser]));
                saveLocal();
                await db.setDoc(myRef, { friends: user.friends, friendRequests: nextReqs }, { merge: true });

                const theirRef = db.doc(db.fs, 'accounts', fromUser);
                const theirSnap = await db.getDoc(theirRef);
                if (theirSnap.exists()) {
                    const theirFr = Array.isArray(theirSnap.data().friends) ? theirSnap.data().friends : [];
                    if (!theirFr.includes(user.username)) {
                        await db.setDoc(theirRef, { friends: [...theirFr, user.username] }, { merge: true });
                    }
                }
            } catch (e) {}
        }

        async function declineFriendRequest(fromUser) {
            try {
                const db = await getDb();
                const myRef = db.doc(db.fs, 'accounts', user.username);
                const mySnap = await db.getDoc(myRef);
                if (!mySnap.exists()) return;
                const nextReqs = (Array.isArray(mySnap.data().friendRequests) ? mySnap.data().friendRequests : []).filter(r => r.fromUser !== fromUser);
                await db.setDoc(myRef, { friendRequests: nextReqs }, { merge: true });
            } catch (e) {}
        }

        async function removeFriend(u) {
            user.friends = (user.friends || []).filter(x => x !== u);
            saveLocal();
            await pushCloud();
        }

        let inviteMode = 'coop';
        modalEl.querySelectorAll('.mwa-mode-btn').forEach(b => {
            b.addEventListener('click', () => {
                inviteMode = b.dataset.mode;
                modalEl.querySelectorAll('.mwa-mode-btn').forEach(x => x.classList.toggle('on', x === b));
            });
        });

        async function sendInvite(toUser, ctx) {
            if (!user.username) return { ok: false, error: 'Hãy đăng nhập trước!' };
            try {
                const db = await getDb();
                let roomCtx = ctx || activeRoomCtx;
                if (!roomCtx) {
                    const code = String(Math.floor(1000 + Math.random() * 9000));
                    if (inviteMode === 'duel') {
                        roomCtx = { gameName: 'Đấu 1v1 PvP', roomCode: code, url: `game-duel.html?join=${code}`, hostUrl: `game-duel.html?host=${code}` };
                    } else if (inviteMode === 'arena') {
                        roomCtx = { gameName: 'Đấu Trường 2–4P', roomCode: code, url: `game-online.html?join=${code}`, hostUrl: `game-online.html?host=${code}` };
                    } else {
                        roomCtx = { gameName: 'MathTato Co-op', roomCode: code, url: `game.html?join=${code}`, hostUrl: `game.html?host=${code}` };
                    }
                }
                await db.setDoc(db.doc(db.fs, 'invites', toUser), {
                    fromUser: user.username,
                    fromName: user.name || user.username,
                    gameName: roomCtx.gameName || 'MathTato Co-op',
                    roomCode: roomCtx.roomCode,
                    url: roomCtx.url,
                    createdAt: Date.now()
                });
                return { ok: true, roomCtx };
            } catch (e) {
                return { ok: false, error: 'Lỗi gửi lời mời: ' + (e.message || e) };
            }
        }

        async function renderFriendsPane() {
            const listEl = modalEl.querySelector('#mwaFrList');
            const reqBox = modalEl.querySelector('#mwaFrReqBox');
            const msgEl2 = modalEl.querySelector('#mwaFrMsg');
            const ctxEl = modalEl.querySelector('#mwaFrCtx');
            const modeBox = modalEl.querySelector('#mwaFrModeBox');
            if (activeRoomCtx && activeRoomCtx.roomCode) {
                ctxEl.style.display = 'block';
                ctxEl.textContent = `🎯 Đang mời vào phòng: ${activeRoomCtx.gameName} — Mã ${activeRoomCtx.roomCode}`;
                if (modeBox) modeBox.style.display = 'none';
            } else {
                ctxEl.style.display = 'none';
                if (modeBox) modeBox.style.display = 'block';
            }
            if (!user.username) {
                reqBox.innerHTML = '';
                listEl.innerHTML = '<div style="text-align:center;padding:18px;font-size:.78rem;color:#94a3b8">🔐 Hãy đăng nhập ở tab <b>Tài khoản</b> để kết bạn &amp; mời bạn chơi chung nhé!</div>';
                return;
            }
            listEl.innerHTML = '<div style="text-align:center;padding:14px;font-size:.76rem;color:#94a3b8">⏳ Đang tải danh sách bạn bè...</div>';
            try {
                const db = await getDb();
                // Refresh own doc for latest friends & incoming friendRequests
                const mySnap = await db.getDoc(db.doc(db.fs, 'accounts', user.username));
                let reqs = [];
                if (mySnap.exists()) {
                    const md = mySnap.data() || {};
                    if (Array.isArray(md.friends)) {
                        user.friends = Array.from(new Set([...(user.friends || []), ...md.friends]));
                        saveLocal();
                    }
                    if (Array.isArray(md.friendRequests)) reqs = md.friendRequests;
                }
                // Render pending Friend Requests!
                reqBox.innerHTML = '';
                if (reqs.length) {
                    const hdr = document.createElement('div');
                    hdr.style.cssText = 'font-size:.72rem;font-weight:800;color:#ffe500;margin-bottom:5px';
                    hdr.textContent = `📩 LỜI MỜI KẾT BẠN (${reqs.length})`;
                    reqBox.appendChild(hdr);
                    reqs.forEach(rq => {
                        const rEl = document.createElement('div');
                        rEl.className = 'mw-fr-row';
                        rEl.style.borderColor = 'rgba(255,229,0,0.4)';
                        rEl.innerHTML = `
                            <div style="font-size:.78rem;font-weight:700"><b>${rq.fromName || rq.fromUser}</b> <small style="color:#94a3b8">@${rq.fromUser}</small></div>
                            <div style="display:flex;gap:5px">
                                <button type="button" class="rq-ok" style="padding:5px 9px;border-radius:8px;border:none;background:#00ff9d;color:#020617;font:800 .7rem 'Be Vietnam Pro',sans-serif;cursor:pointer">✅ Chấp nhận</button>
                                <button type="button" class="rq-no" style="padding:5px 8px;border-radius:8px;border:1px solid rgba(255,45,120,.4);background:rgba(255,45,120,.15);color:#ff6b9a;font:700 .7rem 'Be Vietnam Pro',sans-serif;cursor:pointer">✕ Từ chối</button>
                            </div>
                        `;
                        rEl.querySelector('.rq-ok').addEventListener('click', async () => {
                            await acceptFriendRequest(rq.fromUser);
                            msgEl2.className = 'mw-msg ok'; msgEl2.textContent = `✅ Đã kết bạn với ${rq.fromName || rq.fromUser}!`;
                            renderFriendsPane();
                        });
                        rEl.querySelector('.rq-no').addEventListener('click', async () => {
                            await declineFriendRequest(rq.fromUser);
                            renderFriendsPane();
                        });
                        reqBox.appendChild(rEl);
                    });
                }

                const frs = user.friends || [];
                if (!frs.length) {
                    listEl.innerHTML = '<div style="text-align:center;padding:16px;font-size:.76rem;color:#94a3b8">Chưa có bạn bè nào — nhập tên tài khoản ở trên để gửi lời mời kết bạn nhé!</div>';
                    return;
                }
                const now = Date.now();
                const items = await Promise.all(frs.map(async u => {
                    try {
                        const snap = await db.getDoc(db.doc(db.fs, 'accounts', u));
                        const d = snap.exists() ? snap.data() : {};
                        const online = d.lastSeen && (now - d.lastSeen < 75000);
                        return { u, name: d.name || u, xp: d.xp || 0, online };
                    } catch (e) { return { u, name: u, xp: 0, online: false }; }
                }));
                items.sort((a, b) => (b.online ? 1 : 0) - (a.online ? 1 : 0));
                listEl.innerHTML = '';
                items.forEach(f => {
                    const row = document.createElement('div');
                    row.className = 'mw-fr-row';
                    row.innerHTML = `
                        <div style="display:flex;align-items:center;min-width:0">
                            <span class="mw-fr-dot ${f.online ? 'on' : 'off'}"></span>
                            <div style="min-width:0">
                                <div style="font-weight:800;font-size:.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.name} <small style="color:#64748b">@${f.u}</small></div>
                                <div style="font-size:.68rem;color:${f.online ? '#00ff9d' : '#64748b'}">${f.online ? '🟢 Đang Online' : '⚫ Ngoại tuyến'} · Lv.${Math.floor(Math.sqrt(f.xp / 50)) + 1}</div>
                            </div>
                        </div>
                        <div style="display:flex;gap:5px;flex-shrink:0">
                            <button type="button" class="mwa-inv-btn" style="padding:6px 10px;border-radius:9px;border:none;background:linear-gradient(135deg,#ffe500,#f59e0b);color:#0b1120;font:800 .72rem 'Be Vietnam Pro',sans-serif;cursor:pointer">⚔️ Mời</button>
                            <button type="button" class="mwa-rm-btn" style="padding:6px 8px;border-radius:9px;border:1px solid rgba(255,45,120,.35);background:rgba(255,45,120,.12);color:#ff6b9a;font:700 .7rem sans-serif;cursor:pointer">✕</button>
                        </div>
                    `;
                    row.querySelector('.mwa-inv-btn').addEventListener('click', async () => {
                        msgEl2.className = 'mw-msg'; msgEl2.textContent = `⏳ Đang gửi lời mời tới ${f.name}...`;
                        const r = await sendInvite(f.u, activeRoomCtx);
                        if (r.ok) {
                            msgEl2.className = 'mw-msg ok';
                            msgEl2.textContent = `✅ Đã gửi lời mời phòng ${r.roomCtx.roomCode} cho ${f.name}!`;
                            if (r.roomCtx.hostUrl && !activeRoomCtx) {
                                setTimeout(() => { location.href = r.roomCtx.hostUrl; }, 700);
                            }
                        } else {
                            msgEl2.className = 'mw-msg err';
                            msgEl2.textContent = '❌ ' + r.error;
                        }
                    });
                    row.querySelector('.mwa-rm-btn').addEventListener('click', async () => {
                        await removeFriend(f.u);
                        renderFriendsPane();
                    });
                    listEl.appendChild(row);
                });
            } catch (e) {
                listEl.innerHTML = '<div style="text-align:center;color:#ff6b9a;font-size:.76rem">Lỗi tải danh sách bạn bè.</div>';
            }
        }

        modalEl.querySelector('#mwaFrAddBtn').addEventListener('click', async () => {
            const inp = modalEl.querySelector('#mwaFrInp');
            const msgEl2 = modalEl.querySelector('#mwaFrMsg');
            msgEl2.className = 'mw-msg'; msgEl2.textContent = '⏳ Đang gửi lời mời kết bạn...';
            const r = await sendFriendRequest(inp.value);
            msgEl2.className = 'mw-msg ' + (r.ok ? 'ok' : 'err');
            msgEl2.textContent = r.ok ? `📩 Đã gửi lời mời kết bạn tới ${r.name}!` : ('❌ ' + r.error);
            if (r.ok) { inp.value = ''; }
        });

        modalEl._switchPane = pane => {
            const isLb = pane === 'lb', isSk = pane === 'skin', isFr = pane === 'fr';
            modalEl.querySelector('#mwaViewAcc').classList.toggle('on', !isLb && !isSk && !isFr);
            modalEl.querySelector('#mwaViewFr').classList.toggle('on', isFr);
            modalEl.querySelector('#mwaViewSkin').classList.toggle('on', isSk);
            modalEl.querySelector('#mwaViewLb').classList.toggle('on', isLb);
            modalEl.querySelector('#mwaAccPane').style.display = (!isLb && !isSk && !isFr) ? 'block' : 'none';
            modalEl.querySelector('#mwaFrPane').style.display = isFr ? 'block' : 'none';
            modalEl.querySelector('#mwaSkinPane').style.display = isSk ? 'block' : 'none';
            modalEl.querySelector('#mwaLbPane').style.display = isLb ? 'block' : 'none';
            if (isLb) loadAndRenderLb();
            if (isSk) renderSkinPane();
            if (isFr) renderFriendsPane();
        };
        modalEl.querySelector('#mwaViewAcc').addEventListener('click', () => modalEl._switchPane('acc'));
        modalEl.querySelector('#mwaViewFr').addEventListener('click', () => modalEl._switchPane('fr'));
        modalEl.querySelector('#mwaViewSkin').addEventListener('click', () => { location.href = 'character.html'; });
        modalEl.querySelector('#mwaViewLb').addEventListener('click', () => modalEl._switchPane('lb'));
        modalEl.querySelectorAll('.mw-lb-tab').forEach(b => {
            b.addEventListener('click', () => {
                lbSort = b.dataset.sort;
                modalEl.querySelectorAll('.mw-lb-tab').forEach(x => x.classList.toggle('on', x === b));
                if (lbCache) renderLbRows(); else loadAndRenderLb();
            });
        });
        return modalEl;
    }

    function renderModal() {
        if (!modalEl) return;
        const logged = !!user.username;
        modalEl.querySelector('#mwaFormWrap').style.display = logged ? 'none' : 'block';
        modalEl.querySelector('#mwaProfWrap').style.display = logged ? 'block' : 'none';
        if (!logged) return;

        modalEl.querySelector('#mwaAv').textContent = (user.name || 'M')[0].toUpperCase();
        modalEl.querySelector('#mwaName').textContent = `${user.name} (@${user.username})`;
        const rk = getRank(user.rp || 0);
        modalEl.querySelector('#mwaLv').textContent = `${rk.ico} ${rk.fullName} (${rk.rp} RP) · Cấp ${getLevel()}`;
        modalEl.querySelector('#mwaDuelW').textContent = user.stats.duelWins || 0;
        modalEl.querySelector('#mwaClashW').textContent = user.stats.duelClashes || 0;
        modalEl.querySelector('#mwaArenaW').textContent = user.stats.arenaWins || 0;
        modalEl.querySelector('#mwaSolved').textContent = (user.stats.arenaSolved || 0) + (user.stats.duelClashes || 0);

        const hist = modalEl.querySelector('#mwaHist');
        if (!user.history.length) {
            hist.innerHTML = '<div style="font-size:.74rem;color:#64748b;text-align:center;padding:12px">Chưa có hoạt động nào — vào chơi 1 trận để lưu thành tích nhé!</div>';
        } else {
            hist.innerHTML = user.history.map(h => `<div class="mw-hrow"><span>${h.icon} ${h.text}</span><span style="color:#00ff9d;font-family:monospace">+${h.xp}XP · ${h.time}</span></div>`).join('');
        }
    }

    function openModal(pane) {
        ensureModal();
        renderModal();
        if (modalEl._switchPane) modalEl._switchPane(pane === 'lb' ? 'lb' : pane === 'skin' ? 'skin' : pane === 'fr' ? 'fr' : 'acc');
        modalEl.classList.add('open');
    }

    function openLeaderboard() { openModal('lb'); }
    function openSkins() { location.href = 'character.html'; }
    function openFriends(roomCtx) {
        activeRoomCtx = roomCtx || null;
        openModal('fr');
    }

    function updateNavWidget() {
        const btn = document.getElementById('mwNavAuthBtn');
        if (!btn) return;
        const small = window.innerWidth <= 640;
        if (user.username) {
            btn.innerHTML = small ? `<span>👤 ${user.name}</span>` : `<span>👤 ${user.name} · Lv.${getLevel()}</span>`;
        } else {
            btn.innerHTML = small ? `<span>🔐 TK</span>` : `<span>🔐 Đăng nhập</span>`;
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
        btn.addEventListener('click', openModal);
        li.appendChild(btn);
        host.appendChild(li);
        updateNavWidget();
    }

    // Online Presence Heartbeat + Live Incoming Invite Listener (runs on every page!)
    let shownInviteTs = 0, inviteBannerEl = null;
    async function pingPresence() {
        if (!user.username) return;
        try {
            const db = await getDb();
            await db.setDoc(db.doc(db.fs, 'accounts', user.username), { lastSeen: Date.now() }, { merge: true });
        } catch (e) {}
    }
    async function pollInvites() {
        if (!user.username) return;
        try {
            const db = await getDb();
            const ref = db.doc(db.fs, 'invites', user.username);
            const snap = await db.getDoc(ref);
            if (!snap.exists()) return;
            const inv = snap.data();
            if (!inv || !inv.createdAt || inv.createdAt <= shownInviteTs || Date.now() - inv.createdAt > 120000) return;
            shownInviteTs = inv.createdAt;
            injectStyles();
            if (inviteBannerEl) inviteBannerEl.remove();
            inviteBannerEl = document.createElement('div');
            inviteBannerEl.className = 'mw-inv-toast';
            inviteBannerEl.innerHTML = `
                <div style="font:900 .86rem 'Chakra Petch',sans-serif;color:#00f2ff;margin-bottom:4px">🎮 LỜI MỜI CHƠI GAME!</div>
                <div style="font-size:.82rem;line-height:1.45;margin-bottom:10px"><b>${inv.fromName || inv.fromUser}</b> mời bạn vào <b>${inv.gameName}</b> (Mã phòng: <b style="color:#ffe500">${inv.roomCode}</b>)</div>
                <div style="display:flex;gap:8px">
                    <button id="mwInvAccept" type="button" style="flex:1;padding:8px;border-radius:10px;border:none;background:linear-gradient(135deg,#00ff9d,#00f2ff);color:#020617;font:800 .78rem 'Be Vietnam Pro',sans-serif;cursor:pointer">✅ Chấp nhận</button>
                    <button id="mwInvDeny" type="button" style="padding:8px 12px;border-radius:10px;border:1px solid rgba(255,45,120,.4);background:rgba(255,45,120,.15);color:#ff6b9a;font:700 .76rem 'Be Vietnam Pro',sans-serif;cursor:pointer">✕ Từ chối</button>
                </div>
            `;
            document.body.appendChild(inviteBannerEl);
            inviteBannerEl.querySelector('#mwInvAccept').addEventListener('click', async () => {
                try { await db.deleteDoc(ref); } catch (e) {}
                location.href = inv.url || `game.html?join=${inv.roomCode}`;
            });
            inviteBannerEl.querySelector('#mwInvDeny').addEventListener('click', async () => {
                try { await db.deleteDoc(ref); } catch (e) {}
                if (inviteBannerEl) { inviteBannerEl.remove(); inviteBannerEl = null; }
            });
        } catch (e) {}
    }

    // Auto-sync latest cloud stats, custom skins, presence & invites on load
    if (user.username) {
        syncFromCloud();
        pingPresence();
        setTimeout(pollInvites, 1500);
    }
    setInterval(() => { if (user.username) { pingPresence(); syncFromCloud(); } }, 22000);
    setInterval(() => { if (user.username) pollInvites(); }, 4500);
    window.addEventListener('focus', () => { if (user.username) syncFromCloud(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && user.username) syncFromCloud(); });
    loadCustomSkins();
    setTimeout(loadServerConfig, 350);

    async function getLeaderboard(maxN = 10) {
        const list = [];
        try {
            const db = await getDb();
            const snap = await db.getDocs(db.collection(db.fs, 'accounts'));
            snap.forEach(d => {
                const v = d.data() || {};
                const rp = Number(v.rp || 0);
                const xp = Number(v.xp || 0);
                const rk = getRank(rp);
                list.push({
                    username: d.id,
                    name: v.name || d.id,
                    rp,
                    lv: Math.floor(Math.sqrt(xp / 25)) + 1,
                    rank: rk,
                    wave: Number((v.stats && v.stats.bestWave) || 0)
                });
            });
        } catch (e) {}
        if (!list.length && user) {
            list.push({
                username: user.username || 'guest',
                name: user.name || 'Bạn',
                rp: Number(user.rp || 0),
                lv: getLevel(),
                rank: getRank(user.rp || 0),
                wave: Number((user.stats && user.stats.bestWave) || 0)
            });
        }
        list.sort((a, b) => b.rp - a.rp || b.lv - a.lv);
        return list.slice(0, maxN);
    }

    // ================== ACHIEVEMENT TITLES (DANH HIỆU PHÁT SÁNG) ==================
    const TITLES = [
        { id: 'rookie',      ico: '🧮', name: 'Tân Binh Toán',     col: '#94a3b8', cond: 'Mặc định',                          check: () => true },
        { id: 'rich_skins',  ico: '💎', name: 'Đại Gia Skin',      col: '#00f2ff', cond: 'Sở hữu từ 5 Skin trở lên',          check: u => (u.ownedSkins || []).filter(k => k.startsWith('set:') && k !== 'set:none').length >= 5 },
        { id: 'pet_lover',   ico: '🐾', name: 'Bậc Thầy Thú Cưng', col: '#00ff9d', cond: 'Sở hữu ít nhất 1 Thú Cưng',         check: u => (u.ownedSkins || []).some(k => k.startsWith('pet:') && k !== 'pet:none') },
        { id: 'thpt_pro',    ico: '🎓', name: 'Thủ Khoa THPT',     col: '#ffe500', cond: 'Đạt ≥ 9.0/10 Đề Thi Thử THPT',      check: u => (u.history || []).some(h => /Đạt (9\.|10\.0)\/10/.test(h.text || '')) || (u.rp || 0) >= 800 },
        { id: 'royale_king', ico: '👑', name: 'Vua Vòng Bo',       col: '#ff2d78', cond: 'Đạt Top 1 MathTato Royale',         check: u => (u.history || []).some(h => /Hạng #1 MathTato Royale/.test(h.text || '')) },
        { id: 'endless_god', ico: '♾️', name: 'Chiến Thần Vô Cực', col: '#c084fc', cond: 'Đạt Hạng Cao Thủ (≥ 3000 RP)',      check: u => (u.rp || 0) >= 3000 }
    ];
    function getUnlockedTitles(uIn) {
        const u = uIn || user;
        return TITLES.filter(t => { try { return t.check(u); } catch (e) { return false; } });
    }
    function getActiveTitle(uIn) {
        const u = uIn || user;
        const unlocked = getUnlockedTitles(u);
        const curId = (u.skin && u.skin.title) || 'rookie';
        return unlocked.find(t => t.id === curId) || unlocked[0] || TITLES[0];
    }
    function equipTitle(id) {
        const unlocked = getUnlockedTitles(user);
        if (!unlocked.some(t => t.id === id)) return { ok: false, error: 'Chưa mở khóa danh hiệu này!' };
        user.skin.title = id;
        saveLocal(); pushCloud(); notify();
        return { ok: true };
    }

    // ================== GLOBAL LOBBY CHAT WIDGET (COLLAPSIBLE, LIGHTWEIGHT) ==================
    function mountGlobalChat() {
        if (document.getElementById('mwChatFab')) return;
        const fab = document.createElement('button');
        fab.id = 'mwChatFab';
        fab.type = 'button';
        fab.innerHTML = '💬 Chat';
        fab.style.cssText = 'position:fixed;bottom:16px;right:16px;z-index:9700;padding:10px 15px;border-radius:99px;border:1.5px solid rgba(0,242,255,0.55);background:rgba(6,12,30,0.92);color:#00f2ff;font:800 0.8rem "Chakra Petch",sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.5);backdrop-filter:blur(10px);';

        const box = document.createElement('div');
        box.id = 'mwChatBox';
        box.style.cssText = 'position:fixed;bottom:64px;right:14px;z-index:9700;width:min(340px,92vw);height:390px;display:none;flex-direction:column;border-radius:20px;background:rgba(8,14,32,0.96);border:1.5px solid rgba(0,242,255,0.45);box-shadow:0 16px 40px rgba(0,0,0,0.65);backdrop-filter:blur(14px);overflow:hidden;font-family:"Be Vietnam Pro",sans-serif;';
        box.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid rgba(255,255,255,0.1);background:rgba(0,242,255,0.08)">
                <b style="font:800 0.82rem 'Chakra Petch',sans-serif;color:#00f2ff">💬 SẢNH CHAT THẾ GIỚI</b>
                <div style="display:flex;gap:6px">
                    <button id="mwChatRoomBtn" type="button" style="padding:3px 8px;border-radius:8px;border:1px solid rgba(255,229,0,0.5);background:rgba(255,229,0,0.14);color:#ffe500;font:700 0.68rem 'Be Vietnam Pro',sans-serif;cursor:pointer">📣 Rủ phòng</button>
                    <button id="mwChatClose" type="button" style="background:none;border:none;color:#94a3b8;font-size:1rem;cursor:pointer">✕</button>
                </div>
            </div>
            <div id="mwChatList" style="flex:1;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:7px;font-size:0.78rem">
                <div style="color:#64748b;text-align:center;margin-top:20px">Đang tải tin nhắn...</div>
            </div>
            <div style="display:flex;gap:6px;padding:8px;border-top:1px solid rgba(255,255,255,0.1);background:rgba(2,6,23,0.8)">
                <input id="mwChatInp" maxlength="120" placeholder="Nhắn gì đó với mọi người..." style="flex:1;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.06);color:#fff;font-size:0.78rem;outline:none">
                <button id="mwChatSend" type="button" style="padding:8px 12px;border-radius:10px;border:none;background:linear-gradient(135deg,#00f2ff,#00ff9d);color:#020617;font:800 0.76rem 'Chakra Petch',sans-serif;cursor:pointer">Gửi</button>
            </div>
        `;
        document.body.appendChild(fab);
        document.body.appendChild(box);

        let open = false, pollId = null;
        const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

        async function loadMsgs() {
            if (!open) return;
            try {
                const db = await getDb();
                const snap = await db.getDocs(db.collection(db.fs, 'global_chat'));
                const rows = [];
                snap.forEach(d => rows.push({ id: d.id, ...(d.data() || {}) }));
                rows.sort((a, b) => (a.ts || 0) - (b.ts || 0));
                const recent = rows.slice(-25);
                const listEl = document.getElementById('mwChatList');
                listEl.innerHTML = recent.map(m => {
                    const joinHtml = m.joinUrl ? `<div style="margin-top:4px"><a href="${esc(m.joinUrl)}" style="display:inline-block;padding:3px 9px;border-radius:8px;background:linear-gradient(135deg,#ffe500,#ff8c00);color:#020617;font:800 0.7rem 'Chakra Petch',sans-serif;text-decoration:none">🎮 Bấm Vào Phòng →</a></div>` : '';
                    return `<div style="padding:7px 9px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07)">
                        <div style="font-size:0.7rem;margin-bottom:2px"><span style="color:${esc(m.tCol || '#ffe500')};font-weight:700">${esc(m.title || '')}</span> <b style="color:#00f2ff">${esc(m.name || 'Khách')}</b></div>
                        <div style="color:#e2e8f0;line-height:1.4;word-break:break-word">${esc(m.text)}</div>
                        ${joinHtml}
                    </div>`;
                }).join('') || '<div style="color:#64748b;text-align:center;margin-top:24px">Chưa có tin nhắn nào. Hãy mở lời đầu tiên!</div>';
                listEl.scrollTop = listEl.scrollHeight;
            } catch (e) {}
        }

        async function sendMsg(text, joinUrl) {
            const clean = String(text || '').trim().slice(0, 120);
            if (!clean) return;
            const rk = getRank(user.rp || 0);
            const tt = getActiveTitle(user);
            try {
                const db = await getDb();
                const id = String(Date.now()) + '_' + Math.random().toString(36).slice(2, 6);
                await db.setDoc(db.doc(db.fs, 'global_chat', id), {
                    name: user.name || user.username || 'Khách',
                    title: `${rk.ico} ${tt.ico}${tt.name}`,
                    tCol: tt.col,
                    text: clean,
                    joinUrl: joinUrl || '',
                    ts: Date.now()
                });
                loadMsgs();
            } catch (e) {}
        }

        fab.addEventListener('click', () => {
            open = !open;
            box.style.display = open ? 'flex' : 'none';
            if (open) { loadMsgs(); pollId = setInterval(loadMsgs, 4500); }
            else if (pollId) { clearInterval(pollId); pollId = null; }
        });
        box.querySelector('#mwChatClose').addEventListener('click', () => { open = false; box.style.display = 'none'; if (pollId) { clearInterval(pollId); pollId = null; } });
        const inp = box.querySelector('#mwChatInp');
        const doSend = () => { const v = inp.value.trim(); if (!v) return; inp.value = ''; sendMsg(v, ''); };
        box.querySelector('#mwChatSend').addEventListener('click', doSend);
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') doSend(); });
        box.querySelector('#mwChatRoomBtn').addEventListener('click', () => {
            const code = prompt('Nhập mã phòng 4 số bạn muốn rủ mọi người vào (VD: 4821):');
            if (!code || !/^\d{4}$/.test(code.trim())) return;
            const mode = prompt('Chọn chế độ:\n1 = MathTato Royale (2-6P)\n2 = Đấu Trường Online (2-4P)\n3 = MathTato Co-op', '1');
            const map = { '1': ['game-royale.html', '👑 MathTato Royale 2–6P'], '2': ['game-online.html', '🏰 Đấu Trường 2–4P'], '3': ['game.html', '🥔 MathTato Co-op'] };
            const pickM = map[mode] || map['1'];
            sendMsg(`📣 Ai vào ${pickM[1]} mã phòng ${code.trim()} chiến cùng mình nào!`, `${pickM[0]}?join=${code.trim()}`);
        });
    }

    window.MWAuth = {
        get: () => user,
        getServerConfig: () => serverCfg,
        isX2Active,
        getSkinLevel,
        getSkinTier,
        getForgeInfo,
        enhanceSkin,
        TITLES,
        getUnlockedTitles,
        getActiveTitle,
        equipTitle,
        mountGlobalChat,
        loadServerConfig,
        getLevel,
        getRank,
        addRankPoints,
        addRP: addRankPoints,
        RANKS,
        getDb,
        getLeaderboard,
        login,
        register,
        logout,
        recordActivity,
        buyOrEquipSkin,
        redeemCode,
        loadCustomSkins,
        openModal,
        openLeaderboard,
        openSkins,
        openFriends,
        mountNavButton,
        onChange: fn => { listeners.add(fn); return () => listeners.delete(fn); }
    };

    // ================== LIGHTWEIGHT SYNTH BGM ENGINE (ZERO-LAG, 60FPS SAFE) ==================
    (function initBgm() {
        let ctx = null, timer = null, step = 0, mood = 'normal', playing = false;
        let on = true;
        try { const saved = localStorage.getItem('mwBgmOn'); if (saved === '0') on = false; } catch (e) {}
        const NOTES_NORMAL  = [261.6, 329.6, 392.0, 493.9, 523.3, 392.0, 329.6, 293.7, 220.0, 261.6, 329.6, 392.0, 440.0, 392.0, 329.6, 261.6];
        const NOTES_INTENSE = [293.7, 349.2, 440.0, 587.3, 523.3, 440.0, 349.2, 329.6, 261.6, 329.6, 392.0, 523.3, 493.9, 440.0, 392.0, 329.6];
        const BASS_NORMAL   = [130.8, 130.8, 110.0, 110.0, 87.3, 87.3, 98.0, 98.0];
        const BASS_INTENSE  = [146.8, 146.8, 130.8, 130.8, 116.5, 116.5, 130.8, 146.8];

        function playTone(freq, dur, type, vol) {
            if (!ctx || ctx.state !== 'running') return;
            const now = ctx.currentTime;
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = type; o.frequency.setValueAtTime(freq, now);
            g.gain.setValueAtTime(0.0001, now);
            g.gain.linearRampToValueAtTime(vol, now + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            o.connect(g); g.connect(ctx.destination);
            o.start(now); o.stop(now + dur + 0.02);
        }

        function tick() {
            if (!on || !playing || document.hidden) return;
            const arp = mood === 'intense' ? NOTES_INTENSE : NOTES_NORMAL;
            const bass = mood === 'intense' ? BASS_INTENSE : BASS_NORMAL;
            const f = arp[step % arp.length];
            playTone(f, mood === 'intense' ? 0.13 : 0.17, 'triangle', 0.022);
            if (step % 2 === 0) {
                playTone(bass[Math.floor(step / 2) % bass.length], 0.28, 'sine', 0.028);
            }
            step++;
        }

        function ensureStart() {
            if (!on) return;
            try {
                if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
                if (ctx.state === 'suspended') ctx.resume();
            } catch (e) { return; }
            playing = true;
            if (timer) clearInterval(timer);
            timer = setInterval(tick, mood === 'intense' ? 128 : 175);
        }

        function stop() {
            playing = false;
            if (timer) { clearInterval(timer); timer = null; }
        }

        function setMood(nextMood) {
            const m = nextMood === 'intense' ? 'intense' : 'normal';
            if (mood === m) return;
            mood = m;
            if (playing && on) {
                if (timer) clearInterval(timer);
                timer = setInterval(tick, mood === 'intense' ? 128 : 175);
            }
        }

        const btns = new Set();
        function syncBtns() {
            btns.forEach(b => {
                b.textContent = on ? '🎵' : '🔇';
                b.title = on ? 'Tắt nhạc nền' : 'Bật nhạc nền';
                b.style.opacity = on ? '1' : '0.6';
            });
        }

        function toggle() {
            on = !on;
            try { localStorage.setItem('mwBgmOn', on ? '1' : '0'); } catch (e) {}
            if (on) ensureStart(); else stop();
            syncBtns();
            return on;
        }

        function mountButton() {
            if (document.getElementById('mwBgmFloatBtn')) return;
            const b = document.createElement('button');
            b.id = 'mwBgmFloatBtn';
            b.type = 'button';
            const isGamePg = /game(-duel|-online|-royale)?\.html$/i.test(location.pathname || '');
            const posCss = isGamePg
                ? (window.innerWidth <= 768 ? 'top:76px;right:10px;' : 'top:60px;right:12px;')
                : 'bottom:16px;left:16px;';
            b.style.cssText = `position:fixed;${posCss}z-index:9600;width:38px;height:38px;border-radius:50%;border:1px solid rgba(0,242,255,0.45);background:rgba(6,11,26,0.88);color:#fff;font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);box-shadow:0 4px 14px rgba(0,0,0,0.45);transition:transform 0.15s;`;
            b.addEventListener('click', () => { toggle(); });
            document.body.appendChild(b);
            btns.add(b);
            syncBtns();
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden && ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
            else if (!document.hidden && on && playing && ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
        });

        window.MWBgm = { start: (m) => { if (m) mood = m; ensureStart(); }, stop, setMood, toggle, isOn: () => on, mountButton };
    })();

    // ================== IFRAME / ITCH.IO SCROLL FIX (PC + MOBILE + FULLSCREEN) ==================
    try {
        if (window.self !== window.top) {
            const p = (location.pathname || '').toLowerCase();
            const isCanvasGame = /game(-duel|-online)?\.html$/.test(p);
            if (!isCanvasGame) {
                document.documentElement.style.height = '100%';
                document.documentElement.style.overflow = 'hidden';
                document.addEventListener('DOMContentLoaded', () => {
                    document.body.style.height = '100%';
                    document.body.style.overflowY = 'auto';
                    document.body.style.overflowX = 'hidden';
                    document.body.style.webkitOverflowScrolling = 'touch';
                });
                if (document.body) {
                    document.body.style.height = '100%';
                    document.body.style.overflowY = 'auto';
                    document.body.style.overflowX = 'hidden';
                    document.body.style.webkitOverflowScrolling = 'touch';
                }
            }
        }
    } catch (e) {}
})();
