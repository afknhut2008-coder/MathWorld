/* ============================================================
 * MathTato Data Module (40 Brotato-style Math Weapons,
 * 5 Synergies, 12 Passive Items & Visual SVG Math Quiz Engine)
 * ============================================================ */
window.MTData = (function () {
    'use strict';

    const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;

    // 5 HỆ VŨ KHÍ (SYNERGIES — Giống Brotato! Mang 2 / 4 / 6 cây cùng hệ kích hoạt Buff!)
    const SYNERGIES = {
        geo:  { id: 'geo',  name: 'Hình Học',  ico: '📐', color: '#00f2ff', bonus: (n) => n >= 6 ? '+30% Crit' : n >= 4 ? '+18% Crit' : '+8% Crit', apply: (p, n) => { p.synCrit += (n >= 6 ? 30 : n >= 4 ? 18 : n >= 2 ? 8 : 0); } },
        calc: { id: 'calc', name: 'Giải Tích', ico: '∫',  color: '#bf5fff', bonus: (n) => n >= 6 ? '+35% Dame' : n >= 4 ? '+20% Dame' : '+10% Dame', apply: (p, n) => { p.synDmg += (n >= 6 ? 35 : n >= 4 ? 20 : n >= 2 ? 10 : 0); } },
        alg:  { id: 'alg',  name: 'Đại Số',    ico: '✖️', color: '#ffe500', bonus: (n) => n >= 6 ? '+35% Tốc bắn' : n >= 4 ? '+20% Tốc bắn' : '+10% Tốc bắn', apply: (p, n) => { p.synAtk += (n >= 6 ? 35 : n >= 4 ? 20 : n >= 2 ? 10 : 0); } },
        trig: { id: 'trig', name: 'Lượng Giác',ico: '📈', color: '#00ff9d', bonus: (n) => n >= 6 ? '+25% Chạy' : n >= 4 ? '+15% Chạy' : '+8% Chạy', apply: (p, n) => { p.synSpd += (n >= 6 ? 25 : n >= 4 ? 15 : n >= 2 ? 8 : 0); } },
        def:  { id: 'def',  name: 'Kiên Cố',   ico: '🛡️', color: '#ff8c00', bonus: (n) => n >= 6 ? '+8 Giáp' : n >= 4 ? '+5 Giáp' : '+2 Giáp', apply: (p, n) => { p.synArmor += (n >= 6 ? 8 : n >= 4 ? 5 : n >= 2 ? 2 : 0); } }
    };

    // 40 VŨ KHÍ TOÁN HỌC ĐA DẠNG (CHUẨN BROTATO!)
    // kinds: melee, sweep, ranged, shotgun, sniper, sin, boomerang, aoe, chain, frost
    const WEAPONS = {
        // --- NHÓM CẬN CHIẾN & QUÉT (12 vũ khí) ---
        ruler:        { id:'ruler',        ico:'📏', name:'Thước Laser',     tag:'geo',  kind:'melee',     dmg:18, cd:0.70, range:120, cost:15, desc:'Đâm thẳng tốc độ cao, xuyên nhiều quái.' },
        setsquare:    { id:'setsquare',    ico:'📐', name:'Ê-ke 90°',        tag:'geo',  kind:'melee',     dmg:21, cd:0.78, range:115, cost:17, critBonus:18, desc:'Cạnh vuông sắc bén, +18% tỉ lệ Chí mạng.' },
        pi_shield:    { id:'pi_shield',    ico:'🛡️', name:'Khiên Số π',      tag:'def',  kind:'sweep',     dmg:16, cd:1.00, range:110, cost:18, kb:240, desc:'Quét vòng 360° đẩy lùi quái áp sát.' },
        sigma_hammer: { id:'sigma_hammer', ico:'🔨', name:'Búa Sigma Σ',     tag:'def',  kind:'melee',     dmg:36, cd:1.28, range:125, cost:24, kb:260, desc:'Đập siêu nặng + đẩy lùi mạnh.' },
        vector_blade: { id:'vector_blade', ico:'🗡️', name:'Kiếm Vector v⃗',   tag:'geo',  kind:'melee',     dmg:22, cd:0.62, range:125, cost:20, desc:'Kiếm chém nhanh, tầm đâm dài.' },
        sqrt_axe:     { id:'sqrt_axe',     ico:'🪓', name:'Rìu Căn Bậc √',   tag:'alg',  kind:'sweep',     dmg:27, cd:1.12, range:118, cost:22, kb:170, desc:'Chém vòng rộng gây sát thương lớn.' },
        deriv_scythe: { id:'deriv_scythe', ico:'🌙', name:'Liềm Đạo Hàm',    tag:'calc', kind:'sweep',     dmg:30, cd:1.05, range:130, cost:26, critBonus:12, desc:'Quét lưỡi liềm rộng, Crit cực đau.' },
        abs_staff:    { id:'abs_staff',    ico:'🦯', name:'Gậy Tuyệt Đối |x|',tag:'def', kind:'melee',     dmg:20, cd:0.76, range:135, cost:18, kb:190, desc:'Tầm gậy rất dài, đẩy lùi an toàn.' },
        asymptote:    { id:'asymptote',    ico:'🔱', name:'Thương Tiệm Cận', tag:'calc', kind:'melee',     dmg:28, cd:0.88, range:155, cost:24, desc:'Cây thương dài nhất game, đâm xuyên từ xa.' },
        factorial:    { id:'factorial',    ico:'🏏', name:'Chùy Giai Thừa !',tag:'alg',  kind:'melee',     dmg:42, cd:1.42, range:115, cost:26, kb:300, desc:'Chùy n! siêu sát thương, hất văng quái.' },
        polygon_saw:  { id:'polygon_saw',  ico:'⚙️', name:'Cưa Đa Giác',     tag:'geo',  kind:'sweep',     dmg:13, cd:0.46, range:96,  cost:22, desc:'Cưa quay liên tục cắt nát quái gần.' },
        matrix_whip:  { id:'matrix_whip',  ico:'⛓️', name:'Roi Ma Trận',     tag:'def',  kind:'sweep',     dmg:20, cd:0.82, range:140, cost:22, kb:130, desc:'Quét roi phạm vi cực rộng.' },

        // --- NHÓM SÚNG BẮN TIA / LIÊN THANH / SHOTGUN / SNIPER (12 vũ khí) ---
        compass:      { id:'compass',      ico:'🏹', name:'Compa Xuyên',     tag:'geo',  kind:'ranged',    dmg:20, cd:0.82, range:370, cost:18, pierce:2, critBonus:15, desc:'Bắn mũi nhọn xuyên 2 quái, +15% Crit.' },
        quad_smg:     { id:'quad_smg',     ico:'🔫', name:'Liên Thanh x²',   tag:'alg',  kind:'ranged',    dmg:9,  cd:0.32, range:310, cost:21, pierce:1, desc:'Tốc bắn cực nhanh như mưa đạn.' },
        frac_shotgun: { id:'frac_shotgun', ico:'💥', name:'Shotgun Phân Số', tag:'alg',  kind:'shotgun',   dmg:10, cd:1.10, range:250, cost:22, pellets:5, desc:'Bắn chùm 5 tia a/b càn quét cận tầm.' },
        log_sniper:   { id:'log_sniper',   ico:'🎯', name:'Súng Tỉa log(x)', tag:'calc', kind:'sniper',    dmg:48, cd:1.55, range:520, cost:26, pierce:3, critBonus:35, desc:'Tầm siêu xa, xuyên 3 quái, +35% Crit!' },
        prime_pistol: { id:'prime_pistol', ico:'🔢', name:'Súng Nguyên Tố',  tag:'alg',  kind:'ranged',    dmg:17, cd:0.62, range:340, cost:16, pierce:1, critBonus:10, desc:'Súng lục 2-3-5-7 cân bằng, giá rẻ.' },
        prob_dice:    { id:'prob_dice',    ico:'🎲', name:'Súng Xác Suất',   tag:'alg',  kind:'ranged',    dmg:18, cd:0.75, range:340, cost:20, pierce:1, critBonus:40, desc:'+40% tỉ lệ Chí Mạng may rủi cực gắt!' },
        binom_cannon: { id:'binom_cannon', ico:'💣', name:'Pháo Nhị Thức',   tag:'alg',  kind:'shotgun',   dmg:14, cd:1.25, range:280, cost:26, pellets:4, desc:'Bắn 4 viên pháo khai triển (a+b)ⁿ.' },
        angle_bow:    { id:'angle_bow',    ico:'🎀', name:'Nỏ Góc Nhọn θ',   tag:'trig', kind:'ranged',    dmg:23, cd:0.78, range:390, cost:20, pierce:2, desc:'Tên góc nhọn bay siêu nhanh, xuyên 2.' },
        poly_rifle:   { id:'poly_rifle',   ico:'⚡', name:'Trường Đa Thức',  tag:'alg',  kind:'ranged',    dmg:14, cd:0.46, range:350, cost:24, pierce:2, desc:'Bắn liên tục xuyên 2 quái.' },
        radian_dart:  { id:'radian_dart',  ico:'📍', name:'Phi Tiêu Radian', tag:'trig', kind:'ranged',    dmg:12, cd:0.42, range:320, cost:17, pierce:1, critBonus:15, desc:'Ném phi tiêu nhanh, dễ nổ Crit.' },
        pythagoras:   { id:'pythagoras',   ico:'🔺', name:'Nỏ Pythagoras',   tag:'geo',  kind:'shotgun',   dmg:13, cd:0.95, range:320, cost:24, pellets:3, desc:'Bắn 3 tia hình tam giác a²+b²=c².' },
        coord_laser:  { id:'coord_laser',  ico:'📡', name:'Laser Oxyz',      tag:'geo',  kind:'sniper',    dmg:38, cd:1.25, range:470, cost:28, pierce:4, critBonus:20, desc:'Tia laser không gian xuyên tới 4 quái!' },

        // --- NHÓM ĐẠN ĐỒ THỊ & QUỸ ĐẠO ĐẶC BIỆT (8 vũ khí) ---
        sin_gun:      { id:'sin_gun',      ico:'📈', name:'Súng Sóng sin',   tag:'trig', kind:'sin',       dmg:15, cd:0.76, range:350, cost:19, pierce:2, desc:'Đạn lượn theo đồ thị sin(x), xuyên 2.' },
        cos_gun:      { id:'cos_gun',      ico:'🌊', name:'Súng Sóng cos',   tag:'trig', kind:'sin',       dmg:17, cd:0.80, range:360, cost:20, pierce:3, desc:'Đạn cos(x) biên độ rộng, xuyên 3.' },
        parabola_bmg: { id:'parabola_bmg', ico:'🪃', name:'Boomerang x²',    tag:'alg',  kind:'boomerang', dmg:20, cd:0.95, range:340, cost:22, pierce:6, desc:'Bay đi rồi quay về chém quái 2 lượt!' },
        trig_disc:    { id:'trig_disc',    ico:'💿', name:'Đĩa Lượng Giác',  tag:'trig', kind:'boomerang', dmg:16, cd:0.76, range:310, cost:21, pierce:5, desc:'Đĩa vòng tròn đơn vị xoay cắt cực nhanh.' },
        tan_ray:      { id:'tan_ray',      ico:'☄️', name:'Tia tan(x)',      tag:'trig', kind:'sniper',    dmg:32, cd:1.10, range:420, cost:23, pierce:3, desc:'Tia dốc đứng xuyên phá đường thẳng.' },
        exp_orb:      { id:'exp_orb',      ico:'🔥', name:'Cầu Hàm Mũ eˣ',   tag:'calc', kind:'aoe',       dmg:24, cd:1.15, range:330, cost:26, aoe:85, desc:'Cầu eˣ phát nổ bùng phát cực lớn!' },
        hyperbola:    { id:'hyperbola',    ico:'⏳', name:'Pháo Hyperbol',   tag:'geo',  kind:'shotgun',   dmg:12, cd:0.88, range:300, cost:21, pellets:3, desc:'Bắn 3 tia đối xứng nhánh 1/x.' },
        tangent_star: { id:'tangent_star', ico:'⭐', name:'Sao Tiếp Tuyến',  tag:'calc', kind:'boomerang', dmg:24, cd:1.05, range:360, cost:25, pierce:6, desc:'Phi tiêu tiếp tuyến xuyên hàng loạt quái.' },

        // --- NHÓM PHÉP NỔ AoE / SÉT CHUỖI / ĐÓNG BĂNG / HUYỀN THOẠI (8 vũ khí) ---
        integral_staff:{id:'integral_staff',ico:'🪄',name:'Trượng ∫ AoE',    tag:'calc', kind:'aoe',       dmg:22, cd:1.12, range:330, cost:23, aoe:80, desc:'Cầu tích phân nổ lan diện rộng.' },
        deriv_coil:   { id:'deriv_coil',   ico:'⚡', name:'Cuộn Sét d/dx',   tag:'calc', kind:'chain',     dmg:16, cd:0.90, range:300, cost:22, chains:3, desc:'Giật sét đạo hàm lan 3 quái liên tiếp.' },
        lim_frost:    { id:'lim_frost',    ico:'❄️', name:'Cầu Băng lim',    tag:'calc', kind:'frost',     dmg:14, cd:0.85, range:330, cost:21, aoe:68, desc:'Nổ băng làm chậm quái 45% cực an toàn.' },
        delta_bomb:   { id:'delta_bomb',   ico:'🧨', name:'Bom Delta Δ',     tag:'alg',  kind:'aoe',       dmg:32, cd:1.38, range:310, cost:25, aoe:98, desc:'Bom b²−4ac nổ diện tích siêu rộng!' },
        tesla_pi:     { id:'tesla_pi',     ico:'🌩️', name:'Tháp Sét π',      tag:'def',  kind:'chain',     dmg:20, cd:1.05, range:320, cost:25, chains:4, desc:'Sét chuỗi giật tới 4 quái cùng lúc!' },
        euclid_tome:  { id:'euclid_tome',  ico:'📘', name:'Sách Euclid',     tag:'geo',  kind:'chain',     dmg:18, cd:0.86, range:310, cost:23, chains:3, critBonus:15, desc:'Phép hình học giật chuỗi +15% Crit.' },
        casio_bot:    { id:'casio_bot',    ico:'🧮', name:'Máy Tính Casio',  tag:'def',  kind:'ranged',    dmg:15, cd:0.48, range:380, cost:26, pierce:2, desc:'Trợ thủ Casio tự tính & xả tia siêu đều.' },
        infinity_core:{ id:'infinity_core',ico:'♾️', name:'Lõi Vô Cực ∞',    tag:'calc', kind:'aoe',       dmg:36, cd:1.05, range:380, cost:34, aoe:105, desc:'Vũ khí tối thượng nổ sóng vô cực!' }
    };

    // 18 VẬT PHẨM NỘI TẠI CHUẨN BROTATO (TĂNG CHỈ SỐ NÀY · GIẢM CHỈ SỐ KIA — BUILD CHIẾN THUẬT!)
    const ITEMS = [
        { id:'glasses',  ico:'👓', name:'Kính Lúp lim',        cost:22, tier:1, desc:'+16% Chí Mạng, +30 Tầm hút | -1 Giáp', apply: p => { p.crit += 16; p.pickup += 30; p.armor -= 1; } },
        { id:'boots',    ico:'👟', name:'Giày Vector v⃗',       cost:20, tier:1, desc:'+18% Tốc chạy | -10 HP tối đa', apply: p => { p.spdPct += 18; p.maxHp = Math.max(35, p.maxHp - 10); p.hp = Math.min(p.hp, p.maxHp); } },
        { id:'matrix',   ico:'🧱', name:'Giáp Ma Trận',        cost:28, tier:2, desc:'+5 Giáp, +25 HP tối đa | -10% Tốc chạy', apply: p => { p.armor += 5; p.maxHp += 25; p.hp += 25; p.spdPct = Math.max(-35, p.spdPct - 10); } },
        { id:'coffee',   ico:'☕', name:'Cà Phê Giải Tích',    cost:26, tier:2, desc:'+24% Tốc bắn | -12% Sát thương', apply: p => { p.atkPct += 24; p.dmgPct -= 12; } },
        { id:'magnet',   ico:'🧲', name:'Nam Châm ∞',          cost:18, tier:1, desc:'+90 Tầm hút vật liệu, +1.5 Hồi máu/s | -5% Tốc chạy', apply: p => { p.pickup += 90; p.regen += 1.5; p.spdPct = Math.max(-35, p.spdPct - 5); } },
        { id:'crown',    ico:'👑', name:'Vương Miện Gauss',    cost:46, tier:3, desc:'+35% Sát thương, +18% Tốc bắn | -20 HP tối đa, -2 Giáp', apply: p => { p.dmgPct += 35; p.atkPct += 18; p.maxHp = Math.max(35, p.maxHp - 20); p.hp = Math.min(p.hp, p.maxHp); p.armor -= 2; } },
        { id:'medkit',   ico:'🌿', name:'Hồi Phục Euler',      cost:26, tier:2, desc:'+4 Hồi máu/giây, +15 HP tối đa | -10% Tốc bắn', apply: p => { p.regen += 4; p.maxHp += 15; p.hp += 15; p.atkPct = Math.max(-40, p.atkPct - 10); } },
        { id:'chalk',    ico:'🖍️', name:'Phấn Đột Biến',       cost:20, tier:1, desc:'+18% Sát thương | -6% Tốc bắn', apply: p => { p.dmgPct += 18; p.atkPct = Math.max(-40, p.atkPct - 6); } },
        { id:'abacus',   ico:'🧮', name:'Bàn Tính Cổ',         cost:24, tier:2, desc:'+20% Tốc bắn, +12% Chí mạng | -15 HP tối đa', apply: p => { p.atkPct += 20; p.crit += 12; p.maxHp = Math.max(35, p.maxHp - 15); p.hp = Math.min(p.hp, p.maxHp); } },
        { id:'prism',    ico:'💎', name:'Lăng Kính Newton',    cost:36, tier:3, desc:'+28% Chí Mạng, +20% Sát thương | -2 Giáp, -1 Hồi máu/s', apply: p => { p.crit += 28; p.dmgPct += 20; p.armor -= 2; p.regen = Math.max(0, p.regen - 1); } },
        { id:'shield2',  ico:'🛡️', name:'Lá Chắn Bernoulli',   cost:32, tier:2, desc:'+6 Giáp, +2 Hồi máu/s | -14% Sát thương', apply: p => { p.armor += 6; p.regen += 2; p.dmgPct -= 14; } },
        { id:'goldenpi', ico:'🪙', name:'Đồng Xu Pi Đen',      cost:28, tier:2, desc:'+35 HP tối đa, +16% Sát thương | -12% Tốc chạy', apply: p => { p.maxHp += 35; p.hp += 35; p.dmgPct += 16; p.spdPct = Math.max(-35, p.spdPct - 12); } },
        { id:'glasscan', ico:'🔥', name:'Pháo Thủy Tinh Δ',    cost:48, tier:4, desc:'+50% Sát thương, +20% Chí mạng | -30 HP tối đa, -3 Giáp', apply: p => { p.dmgPct += 50; p.crit += 20; p.maxHp = Math.max(35, p.maxHp - 30); p.hp = Math.min(p.hp, p.maxHp); p.armor -= 3; } },
        { id:'titanbk',  ico:'🗿', name:'Tượng Khối Lập Phương',cost:44, tier:4, desc:'+65 HP tối đa, +7 Giáp, +3 Hồi máu/s | -18% Tốc chạy, -12% Tốc bắn', apply: p => { p.maxHp += 65; p.hp += 65; p.armor += 7; p.regen += 3; p.spdPct = Math.max(-35, p.spdPct - 18); p.atkPct = Math.max(-40, p.atkPct - 12); } },
        { id:'overclk',  ico:'⚡', name:'Ép Xung Lượng Giác',  cost:38, tier:3, desc:'+32% Tốc bắn, +16% Tốc chạy | -2 Giáp, -1.5 Hồi máu/s', apply: p => { p.atkPct += 32; p.spdPct += 16; p.armor -= 2; p.regen = Math.max(0, p.regen - 1.5); } },
        { id:'vampire',  ico:'🩸', name:'Hàm Số Hút Máu',      cost:34, tier:3, desc:'+5 Hồi máu/giây, +12% Sát thương | -20 HP tối đa', apply: p => { p.regen += 5; p.dmgPct += 12; p.maxHp = Math.max(35, p.maxHp - 20); p.hp = Math.min(p.hp, p.maxHp); } },
        { id:'feather',  ico:'🪽', name:'Cánh Đạo Hàm Nhẹ',    cost:24, tier:2, desc:'+24% Tốc chạy, +10% Tốc bắn | -2 Giáp', apply: p => { p.spdPct += 24; p.atkPct += 10; p.armor -= 2; } },
        { id:'blackhole',ico:'🌀', name:'Hố Đen Tích Phân',    cost:42, tier:4, desc:'+140 Tầm hút, +28% Sát thương, +20 HP | -15% Tốc chạy', apply: p => { p.pickup += 140; p.dmgPct += 28; p.maxHp += 20; p.hp += 20; p.spdPct = Math.max(-35, p.spdPct - 15); } }
    ];

    // ============================================================
    // 🎨 BỘ SINH CÂU HỎI TOÁN TRỰC QUAN & PHẢN XẠ (VISUAL SVG QUIZ!)
    // ============================================================
    function svgGraph(pathD, color='#00f2ff') {
        return `<svg viewBox="0 0 100 70" style="width:100%;height:56px;display:block">
            <line x1="8" y1="35" x2="92" y2="35" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
            <line x1="50" y1="5" x2="50" y2="65" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
            <path d="${pathD}" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
    }

    function svgShape(inner) {
        return `<svg viewBox="0 0 100 70" style="width:100%;height:56px;display:block">${inner}</svg>`;
    }

    const GRAPH_BANK = [
        { name: 'y = sin(x) (đường hình sin)', path: 'M 8 35 Q 20 8, 32 35 T 56 35 T 80 35 T 92 22', color: '#00f2ff' },
        { name: 'y = x² (Parabol ngửa lên)',   path: 'M 18 10 Q 50 96, 82 10', color: '#ffe500' },
        { name: 'y = −x² (Parabol úp xuống)',  path: 'M 18 60 Q 50 -26, 82 60', color: '#ff2d78' },
        { name: 'y = |x| (hình chữ V)',        path: 'M 18 8 L 50 56 L 82 8', color: '#00ff9d' },
        { name: 'y = x (đường thẳng chéo lên)',path: 'M 15 62 L 85 8', color: '#38bdf8' },
        { name: 'y = x³ (đường cong bậc 3)',   path: 'M 22 64 C 44 62, 46 35, 50 35 C 54 35, 56 8, 78 6', color: '#bf5fff' },
        { name: 'y = 1/x (Hyperbol 2 nhánh)',  path: 'M 54 8 Q 56 32, 92 33 M 8 37 Q 44 38, 46 62', color: '#ff8c00' },
        { name: 'y = √x (cong từ gốc O)',      path: 'M 50 35 Q 60 15, 92 10', color: '#00ff9d' }
    ];

    const SHAPE_BANK = [
        { id:'tri',  q:'Hình nào là TAM GIÁC VUÔNG (có góc 90°)?', svg: svgShape('<polygon points="24,58 76,58 24,14" fill="rgba(0,242,255,0.16)" stroke="#00f2ff" stroke-width="2.6"/><rect x="24" y="48" width="10" height="10" fill="none" stroke="#ffe500" stroke-width="2"/>') },
        { id:'hex',  q:'Hình nào là LỤC GIÁC ĐỀU (6 cạnh)?',       svg: svgShape('<polygon points="50,8 75,21 75,49 50,62 25,49 25,21" fill="rgba(0,255,157,0.16)" stroke="#00ff9d" stroke-width="2.6"/>') },
        { id:'dia',  q:'Hình nào là HÌNH THOI (4 cạnh bằng nhau)?',svg: svgShape('<polygon points="50,8 82,35 50,62 18,35" fill="rgba(191,95,255,0.18)" stroke="#bf5fff" stroke-width="2.6"/>') },
        { id:'obt',  q:'Hình nào biểu diễn GÓC TÙ (> 90°)?',       svg: svgShape('<path d="M 82 54 L 46 54 L 18 20" fill="none" stroke="#ff2d78" stroke-width="3"/><path d="M 60 54 A 14 14 0 0 0 36 43" fill="none" stroke="#ffe500" stroke-width="2"/>') },
        { id:'par',  q:'Hình nào là HAI ĐƯỜNG THẲNG SONG SONG?',   svg: svgShape('<line x1="16" y1="22" x2="84" y2="22" stroke="#ffe500" stroke-width="3"/><line x1="16" y1="48" x2="84" y2="48" stroke="#ffe500" stroke-width="3"/>') },
        { id:'circ', q:'Hình nào là ĐƯỜNG TRÒN có bán kính R?',    svg: svgShape('<circle cx="50" cy="35" r="24" fill="rgba(0,242,255,0.12)" stroke="#00f2ff" stroke-width="2.6"/><line x1="50" y1="35" x2="74" y2="35" stroke="#ffe500" stroke-width="2.4"/><circle cx="50" cy="35" r="3" fill="#ffe500"/>') }
    ];

    const PIE_BANK = [
        { label: '1/2 (một nửa)',    svg: svgShape('<circle cx="50" cy="35" r="26" fill="rgba(255,255,255,0.08)" stroke="#00f2ff" stroke-width="2"/><path d="M50,35 L50,9 A26,26 0 0,1 50,61 Z" fill="#00f2ff"/>') },
        { label: '1/4 (một phần tư)',svg: svgShape('<circle cx="50" cy="35" r="26" fill="rgba(255,255,255,0.08)" stroke="#ffe500" stroke-width="2"/><path d="M50,35 L50,9 A26,26 0 0,1 76,35 Z" fill="#ffe500"/>') },
        { label: '3/4 (ba phần tư)', svg: svgShape('<circle cx="50" cy="35" r="26" fill="rgba(255,255,255,0.08)" stroke="#00ff9d" stroke-width="2"/><path d="M50,35 L50,9 A26,26 0 1,1 24,35 Z" fill="#00ff9d"/>') },
        { label: '1/3 (một phần ba)',svg: svgShape('<circle cx="50" cy="35" r="26" fill="rgba(255,255,255,0.08)" stroke="#ff2d78" stroke-width="2"/><path d="M50,35 L50,9 A26,26 0 0,1 72.5,48 Z" fill="#ff2d78"/>') }
    ];

    function genVisualQuestion() {
        const roll = Math.random();

        // 1. ĐỒ THỊ HÀM SỐ TRỰC QUAN (4 hình SVG!) — 24%
        if (roll < 0.24) {
            const picked = GRAPH_BANK.slice().sort(() => Math.random() - 0.5).slice(0, 4);
            const target = picked[ri(0, 3)];
            return {
                q: `📈 Đồ thị nào biểu diễn hàm số: ${target.name}?`,
                isVisual: true,
                opts: picked.map(g => ({ html: svgGraph(g.path, g.color), ok: g === target }))
            };
        }

        // 2. HÌNH HỌC TRỰC QUAN (4 hình SVG!) — 16%
        if (roll < 0.40) {
            const picked = SHAPE_BANK.slice().sort(() => Math.random() - 0.5).slice(0, 4);
            const target = picked[ri(0, 3)];
            return {
                q: `📐 ${target.q}`,
                isVisual: true,
                opts: picked.map(s => ({ html: s.svg, ok: s === target }))
            };
        }

        // 3. PHÂN SỐ BIỂU ĐỒ TRÒN TRỰC QUAN (4 hình SVG!) — 12%
        if (roll < 0.52) {
            const picked = PIE_BANK.slice().sort(() => Math.random() - 0.5);
            const target = picked[ri(0, 3)];
            return {
                q: `🥧 Hình tròn nào tô màu đúng phân số ${target.label}?`,
                isVisual: true,
                opts: picked.map(p => ({ html: p.svg, ok: p === target }))
            };
        }

        // 4. TỌA ĐỘ GÓC PHẦN TƯ TRỰC QUAN (Vẽ điểm trên trục Oxy!) — 12%
        if (roll < 0.64) {
            const quads = [
                { name: 'Góc phần tư I (+, +)',   px: 72, py: 18 },
                { name: 'Góc phần tư II (−, +)',  px: 28, py: 18 },
                { name: 'Góc phần tư III (−, −)', px: 28, py: 52 },
                { name: 'Góc phần tư IV (+, −)',  px: 72, py: 52 }
            ];
            const target = quads[ri(0, 3)];
            const qSvg = svgShape(`
                <line x1="8" y1="35" x2="92" y2="35" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
                <line x1="50" y1="4" x2="50" y2="66" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
                <text x="88" y="31" fill="#94a3b8" font-size="9">x</text>
                <text x="54" y="12" fill="#94a3b8" font-size="9">y</text>
                <circle cx="${target.px}" cy="${target.py}" r="6" fill="#ffe500"/>
                <text x="${target.px + 9}" y="${target.py + 3}" fill="#ffe500" font-size="10" font-weight="bold">M</text>
            `);
            return {
                q: `🧭 Điểm M (chấm vàng) nằm ở góc phần tư nào?`,
                qHtml: qSvg,
                isVisual: false,
                opts: quads.map(qd => ({ text: qd.name, ok: qd === target }))
            };
        }

        // 5. PHẢN XẠ TÍNH NHANH ĐỘNG (+ − × ÷ ^ √) — 14%
        if (roll < 0.78) {
            const k = ri(0, 4);
            let q = '', ans = 0;
            if (k === 0) { const a = ri(12, 55), b = ri(11, 49); ans = a + b; q = `⚡ Tính nhanh: ${a} + ${b} = ?`; }
            else if (k === 1) { const a = ri(4, 15), b = ri(3, 12); ans = a * b; q = `⚡ Tính nhanh: ${a} × ${b} = ?`; }
            else if (k === 2) { const a = ri(2, 9); ans = a * a; q = `⚡ Bình phương: ${a}² = ?`; }
            else if (k === 3) { ans = ri(4, 15); q = `⚡ Căn bậc 2: √${ans * ans} = ?`; }
            else { const b = ri(3, 12); ans = ri(3, 14); q = `⚡ Chia nhanh: ${b * ans} ÷ ${b} = ?`; }
            const set = new Set([ans]);
            while (set.size < 4) { const c = ans + (Math.random() > 0.5 ? 1 : -1) * ri(1, 7); if (c > 0 && c !== ans) set.add(c); }
            return { q, isVisual: false, opts: Array.from(set).sort(() => Math.random() - 0.5).map(v => ({ text: String(v), ok: v === ans })) };
        }

        // 6. KHO PHẢN XẠ IQ / QUY LUẬT / ĐỒNG HỒ / XÁC SUẤT / GIẢI TÍCH — 22%
        const quickPool = [
            { q: '⚡ Số nào LỚN NHẤT?', opts: ['2⁵ (32)', '5² (25)', '3³ (27)', '√625 (25)'], ansIdx: 0 },
            { q: '⚡ Số nào là SỐ NGUYÊN TỐ?', opts: ['29', '27', '33', '39'], ansIdx: 0 },
            { q: '⚡ Tam giác vuông có 2 cạnh 3 và 4 → Cạnh huyền = ?', opts: ['5', '6', '7', '√7'], ansIdx: 0 },
            { q: '⚡ Dãy Fibonacci: 1, 1, 2, 3, 5, 8, ?', opts: ['13', '11', '12', '15'], ansIdx: 0 },
            { q: '⚡ Quy luật: 2, 4, 8, 16, ?', opts: ['32', '24', '30', '64'], ansIdx: 0 },
            { q: '⚡ Quy luật: 3, 6, 12, 24, ?', opts: ['48', '36', '42', '50'], ansIdx: 0 },
            { q: '⚡ Biểu thức nào luôn bằng 1?', opts: ['sin²x + cos²x', 'sin(x) + cos(x)', 'log(100)', '2¹ − 0!'], ansIdx: 0 },
            { q: '⚡ Tổng 3 góc trong một tam giác luôn bằng?', opts: ['180°', '90°', '270°', '360°'], ansIdx: 0 },
            { q: '⚡ Đồng hồ chỉ đúng 3:00 — hai kim tạo góc?', opts: ['90°', '60°', '120°', '45°'], ansIdx: 0 },
            { q: '⚡ Đồng hồ chỉ đúng 6:00 — hai kim tạo góc?', opts: ['180°', '90°', '120°', '360°'], ansIdx: 0 },
            { q: '⚡ Tung 1 đồng xu công bằng, xác suất ra mặt Ngửa là?', opts: ['50% (1/2)', '25% (1/4)', '75% (3/4)', '100%'], ansIdx: 0 },
            { q: '⚡ Tung 1 xúc xắc 6 mặt, xác suất ra số Chẵn là?', opts: ['1/2', '1/3', '1/6', '2/3'], ansIdx: 0 },
            { q: '⚡ Số chính phương tiếp theo: 4, 9, 16, 25, ?', opts: ['36', '30', '35', '49'], ansIdx: 0 },
            { q: '⚡ Giá trị của 0! (không giai thừa) bằng?', opts: ['1', '0', '∞', 'Không xác định'], ansIdx: 0 },
            { q: '⚡ Diện tích hình tròn bán kính R là?', opts: ['πR²', '2πR', 'πR', '4πR²'], ansIdx: 0 },
            { q: '⚡ Đạo hàm của sin(x) là?', opts: ['cos(x)', '−cos(x)', '−sin(x)', 'tan(x)'], ansIdx: 0 },
            { q: '⚡ Đạo hàm của cos(x) là?', opts: ['−sin(x)', 'sin(x)', 'tan(x)', '−cos(x)'], ansIdx: 0 },
            { q: '⚡ Đạo hàm của eˣ là?', opts: ['eˣ', 'x·eˣ⁻¹', 'ln(x)', '1/x'], ansIdx: 0 },
            { q: '⚡ Đạo hàm của x³ là?', opts: ['3x²', 'x²', '3x', 'x⁴/4'], ansIdx: 0 },
            { q: '⚡ Giá trị của log₂(16) bằng?', opts: ['4', '8', '2', '3'], ansIdx: 0 },
            { q: '⚡ Giá trị của log₁₀(1000) bằng?', opts: ['3', '10', '100', '2'], ansIdx: 0 },
            { q: '⚡ ∫₀¹ 2x dx bằng bao nhiêu?', opts: ['1', '2', '0.5', '4'], ansIdx: 0 }
        ];
        const pick = quickPool[ri(0, quickPool.length - 1)];
        const mapped = pick.opts.map((txt, i) => ({ text: txt, ok: i === pick.ansIdx })).sort(() => Math.random() - 0.5);
        return { q: pick.q, isVisual: false, opts: mapped };
    }

    return { SYNERGIES, WEAPONS, WEAPON_IDS: Object.keys(WEAPONS), ITEMS, genVisualQuestion };
})();
