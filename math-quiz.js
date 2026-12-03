/* =========================================================
   MathWorld Shared Reflex & Visual Math Quiz Engine
   (math-quiz.js)
   - Used by ALL games: game.html (MathTato), game-duel.html (1v1),
     and game-online.html (Arena 2-4P)
   - 16 diverse fast-reflex & visual SVG question types!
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

    function makeNumericOpts(ans, stepList) {
        const s = new Set([String(ans)]);
        const steps = stepList || [-3, -2, -1, 1, 2, 3, 4, -4, 5, 10, -10];
        let guard = 0;
        while (s.size < 4 && guard++ < 40) {
            const cand = ans + pick(steps);
            if (cand !== ans && (ans >= 0 ? cand >= 0 : true)) s.add(String(cand));
        }
        while (s.size < 4) s.add(String(ans + s.size + 1));
        const opts = shuffle([...s]);
        return { opts, ans: opts.indexOf(String(ans)) };
    }

    function makeChoiceOpts(correct, wrongs) {
        const pool = shuffle(wrongs.filter(w => w !== correct)).slice(0, 3);
        const opts = shuffle([correct, ...pool]);
        return { opts, ans: opts.indexOf(correct) };
    }

    // ---------- VISUAL SVG GENERATORS ----------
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
            { name: 'y = 2x',       fn: x => x * 0.75,                col: '#38bdf8' }
        ];
        const c = pick(curves);
        const { opts, ans } = makeChoiceOpts(c.name, curves.map(x => x.name));
        return { q: '📈 Quỹ đạo đồ thị bên dưới là hàm số nào?', svg: makeGraphSvg(c.fn, c.col), opts, ans };
    }

    function qVisualTriangle() {
        const a = ri(25, 80), b = ri(25, Math.min(85, 150 - a));
        const c = 180 - a - b;
        const svg = `<svg viewBox="0 0 180 86" width="170" height="80" style="background:#020617;border-radius:10px;border:1px solid rgba(0,255,157,0.3)">
            <polygon points="24,74 156,74 96,14" fill="rgba(0,255,157,0.12)" stroke="#00ff9d" stroke-width="2.4"/>
            <text x="42" y="68" fill="#ffe500" font-size="12" font-weight="700">${a}°</text>
            <text x="122" y="68" fill="#00f2ff" font-size="12" font-weight="700">${b}°</text>
            <text x="90" y="34" fill="#ff2d78" font-size="13" font-weight="900">?°</text>
        </svg>`;
        const { opts, ans } = makeNumericOpts(c, [-15, -10, -5, 5, 10, 15, 20]);
        return { q: `📐 Tìm góc còn lại trong tam giác (biết ${a}° và ${b}°):`, svg, opts: opts.map(o => o + '°'), ans };
    }

    function qVisualQuadrant() {
        const sx = pick([-1, 1]), sy = pick([-1, 1]);
        const x = sx * ri(1, 7), y = sy * ri(1, 7);
        const px = 90 + sx * 36, py = 45 - sy * 24;
        const quad = (sx > 0 && sy > 0) ? 'Góc phần tư I'
            : (sx < 0 && sy > 0) ? 'Góc phần tư II'
            : (sx < 0 && sy < 0) ? 'Góc phần tư III' : 'Góc phần tư IV';
        const svg = `<svg viewBox="0 0 180 90" width="170" height="82" style="background:#020617;border-radius:10px;border:1px solid rgba(191,95,255,0.35)">
            <line x1="12" y1="45" x2="168" y2="45" stroke="#475569" stroke-width="1.4"/>
            <line x1="90" y1="6" x2="90" y2="84" stroke="#475569" stroke-width="1.4"/>
            <circle cx="${px}" cy="${py}" r="6" fill="#ff2d78" stroke="#fff" stroke-width="1.5"/>
            <text x="${px + 8}" y="${py + 4}" fill="#ffe500" font-size="11" font-weight="800">M(${x};${y})</text>
        </svg>`;
        const { opts, ans } = makeChoiceOpts(quad, ['Góc phần tư I', 'Góc phần tư II', 'Góc phần tư III', 'Góc phần tư IV']);
        return { q: `🧭 Điểm M(${x}; ${y}) nằm ở góc phần tư nào?`, svg, opts, ans };
    }

    // ---------- FAST-REFLEX TEXT / SYMBOL GENERATORS ----------
    function qQuickArith() {
        const mode = ri(0, 3);
        if (mode === 0) {
            const a = ri(12, 49), b = ri(11, 39);
            return { q: `⚡ Tính nhanh: ${a} + ${b} = ?`, ...makeNumericOpts(a + b, [-10, -2, -1, 1, 2, 10]) };
        }
        if (mode === 1) {
            const a = ri(35, 95), b = ri(12, 34);
            return { q: `⚡ Tính nhanh: ${a} − ${b} = ?`, ...makeNumericOpts(a - b, [-10, -2, -1, 1, 2, 10]) };
        }
        if (mode === 2) {
            const a = ri(4, 15), b = ri(3, 12);
            return { q: `⚡ Nhân phản xạ: ${a} × ${b} = ?`, ...makeNumericOpts(a * b, [-a, a, -b, b, -2, 2]) };
        }
        const b = ri(3, 12), ans = ri(4, 15);
        return { q: `⚡ Chia nhanh: ${b * ans} ÷ ${b} = ?`, ...makeNumericOpts(ans, [-3, -2, -1, 1, 2, 3]) };
    }

    function qCompareReflex() {
        const pairs = [
            { q: '⚖️ Số nào LỚN HƠN: 2⁵ hay 5²?', ok: '2⁵ (= 32)', bad: ['5² (= 25)', 'Bằng nhau', 'Không so được'] },
            { q: '⚖️ Số nào LỚN HƠN: 3⁴ hay 4³?', ok: '3⁴ (= 81)', bad: ['4³ (= 64)', 'Bằng nhau', '4³ lớn gấp đôi'] },
            { q: '⚖️ So sánh nhanh: √50 và 7?', ok: '√50 > 7', bad: ['√50 < 7', '√50 = 7', '√50 = 25'] },
            { q: '⚖️ So sánh phân số: 3/4 và 5/7?', ok: '3/4 > 5/7', bad: ['3/4 < 5/7', '3/4 = 5/7', '5/7 > 1'] },
            { q: '⚖️ Giá trị nào LỚN NHẤT?', ok: 'π (≈ 3.14)', bad: ['√9 (= 3)', '22/8 (= 2.75)', 'e (≈ 2.71)'] },
            { q: '⚖️ Số nào NHỎ NHẤT?', ok: '−9', bad: ['−2', '0', '−5'] },
            { q: '⚖️ So sánh: 2¹⁰ và 1000?', ok: '2¹⁰ > 1000', bad: ['2¹⁰ < 1000', '2¹⁰ = 1000', '2¹⁰ = 200'] }
        ];
        const p = pick(pairs);
        return { q: p.q, ...makeChoiceOpts(p.ok, p.bad) };
    }

    function qSequencePattern() {
        const kind = ri(0, 3);
        if (kind === 0) {
            const a = ri(2, 12), d = ri(3, 9);
            const seq = [a, a + d, a + 2 * d, a + 3 * d];
            return { q: `🔢 Số tiếp theo: ${seq.join(', ')}, ?`, ...makeNumericOpts(a + 4 * d, [-d, d, -2, 2, 1, -1]) };
        }
        if (kind === 1) {
            const a = ri(1, 4), r = pick([2, 3]);
            const seq = [a, a * r, a * r * r, a * r * r * r];
            return { q: `🔢 Cấp số nhân: ${seq.join(', ')}, ?`, ...makeNumericOpts(a * Math.pow(r, 4), [-4, 4, -8, 8, -2, 6]) };
        }
        if (kind === 2) {
            const n = ri(2, 6);
            const seq = [n * n, (n + 1) ** 2, (n + 2) ** 2, (n + 3) ** 2];
            return { q: `🔢 Dãy bình phương: ${seq.join(', ')}, ?`, ...makeNumericOpts((n + 4) ** 2, [-5, -3, 3, 5, 7, -7]) };
        }
        const a = ri(1, 5), b = ri(2, 6);
        const c = a + b, d = b + c, e = c + d;
        return { q: `🔢 Quy luật tổng 2 số trước: ${a}, ${b}, ${c}, ${d}, ?`, ...makeNumericOpts(e, [-3, -2, -1, 1, 2, 3]) };
    }

    function qFindX() {
        const mode = ri(0, 2);
        if (mode === 0) {
            const a = ri(2, 7), x = ri(2, 12), b = ri(1, 18);
            return { q: `🎯 Tìm x nhanh: ${a}x + ${b} = ${a * x + b}`, ...makeNumericOpts(x, [-2, -1, 1, 2, 3]) };
        }
        if (mode === 1) {
            const a = ri(2, 6), x = ri(3, 14), b = ri(2, 15);
            return { q: `🎯 Tìm x nhanh: ${a}x − ${b} = ${a * x - b}`, ...makeNumericOpts(x, [-2, -1, 1, 2, 3]) };
        }
        const x = ri(2, 10);
        return { q: `🎯 Tìm x > 0 biết: x² = ${x * x}`, ...makeNumericOpts(x, [-2, -1, 1, 2, 3]) };
    }

    function qPowerRootLog() {
        const mode = ri(0, 3);
        if (mode === 0) {
            const base = pick([2, 3, 4, 5]), exp = base === 2 ? ri(3, 7) : ri(2, 3);
            const ans = Math.pow(base, exp);
            return { q: `🔥 Lũy thừa: ${base}^${exp} = ?`, ...makeNumericOpts(ans, [-4, -2, 2, 4, 8, -8]) };
        }
        if (mode === 1) {
            const n = ri(4, 15);
            return { q: `√ Căn bậc hai: √${n * n} = ?`, ...makeNumericOpts(n, [-3, -2, -1, 1, 2, 3]) };
        }
        if (mode === 2) {
            const n = ri(2, 6);
            return { q: `∛ Căn bậc ba: ∛${n * n * n} = ?`, ...makeNumericOpts(n, [-2, -1, 1, 2, 3]) };
        }
        const k = ri(2, 6);
        return { q: `📊 Logarit: log₂(${Math.pow(2, k)}) = ?`, ...makeNumericOpts(k, [-2, -1, 1, 2, 3]) };
    }

    function qCalculus12() {
        const bank = [
            { q: '⚡ Đạo hàm của f(x) = x³ là?', ok: '3x²', bad: ['x²', '3x', '2x³'] },
            { q: '⚡ Đạo hàm của f(x) = x⁴ là?', ok: '4x³', bad: ['4x²', '3x⁴', 'x³'] },
            { q: '⚡ Đạo hàm của sin(x) là?', ok: 'cos(x)', bad: ['−cos(x)', '−sin(x)', 'tan(x)'] },
            { q: '⚡ Đạo hàm của cos(x) là?', ok: '−sin(x)', bad: ['sin(x)', 'cos(x)', '−cos(x)'] },
            { q: '⚡ Đạo hàm của eˣ là?', ok: 'eˣ', bad: ['x·eˣ⁻¹', 'ln(x)', '1/x'] },
            { q: '⚡ Đạo hàm của ln(x) (x > 0) là?', ok: '1/x', bad: ['x', 'eˣ', '−1/x²'] },
            { q: '∫ Nguyên hàm của 2x là?', ok: 'x² + C', bad: ['2x² + C', '2 + C', 'x³ + C'] },
            { q: '∫ Nguyên hàm của cos(x) là?', ok: 'sin(x) + C', bad: ['−sin(x) + C', 'cos(x) + C', 'tan(x) + C'] },
            { q: '∫ Tích phân ∫₀² 2x dx = ?', ok: '4', bad: ['2', '8', '6'] },
            { q: '📐 Vectơ u = (3; 4) có độ dài |u| = ?', ok: '5', bad: ['7', '12', '25'] },
            { q: '📐 Vectơ u = (6; 8) có độ dài |u| = ?', ok: '10', bad: ['14', '48', '7'] }
        ];
        const b = pick(bank);
        return { q: b.q, ...makeChoiceOpts(b.ok, b.bad) };
    }

    function qPercentAndTime() {
        const bank = [
            { q: '💰 25% của 80 bằng bao nhiêu?', ans: 20 },
            { q: '💰 50% của 140 bằng bao nhiêu?', ans: 70 },
            { q: '💰 10% của 250 bằng bao nhiêu?', ans: 25 },
            { q: '💰 20% của 150 bằng bao nhiêu?', ans: 30 },
            { q: '⏰ 1,5 giờ bằng bao nhiêu phút?', ans: 90 },
            { q: '⏰ 2,5 giờ bằng bao nhiêu phút?', ans: 150 },
            { q: '🏷️ Áo 200k giảm 20% còn bao nhiêu k?', ans: 160 },
            { q: '🏷️ Sách 100k giảm 35% còn bao nhiêu k?', ans: 65 }
        ];
        const b = pick(bank);
        return { q: b.q, ...makeNumericOpts(b.ans, [-15, -10, -5, 5, 10, 15, 20]) };
    }

    function qProbabilityLogic() {
        const bank = [
            { q: '🎲 Tung 1 xúc xắc 6 mặt, xác suất ra mặt CHẴN là?', ok: '1/2', bad: ['1/6', '1/3', '2/3'] },
            { q: '🪙 Tung 2 đồng xu, xác suất cả 2 đều Ngửa là?', ok: '1/4', bad: ['1/2', '3/4', '1/8'] },
            { q: '🃏 Rút 1 lá từ bộ bài 52 lá, có bao nhiêu lá Át (A)?', ok: '4', bad: ['2', '13', '1'] },
            { q: '🕒 Đồng hồ chỉ đúng 3 giờ, góc giữa kim giờ & kim phút là?', ok: '90°', bad: ['60°', '120°', '45°'] },
            { q: '🕒 Đồng hồ chỉ đúng 6 giờ, góc giữa 2 kim là?', ok: '180°', bad: ['90°', '120°', '360°'] },
            { q: '🔷 Hình lục giác đều có mấy cạnh?', ok: '6', bad: ['5', '7', '8'] },
            { q: '🔢 Số nào dưới đây là SỐ NGUYÊN TỐ?', ok: '29', bad: ['27', '21', '33'] },
            { q: '🔢 Số nào dưới đây CHIA HẾT CHO 9?', ok: '234', bad: ['235', '124', '311'] },
            { q: '⚡ Tổng 1 + 2 + 3 + ... + 10 = ?', ok: '55', bad: ['45', '50', '60'] },
            { q: '⚡ Tính mẹo: 25 × 12 = ?', ok: '300', bad: ['250', '325', '280'] },
            { q: '⚡ Chữ số tận cùng của 7² là?', ok: '9', bad: ['7', '3', '1'] },
            { q: '⚡ Chữ số tận cùng của 2026⁵ là?', ok: '6', bad: ['2', '5', '0'] }
        ];
        const b = pick(bank);
        return { q: b.q, ...makeChoiceOpts(b.ok, b.bad) };
    }

    function qGeometryReflex() {
        const bank = [
            { q: '📐 Diện tích tam giác đáy 10, cao 6 là?', ans: 30 },
            { q: '📐 Chu vi hình vuông cạnh 9 là?', ans: 36 },
            { q: '📐 Diện tích hình chữ nhật 7 × 8 là?', ans: 56 },
            { q: '📐 Góc bù với góc 60° bằng bao nhiêu độ?', ans: 120 },
            { q: '📐 Góc phụ với góc 35° bằng bao nhiêu độ?', ans: 55 },
            { q: '📐 Tam giác vuông có 2 cạnh góc vuông 3 và 4, cạnh huyền = ?', ans: 5 },
            { q: '📐 Đường tròn bán kính R = 5 có đường kính bằng?', ans: 10 }
        ];
        const b = pick(bank);
        return { q: b.q, ...makeNumericOpts(b.ans, [-10, -5, -2, 2, 5, 10]) };
    }

    // ---------- ANTI-DUPLICATE MEMORY (Nhớ 150 câu qua sessionStorage + Shuffle Bag chống lặp dạng!) ----------
    let recentQueue = [];
    try {
        const saved = JSON.parse(sessionStorage.getItem('mw_recent_q') || '[]');
        if (Array.isArray(saved)) recentQueue = saved.slice(-150);
    } catch (e) {}
    const recentSet = new Set(recentQueue);
    const recentGenIds = [];
    function rememberQ(qText) {
        if (recentSet.has(qText)) return;
        recentSet.add(qText);
        recentQueue.push(qText);
        if (recentQueue.length > 150) {
            const old = recentQueue.shift();
            recentSet.delete(old);
        }
        try { sessionStorage.setItem('mw_recent_q', JSON.stringify(recentQueue.slice(-150))); } catch (e) {}
    }
    function pickFreshGen(list) {
        const avail = list.filter((_, idx) => !recentGenIds.includes(list[idx].name || String(idx)));
        const pool = avail.length ? avail : list;
        const chosen = pick(pool);
        const id = chosen.name || String(list.indexOf(chosen));
        recentGenIds.push(id);
        if (recentGenIds.length > Math.min(5, Math.floor(list.length / 2))) recentGenIds.shift();
        return chosen;
    }
    function generateUnique(genFn) {
        let best = null;
        for (let tries = 0; tries < 18; tries++) {
            const cand = genFn();
            best = cand;
            if (!recentSet.has(cand.q)) {
                rememberQ(cand.q);
                return cand;
            }
        }
        if (best) rememberQ(best.q);
        return best;
    }

    // ---------- 8 FAST-REFLEX MENTAL-AGILITY & BRAIN-TEASER GENERATORS FOR GAMES ----------
    function qQuickClock() {
        const h = ri(1, 11), m = pick([10, 15, 20, 25, 30, 40, 45]);
        const add = pick([20, 25, 30, 40, 45, 50]);
        const tot = h * 60 + m + add;
        const nh = Math.floor(tot / 60), nm = tot % 60;
        const fmt = (hh, mm) => `${hh}h${String(mm).padStart(2, '0')}`;
        const ans = fmt(nh, nm);
        const wrongs = [fmt(nh, (nm + 10) % 60), fmt(nh + 1, nm), fmt(Math.max(1, nh - 1), nm), fmt(nh, (nm + 15) % 60)];
        return { q: `🕒 Bây giờ là ${fmt(h, m)}. Sau ${add} phút nữa là mấy giờ?`, ...makeChoiceOpts(ans, wrongs) };
    }

    function qQuickBalance() {
        const a = ri(4, 14), b = ri(3, 12);
        const icons = pick([['🍎', '🍌'], ['⭐', '💎'], ['🔥', '⚡'], ['🐱', '🐶']]);
        return {
            q: `⚖️ Biết 2${icons[0]} = ${2 * a} và ${icons[0]} + ${icons[1]} = ${a + b}. Hỏi ${icons[1]} = ?`,
            ...makeNumericOpts(b, [-3, -2, -1, 1, 2, 3, a - b])
        };
    }

    function qQuickOddOneOut() {
        const mode = ri(0, 1);
        if (mode === 0) {
            const sqs = shuffle([9, 16, 25, 36, 49, 64, 81]).slice(0, 3);
            const imp = pick([18, 27, 32, 42, 54, 72]);
            return { q: `🔍 Số nào KHÔNG phải số chính phương?`, ...makeChoiceOpts(String(imp), sqs.map(String)) };
        }
        const primes = shuffle([7, 11, 13, 17, 19, 23, 29]).slice(0, 3);
        const comp = pick([9, 15, 21, 25, 27, 33, 39]);
        return { q: `🔍 Số nào KHÔNG phải số nguyên tố?`, ...makeChoiceOpts(String(comp), primes.map(String)) };
    }

    function qQuickLastDigit() {
        const a = ri(11, 29), b = ri(11, 29);
        const ans = (a * b) % 10;
        return { q: `⚡ Chữ số hàng đơn vị (tận cùng) của ${a} × ${b} là?`, ...makeNumericOpts(ans, [-3, -2, -1, 1, 2, 3, 4]) };
    }

    function qQuickSpeedDist() {
        const v = pick([40, 50, 60, 80, 90, 100]);
        const t = pick([1.5, 2, 2.5, 3]);
        const s = Math.round(v * t);
        return { q: `🚗 Xe chạy vận tốc ${v} km/h trong ${t} giờ đi được bao nhiêu km?`, ...makeNumericOpts(s, [-30, -20, -10, 10, 20, 30]) };
    }

    function qQuickLogicChain() {
        const mode = ri(0, 2);
        if (mode === 0) {
            // Tư duy ngược: Nghĩ 1 số, nhân a rồi cộng b được c -> tìm số đó
            const x = ri(3, 14), a = ri(2, 5), b = ri(3, 15);
            const c = x * a + b;
            return { q: `🧠 Tư duy ngược: Một số nhân ${a} rồi cộng ${b} được ${c}. Số đó là?`, ...makeNumericOpts(x, [-3, -2, -1, 1, 2, 3]) };
        }
        if (mode === 1) {
            // Phản xạ chẵn/lẻ & chia hết nhanh
            const n = ri(4, 15);
            const k = pick([3, 4, 5, 6, 9]);
            const ans = n * k;
            const wrongs = [ans + 1, ans - 1, ans + 2, ans - 2, ans + k - 1].filter(v => v > 0 && v % k !== 0);
            return { q: `⚡ Phản xạ nhanh: Số nào dưới đây CHIA HẾT cho ${k}?`, ...makeChoiceOpts(String(ans), wrongs.map(String)) };
        }
        // Tư duy tỉ lệ nhanh
        const unit = ri(3, 9), q1 = ri(2, 5), q2 = q1 + ri(2, 5);
        return { q: `🧠 Tư duy nhanh: ${q1} hộp có ${q1 * unit} viên bi. Hỏi ${q2} hộp có bao nhiêu viên?`, ...makeNumericOpts(q2 * unit, [-unit, unit, -4, -2, 2, 4]) };
    }

    function qQuickMentalSq() {
        const mode = ri(0, 1);
        if (mode === 0) {
            const a = ri(6, 15), b = ri(2, 5);
            const ans = a * a - b * b;
            return { q: `⚡ Tính nhẩm nhanh: ${a}² − ${b}² = ?`, ...makeNumericOpts(ans, [-10, -4, -2, 2, 4, 10]) };
        }
        const a = ri(3, 12);
        const b = ri(3, 12);
        return { q: `⚡ Phản xạ căn thức: √${a * a} + √${b * b} = ?`, ...makeNumericOpts(a + b, [-3, -2, -1, 1, 2, 3]) };
    }

    function qQuickMissingOp() {
        const a = ri(4, 12), b = ri(2, 9);
        const ops = [
            { sym: '+', val: a + b },
            { sym: '−', val: a - b },
            { sym: '×', val: a * b }
        ];
        const chosen = pick(ops);
        return {
            q: `⚡ Điền dấu đúng: ${a} [ ? ] ${b} = ${chosen.val}`,
            ...makeChoiceOpts(chosen.sym, ['+', '−', '×', '÷'])
        };
    }

    const TEXT_GENS = [
        qQuickArith,
        qCompareReflex,
        qSequencePattern,
        qFindX,
        qPowerRootLog,
        qPercentAndTime,
        qProbabilityLogic,
        qGeometryReflex,
        qQuickLogicChain,
        qQuickMentalSq,
        qQuickMissingOp,
        qQuickClock,
        qQuickBalance,
        qQuickOddOneOut,
        qQuickLastDigit,
        qQuickSpeedDist
    ];

    const VISUAL_GENS = [
        qVisualGraph,
        qVisualTriangle,
        qVisualQuadrant,
        qVisualRectArea,
        qVisualCircle,
        qVisualPythagoras
    ];

    function generate(opts) {
        opts = opts || {};
        const allowVisual = opts.visual !== false;
        const res = generateUnique(() => (allowVisual && Math.random() < 0.32) ? pickFreshGen(VISUAL_GENS)() : pickFreshGen(TEXT_GENS)());
        const ansIdx = typeof res.ans === 'number' ? res.ans : 0;
        return {
            q: res.q,
            svg: res.svg || '',
            opts: res.opts,
            ansIdx,
            ans: res.opts[ansIdx]
        };
    }

    function qVisualRectArea() {
        const w = ri(4, 12), h = ri(3, 9);
        const askPerim = Math.random() < 0.5;
        const ans = askPerim ? 2 * (w + h) : w * h;
        const svg = `<svg viewBox="0 0 180 86" width="170" height="80" style="background:#020617;border-radius:10px;border:1px solid rgba(0,242,255,0.35)">
            <rect x="42" y="18" width="96" height="50" fill="rgba(0,242,255,0.14)" stroke="#00f2ff" stroke-width="2.4" rx="3"/>
            <text x="90" y="14" text-anchor="middle" fill="#ffe500" font-size="12" font-weight="800">${w} cm</text>
            <text x="148" y="47" fill="#00ff9d" font-size="12" font-weight="800">${h} cm</text>
        </svg>`;
        const { opts, ans: ansIdx } = makeNumericOpts(ans, [-6, -4, -2, 2, 4, 6, 8]);
        return {
            q: askPerim ? `📏 Tính CHU VI hình chữ nhật (${w} × ${h} cm):` : `📏 Tính DIỆN TÍCH hình chữ nhật (${w} × ${h} cm):`,
            svg, opts: opts.map(o => o + (askPerim ? ' cm' : ' cm²')), ans: ansIdx
        };
    }

    function qVisualCircle() {
        const r = ri(3, 10);
        const askDiam = Math.random() < 0.5;
        const svg = `<svg viewBox="0 0 180 86" width="170" height="80" style="background:#020617;border-radius:10px;border:1px solid rgba(255,229,0,0.35)">
            <circle cx="90" cy="43" r="30" fill="rgba(255,229,0,0.12)" stroke="#ffe500" stroke-width="2.4"/>
            <line x1="90" y1="43" x2="120" y2="43" stroke="#ff2d78" stroke-width="2.4"/>
            <circle cx="90" cy="43" r="3" fill="#fff"/>
            <text x="105" y="38" text-anchor="middle" fill="#ff6b9a" font-size="11" font-weight="800">R=${r}</text>
        </svg>`;
        if (askDiam) {
            const { opts, ans: ansIdx } = makeNumericOpts(r * 2, [-4, -2, -1, 1, 2, 4]);
            return { q: `📏 Đường tròn bán kính R = ${r}, ĐƯỜNG KÍNH bằng?`, svg, opts, ans: ansIdx };
        }
        const ok = `${r * r}π`;
        const bad = [`${r * 2}π`, `${r}π`, `${r * r + r}π`];
        return { q: `📏 Diện tích hình tròn bán kính R = ${r} là?`, svg, ...makeChoiceOpts(ok, bad) };
    }

    function qVisualPythagoras() {
        const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];
        const [a, b, c] = pick(triples);
        const svg = `<svg viewBox="0 0 180 86" width="170" height="80" style="background:#020617;border-radius:10px;border:1px solid rgba(191,95,255,0.4)">
            <polygon points="36,72 144,72 36,16" fill="rgba(191,95,255,0.14)" stroke="#c084fc" stroke-width="2.4"/>
            <rect x="36" y="62" width="10" height="10" fill="none" stroke="#ffe500" stroke-width="1.6"/>
            <text x="24" y="48" fill="#00f2ff" font-size="12" font-weight="800">${a}</text>
            <text x="88" y="83" fill="#00ff9d" font-size="12" font-weight="800">${b}</text>
            <text x="98" y="38" fill="#ff2d78" font-size="13" font-weight="900">c = ?</text>
        </svg>`;
        const { opts, ans: ansIdx } = makeNumericOpts(c, [-3, -2, -1, 1, 2, 3, 4]);
        return { q: `📐 Tam giác vuông có 2 cạnh góc vuông ${a} và ${b}. Cạnh huyền c = ?`, svg, opts, ans: ansIdx };
    }

    const GEO_GENS = [
        qVisualTriangle,
        qVisualRectArea,
        qVisualCircle,
        qVisualPythagoras,
        qVisualQuadrant,
        qGeometryReflex
    ];

    function generateGeometry() {
        const res = generateUnique(() => pick(GEO_GENS)());
        const ansIdx = typeof res.ans === 'number' ? res.ans : 0;
        return { q: res.q, svg: res.svg || '', opts: res.opts, ansIdx, ans: res.opts[ansIdx] };
    }

    // =========================================================================
    // FULL THPT NATIONAL EXAM GENERATOR (8 CHUYÊN ĐỀ + LỜI GIẢI CHI TIẾT)
    // Parametric engine = hàng nghìn biến thể + chống trùng lặp 100%!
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

    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = b; b = a % b; a = t; } return a || 1; }
    function fracStr(n, d) {
        if (d === 0) return '0';
        const g = gcd(n, d); n /= g; d /= g;
        if (d < 0) { n = -n; d = -d; }
        return d === 1 ? String(n) : `${n}/${d}`;
    }

    function thptHamSo() {
        const t = ri(0, 4);
        if (t === 0) {
            // Đạo hàm tại điểm x0 của đa thức bậc 3
            const a = ri(1, 3), b = ri(-5, 5), c = ri(-6, 6), x0 = ri(-2, 3);
            const ans = 3 * a * x0 * x0 + 2 * b * x0 + c;
            const bStr = b >= 0 ? `+ ${b}x²` : `− ${-b}x²`;
            const cStr = c >= 0 ? `+ ${c}x` : `− ${-c}x`;
            return {
                level: 'Nhận biết',
                q: `Cho hàm số y = ${a === 1 ? '' : a}x³ ${bStr} ${cStr} + 5. Giá trị đạo hàm y'(${x0}) bằng:`,
                ...makeNumericOpts(ans, [-6, -4, -2, -1, 1, 2, 4, 6]),
                exp: `Ta có y' = ${3 * a}x² ${2 * b >= 0 ? '+ ' + (2 * b) : '− ' + (-2 * b)}x ${c >= 0 ? '+ ' + c : '− ' + (-c)}. Thay x = ${x0} ta được y'(${x0}) = ${ans}.`
            };
        }
        if (t === 1) {
            // Điểm cực trị của hàm bậc 3: y' = 3(x - x1)(x - x2)
            const x1 = ri(-3, 2), x2 = x1 + ri(2, 4);
            const b = -3 * (x1 + x2) / 2;
            const askMax = Math.random() < 0.5;
            const ans = askMax ? x1 : x2;
            return {
                level: 'Thông hiểu',
                q: `Cho hàm số y = f(x) có đạo hàm f'(x) = (x ${x1 >= 0 ? '− ' + x1 : '+ ' + (-x1)})(x ${x2 >= 0 ? '− ' + x2 : '+ ' + (-x2)}). Hàm số đạt ${askMax ? 'CỰC ĐẠI' : 'CỰC TIỂU'} tại điểm nào?`,
                ...makeNumericOpts(ans, [-3, -2, -1, 1, 2, 3, x2 - x1]),
                exp: `f'(x) = 0 ⇔ x = ${x1} hoặc x = ${x2} (với ${x1} < ${x2}). Hệ số bậc cao dương nên f'(x) đổi dấu (+ → −) tại x = ${x1} (Cực đại) và (− → +) tại x = ${x2} (Cực tiểu).`
            };
        }
        if (t === 2) {
            // Tiệm cận ngang / đứng của hàm phân thức
            const a = ri(2, 8), c = ri(1, 3), d = ri(1, 9), b = ri(1, 7);
            const askH = Math.random() < 0.5;
            if (askH) {
                const ans = a;
                return {
                    level: 'Nhận biết',
                    q: `Đường tiệm cận ngang của đồ thị hàm số y = (${a * c}x + ${b}) / (${c}x − ${d}) có phương trình là:`,
                    ...makeChoiceOpts(`y = ${ans}`, [`y = ${-ans}`, `y = ${d}`, `y = ${b}`, `x = ${ans}`, `y = ${ans + 1}`]),
                    exp: `Giới hạn khi x → ±∞ là y = (${a * c}) / ${c} = ${ans}. Vậy tiệm cận ngang là y = ${ans}.`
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
            // GTLN / GTNN của hàm bậc 2 trên đoạn
            const xv = ri(1, 4), c = ri(-4, 6);
            // y = x^2 - 2*xv*x + c -> min tại xv là c - xv^2
            const minVal = c - xv * xv;
            const lo = xv - 2, hi = xv + 2;
            const maxVal = (hi - xv) * (hi - xv) + minVal;
            const askMin = Math.random() < 0.5;
            const ans = askMin ? minVal : maxVal;
            return {
                level: 'Thông hiểu',
                q: `Tìm giá trị ${askMin ? 'NHỎ NHẤT' : 'LỚN NHẤT'} của hàm số y = x² − ${2 * xv}x ${c >= 0 ? '+ ' + c : '− ' + (-c)} trên đoạn [${lo}; ${hi}]:`,
                ...makeNumericOpts(ans, [-4, -2, -1, 1, 2, 4, 6]),
                exp: `Ta có y' = 2x − ${2 * xv} = 0 ⇔ x = ${xv} ∈ [${lo}; ${hi}]. Tính y(${lo}) = ${maxVal}, y(${xv}) = ${minVal}, y(${hi}) = ${maxVal} ⇒ ${askMin ? 'GTNN' : 'GTLN'} = ${ans}.`
            };
        }
        // Số điểm cực trị của hàm trùng phương y = ax^4 + bx^2 + c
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
            // Biến đổi log_a(a^m * b^n) biết log_a(b) = p
            const m = ri(2, 5), n = ri(2, 4), p = ri(2, 5);
            const ans = m + n * p;
            return {
                level: 'Thông hiểu',
                q: `Cho a, b > 0, a ≠ 1 thỏa mãn log_a(b) = ${p}. Giá trị của P = log_a(a^${m} · b^${n}) bằng:`,
                ...makeNumericOpts(ans, [-4, -2, -1, 1, 2, 4, m * n - ans]),
                exp: `P = log_a(a^${m}) + log_a(b^${n}) = ${m} + ${n}·log_a(b) = ${m} + ${n}·${p} = ${ans}.`
            };
        }
        if (t === 3) {
            // Tập xác định của y = log_2(x - a)
            const a = ri(-6, 8);
            const corr = `(${a}; +∞)`;
            return {
                level: 'Nhận biết',
                q: `Tập xác định của hàm số y = log₂(x ${a >= 0 ? '− ' + a : '+ ' + (-a)}) là:`,
                ...makeChoiceOpts(corr, [`[${a}; +∞)`, `(−∞; ${a})`, `(${-a}; +∞)`, `ℝ \\ {${a}}`]),
                exp: `Hàm logarit xác định khi biểu thức trong log dương: x ${a >= 0 ? '− ' + a : '+ ' + (-a)} > 0 ⇔ x > ${a} ⇒ D = (${a}; +∞).`
            };
        }
        // Đạo hàm của y = a^x hoặc ln(kx)
        const a = pick([2, 3, 5, 7]);
        return {
            level: 'Nhận biết',
            q: `Đạo hàm của hàm số y = ${a}^x là:`,
            ...makeChoiceOpts(`${a}^x · ln${a}`, [`${a}^x / ln${a}`, `x · ${a}^(x−1)`, `${a}^x`, `${a} · ln(x)`]),
            exp: `Áp dụng công thức cơ bản: (a^x)' = a^x · ln(a) ⇒ (${a}^x)' = ${a}^x · ln${a}.`
        };
    }

    function thptTichPhan() {
        const t = ri(0, 4);
        if (t === 0) {
            // Tích phân bậc nhất & bậc hai
            const a = ri(1, 3), b = a + ri(2, 4), k = pick([2, 4, 6]);
            const ans = (k / 2) * (b * b - a * a);
            return {
                level: 'Nhận biết',
                q: `Giá trị của tích phân I = ∫_${a}^${b} ${k}x dx bằng:`,
                ...makeNumericOpts(ans, [-8, -4, -2, 2, 4, 8]),
                exp: `Nguyên hàm của ${k}x là ${k / 2}x². Suy ra I = ${k / 2}·(${b}² − ${a}²) = ${k / 2}·${b * b - a * a} = ${ans}.`
            };
        }
        if (t === 1) {
            // Tính chất tuyến tính tích phân
            const i1 = ri(2, 9), i2 = ri(-5, 8), m = ri(2, 4), n = ri(1, 3);
            const ans = m * i1 - n * i2;
            return {
                level: 'Thông hiểu',
                q: `Biết ∫₁⁵ f(x)dx = ${i1} và ∫₁⁵ g(x)dx = ${i2}. Tính I = ∫₁⁵ [${m}f(x) − ${n === 1 ? '' : n}g(x)] dx:`,
                ...makeNumericOpts(ans, [-6, -4, -2, 2, 4, 6]),
                exp: `I = ${m}∫₁⁵ f(x)dx − ${n}∫₁⁵ g(x)dx = ${m}·(${i1}) − ${n}·(${i2}) = ${ans}.`
            };
        }
        if (t === 2) {
            // Tích phân tách cận
            const i1 = ri(3, 12), i2 = ri(-4, 9);
            const ans = i1 + i2;
            return {
                level: 'Nhận biết',
                q: `Biết ∫₀² f(x)dx = ${i1} và ∫₂⁶ f(x)dx = ${i2}. Giá trị của ∫₀⁶ f(x)dx bằng:`,
                ...makeNumericOpts(ans, [-5, -3, -1, 1, 3, 5]),
                exp: `Theo tính chất nối cận: ∫₀⁶ f(x)dx = ∫₀² f(x)dx + ∫₂⁶ f(x)dx = ${i1} + (${i2}) = ${ans}.`
            };
        }
        if (t === 3) {
            // Ứng dụng diện tích hình phẳng giới hạn bởi y = 3x^2, trục Ox, x = 0, x = a
            const a = ri(2, 5);
            const ans = a * a * a;
            return {
                level: 'Thông hiểu',
                q: `Diện tích hình phẳng giới hạn bởi đồ thị y = 3x², trục hoành và hai đường thẳng x = 0, x = ${a} là:`,
                ...makeNumericOpts(ans, [-12, -6, -3, 3, 6, 12]),
                exp: `S = ∫₀^${a} |3x²| dx = [x³]₀^${a} = ${a}³ = ${ans}.`
            };
        }
        // Nguyên hàm cơ bản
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
            // Vectơ pháp tuyến mặt phẳng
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
            // Tâm và bán kính mặt cầu
            const x0 = ri(-4, 5), y0 = ri(-4, 5), z0 = ri(-4, 5), R = ri(2, 7);
            const askR = Math.random() < 0.5;
            const eq = `(x ${x0 >= 0 ? '− ' + x0 : '+ ' + (-x0)})² + (y ${y0 >= 0 ? '− ' + y0 : '+ ' + (-y0)})² + (z ${z0 >= 0 ? '− ' + z0 : '+ ' + (-z0)})² = ${R * R}`;
            if (askR) {
                return {
                    level: 'Nhận biết',
                    q: `Trong không gian Oxyz, bán kính R của mặt cầu (S): ${eq} bằng:`,
                    ...makeNumericOpts(R, [-2, -1, 1, 2, R * R - R]),
                    exp: `Phương trình chính tắc mặt cầu có vế phải là R² = ${R * R} ⇒ R = ${R}.`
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
            // Thể tích khối chóp / khối lăng trụ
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
            // Thể tích khối nón / khối trụ
            const r = ri(2, 6), h = ri(3, 9);
            const isNon = Math.random() < 0.5;
            const coef = isNon ? (r * r * h) : (r * r * h);
            const ansStr = isNon ? `${fracStr(r * r * h, 3)}π` : `${coef}π`;
            return {
                level: 'Thông hiểu',
                q: isNon
                    ? `Thể tích khối nón có bán kính đáy r = ${r} và chiều cao h = ${h} bằng:`
                    : `Thể tích khối trụ có bán kính đáy r = ${r} và chiều cao h = ${h} bằng:`,
                ...makeChoiceOpts(ansStr, [`${r * h}π`, `${2 * r * h}π`, `${r * r * h + 3}π`, `${Math.max(2, r * r * h - 4)}π`]),
                exp: isNon ? `V_nón = (1/3)πr²h = (1/3)π·${r}²·${h} = ${ansStr}.` : `V_trụ = πr²h = π·${r}²·${h} = ${ansStr}.`
            };
        }
        // Khoảng cách từ điểm M(0,0,0) đến mặt phẳng (P)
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
                exp: `Chọn ${k} học sinh không phân biệt thứ tự là tổ hợp chập ${k} của ${n}: C(${n}, ${k}) = ${ans}.`
            };
        }
        if (t === 1) {
            // Xác suất rút bi cùng màu (1 viên)
            const red = ri(3, 8), blue = ri(4, 9);
            const tot = red + blue;
            const corr = fracStr(red, tot);
            return {
                level: 'Nhận biết',
                q: `Một hộp có ${red} bi đỏ và ${blue} bi xanh. Lấy ngẫu nhiên 1 viên bi. Xác suất lấy được bi đỏ là:`,
                ...makeChoiceOpts(corr, [fracStr(blue, tot), fracStr(red, blue), fracStr(1, tot), fracStr(red + 1, tot)]),
                exp: `Tổng số bi là ${red} + ${blue} = ${tot}. Xác suất P = ${red}/${tot} = ${corr}.`
            };
        }
        if (t === 2) {
            // Xác suất có điều kiện P(A|B) = P(AB)/P(B) — chương trình THPT 2025!
            const pB = pick([0.4, 0.5, 0.6, 0.8]);
            const pAB = Math.round(pB * pick([0.25, 0.5, 0.75]) * 100) / 100;
            const ans = Math.round((pAB / pB) * 100) / 100;
            return {
                level: 'Thông hiểu',
                q: `Cho hai biến cố A, B thỏa mãn P(B) = ${pB} và P(A∩B) = ${pAB}. Xác suất có điều kiện P(A|B) bằng:`,
                ...makeChoiceOpts(String(ans), ['0.2', '0.35', '0.6', '0.85', String(Math.round(pB * pAB * 100) / 100)]),
                exp: `Áp dụng công thức xác suất có điều kiện: P(A|B) = P(A∩B) / P(B) = ${pAB} / ${pB} = ${ans}.`
            };
        }
        // Gieo xúc xắc
        const bank = [
            { q: 'Gieo một con xúc xắc cân đối đồng chất 1 lần. Xác suất để xuất hiện mặt có số chấm CHẴN là:', c: '1/2', w: ['1/3', '1/6', '2/3', '5/6'], e: 'Các mặt chẵn là {2, 4, 6} gồm 3 kết quả ⇒ P = 3/6 = 1/2.' },
            { q: 'Gieo một con xúc xắc cân đối đồng chất 1 lần. Xác suất để xuất hiện mặt có số chấm LỚN HƠN 4 là:', c: '1/3', w: ['1/2', '1/6', '2/3', '1/4'], e: 'Số chấm > 4 gồm {5, 6} (2 kết quả) ⇒ P = 2/6 = 1/3.' },
            { q: 'Gieo một con xúc xắc cân đối 1 lần. Xác suất xuất hiện số chấm là SỐ NGUYÊN TỐ là:', c: '1/2', w: ['1/3', '2/3', '1/6', '5/6'], e: 'Các số nguyên tố từ 1–6 là {2, 3, 5} (3 kết quả) ⇒ P = 3/6 = 1/2.' }
        ];
        const b = pick(bank);
        return { level: 'Nhận biết', q: b.q, ...makeChoiceOpts(b.c, b.w), exp: b.e };
    }

    function thptCapSo() {
        const t = ri(0, 5);
        if (t === 0) {
            const u1 = ri(2, 10), d = ri(2, 6), n = ri(5, 11);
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
        if (t === 2) {
            // Tổng n số hạng đầu cấp số cộng S_n
            const u1 = ri(2, 8), d = ri(2, 5), n = pick([4, 6, 8, 10]);
            const ans = (n * (2 * u1 + (n - 1) * d)) / 2;
            return {
                level: 'Thông hiểu',
                q: `Tổng ${n} số hạng đầu (S_${n}) của cấp số cộng có u₁ = ${u1}, công sai d = ${d} bằng:`,
                ...makeNumericOpts(ans, [-12, -8, -4, 4, 8, 12]),
                exp: `S_${n} = (${n}/2)·[2u₁ + (${n}−1)d] = ${n / 2}·[${2 * u1} + ${(n - 1) * d}] = ${ans}.`
            };
        }
        if (t === 3) {
            // Tìm công sai d khi biết u1 và un
            const u1 = ri(1, 9), d = ri(2, 7), n = ri(5, 9);
            const un = u1 + (n - 1) * d;
            return {
                level: 'Nhận biết',
                q: `Cấp số cộng (u_n) có u₁ = ${u1} và u_${n} = ${un}. Công sai d bằng:`,
                ...makeNumericOpts(d, [-3, -2, -1, 1, 2, 3]),
                exp: `d = (u_${n} − u₁) / (${n} − 1) = (${un} − ${u1}) / ${n - 1} = ${d}.`
            };
        }
        if (t === 4) {
            // Khoảng biến thiên R = max - min & Trung vị
            const minV = ri(2, 6), maxV = minV + ri(5, 11);
            const mid = Math.round((minV + maxV) / 2);
            const askR = Math.random() < 0.5;
            const ans = askR ? (maxV - minV) : mid;
            return {
                level: 'Nhận biết',
                q: `Cho mẫu số liệu đã sắp xếp: ${minV}; ${minV + 2}; ${mid}; ${maxV - 1}; ${maxV}. ${askR ? 'Khoảng biến thiên R' : 'Số trung vị M_e'} của mẫu là:`,
                ...makeNumericOpts(ans, [-3, -2, -1, 1, 2, 3]),
                exp: askR ? `Khoảng biến thiên R = x_max − x_min = ${maxV} − ${minV} = ${ans}.` : `Mẫu có 5 phần tử lẻ nên trung vị là số chính giữa (thứ 3): M_e = ${mid}.`
            };
        }
        // Trung bình cộng của mẫu số liệu
        const a = ri(4, 9), b = a + 2, c = a + 4, d = a + 6, e = a + 8;
        const mean = c;
        return {
            level: 'Nhận biết',
            q: `Cho mẫu số liệu điểm thi: ${a}; ${b}; ${c}; ${d}; ${e}. Số trung bình cộng của mẫu số liệu trên là:`,
            ...makeNumericOpts(mean, [-3, -2, -1, 1, 2, 3]),
            exp: `Trung bình cộng = (${a}+${b}+${c}+${d}+${e}) / 5 = ${mean * 5} / 5 = ${mean}.`
        };
    }

    function thptLuongGiac() {
        const mode = ri(0, 3);
        if (mode === 0) {
            // Cực trị a*sin(x) + b*cos(x) + c (bộ Pytago!)
            const [a, b, r] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
            const c = ri(-4, 7);
            const askMax = Math.random() < 0.5;
            const ans = askMax ? (r + c) : (-r + c);
            return {
                level: 'Thông hiểu',
                q: `Tìm giá trị ${askMax ? 'LỚN NHẤT' : 'NHỎ NHẤT'} của hàm số y = ${a}sin(x) + ${b}cos(x) ${c >= 0 ? '+ ' + c : '− ' + (-c)}:`,
                ...makeNumericOpts(ans, [-4, -2, -1, 1, 2, 4, a + b - r]),
                exp: `Ta có −√(${a}²+${b}²) ≤ ${a}sin(x) + ${b}cos(x) ≤ √(${a}²+${b}²) ⇔ −${r} ≤ ... ≤ ${r}. Cộng thêm ${c} được ${askMax ? 'GTLN' : 'GTNN'} = ${ans}.`
            };
        }
        if (mode === 1) {
            // Chu kì của y = sin(ax) hoặc cos(ax)
            const a = pick([2, 3, 4, 6]);
            const corr = fracStr(2, a) + 'π';
            return {
                level: 'Nhận biết',
                q: `Chu kì tuần hoàn cơ bản T của hàm số y = ${pick(['sin', 'cos'])}(${a}x) là:`,
                ...makeChoiceOpts(corr, [`${a}π`, `${2 * a}π`, `π/${a}`, `2π`]),
                exp: `Chu kì của y = sin(ax) hoặc cos(ax) là T = 2π / |a| = 2π / ${a} = ${corr}.`
            };
        }
        if (mode === 2) {
            // Đổi độ sang radian
            const pairs = [['30°','π/6'],['45°','π/4'],['60°','π/3'],['90°','π/2'],['120°','2π/3'],['135°','3π/4'],['150°','5π/6'],['180°','π']];
            const [deg, rad] = pick(pairs);
            return {
                level: 'Nhận biết',
                q: `Góc có số đo ${deg} đổi sang đơn vị radian bằng:`,
                ...makeChoiceOpts(rad, pairs.map(p => p[1])),
                exp: `Áp dụng công thức: rad = (độ · π) / 180 ⇒ ${deg} = ${rad}.`
            };
        }
        const bank = [
            { q: 'Giá trị của sin(π/6) bằng:', c: '1/2', w: ['√3/2', '√2/2', '0', '1'], e: 'π/6 = 30°, ta có sin(30°) = 1/2.' },
            { q: 'Giá trị của cos(π/3) bằng:', c: '1/2', w: ['√3/2', '√2/2', '−1/2', '0'], e: 'π/3 = 60°, ta có cos(60°) = 1/2.' },
            { q: 'Giá trị của tan(π/4) bằng:', c: '1', w: ['0', '√3', '1/√3', '−1'], e: 'π/4 = 45°, ta có tan(45°) = 1.' },
            { q: 'Công thức nhân đôi sin(2x) bằng:', c: '2sin(x)cos(x)', w: ['cos²x − sin²x', '2cos²x − 1', 'sin²x + cos²x', 'sin(x)cos(x)'], e: 'Công thức nhân đôi chuẩn: sin(2x) = 2sin(x)cos(x).' },
            { q: 'Công thức nhân đôi cos(2x) bằng:', c: '2cos²x − 1', w: ['2sin(x)cos(x)', 'sin²x + cos²x', '1 − 2cos²x', '2sin²x − 1'], e: 'cos(2x) = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x.' },
            { q: 'Tập nghiệm của phương trình sin(x) = 0 là:', c: 'x = kπ (k ∈ ℤ)', w: ['x = k2π (k ∈ ℤ)', 'x = π/2 + kπ (k ∈ ℤ)', 'x = π/2 + k2π (k ∈ ℤ)', 'x = π + k2π (k ∈ ℤ)'], e: 'sin(x) = 0 tại các điểm 0, π, 2π,... nên x = kπ (k ∈ ℤ).' },
            { q: 'Tập nghiệm của phương trình cos(x) = 1 là:', c: 'x = k2π (k ∈ ℤ)', w: ['x = kπ (k ∈ ℤ)', 'x = π + k2π (k ∈ ℤ)', 'x = π/2 + kπ (k ∈ ℤ)', 'x = −π/2 + k2π (k ∈ ℤ)'], e: 'cos(x) = 1 tại duy nhất điểm 0 trên đường tròn lượng giác ⇒ x = k2π.' },
            { q: 'Với mọi góc x, biểu thức sin(π − x) bằng:', c: 'sin(x)', w: ['−sin(x)', 'cos(x)', '−cos(x)', 'tan(x)'], e: 'Hai góc bù nhau (π − x và x) có sin bằng nhau: sin(π − x) = sin(x).' }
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

    const recentThptTopics = [];
    function generateTHPT(topicId) {
        const keys = Object.keys(THPT_GEN_MAP);
        const res = generateUnique(() => {
            let tid;
            if (topicId && THPT_GEN_MAP[topicId]) {
                tid = topicId;
            } else {
                const avail = keys.filter(k => !recentThptTopics.includes(k));
                tid = pick(avail.length ? avail : keys);
                recentThptTopics.push(tid);
                if (recentThptTopics.length > 4) recentThptTopics.shift();
            }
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
