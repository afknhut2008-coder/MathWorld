/* =========================================================
   MathWorld Shared Reflex, Visual & Boss Math Quiz Engine
   (math-quiz.js v3.0 — 2026-12-01)
   - Used by ALL games: game.html (MathTato), game-duel.html (1v1),
     game-online.html (Arena 2-4P), game-royale.html (Royale 2-6P),
     and quiz-thpt.html (Ôn thi THPT)
   - Shuffle-Bag rotation + 300-question sessionStorage anti-duplicate!
   - 20+ parametric fast-reflex generators (2-5s mental solve)
   - 8 visual SVG reflex generators
   - 10 dedicated fast-reflex HARD BOSS generators (difficulty: 'boss')
   ========================================================= */
(function () {
    'use strict';

    const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const shuffle = arr => {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    };

    function gcd(a, b) {
        a = Math.abs(a); b = Math.abs(b);
        while (b) { const t = b; b = a % b; a = t; }
        return a || 1;
    }

    function fracStr(n, d) {
        if (d === 0) return '0';
        const g = gcd(n, d); n /= g; d /= g;
        if (d < 0) { n = -n; d = -d; }
        return d === 1 ? String(n) : `${n}/${d}`;
    }

    function makeNumericOpts(ans, stepList, allowNeg) {
        const s = new Set([String(ans)]);
        const steps = stepList || [-3, -2, -1, 1, 2, 3, 4, -4, 5, 10, -10];
        let guard = 0;
        while (s.size < 4 && guard++ < 50) {
            const cand = ans + pick(steps);
            if (cand !== ans && (allowNeg || ans < 0 ? true : cand >= 0)) s.add(String(cand));
        }
        let k = 1;
        while (s.size < 4) { s.add(String(ans + k)); k++; }
        const opts = shuffle([...s]);
        return { opts, ans: opts.indexOf(String(ans)) };
    }

    function makeChoiceOpts(correct, wrongs) {
        const uniqWrongs = [];
        const seen = new Set([String(correct)]);
        for (const w of shuffle(wrongs)) {
            const sw = String(w);
            if (!seen.has(sw)) { seen.add(sw); uniqWrongs.push(sw); }
            if (uniqWrongs.length === 3) break;
        }
        let pad = 1;
        while (uniqWrongs.length < 3) {
            const fallback = `${correct} (${pad++})`;
            if (!seen.has(fallback)) { seen.add(fallback); uniqWrongs.push(fallback); }
        }
        const opts = shuffle([String(correct), ...uniqWrongs]);
        return { opts, ans: opts.indexOf(String(correct)) };
    }

    // =========================================================================
    // ANTI-DUPLICATE ENGINE (300 câu gần nhất lưu sessionStorage + Shuffle Bag!)
    // =========================================================================
    const STORE_KEY = 'mw_recent_q_v3';
    const MAX_RECENT = 300;
    let recentQueue = [];
    try {
        const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || '[]');
        if (Array.isArray(saved)) recentQueue = saved.slice(-MAX_RECENT);
    } catch (e) {}
    const recentSet = new Set(recentQueue);

    function normKey(qText) {
        return String(qText || '').replace(/\s+/g, ' ').trim();
    }

    function rememberQ(qText) {
        const key = normKey(qText);
        if (!key || recentSet.has(key)) return;
        recentSet.add(key);
        recentQueue.push(key);
        if (recentQueue.length > MAX_RECENT) {
            const old = recentQueue.shift();
            recentSet.delete(old);
        }
        try { sessionStorage.setItem(STORE_KEY, JSON.stringify(recentQueue)); } catch (e) {}
    }

    function makeBag(list) {
        let bag = [];
        let lastFn = null;
        return function nextFromBag() {
            if (!bag.length) {
                bag = shuffle(list);
                if (bag.length > 1 && bag[bag.length - 1] === lastFn) {
                    const tmp = bag[0];
                    bag[0] = bag[bag.length - 1];
                    bag[bag.length - 1] = tmp;
                }
            }
            const fn = bag.pop();
            lastFn = fn;
            return fn;
        };
    }

    function generateUnique(genFn) {
        let best = null;
        for (let tries = 0; tries < 22; tries++) {
            const cand = genFn();
            if (!cand || !cand.q || !Array.isArray(cand.opts)) continue;
            best = cand;
            if (!recentSet.has(normKey(cand.q))) {
                rememberQ(cand.q);
                return cand;
            }
        }
        if (best) rememberQ(best.q);
        return best;
    }

    // =========================================================================
    // 8 VISUAL SVG FAST-REFLEX GENERATORS
    // =========================================================================
    function makeGraphSvg(fn, color) {
        let pts = '';
        for (let i = 0; i <= 44; i++) {
            const x = -3.2 + (i / 44) * 6.4;
            const y = fn(x);
            const sx = 10 + (i / 44) * 180;
            const sy = Math.max(8, Math.min(82, 45 - y * 15));
            pts += `${sx.toFixed(1)},${sy.toFixed(1)} `;
        }
        return `<svg viewBox="0 0 200 90" width="180" height="80" style="background:#020617;border-radius:10px;border:1px solid rgba(0,242,255,0.3)">
            <line x1="10" y1="45" x2="190" y2="45" stroke="#334155" stroke-width="1"/>
            <line x1="100" y1="6" x2="100" y2="84" stroke="#334155" stroke-width="1"/>
            <polyline fill="none" stroke="${color || '#00f2ff'}" stroke-width="2.8" points="${pts.trim()}"/>
        </svg>`;
    }

    function qVisualGraph() {
        const curves = [
            { name: 'y = sin(x)',   fn: x => Math.sin(x * 1.4) * 1.8, col: '#00f2ff' },
            { name: 'y = x²',       fn: x => (x * x) * 0.42 - 1.2,    col: '#ffe500' },
            { name: 'y = −x²',      fn: x => -(x * x) * 0.42 + 1.4,   col: '#ff2d78' },
            { name: 'y = |x|',      fn: x => Math.abs(x) * 0.85 - 1.2, col: '#00ff9d' },
            { name: 'y = x³',       fn: x => (x * x * x) * 0.14,      col: '#bf5fff' },
            { name: 'y = 2x',       fn: x => x * 0.75,                col: '#38bdf8' },
            { name: 'y = −2x',      fn: x => -x * 0.75,               col: '#fb923c' },
            { name: 'y = cos(x)',   fn: x => Math.cos(x * 1.4) * 1.8, col: '#22d3ee' }
        ];
        const c = pick(curves);
        const { opts, ans } = makeChoiceOpts(c.name, curves.map(x => x.name));
        return { q: '📈 Đồ thị bên dưới là hàm số nào?', svg: makeGraphSvg(c.fn, c.col), opts, ans };
    }

    function qVisualTriangle() {
        const a = ri(25, 85), b = ri(25, Math.min(85, 150 - a));
        const c = 180 - a - b;
        const svg = `<svg viewBox="0 0 180 86" width="170" height="80" style="background:#020617;border-radius:10px;border:1px solid rgba(0,255,157,0.3)">
            <polygon points="24,74 156,74 96,14" fill="rgba(0,255,157,0.12)" stroke="#00ff9d" stroke-width="2.4"/>
            <text x="42" y="68" fill="#ffe500" font-size="12" font-weight="700">${a}°</text>
            <text x="122" y="68" fill="#00f2ff" font-size="12" font-weight="700">${b}°</text>
            <text x="90" y="34" fill="#ff2d78" font-size="13" font-weight="900">?°</text>
        </svg>`;
        const { opts, ans } = makeNumericOpts(c, [-15, -10, -5, 5, 10, 15, 20]);
        return { q: `📐 Góc còn lại trong tam giác (biết ${a}° và ${b}°)?`, svg, opts: opts.map(o => o + '°'), ans };
    }

    function qVisualQuadrant() {
        const sx = pick([-1, 1]), sy = pick([-1, 1]);
        const x = sx * ri(1, 9), y = sy * ri(1, 9);
        const px = 90 + sx * 36, py = 45 - sy * 24;
        const quad = (sx > 0 && sy > 0) ? 'Góc phần tư I'
            : (sx < 0 && sy > 0) ? 'Góc phần tư II'
            : (sx < 0 && sy < 0) ? 'Góc phần tư III' : 'Góc phần tư IV';
        const svg = `<svg viewBox="0 0 180 90" width="170" height="82" style="background:#020617;border-radius:10px;border:1px solid rgba(191,95,255,0.35)">
            <line x1="12" y1="45" x2="168" y2="45" stroke="#475569" stroke-width="1.4"/>
            <line x1="90" y1="6" x2="90" y2="84" stroke="#475569" stroke-width="1.4"/>
            <circle cx="${px}" cy="${py}" r="6" fill="#ff2d78" stroke="#fff" stroke-width="1.5"/>
            <text x="${px + (sx > 0 ? 8 : -46)}" y="${py + 4}" fill="#ffe500" font-size="11" font-weight="800">M(${x};${y})</text>
        </svg>`;
        const { opts, ans } = makeChoiceOpts(quad, ['Góc phần tư I', 'Góc phần tư II', 'Góc phần tư III', 'Góc phần tư IV']);
        return { q: `🧭 Điểm M(${x}; ${y}) nằm ở góc phần tư nào?`, svg, opts, ans };
    }

    function qVisualRectArea() {
        const w = ri(4, 15), h = ri(3, 11);
        const askPerim = Math.random() < 0.5;
        const ans = askPerim ? 2 * (w + h) : w * h;
        const svg = `<svg viewBox="0 0 180 86" width="170" height="80" style="background:#020617;border-radius:10px;border:1px solid rgba(0,242,255,0.35)">
            <rect x="42" y="18" width="96" height="50" fill="rgba(0,242,255,0.14)" stroke="#00f2ff" stroke-width="2.4" rx="3"/>
            <text x="90" y="14" text-anchor="middle" fill="#ffe500" font-size="12" font-weight="800">${w} cm</text>
            <text x="148" y="47" fill="#00ff9d" font-size="12" font-weight="800">${h} cm</text>
        </svg>`;
        const { opts, ans: ansIdx } = makeNumericOpts(ans, [-6, -4, -2, 2, 4, 6, 8]);
        return {
            q: askPerim ? `📏 CHU VI hình chữ nhật (${w} × ${h} cm)?` : `📏 DIỆN TÍCH hình chữ nhật (${w} × ${h} cm)?`,
            svg, opts: opts.map(o => o + (askPerim ? ' cm' : ' cm²')), ans: ansIdx
        };
    }

    function qVisualCircle() {
        const r = ri(2, 12);
        const askDiam = Math.random() < 0.5;
        const svg = `<svg viewBox="0 0 180 86" width="170" height="80" style="background:#020617;border-radius:10px;border:1px solid rgba(255,229,0,0.35)">
            <circle cx="90" cy="43" r="30" fill="rgba(255,229,0,0.12)" stroke="#ffe500" stroke-width="2.4"/>
            <line x1="90" y1="43" x2="120" y2="43" stroke="#ff2d78" stroke-width="2.4"/>
            <circle cx="90" cy="43" r="3" fill="#fff"/>
            <text x="105" y="38" text-anchor="middle" fill="#ff6b9a" font-size="11" font-weight="800">R=${r}</text>
        </svg>`;
        if (askDiam) {
            const { opts, ans: ansIdx } = makeNumericOpts(r * 2, [-4, -2, -1, 1, 2, 4]);
            return { q: `📏 Đường tròn bán kính R = ${r}, ĐƯỜNG KÍNH = ?`, svg, opts, ans: ansIdx };
        }
        const ok = `${r * r}π`;
        const bad = [`${r * 2}π`, `${r}π`, `${r * r + r}π`, `${(r + 1) * (r + 1)}π`];
        return { q: `📏 Diện tích hình tròn bán kính R = ${r}?`, svg, ...makeChoiceOpts(ok, bad) };
    }

    function qVisualPythagoras() {
        const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]];
        const [a, b, c] = pick(triples);
        const svg = `<svg viewBox="0 0 180 86" width="170" height="80" style="background:#020617;border-radius:10px;border:1px solid rgba(191,95,255,0.4)">
            <polygon points="36,72 144,72 36,16" fill="rgba(191,95,255,0.14)" stroke="#c084fc" stroke-width="2.4"/>
            <rect x="36" y="62" width="10" height="10" fill="none" stroke="#ffe500" stroke-width="1.6"/>
            <text x="18" y="48" fill="#00f2ff" font-size="12" font-weight="800">${a}</text>
            <text x="88" y="83" fill="#00ff9d" font-size="12" font-weight="800">${b}</text>
            <text x="98" y="38" fill="#ff2d78" font-size="13" font-weight="900">c = ?</text>
        </svg>`;
        const { opts, ans: ansIdx } = makeNumericOpts(c, [-3, -2, -1, 1, 2, 3, 4]);
        return { q: `📐 Tam giác vuông cạnh ${a} và ${b}. Cạnh huyền c = ?`, svg, opts, ans: ansIdx };
    }

    function qVisualClock() {
        const h = pick([1, 2, 3, 4, 5, 6, 8, 9, 10, 11]);
        const ang = Math.min(h * 30, 360 - h * 30);
        const rad = (h * 30 - 90) * Math.PI / 180;
        const hx = 90 + Math.cos(rad) * 20, hy = 43 + Math.sin(rad) * 20;
        const svg = `<svg viewBox="0 0 180 86" width="170" height="80" style="background:#020617;border-radius:10px;border:1px solid rgba(0,242,255,0.35)">
            <circle cx="90" cy="43" r="32" fill="rgba(0,242,255,0.08)" stroke="#00f2ff" stroke-width="2.2"/>
            <line x1="90" y1="43" x2="90" y2="16" stroke="#ffe500" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="90" y1="43" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#ff2d78" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="90" cy="43" r="3" fill="#fff"/>
            <text x="140" y="22" fill="#ffe500" font-size="12" font-weight="800">${h}:00</text>
        </svg>`;
        const { opts, ans } = makeChoiceOpts(`${ang}°`, ['30°', '60°', '90°', '120°', '150°', '180°']);
        return { q: `🕒 Lúc đúng ${h}:00, góc nhỏ giữa 2 kim đồng hồ là?`, svg, opts, ans };
    }

    function qVisualFractionBar() {
        const total = pick([4, 5, 6, 8, 10]);
        const filled = ri(1, total - 1);
        const w = 140 / total;
        let rects = '';
        for (let i = 0; i < total; i++) {
            rects += `<rect x="${(20 + i * w).toFixed(1)}" y="24" width="${(w - 2).toFixed(1)}" height="36" rx="4" fill="${i < filled ? '#00ff9d' : 'rgba(255,255,255,0.08)'}" stroke="#334155" stroke-width="1.2"/>`;
        }
        const svg = `<svg viewBox="0 0 180 84" width="170" height="78" style="background:#020617;border-radius:10px;border:1px solid rgba(0,255,157,0.35)">${rects}</svg>`;
        const ok = fracStr(filled, total);
        const bad = [fracStr(total - filled, total), fracStr(Math.min(total - 1, filled + 1), total), fracStr(Math.max(1, filled - 1), total), fracStr(filled, total + 1), fracStr(filled + 1, total + 2)];
        return { q: '🧩 Phần tô màu xanh chiếm phân số nào (tối giản)?', svg, ...makeChoiceOpts(ok, bad) };
    }

    // =========================================================================
    // 18 PARAMETRIC FAST-REFLEX TEXT GENERATORS (ZERO TINY STATIC BANKS!)
    // =========================================================================
    function qQuickAddSub() {
        const mode = ri(0, 3);
        if (mode === 0) {
            const a = ri(14, 79), b = ri(12, 68);
            return { q: `⚡ Tính nhanh: ${a} + ${b} = ?`, ...makeNumericOpts(a + b, [-10, -2, -1, 1, 2, 10]) };
        }
        if (mode === 1) {
            const a = ri(45, 130), b = ri(13, a - 12);
            return { q: `⚡ Tính nhanh: ${a} − ${b} = ?`, ...makeNumericOpts(a - b, [-10, -2, -1, 1, 2, 10]) };
        }
        if (mode === 2) {
            // Mẹo cộng/trừ tròn trăm: 99 + k hoặc 100 - k
            const k = ri(14, 86);
            const sub = Math.random() < 0.5;
            return sub
                ? { q: `⚡ Phản xạ tròn trăm: 100 − ${k} = ?`, ...makeNumericOpts(100 - k, [-10, -2, -1, 1, 2, 10]) }
                : { q: `⚡ Tính mẹo: 99 + ${k} = ?`, ...makeNumericOpts(99 + k, [-10, -2, -1, 1, 2, 10]) };
        }
        // Tổng 3 số nhẩm gọn
        const a = ri(12, 48), c = 50 - a + ri(0, 1) * 50, b = ri(7, 29);
        return { q: `⚡ Nhẩm nhanh: ${a} + ${b} + ${c} = ?`, ...makeNumericOpts(a + b + c, [-10, -5, -2, 2, 5, 10]) };
    }

    function qQuickMulDiv() {
        const mode = ri(0, 3);
        if (mode === 0) {
            const a = ri(4, 16), b = ri(3, 13);
            return { q: `⚡ Nhân phản xạ: ${a} × ${b} = ?`, ...makeNumericOpts(a * b, [-a, a, -b, b, -2, 2]) };
        }
        if (mode === 1) {
            const b = ri(3, 14), ans = ri(4, 18);
            return { q: `⚡ Chia nhanh: ${b * ans} ÷ ${b} = ?`, ...makeNumericOpts(ans, [-3, -2, -1, 1, 2, 3]) };
        }
        if (mode === 2) {
            // Nhân mẹo với 5, 11, 25
            const trick = pick([5, 11, 25]);
            if (trick === 25) {
                const k = ri(3, 12) * 4;
                return { q: `⚡ Nhân mẹo: 25 × ${k} = ?`, ...makeNumericOpts(25 * k, [-50, -25, 25, 50, 100, -100]) };
            }
            if (trick === 11) {
                const k = ri(12, 45);
                return { q: `⚡ Nhân mẹo: ${k} × 11 = ?`, ...makeNumericOpts(k * 11, [-11, 11, -10, 10, -1, 1]) };
            }
            const k = ri(8, 36) * 2;
            return { q: `⚡ Nhân mẹo: ${k} × 5 = ?`, ...makeNumericOpts(k * 5, [-15, -10, -5, 5, 10, 15]) };
        }
        // Nhân chia kết hợp nhanh
        const a = ri(3, 9), b = ri(2, 8), c = ri(2, 6);
        return { q: `⚡ Thứ tự phép tính: ${a} + ${b} × ${c} = ?`, ...makeNumericOpts(a + b * c, [-6, -3, -1, 1, 3, (a + b) * c - (a + b * c)]) };
    }

    function qMentalSquareDiff() {
        const mode = ri(0, 2);
        if (mode === 0) {
            const b = ri(2, 9), d = pick([1, 2, 3, 4, 5]);
            const a = b + d;
            const ans = a * a - b * b;
            return { q: `⚡ Hằng đẳng thức nhanh: ${a}² − ${b}² = ?`, ...makeNumericOpts(ans, [-10, -4, -2, 2, 4, 10]) };
        }
        if (mode === 1) {
            const a = ri(3, 14), b = ri(2, 13);
            const sub = a > b && Math.random() < 0.4;
            return sub
                ? { q: `⚡ Phản xạ căn thức: √${a * a} − √${b * b} = ?`, ...makeNumericOpts(a - b, [-3, -2, -1, 1, 2, 3]) }
                : { q: `⚡ Phản xạ căn thức: √${a * a} + √${b * b} = ?`, ...makeNumericOpts(a + b, [-3, -2, -1, 1, 2, 3]) };
        }
        const a = ri(2, 7), b = ri(1, 5);
        return { q: `⚡ Nhẩm nhanh: (${a} + ${b})² = ?`, ...makeNumericOpts((a + b) ** 2, [-10, -4, -2, 2, 4, 10]) };
    }

    function qPowerRootLogReflex() {
        const mode = ri(0, 4);
        if (mode === 0) {
            const base = pick([2, 3, 4, 5, 6]);
            const exp = base === 2 ? ri(3, 8) : (base === 3 ? ri(2, 4) : ri(2, 3));
            const ans = Math.pow(base, exp);
            return { q: `🔥 Lũy thừa nhanh: ${base}^${exp} = ?`, ...makeNumericOpts(ans, [-8, -4, -2, 2, 4, 8]) };
        }
        if (mode === 1) {
            const n = ri(4, 19);
            return { q: `√ Căn bậc hai: √${n * n} = ?`, ...makeNumericOpts(n, [-3, -2, -1, 1, 2, 3]) };
        }
        if (mode === 2) {
            const n = ri(2, 7);
            return { q: `∛ Căn bậc ba: ∛${n * n * n} = ?`, ...makeNumericOpts(n, [-2, -1, 1, 2, 3]) };
        }
        if (mode === 3) {
            const base = pick([2, 3, 5, 10]);
            const k = base === 2 ? ri(2, 7) : (base === 3 ? ri(2, 4) : ri(2, 3));
            const sub = base === 2 ? '₂' : base === 3 ? '₃' : base === 5 ? '₅' : '₁₀';
            return { q: `📊 Logarit nhanh: log${sub}(${Math.pow(base, k)}) = ?`, ...makeNumericOpts(k, [-2, -1, 1, 2, 3]) };
        }
        const a = ri(5, 99), b = ri(2, 9);
        return { q: `⚡ Bẫy số mũ: ${a}⁰ + ${b}¹ = ?`, ...makeNumericOpts(1 + b, [-2, -1, 1, 2, 3, 5]) };
    }

    function qFindXLinear() {
        const mode = ri(0, 3);
        if (mode === 0) {
            const a = ri(2, 8), x = ri(2, 14), b = ri(1, 24);
            return { q: `🎯 Tìm x nhanh: ${a}x + ${b} = ${a * x + b}`, ...makeNumericOpts(x, [-3, -2, -1, 1, 2, 3]) };
        }
        if (mode === 1) {
            const a = ri(2, 7), x = ri(3, 15), b = ri(2, 20);
            return { q: `🎯 Tìm x nhanh: ${a}x − ${b} = ${a * x - b}`, ...makeNumericOpts(x, [-3, -2, -1, 1, 2, 3]) };
        }
        if (mode === 2) {
            const a = ri(2, 6), q = ri(3, 12), b = ri(2, 10);
            return { q: `🎯 Tìm x nhanh: x/${a} + ${b} = ${q + b}`, ...makeNumericOpts(a * q, [-a, a, -2, 2, -4, 4]) };
        }
        const x = ri(3, 15);
        return { q: `🎯 Tìm x > 0 biết: x² = ${x * x}`, ...makeNumericOpts(x, [-2, -1, 1, 2, 3]) };
    }

    function qSequenceReflex() {
        const kind = ri(0, 4);
        if (kind === 0) {
            const a = ri(2, 19), d = ri(3, 11);
            return { q: `🔢 Dãy cộng: ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, ?`, ...makeNumericOpts(a + 4 * d, [-d, d, -2, 2, -1, 1]) };
        }
        if (kind === 1) {
            const a = ri(1, 5), r = pick([2, 3]);
            return { q: `🔢 Dãy nhân: ${a}, ${a * r}, ${a * r * r}, ${a * r ** 3}, ?`, ...makeNumericOpts(a * r ** 4, [-6, -4, 4, 6, 8, -8]) };
        }
        if (kind === 2) {
            const n = ri(2, 9);
            return { q: `🔢 Dãy bình phương: ${n * n}, ${(n + 1) ** 2}, ${(n + 2) ** 2}, ${(n + 3) ** 2}, ?`, ...makeNumericOpts((n + 4) ** 2, [-7, -5, -3, 3, 5, 7]) };
        }
        if (kind === 3) {
            const a = ri(1, 6), b = ri(2, 8);
            const c = a + b, d = b + c, e = c + d;
            return { q: `🔢 Tổng 2 số trước: ${a}, ${b}, ${c}, ${d}, ?`, ...makeNumericOpts(e, [-3, -2, -1, 1, 2, 3]) };
        }
        // Dãy trừ đều
        const d = ri(4, 12), start = ri(45, 95);
        return { q: `🔢 Dãy giảm đều: ${start}, ${start - d}, ${start - 2 * d}, ${start - 3 * d}, ?`, ...makeNumericOpts(start - 4 * d, [-d, d, -2, 2, -1, 1]) };
    }

    function qCompareDynamic() {
        const mode = ri(0, 3);
        if (mode === 0) {
            const pairs = [[2, 5, 5, 2], [3, 4, 4, 3], [2, 6, 6, 2], [2, 7, 5, 3], [3, 3, 2, 5], [4, 3, 2, 5], [2, 8, 15, 2]];
            const [a, b, c, d] = pick(pairs);
            const v1 = Math.pow(a, b), v2 = Math.pow(c, d);
            const ok = v1 > v2 ? `${a}^${b} > ${c}^${d}` : v1 < v2 ? `${a}^${b} < ${c}^${d}` : `${a}^${b} = ${c}^${d}`;
            return { q: `⚖️ So sánh nhanh: ${a}^${b} và ${c}^${d}?`, ...makeChoiceOpts(ok, [`${a}^${b} > ${c}^${d}`, `${a}^${b} < ${c}^${d}`, `${a}^${b} = ${c}^${d}`, 'Không xác định']) };
        }
        if (mode === 1) {
            const k = ri(4, 13);
            const delta = pick([-4, -3, -2, 2, 3, 5, 6]);
            const n = k * k + delta;
            const ok = delta > 0 ? `√${n} > ${k}` : `√${n} < ${k}`;
            return { q: `⚖️ So sánh nhanh: √${n} và ${k}?`, ...makeChoiceOpts(ok, [`√${n} > ${k}`, `√${n} < ${k}`, `√${n} = ${k}`, `√${n} = ${k * 2}`]) };
        }
        if (mode === 2) {
            // Tìm số lớn nhất trong 4 số âm
            const nums = shuffle([-1, -2, -3, -4, -5, -7, -9, -12, -15, -20]).slice(0, 4);
            const askMax = Math.random() < 0.5;
            const target = askMax ? Math.max(...nums) : Math.min(...nums);
            return {
                q: askMax ? '⚖️ Số nào LỚN NHẤT?' : '⚖️ Số nào NHỎ NHẤT?',
                ...makeChoiceOpts(String(target), nums.map(String))
            };
        }
        // So sánh 2 phân số nhanh
        const d1 = pick([3, 4, 5, 6, 7]), n1 = ri(1, d1 - 1);
        const d2 = pick([4, 5, 6, 7, 8].filter(x => x !== d1)), n2 = ri(1, d2 - 1);
        const diff = n1 * d2 - n2 * d1;
        const ok = diff > 0 ? `${n1}/${d1} > ${n2}/${d2}` : diff < 0 ? `${n1}/${d1} < ${n2}/${d2}` : `${n1}/${d1} = ${n2}/${d2}`;
        return { q: `⚖️ So sánh phân số: ${n1}/${d1} và ${n2}/${d2}?`, ...makeChoiceOpts(ok, [`${n1}/${d1} > ${n2}/${d2}`, `${n1}/${d1} < ${n2}/${d2}`, `${n1}/${d1} = ${n2}/${d2}`, 'Cả hai > 1']) };
    }

    function qPercentDynamic() {
        const mode = ri(0, 2);
        if (mode === 0) {
            const pct = pick([10, 20, 25, 30, 50, 75]);
            const step = pct === 25 || pct === 75 ? 20 : 10;
            const base = ri(2, 16) * step;
            const ans = Math.round((pct * base) / 100);
            return { q: `💰 Tính nhanh: ${pct}% của ${base} bằng?`, ...makeNumericOpts(ans, [-15, -10, -5, 5, 10, 15]) };
        }
        if (mode === 1) {
            const price = pick([80, 100, 120, 160, 200, 240, 300, 400, 500]);
            const off = pick([10, 20, 25, 50]);
            const item = pick(['Áo', 'Giày', 'Sách', 'Balo', 'Tai nghe']);
            const ans = Math.round(price * (100 - off) / 100);
            return { q: `🏷️ ${item} ${price}k giảm ${off}% còn bao nhiêu k?`, ...makeNumericOpts(ans, [-25, -20, -10, 10, 20, 25]) };
        }
        // Đổi thời gian & vận tốc
        const sub = ri(0, 1);
        if (sub === 0) {
            const half = ri(3, 9);
            const hrs = (half / 2).toString().replace('.', ',');
            return { q: `⏰ ${hrs} giờ bằng bao nhiêu phút?`, ...makeNumericOpts(half * 30, [-30, -15, 15, 30, 45]) };
        }
        const v = pick([40, 50, 60, 80]), t = pick([1.5, 2, 2.5, 3]);
        return { q: `🚗 Đi ${v} km/h trong ${String(t).replace('.', ',')} giờ được mấy km?`, ...makeNumericOpts(Math.round(v * t), [-30, -20, -10, 10, 20, 30]) };
    }

    function qMissingOpSafe() {
        // Strictly reject any (a, b, op) where another operator yields the SAME value!
        for (let tries = 0; tries < 20; tries++) {
            const a = ri(3, 15), b = ri(2, 12);
            const cands = [
                { sym: '+', val: a + b },
                { sym: '−', val: a - b },
                { sym: '×', val: a * b }
            ];
            if (a % b === 0) cands.push({ sym: '÷', val: a / b });
            const chosen = pick(cands);
            const matches = cands.filter(c => c.val === chosen.val);
            if (matches.length === 1) {
                return {
                    q: `⚡ Điền dấu đúng: ${a} [ ? ] ${b} = ${chosen.val}`,
                    ...makeChoiceOpts(chosen.sym, ['+', '−', '×', '÷'])
                };
            }
        }
        return { q: '⚡ Điền dấu đúng: 7 [ ? ] 3 = 21', ...makeChoiceOpts('×', ['+', '−', '×', '÷']) };
    }

    function qDivisibilityPrime() {
        const mode = ri(0, 2);
        if (mode === 0) {
            const k = pick([3, 4, 5, 6, 9]);
            const ans = ri(5, 28) * k;
            const wrongs = [ans + 1, ans - 1, ans + 2, ans - 2, ans + k - 1, ans + k + 1].filter(v => v > 0 && v % k !== 0);
            return { q: `⚡ Số nào CHIA HẾT cho ${k}?`, ...makeChoiceOpts(String(ans), wrongs.map(String)) };
        }
        if (mode === 1) {
            const primes = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
            const comps = [15, 21, 27, 33, 35, 39, 45, 49, 51, 55, 57, 63, 65, 69, 75, 77, 81, 87, 91];
            const ok = pick(primes);
            return { q: '🔢 Số nào dưới đây là SỐ NGUYÊN TỐ?', ...makeChoiceOpts(String(ok), comps.map(String)) };
        }
        // Chữ số tận cùng nhanh
        const bases = [
            { q: `⚡ Chữ số tận cùng của ${ri(11, 99) * 10 + 5}^${ri(3, 9)} là?`, ok: '5', bad: ['0', '1', '3', '7'] },
            { q: `⚡ Chữ số tận cùng của ${ri(11, 99) * 10 + 6}^${ri(3, 9)} là?`, ok: '6', bad: ['2', '4', '0', '8'] },
            { q: `⚡ Chữ số tận cùng của ${ri(11, 99) * 10 + 1}^${ri(4, 9)} là?`, ok: '1', bad: ['0', '9', '3', '7'] },
            { q: `⚡ Chữ số tận cùng của 7² là?`, ok: '9', bad: ['7', '3', '1'] },
            { q: `⚡ Chữ số tận cùng của 9² là?`, ok: '1', bad: ['9', '3', '7'] },
            { q: `⚡ Chữ số tận cùng của 4³ là?`, ok: '4', bad: ['6', '2', '8'] }
        ];
        const b = pick(bases);
        return { q: b.q, ...makeChoiceOpts(b.ok, b.bad) };
    }

    function qParityAndSign() {
        const mode = ri(0, 2);
        if (mode === 0) {
            const exp = ri(2020, 2035);
            const ans = exp % 2 === 0 ? 1 : -1;
            return { q: `⚡ Phản xạ dấu: (−1)^${exp} = ?`, ...makeChoiceOpts(String(ans), ['1', '-1', '0', String(exp)]) };
        }
        if (mode === 1) {
            const a = ri(2, 5), exp = pick([2, 3]);
            const ans = Math.pow(-a, exp);
            return { q: `⚡ Phản xạ dấu: (−${a})^${exp} = ?`, ...makeNumericOpts(ans, [-ans * 2, -4, -2, 2, 4], true) };
        }
        const a = ri(-15, -3), b = ri(-12, 12);
        const ans = a + b;
        return { q: `⚡ Cộng số nguyên: (${a}) + (${b}) = ?`, ...makeNumericOpts(ans, [-4, -2, -1, 1, 2, 4], true) };
    }

    function qGeometryDynamic() {
        const mode = ri(0, 4);
        if (mode === 0) {
            const base = ri(4, 16) * 2, h = ri(3, 12);
            return { q: `📐 Diện tích tam giác đáy ${base}, cao ${h} là?`, ...makeNumericOpts((base * h) / 2, [-10, -5, -2, 2, 5, 10]) };
        }
        if (mode === 1) {
            const s = ri(4, 18);
            const askP = Math.random() < 0.5;
            return askP
                ? { q: `📐 Chu vi hình vuông cạnh ${s} là?`, ...makeNumericOpts(4 * s, [-8, -4, -2, 2, 4, 8]) }
                : { q: `📐 Diện tích hình vuông cạnh ${s} là?`, ...makeNumericOpts(s * s, [-10, -4, -2, 2, 4, 10]) };
        }
        if (mode === 2) {
            const g = ri(15, 75);
            const askBu = Math.random() < 0.5;
            return askBu
                ? { q: `📐 Góc BÙ với góc ${g}° bằng mấy độ?`, ...makeNumericOpts(180 - g, [-20, -10, -5, 5, 10, 20]) }
                : { q: `📐 Góc PHỤ với góc ${g}° bằng mấy độ?`, ...makeNumericOpts(90 - g, [-15, -10, -5, 5, 10, 15]) };
        }
        if (mode === 3) {
            const d1 = ri(3, 12) * 2, d2 = ri(3, 11);
            return { q: `📐 Diện tích hình thoi có 2 đường chéo ${d1} và ${d2}?`, ...makeNumericOpts((d1 * d2) / 2, [-8, -4, -2, 2, 4, 8]) };
        }
        const shapes = [
            { name: 'Ngũ giác', n: 5 }, { name: 'Lục giác', n: 6 },
            { name: 'Thất giác', n: 7 }, { name: 'Bát giác', n: 8 }
        ];
        const sh = pick(shapes);
        return { q: `🔷 Hình ${sh.name.toLowerCase()} đều có bao nhiêu cạnh?`, ...makeNumericOpts(sh.n, [-2, -1, 1, 2, 3]) };
    }

    function qCoordSymmetry() {
        const mode = ri(0, 2);
        const x = pick([-7, -5, -4, -3, -2, 2, 3, 4, 5, 7]);
        const y = pick([-6, -5, -3, -2, 2, 3, 5, 6]);
        if (mode === 0) {
            const axis = pick(['Ox', 'Oy', 'O']);
            const ok = axis === 'Ox' ? `(${x}; ${-y})` : axis === 'Oy' ? `(${-x}; ${y})` : `(${-x}; ${-y})`;
            return {
                q: `🧭 Điểm đối xứng của M(${x}; ${y}) qua ${axis === 'O' ? 'gốc O' : 'trục ' + axis} là?`,
                ...makeChoiceOpts(ok, [`(${x}; ${-y})`, `(${-x}; ${y})`, `(${-x}; ${-y})`, `(${y}; ${x})`])
            };
        }
        if (mode === 1) {
            const askOx = Math.random() < 0.5;
            const ans = askOx ? Math.abs(y) : Math.abs(x);
            return {
                q: `🧭 Khoảng cách từ M(${x}; ${y}) đến trục ${askOx ? 'Ox' : 'Oy'} là?`,
                ...makeNumericOpts(ans, [-2, -1, 1, 2, Math.abs(x) + Math.abs(y) - ans])
            };
        }
        const x1 = ri(-6, 6) * 2, x2 = ri(-6, 6) * 2;
        return { q: `🧭 Hoành độ trung điểm của A(${x1}; 2) và B(${x2}; 4) là?`, ...makeNumericOpts((x1 + x2) / 2, [-3, -2, -1, 1, 2, 3], true) };
    }

    function qProbQuickDynamic() {
        const mode = ri(0, 2);
        if (mode === 0) {
            const red = ri(2, 7), blue = ri(2, 8);
            const tot = red + blue;
            const ok = fracStr(red, tot);
            return {
                q: `🎲 Hộp có ${red} bi đỏ, ${blue} bi xanh. Rút 1 viên, xác suất ra bi ĐỎ?`,
                ...makeChoiceOpts(ok, [fracStr(blue, tot), fracStr(red, blue), fracStr(1, tot), fracStr(red + 1, tot + 1)])
            };
        }
        if (mode === 1) {
            const a = ri(3, 8), b = ri(2, 7);
            return { q: `👕 Có ${a} áo và ${b} quần. Chọn được bao nhiêu bộ (1 áo + 1 quần)?`, ...makeNumericOpts(a * b, [-a, a, -b, b, a + b - a * b]) };
        }
        const bank = [
            { q: '🎲 Gieo 1 xúc xắc 6 mặt, xác suất ra số CHẴN là?', ok: '1/2', bad: ['1/6', '1/3', '2/3'] },
            { q: '🎲 Gieo 1 xúc xắc 6 mặt, xác suất ra mặt > 4 là?', ok: '1/3', bad: ['1/2', '1/6', '2/3'] },
            { q: '🪙 Tung 2 đồng xu, xác suất cả 2 đều Ngửa là?', ok: '1/4', bad: ['1/2', '3/4', '1/8'] },
            { q: '🪙 Tung 3 đồng xu, có tất cả bao nhiêu kết quả?', ok: '8', bad: ['6', '9', '4'] }
        ];
        const b = pick(bank);
        return { q: b.q, ...makeChoiceOpts(b.ok, b.bad) };
    }

    function qLogicReverse() {
        const mode = ri(0, 2);
        if (mode === 0) {
            const x = ri(3, 15), a = ri(2, 6), b = ri(3, 18);
            return { q: `🧠 Tư duy ngược: Một số nhân ${a} cộng ${b} được ${x * a + b}. Số đó là?`, ...makeNumericOpts(x, [-3, -2, -1, 1, 2, 3]) };
        }
        if (mode === 1) {
            const unit = ri(3, 11), q1 = ri(2, 5), q2 = q1 + ri(2, 5);
            return { q: `🧠 Tỉ lệ nhanh: ${q1} hộp có ${q1 * unit} viên bi. ${q2} hộp có mấy viên?`, ...makeNumericOpts(q2 * unit, [-unit, unit, -4, -2, 2, 4]) };
        }
        const mid = ri(6, 25), d = ri(2, 9);
        return { q: `🧠 Trung bình cộng của ${mid - d}, ${mid} và ${mid + d} bằng?`, ...makeNumericOpts(mid, [-3, -2, -1, 1, 2, 3]) };
    }

    function qTrigQuickReflex() {
        const bank = [
            { q: '🌊 Giá trị sin(30°) = ?', ok: '1/2', bad: ['√3/2', '√2/2', '1'] },
            { q: '🌊 Giá trị cos(60°) = ?', ok: '1/2', bad: ['√3/2', '0', '1'] },
            { q: '🌊 Giá trị tan(45°) = ?', ok: '1', bad: ['0', '√3', '1/2'] },
            { q: '🌊 Giá trị sin(90°) = ?', ok: '1', bad: ['0', '-1', '1/2'] },
            { q: '🌊 Giá trị cos(0°) = ?', ok: '1', bad: ['0', '-1', '1/2'] },
            { q: '🌊 Giá trị cos(90°) = ?', ok: '0', bad: ['1', '-1', '1/2'] },
            { q: '🌊 Giá trị sin²(37°) + cos²(37°) = ?', ok: '1', bad: ['0', '2', '37'] },
            { q: '🌊 Đổi 180° sang radian là?', ok: 'π', bad: ['2π', 'π/2', 'π/4'] },
            { q: '🌊 Đổi 90° sang radian là?', ok: 'π/2', bad: ['π', 'π/4', '2π'] }
        ];
        const b = pick(bank);
        return { q: b.q, ...makeChoiceOpts(b.ok, b.bad) };
    }

    function qAlgebraQuick() {
        const mode = ri(0, 2);
        if (mode === 0) {
            const n = pick([0, 3, 4, 5]);
            const vals = { 0: 1, 3: 6, 4: 24, 5: 120 };
            return { q: `⚡ Giai thừa nhanh: ${n}! = ?`, ...makeNumericOpts(vals[n], [-6, -2, -1, 1, 2, 6, 12]) };
        }
        if (mode === 1) {
            const a = ri(2, 12), b = ri(13, 28);
            return { q: `⚡ Trị tuyệt đối: |${a} − ${b}| = ?`, ...makeNumericOpts(b - a, [-4, -2, -1, 1, 2, 4]) };
        }
        // Đạo hàm phản xạ cực nhanh
        const n = ri(2, 7);
        const askPow = Math.random() < 0.65;
        if (askPow) {
            const ok = n === 2 ? '2x' : `${n}x^${n - 1}`;
            return { q: `⚡ Đạo hàm của f(x) = x^${n} là?`, ...makeChoiceOpts(ok, [`${n}x^${n}`, `x^${n - 1}`, `${n - 1}x^${n - 1}`, `${n + 1}x^${n - 1}`]) };
        }
        const k = ri(2, 9);
        return { q: `⚡ Đạo hàm của f(x) = ${k}x + ${ri(1, 20)} là?`, ...makeNumericOpts(k, [-2, -1, 1, 2, 3]) };
    }

    function qClockTextReflex() {
        const h = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
        const ang = Math.min(h * 30, 360 - h * 30);
        return { q: `🕒 Đồng hồ chỉ đúng ${h} giờ, góc nhỏ giữa 2 kim là?`, ...makeChoiceOpts(`${ang}°`, ['30°', '60°', '90°', '120°', '150°', '180°']) };
    }

    // =========================================================================
    // 10 DEDICATED FAST-REFLEX HARD BOSS GENERATORS (difficulty: 'boss')
    // Khó hơn (kiến thức THPT / tư duy nhanh) nhưng vẫn giải trong 3–7 giây!
    // =========================================================================
    function qBossDerivPoint() {
        const mode = ri(0, 2);
        if (mode === 0) {
            const a = ri(1, 3), b = ri(-4, 4), c = ri(-5, 5), x0 = pick([-1, 0, 1, 2]);
            const ans = 3 * a * x0 * x0 + 2 * b * x0 + c;
            const bStr = b === 0 ? '' : (b > 0 ? ` + ${b}x²` : ` − ${-b}x²`);
            const cStr = c === 0 ? '' : (c > 0 ? ` + ${c}x` : ` − ${-c}x`);
            return { q: `🔥 [BOSS] Cho y = ${a === 1 ? '' : a}x³${bStr}${cStr}. Tính y'(${x0}) = ?`, ...makeNumericOpts(ans, [-4, -2, -1, 1, 2, 4], true) };
        }
        if (mode === 1) {
            const k = ri(2, 6);
            return { q: `🔥 [BOSS] Đạo hàm của y = e^(${k}x) là?`, ...makeChoiceOpts(`${k}e^(${k}x)`, [`e^(${k}x)`, `(1/${k})e^(${k}x)`, `${k}x·e^(${k}x)`]) };
        }
        const k = ri(2, 5);
        return { q: `🔥 [BOSS] Đạo hàm của y = sin(${k}x) là?`, ...makeChoiceOpts(`${k}cos(${k}x)`, [`cos(${k}x)`, `−${k}cos(${k}x)`, `−${k}sin(${k}x)`]) };
    }

    function qBossIntegralFast() {
        const mode = ri(0, 2);
        if (mode === 0) {
            // Bẫy hàm lẻ cận đối xứng -> đáp án tức thì bằng 0!
            const a = ri(2, 9), p = pick([3, 5, 7]);
            return { q: `🔥 [BOSS] Phản xạ tích phân: ∫ từ −${a} đến ${a} của x^${p} dx = ?`, ...makeNumericOpts(0, [2, 4, a, 2 * a, -2], true) };
        }
        if (mode === 1) {
            const a = ri(2, 7);
            return { q: `🔥 [BOSS] Tính nhanh tích phân: ∫₀^${a} 2x dx = ?`, ...makeNumericOpts(a * a, [-4, -2, 2, 4, a * 2 - a * a]) };
        }
        const a = ri(2, 4);
        return { q: `🔥 [BOSS] Tính nhanh tích phân: ∫₀^${a} 3x² dx = ?`, ...makeNumericOpts(a * a * a, [-6, -3, 3, 6, a * a - a * a * a]) };
    }

    function qBossVectorDotNorm() {
        const mode = ri(0, 1);
        if (mode === 0) {
            const u = [ri(-3, 4), ri(-3, 4), ri(-2, 3)];
            const v = [ri(-3, 4), ri(-3, 4), ri(-2, 3)];
            const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
            return { q: `🔥 [BOSS] Tích vô hướng u=(${u.join(';')}) · v=(${v.join(';')}) = ?`, ...makeNumericOpts(dot, [-4, -2, -1, 1, 2, 4], true) };
        }
        const quads = [[1, 2, 2, 3], [2, 3, 6, 7], [0, 3, 4, 5], [3, 4, 0, 5], [2, -1, 2, 3], [0, 6, 8, 10]];
        const [x, y, z, n] = pick(quads);
        return { q: `🔥 [BOSS] Độ dài vectơ u = (${x}; ${y}; ${z}) bằng?`, ...makeNumericOpts(n, [-2, -1, 1, 2, 3]) };
    }

    function qBossLogExpCombo() {
        const mode = ri(0, 1);
        if (mode === 0) {
            const a = ri(2, 5), b = ri(2, 4);
            return { q: `🔥 [BOSS] Nhẩm nhanh: log₂(${2 ** a}) + log₃(${3 ** b}) = ?`, ...makeNumericOpts(a + b, [-3, -2, -1, 1, 2, 3]) };
        }
        const base = pick([2, 3]);
        const k = base === 2 ? ri(3, 6) : ri(2, 4);
        const shift = ri(1, 5);
        return { q: `🔥 [BOSS] Giải nhanh: ${base}^(x − ${shift}) = ${Math.pow(base, k)} ⇒ x = ?`, ...makeNumericOpts(k + shift, [-3, -2, -1, 1, 2, 3]) };
    }

    function qBossAsymptoteExtremum() {
        const mode = ri(0, 1);
        if (mode === 0) {
            const a = pick([-3, -2, -1, 1, 2, 3]);
            const neg = Math.random() < 0.5;
            const b = neg ? -a * ri(1, 4) : a * ri(1, 4);
            const ans = neg ? 3 : 1;
            return {
                q: `🔥 [BOSS] Hàm y = ${a}x⁴ ${b > 0 ? '+ ' + b : '− ' + (-b)}x² + 7 có mấy cực trị?`,
                ...makeChoiceOpts(String(ans), ['0', '1', '2', '3'])
            };
        }
        const k = ri(2, 9), c = ri(1, 4), d = ri(1, 7), b = ri(1, 9);
        return {
            q: `🔥 [BOSS] Tiệm cận ngang của y = (${k * c}x + ${b}) / (${c}x − ${d}) là?`,
            ...makeChoiceOpts(`y = ${k}`, [`y = ${-k}`, `y = ${d}`, `x = ${k}`, `y = ${b}`])
        };
    }

    function qBossQuadVieta() {
        const x1 = ri(-5, 6), x2 = ri(-5, 6);
        const s = x1 + x2, p = x1 * x2;
        const b = -s, c = p;
        const bStr = b === 0 ? '' : (b > 0 ? ` + ${b}x` : ` − ${-b}x`);
        const cStr = c === 0 ? '' : (c > 0 ? ` + ${c}` : ` − ${-c}`);
        const askSum = Math.random() < 0.5;
        return {
            q: `🔥 [BOSS] Phương trình x²${bStr}${cStr} = 0 có ${askSum ? 'TỔNG x₁ + x₂' : 'TÍCH x₁·x₂'} bằng?`,
            ...makeNumericOpts(askSum ? s : p, [-4, -2, -1, 1, 2, 4], true)
        };
    }

    function qBossCombinatorics() {
        const mode = ri(0, 1);
        if (mode === 0) {
            const n = ri(5, 10);
            return { q: `🔥 [BOSS] Tổ hợp nhanh C(${n}, 2) = ?`, ...makeNumericOpts((n * (n - 1)) / 2, [-6, -4, -2, 2, 4, 6]) };
        }
        const n = ri(4, 8);
        return { q: `🔥 [BOSS] Chỉnh hợp nhanh A(${n}, 2) = ?`, ...makeNumericOpts(n * (n - 1), [-8, -4, -2, 2, 4, 8]) };
    }

    function qBossTrigMaxMin() {
        const a = ri(2, 7), c = ri(-4, 6);
        const askMax = Math.random() < 0.5;
        const ans = askMax ? a + c : -a + c;
        const cStr = c === 0 ? '' : (c > 0 ? ` + ${c}` : ` − ${-c}`);
        return {
            q: `🔥 [BOSS] ${askMax ? 'GTLN' : 'GTNN'} của y = ${a}sin(2x)${cStr} bằng?`,
            ...makeNumericOpts(ans, [-4, -2, -1, 1, 2, 4], true)
        };
    }

    function qBossSequenceSum() {
        const mode = ri(0, 1);
        if (mode === 0) {
            const n = pick([6, 8, 9, 10, 12, 15, 20]);
            return { q: `🔥 [BOSS] Tính nhanh tổng 1 + 2 + 3 + ... + ${n} = ?`, ...makeNumericOpts((n * (n + 1)) / 2, [-15, -10, -5, 5, 10, 15]) };
        }
        const u1 = ri(2, 9), d = ri(2, 6), n = ri(6, 11);
        return { q: `🔥 [BOSS] Cấp số cộng u₁ = ${u1}, d = ${d}. Tính u_${n} = ?`, ...makeNumericOpts(u1 + (n - 1) * d, [-d, d, -2, 2, -4, 4]) };
    }

    function qBossCondProb() {
        const pB = pick([0.4, 0.5, 0.6, 0.8]);
        const ratio = pick([0.25, 0.5, 0.75]);
        const pAB = Math.round(pB * ratio * 100) / 100;
        return {
            q: `🔥 [BOSS] Biết P(B) = ${pB} và P(A∩B) = ${pAB}. Tính P(A|B) = ?`,
            ...makeChoiceOpts(String(ratio), ['0.2', '0.25', '0.4', '0.5', '0.6', '0.75', '0.8'])
        };
    }

    // =========================================================================
    // SHUFFLE-BAG POOLS & PUBLIC GENERATE API
    // =========================================================================
    const TEXT_GENS = [
        qQuickAddSub,
        qQuickMulDiv,
        qMentalSquareDiff,
        qPowerRootLogReflex,
        qFindXLinear,
        qSequenceReflex,
        qCompareDynamic,
        qPercentDynamic,
        qMissingOpSafe,
        qDivisibilityPrime,
        qParityAndSign,
        qGeometryDynamic,
        qCoordSymmetry,
        qProbQuickDynamic,
        qLogicReverse,
        qTrigQuickReflex,
        qAlgebraQuick,
        qClockTextReflex
    ];

    const VISUAL_GENS = [
        qVisualGraph,
        qVisualTriangle,
        qVisualQuadrant,
        qVisualRectArea,
        qVisualCircle,
        qVisualPythagoras,
        qVisualClock,
        qVisualFractionBar
    ];

    const BOSS_GENS = [
        qBossDerivPoint,
        qBossIntegralFast,
        qBossVectorDotNorm,
        qBossLogExpCombo,
        qBossAsymptoteExtremum,
        qBossQuadVieta,
        qBossCombinatorics,
        qBossTrigMaxMin,
        qBossSequenceSum,
        qBossCondProb
    ];

    const nextTextGen = makeBag(TEXT_GENS);
    const nextVisualGen = makeBag(VISUAL_GENS);
    const nextBossGen = makeBag(BOSS_GENS);

    function generate(opts) {
        opts = opts || {};
        if (opts.difficulty === 'boss' || opts.difficulty === 'hard') {
            const res = generateUnique(() => nextBossGen()());
            const ansIdx = typeof res.ans === 'number' ? res.ans : 0;
            return { q: res.q, svg: res.svg || '', opts: res.opts, ansIdx, ans: res.opts[ansIdx], isBoss: true };
        }
        const allowVisual = opts.visual !== false;
        const res = generateUnique(() => (allowVisual && Math.random() < 0.28) ? nextVisualGen()() : nextTextGen()());
        const ansIdx = typeof res.ans === 'number' ? res.ans : 0;
        return {
            q: res.q,
            svg: res.svg || '',
            opts: res.opts,
            ansIdx,
            ans: res.opts[ansIdx]
        };
    }

    const GEO_GENS = [
        qVisualTriangle,
        qVisualRectArea,
        qVisualCircle,
        qVisualPythagoras,
        qVisualQuadrant,
        qVisualClock,
        qGeometryDynamic,
        qCoordSymmetry
    ];
    const nextGeoGen = makeBag(GEO_GENS);

    function generateGeometry() {
        const res = generateUnique(() => nextGeoGen()());
        const ansIdx = typeof res.ans === 'number' ? res.ans : 0;
        return { q: res.q, svg: res.svg || '', opts: res.opts, ansIdx, ans: res.opts[ansIdx] };
    }

    // =========================================================================
    // FULL THPT NATIONAL EXAM GENERATOR (7 CHUYÊN ĐỀ + LỜI GIẢI CHI TIẾT)
    // =========================================================================
    const THPT_TOPICS = [
        { id: 'hamso',    ico: '📈', name: 'Hàm số & Đạo hàm',        desc: 'Đơn điệu, cực trị, tiệm cận, GTLN–GTNN' },
        { id: 'mulog',    ico: '⚡', name: 'Mũ & Logarit',            desc: 'Biến đổi, phương trình & bất phương trình' },
        { id: 'tichphan', ico: '∫',  name: 'Nguyên hàm & Tích phân',  desc: 'Tích phân xác định, diện tích & thể tích' },
        { id: 'oxyz',     ico: '🧭', name: 'Hình học Không gian & Oxyz', desc: 'Vectơ, mặt phẳng, đường thẳng, mặt cầu, thể tích' },
        { id: 'xacsuat',  ico: '🎲', name: 'Tổ hợp & Xác suất',       desc: 'Quy tắc đếm, tổ hợp, xác suất cổ điển & Bayes' },
        { id: 'capso',    ico: '📊', name: 'Cấp số & Thống kê',       desc: 'Cấp số cộng, cấp số nhân, trung bình & trung vị' },
        { id: 'luonggiac',ico: '🌊', name: 'Lượng giác & PT Lượng giác', desc: 'Giá trị đặc biệt, công thức nhân đôi, nghiệm PT' }
    ];

    function thptHamSo() {
        const t = ri(0, 4);
        if (t === 0) {
            const a = ri(1, 3), b = ri(-5, 5), c = ri(-6, 6), x0 = ri(-2, 3);
            const ans = 3 * a * x0 * x0 + 2 * b * x0 + c;
            const bStr = b >= 0 ? `+ ${b}x²` : `− ${-b}x²`;
            const cStr = c >= 0 ? `+ ${c}x` : `− ${-c}x`;
            return {
                level: 'Nhận biết',
                q: `Cho hàm số y = ${a === 1 ? '' : a}x³ ${bStr} ${cStr} + 5. Giá trị đạo hàm y'(${x0}) bằng:`,
                ...makeNumericOpts(ans, [-6, -4, -2, -1, 1, 2, 4, 6], true),
                exp: `Ta có y' = ${3 * a}x² ${2 * b >= 0 ? '+ ' + (2 * b) : '− ' + (-2 * b)}x ${c >= 0 ? '+ ' + c : '− ' + (-c)}. Thay x = ${x0} ta được y'(${x0}) = ${ans}.`
            };
        }
        if (t === 1) {
            const x1 = ri(-3, 2), x2 = x1 + ri(2, 4);
            const askMax = Math.random() < 0.5;
            const ans = askMax ? x1 : x2;
            return {
                level: 'Thông hiểu',
                q: `Cho hàm số y = f(x) có đạo hàm f'(x) = (x ${x1 >= 0 ? '− ' + x1 : '+ ' + (-x1)})(x ${x2 >= 0 ? '− ' + x2 : '+ ' + (-x2)}). Hàm số đạt ${askMax ? 'CỰC ĐẠI' : 'CỰC TIỂU'} tại điểm nào?`,
                ...makeNumericOpts(ans, [-3, -2, -1, 1, 2, 3, x2 - x1], true),
                exp: `f'(x) = 0 ⇔ x = ${x1} hoặc x = ${x2} (với ${x1} < ${x2}). Hệ số bậc cao dương nên f'(x) đổi dấu (+ → −) tại x = ${x1} (Cực đại) và (− → +) tại x = ${x2} (Cực tiểu).`
            };
        }
        if (t === 2) {
            const a = ri(2, 8), c = ri(1, 3), d = ri(1, 9), b = ri(1, 7);
            const askH = Math.random() < 0.5;
            if (askH) {
                return {
                    level: 'Nhận biết',
                    q: `Đường tiệm cận ngang của đồ thị hàm số y = (${a * c}x + ${b}) / (${c}x − ${d}) có phương trình là:`,
                    ...makeChoiceOpts(`y = ${a}`, [`y = ${-a}`, `y = ${d}`, `y = ${b}`, `x = ${a}`, `y = ${a + 1}`]),
                    exp: `Giới hạn khi x → ±∞ là y = (${a * c}) / ${c} = ${a}. Vậy tiệm cận ngang là y = ${a}.`
                };
            }
            return {
                level: 'Nhận biết',
                q: `Đường tiệm cận đứng của đồ thị hàm số y = (${a}x + ${b}) / (x − ${d}) là:`,
                ...makeChoiceOpts(`x = ${d}`, [`x = ${-d}`, `y = ${a}`, `x = ${a}`, `y = ${d}`]),
                exp: `Nghiệm của mẫu x − ${d} = 0 là x = ${d} (không phải nghiệm tử). Vậy tiệm cận đứng là x = ${d}.`
            };
        }
        if (t === 3) {
            const xv = ri(1, 4), c = ri(-4, 6);
            const minVal = c - xv * xv;
            const lo = xv - 2, hi = xv + 2;
            const maxVal = (hi - xv) * (hi - xv) + minVal;
            const askMin = Math.random() < 0.5;
            const ans = askMin ? minVal : maxVal;
            return {
                level: 'Thông hiểu',
                q: `Tìm giá trị ${askMin ? 'NHỎ NHẤT' : 'LỚN NHẤT'} của hàm số y = x² − ${2 * xv}x ${c >= 0 ? '+ ' + c : '− ' + (-c)} trên đoạn [${lo}; ${hi}]:`,
                ...makeNumericOpts(ans, [-4, -2, -1, 1, 2, 4, 6], true),
                exp: `Ta có y' = 2x − ${2 * xv} = 0 ⇔ x = ${xv} ∈ [${lo}; ${hi}]. Tính y(${lo}) = ${maxVal}, y(${xv}) = ${minVal}, y(${hi}) = ${maxVal} ⇒ ${askMin ? 'GTNN' : 'GTLN'} = ${ans}.`
            };
        }
        const a = pick([-2, -1, 1, 2]);
        const sameSign = Math.random() < 0.5;
        const b = sameSign ? a * ri(1, 4) : -a * ri(1, 4);
        const ans = sameSign ? 1 : 3;
        return {
            level: 'Nhận biết',
            q: `Hàm số y = ${a}x⁴ ${b >= 0 ? '+ ' + b : '− ' + (-b)}x² + ${ri(1, 9)} có bao nhiêu điểm cực trị?`,
            ...makeChoiceOpts(String(ans), ['0', '1', '2', '3', '4']),
            exp: `Với hàm trùng phương y = ax⁴ + bx² + c: tích a·b = ${a * b} ${a * b < 0 ? '< 0 nên có 3 điểm cực trị' : '> 0 nên chỉ có 1 điểm cực trị'}.`
        };
    }

    function thptMuLog() {
        const t = ri(0, 4);
        if (t === 0) {
            const base = pick([2, 3, 5]);
            const k = base === 2 ? ri(2, 6) : (base === 3 ? ri(2, 4) : ri(2, 3));
            const b = ri(1, 5);
            const ans = k + b;
            return {
                level: 'Nhận biết',
                q: `Nghiệm của phương trình ${base}^(x − ${b}) = ${Math.pow(base, k)} là:`,
                ...makeNumericOpts(ans, [-3, -2, -1, 1, 2, 3]),
                exp: `Ta có ${Math.pow(base, k)} = ${base}^${k} ⇒ x − ${b} = ${k} ⇒ x = ${ans}.`
            };
        }
        if (t === 1) {
            const base = pick([2, 3, 4]);
            const k = ri(2, 4), b = ri(1, 6);
            const ans = Math.pow(base, k) + b;
            return {
                level: 'Nhận biết',
                q: `Nghiệm của phương trình log_${base}(x − ${b}) = ${k} là:`,
                ...makeNumericOpts(ans, [-6, -4, -2, 2, 4, 6]),
                exp: `Điều kiện x > ${b}. Phương trình ⇔ x − ${b} = ${base}^${k} = ${Math.pow(base, k)} ⇒ x = ${ans}.`
            };
        }
        if (t === 2) {
            const m = ri(2, 5), n = ri(2, 4), p = ri(2, 5);
            const ans = m + n * p;
            return {
                level: 'Thông hiểu',
                q: `Cho a, b > 0, a ≠ 1 thỏa mãn log_a(b) = ${p}. Giá trị của P = log_a(a^${m} · b^${n}) bằng:`,
                ...makeNumericOpts(ans, [-4, -2, -1, 1, 2, 4]),
                exp: `P = log_a(a^${m}) + log_a(b^${n}) = ${m} + ${n}·log_a(b) = ${m} + ${n}·${p} = ${ans}.`
            };
        }
        if (t === 3) {
            const a = ri(-6, 8);
            const corr = `(${a}; +∞)`;
            return {
                level: 'Nhận biết',
                q: `Tập xác định của hàm số y = log₂(x ${a >= 0 ? '− ' + a : '+ ' + (-a)}) là:`,
                ...makeChoiceOpts(corr, [`[${a}; +∞)`, `(−∞; ${a})`, `(${-a}; +∞)`, `ℝ \\ {${a}}`]),
                exp: `Hàm logarit xác định khi x ${a >= 0 ? '− ' + a : '+ ' + (-a)} > 0 ⇔ x > ${a} ⇒ D = (${a}; +∞).`
            };
        }
        const a = pick([2, 3, 5, 7]);
        return {
            level: 'Nhận biết',
            q: `Đạo hàm của hàm số y = ${a}^x là:`,
            ...makeChoiceOpts(`${a}^x · ln${a}`, [`${a}^x / ln${a}`, `x · ${a}^(x−1)`, `${a}^x`, `${a} · ln(x)`]),
            exp: `Áp dụng công thức (a^x)' = a^x · ln(a) ⇒ (${a}^x)' = ${a}^x · ln${a}.`
        };
    }

    function thptTichPhan() {
        const t = ri(0, 4);
        if (t === 0) {
            const a = ri(1, 3), b = a + ri(2, 4), k = pick([2, 4, 6]);
            const ans = (k / 2) * (b * b - a * a);
            return {
                level: 'Nhận biết',
                q: `Giá trị của tích phân I = ∫_${a}^${b} ${k}x dx bằng:`,
                ...makeNumericOpts(ans, [-8, -4, -2, 2, 4, 8]),
                exp: `Nguyên hàm của ${k}x là ${k / 2}x². Suy ra I = ${k / 2}·(${b}² − ${a}²) = ${ans}.`
            };
        }
        if (t === 1) {
            const i1 = ri(2, 9), i2 = ri(-5, 8), m = ri(2, 4), n = ri(1, 3);
            const ans = m * i1 - n * i2;
            return {
                level: 'Thông hiểu',
                q: `Biết ∫₁⁵ f(x)dx = ${i1} và ∫₁⁵ g(x)dx = ${i2}. Tính I = ∫₁⁵ [${m}f(x) − ${n === 1 ? '' : n}g(x)] dx:`,
                ...makeNumericOpts(ans, [-6, -4, -2, 2, 4, 6], true),
                exp: `I = ${m}∫₁⁵ f(x)dx − ${n}∫₁⁵ g(x)dx = ${m}·(${i1}) − ${n}·(${i2}) = ${ans}.`
            };
        }
        if (t === 2) {
            const i1 = ri(3, 12), i2 = ri(-4, 9);
            const ans = i1 + i2;
            return {
                level: 'Nhận biết',
                q: `Biết ∫₀² f(x)dx = ${i1} và ∫₂⁶ f(x)dx = ${i2}. Giá trị của ∫₀⁶ f(x)dx bằng:`,
                ...makeNumericOpts(ans, [-5, -3, -1, 1, 3, 5], true),
                exp: `Theo tính chất nối cận: ∫₀⁶ f(x)dx = ${i1} + (${i2}) = ${ans}.`
            };
        }
        if (t === 3) {
            const a = ri(2, 5);
            const ans = a * a * a;
            return {
                level: 'Thông hiểu',
                q: `Diện tích hình phẳng giới hạn bởi đồ thị y = 3x², trục hoành và hai đường thẳng x = 0, x = ${a} là:`,
                ...makeNumericOpts(ans, [-12, -6, -3, 3, 6, 12]),
                exp: `S = ∫₀^${a} |3x²| dx = [x³]₀^${a} = ${a}³ = ${ans}.`
            };
        }
        const bank = [
            { q: 'Họ nguyên hàm của hàm số f(x) = cos(x) là:', c: 'sin(x) + C', w: ['−sin(x) + C', 'cos(x) + C', '−cos(x) + C', 'tan(x) + C'], e: 'Vì (sin x)\' = cos x nên ∫cos(x)dx = sin(x) + C.' },
            { q: 'Họ nguyên hàm của hàm số f(x) = sin(x) là:', c: '−cos(x) + C', w: ['cos(x) + C', 'sin(x) + C', '−sin(x) + C', 'cot(x) + C'], e: 'Vì (−cos x)\' = sin x nên ∫sin(x)dx = −cos(x) + C.' },
            { q: 'Họ nguyên hàm của hàm số f(x) = e^(2x) là:', c: '(1/2)e^(2x) + C', w: ['2e^(2x) + C', 'e^(2x) + C', 'e^(2x+1) + C', '2e^x + C'], e: 'Áp dụng ∫e^(ax)dx = (1/a)e^(ax) + C với a = 2.' },
            { q: 'Họ nguyên hàm của hàm số f(x) = 1/x (x ≠ 0) là:', c: 'ln|x| + C', w: ['−1/x² + C', '1/x² + C', 'e^x + C', 'log(x) + C'], e: 'Theo bảng nguyên hàm cơ bản: ∫(1/x)dx = ln|x| + C.' }
        ];
        const b = pick(bank);
        return { level: 'Nhận biết', q: b.q, ...makeChoiceOpts(b.c, b.w), exp: b.e };
    }

    function thptOxyz() {
        const t = ri(0, 4);
        if (t === 0) {
            const a = ri(1, 6), b = ri(-5, 5) || 2, c = ri(-5, 5) || -3, d = ri(-9, 9);
            const corr = `(${a}; ${b}; ${c})`;
            return {
                level: 'Nhận biết',
                q: `Trong không gian Oxyz, một vectơ pháp tuyến của mặt phẳng (P): ${a}x ${b >= 0 ? '+ ' + b : '− ' + (-b)}y ${c >= 0 ? '+ ' + c : '− ' + (-c)}z ${d >= 0 ? '+ ' + d : '− ' + (-d)} = 0 là:`,
                ...makeChoiceOpts(corr, [`(${a}; ${-b}; ${c})`, `(${b}; ${a}; ${c})`, `(${a}; ${b}; ${d})`, `(${-a}; ${b}; ${c})`]),
                exp: `Mặt phẳng Ax + By + Cz + D = 0 có vectơ pháp tuyến n = (A; B; C) = (${a}; ${b}; ${c}).`
            };
        }
        if (t === 1) {
            const x0 = ri(-4, 5), y0 = ri(-4, 5), z0 = ri(-4, 5), R = ri(2, 7);
            const askR = Math.random() < 0.5;
            const eq = `(x ${x0 >= 0 ? '− ' + x0 : '+ ' + (-x0)})² + (y ${y0 >= 0 ? '− ' + y0 : '+ ' + (-y0)})² + (z ${z0 >= 0 ? '− ' + z0 : '+ ' + (-z0)})² = ${R * R}`;
            if (askR) {
                return {
                    level: 'Nhận biết',
                    q: `Trong không gian Oxyz, bán kính R của mặt cầu (S): ${eq} bằng:`,
                    ...makeNumericOpts(R, [-2, -1, 1, 2, R * R - R]),
                    exp: `Phương trình mặt cầu có vế phải là R² = ${R * R} ⇒ R = ${R}.`
                };
            }
            return {
                level: 'Nhận biết',
                q: `Trong không gian Oxyz, tọa độ tâm I của mặt cầu (S): ${eq} là:`,
                ...makeChoiceOpts(`(${x0}; ${y0}; ${z0})`, [`(${-x0}; ${-y0}; ${-z0})`, `(${x0}; ${-y0}; ${z0})`, `(${-x0}; ${y0}; ${z0})`, `(${x0}; ${y0}; ${-z0})`]),
                exp: `Từ dạng (x − a)² + (y − b)² + (z − c)² = R² suy ra tâm I = (${x0}; ${y0}; ${z0}).`
            };
        }
        if (t === 2) {
            const B = ri(4, 15) * 3, h = ri(3, 10);
            const isChop = Math.random() < 0.6;
            const ans = isChop ? (B * h) / 3 : B * h;
            return {
                level: 'Nhận biết',
                q: isChop
                    ? `Thể tích khối chóp có diện tích đáy B = ${B} và chiều cao h = ${h} bằng:`
                    : `Thể tích khối lăng trụ có diện tích đáy B = ${B} và chiều cao h = ${h} bằng:`,
                ...makeNumericOpts(ans, [-12, -6, -3, 3, 6, 12]),
                exp: isChop ? `V = (1/3)·B·h = (1/3)·${B}·${h} = ${ans}.` : `V = B·h = ${B}·${h} = ${ans}.`
            };
        }
        if (t === 3) {
            const r = ri(2, 6), h = ri(3, 9);
            const isNon = Math.random() < 0.5;
            const coef = r * r * h;
            const ansStr = isNon ? `${fracStr(coef, 3)}π` : `${coef}π`;
            return {
                level: 'Thông hiểu',
                q: isNon
                    ? `Thể tích khối nón có bán kính đáy r = ${r} và chiều cao h = ${h} bằng:`
                    : `Thể tích khối trụ có bán kính đáy r = ${r} và chiều cao h = ${h} bằng:`,
                ...makeChoiceOpts(ansStr, [`${r * h}π`, `${2 * r * h}π`, `${coef + 3}π`, `${Math.max(2, coef - 4)}π`]),
                exp: isNon ? `V_nón = (1/3)πr²h = ${ansStr}.` : `V_trụ = πr²h = ${ansStr}.`
            };
        }
        const triples = [[1, 2, 2, 3], [2, 3, 6, 7], [0, 3, 4, 5]];
        const [a, b, c, norm] = pick(triples);
        const k = ri(1, 5);
        const d = norm * k;
        return {
            level: 'Thông hiểu',
            q: `Khoảng cách từ gốc tọa độ O(0;0;0) đến mặt phẳng (P): ${a}x + ${b}y + ${c}z − ${d} = 0 bằng:`,
            ...makeNumericOpts(k, [-2, -1, 1, 2, 3, d - k]),
            exp: `d(O,(P)) = |−${d}| / √(${a}² + ${b}² + ${c}²) = ${d} / ${norm} = ${k}.`
        };
    }

    function thptXacSuat() {
        const t = ri(0, 3);
        if (t === 0) {
            const n = ri(5, 10), k = pick([2, 3]);
            const ans = k === 2 ? (n * (n - 1)) / 2 : (n * (n - 1) * (n - 2)) / 6;
            return {
                level: 'Nhận biết',
                q: `Từ một tổ gồm ${n} học sinh, số cách chọn ra một nhóm gồm ${k} học sinh đi trực nhật là:`,
                ...makeNumericOpts(ans, [-10, -5, -2, 2, 5, 10]),
                exp: `Chọn ${k} học sinh không phân biệt thứ tự là tổ hợp C(${n}, ${k}) = ${ans}.`
            };
        }
        if (t === 1) {
            const red = ri(3, 8), blue = ri(4, 9);
            const tot = red + blue;
            const corr = fracStr(red, tot);
            return {
                level: 'Nhận biết',
                q: `Một hộp có ${red} bi đỏ và ${blue} bi xanh. Lấy ngẫu nhiên 1 viên bi. Xác suất lấy được bi đỏ là:`,
                ...makeChoiceOpts(corr, [fracStr(blue, tot), fracStr(red, blue), fracStr(1, tot), fracStr(red + 1, tot)]),
                exp: `Tổng số bi là ${tot}. Xác suất P = ${red}/${tot} = ${corr}.`
            };
        }
        if (t === 2) {
            const pB = pick([0.4, 0.5, 0.6, 0.8]);
            const pAB = Math.round(pB * pick([0.25, 0.5, 0.75]) * 100) / 100;
            const ans = Math.round((pAB / pB) * 100) / 100;
            return {
                level: 'Thông hiểu',
                q: `Cho hai biến cố A, B thỏa mãn P(B) = ${pB} và P(A∩B) = ${pAB}. Xác suất có điều kiện P(A|B) bằng:`,
                ...makeChoiceOpts(String(ans), ['0.2', '0.35', '0.6', '0.85', String(Math.round(pB * pAB * 100) / 100)]),
                exp: `P(A|B) = P(A∩B) / P(B) = ${pAB} / ${pB} = ${ans}.`
            };
        }
        const bank = [
            { q: 'Gieo một con xúc xắc cân đối đồng chất 1 lần. Xác suất để xuất hiện mặt có số chấm CHẴN là:', c: '1/2', w: ['1/3', '1/6', '2/3', '5/6'], e: 'Các mặt chẵn {2, 4, 6} ⇒ P = 3/6 = 1/2.' },
            { q: 'Gieo một con xúc xắc cân đối đồng chất 1 lần. Xác suất để xuất hiện mặt có số chấm LỚN HƠN 4 là:', c: '1/3', w: ['1/2', '1/6', '2/3', '1/4'], e: 'Số chấm > 4 gồm {5, 6} ⇒ P = 2/6 = 1/3.' },
            { q: 'Gieo một con xúc xắc cân đối 1 lần. Xác suất xuất hiện số chấm là SỐ NGUYÊN TỐ là:', c: '1/2', w: ['1/3', '2/3', '1/6', '5/6'], e: 'Các số nguyên tố {2, 3, 5} ⇒ P = 3/6 = 1/2.' }
        ];
        const b = pick(bank);
        return { level: 'Nhận biết', q: b.q, ...makeChoiceOpts(b.c, b.w), exp: b.e };
    }

    function thptCapSo() {
        const t = ri(0, 2);
        if (t === 0) {
            const u1 = ri(2, 10), d = ri(2, 6), n = ri(5, 10);
            const ans = u1 + (n - 1) * d;
            return {
                level: 'Nhận biết',
                q: `Cho cấp số cộng (u_n) có u₁ = ${u1} và công sai d = ${d}. Giá trị của u_${n} là:`,
                ...makeNumericOpts(ans, [-d, d, -2, 2, -4, 4]),
                exp: `u_${n} = u₁ + (${n} − 1)·d = ${u1} + ${n - 1}·${d} = ${ans}.`
            };
        }
        if (t === 1) {
            const u1 = ri(1, 5), q = pick([2, 3]), n = q === 2 ? ri(4, 6) : ri(3, 5);
            const ans = u1 * Math.pow(q, n - 1);
            return {
                level: 'Nhận biết',
                q: `Cho cấp số nhân (u_n) có u₁ = ${u1} và công bội q = ${q}. Số hạng u_${n} bằng:`,
                ...makeNumericOpts(ans, [-8, -4, -2, 2, 4, 8, 16]),
                exp: `u_${n} = u₁ · q^(${n}−1) = ${u1} · ${q}^${n - 1} = ${ans}.`
            };
        }
        const a = ri(4, 9), b = a + 2, c = a + 4, d = a + 6, e = a + 8;
        return {
            level: 'Nhận biết',
            q: `Cho mẫu số liệu điểm thi: ${a}; ${b}; ${c}; ${d}; ${e}. Số trung bình cộng của mẫu số liệu trên là:`,
            ...makeNumericOpts(c, [-3, -2, -1, 1, 2, 3]),
            exp: `Trung bình cộng = (${a}+${b}+${c}+${d}+${e}) / 5 = ${c}.`
        };
    }

    function thptLuongGiac() {
        const bank = [
            { q: 'Giá trị của sin(π/6) bằng:', c: '1/2', w: ['√3/2', '√2/2', '0', '1'], e: 'π/6 = 30°, sin(30°) = 1/2.' },
            { q: 'Giá trị của cos(π/3) bằng:', c: '1/2', w: ['√3/2', '√2/2', '−1/2', '0'], e: 'π/3 = 60°, cos(60°) = 1/2.' },
            { q: 'Giá trị của tan(π/4) bằng:', c: '1', w: ['0', '√3', '1/√3', '−1'], e: 'π/4 = 45°, tan(45°) = 1.' },
            { q: 'Công thức nhân đôi sin(2x) bằng:', c: '2sin(x)cos(x)', w: ['cos²x − sin²x', '2cos²x − 1', 'sin²x + cos²x', 'sin(x)cos(x)'], e: 'sin(2x) = 2sin(x)cos(x).' },
            { q: 'Tập nghiệm của phương trình sin(x) = 0 là:', c: 'x = kπ (k ∈ ℤ)', w: ['x = k2π (k ∈ ℤ)', 'x = π/2 + kπ (k ∈ ℤ)', 'x = π/2 + k2π (k ∈ ℤ)', 'x = π + k2π (k ∈ ℤ)'], e: 'sin(x) = 0 ⇔ x = kπ (k ∈ ℤ).' },
            { q: 'Tập nghiệm của phương trình cos(x) = 1 là:', c: 'x = k2π (k ∈ ℤ)', w: ['x = kπ (k ∈ ℤ)', 'x = π + k2π (k ∈ ℤ)', 'x = π/2 + kπ (k ∈ ℤ)', 'x = −π/2 + k2π (k ∈ ℤ)'], e: 'cos(x) = 1 ⇔ x = k2π.' },
            { q: 'Giá trị lớn nhất của hàm số y = 3sin(x) + 2 là:', c: '5', w: ['3', '2', '1', '−1'], e: 'Do −1 ≤ sin(x) ≤ 1 nên GTLN là 3 + 2 = 5.' },
            { q: 'Chu kì tuần hoàn cơ bản của hàm số y = sin(2x) là:', c: 'π', w: ['2π', 'π/2', '4π', 'π/4'], e: 'Chu kì T = 2π/|2| = π.' }
        ];
        const b = pick(bank);
        return { level: 'Nhận biết', q: b.q, ...makeChoiceOpts(b.c, b.w), exp: b.e };
    }

    const THPT_GEN_MAP = {
        hamso: thptHamSo,
        mulog: thptMuLog,
        tichphan: thptTichPhan,
        oxyz: thptOxyz,
        xacsuat: thptXacSuat,
        capso: thptCapSo,
        luonggiac: thptLuongGiac
    };

    function generateTHPT(topicId) {
        const keys = Object.keys(THPT_GEN_MAP);
        const res = generateUnique(() => {
            const tid = (topicId && THPT_GEN_MAP[topicId]) ? topicId : pick(keys);
            const item = THPT_GEN_MAP[tid]();
            item.topic = tid;
            return item;
        });
        const ansIdx = typeof res.ans === 'number' ? res.ans : 0;
        return {
            q: res.q,
            opts: res.opts,
            ansIdx,
            ans: res.opts[ansIdx],
            exp: res.exp || '',
            level: res.level || 'Thông hiểu',
            topic: res.topic || topicId || 'mixed'
        };
    }

    window.MWQuiz = { generate, generateGeometry, generateTHPT, THPT_TOPICS };
})();
