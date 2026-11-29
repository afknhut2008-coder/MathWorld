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

    const TEXT_GENS = [
        qQuickArith,
        qCompareReflex,
        qSequencePattern,
        qFindX,
        qPowerRootLog,
        qCalculus12,
        qPercentAndTime,
        qProbabilityLogic,
        qGeometryReflex
    ];

    const VISUAL_GENS = [
        qVisualGraph,
        qVisualTriangle,
        qVisualQuadrant
    ];

    function generate(opts) {
        opts = opts || {};
        const allowVisual = opts.visual !== false;
        const res = (allowVisual && Math.random() < 0.34) ? pick(VISUAL_GENS)() : pick(TEXT_GENS)();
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
        const res = pick(GEO_GENS)();
        const ansIdx = typeof res.ans === 'number' ? res.ans : 0;
        return { q: res.q, svg: res.svg || '', opts: res.opts, ansIdx, ans: res.opts[ansIdx] };
    }

    window.MWQuiz = { generate, generateGeometry };
})();
