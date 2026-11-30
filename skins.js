/* =========================================================
   MathWorld Iconic Chibi Heroes & 10-Level Evolution Engine
   (skins.js v4.0 — 2026-12-01)
   - Focused 100% on Iconic Heroes (18 bespoke Chibi characters!)
   - 10-Level Character Enhancement (Đập Nhân Vật Lv.1 -> Lv.10)
     with visual evolutions, glowing auras, wings, crown, and
     scaling exclusive weapons & skills!
   - Keeps backwards compatibility for Admin AI custom skins.
   ========================================================= */
(function () {
    'use strict';

    const DEFAULT_SKIN = { set: 'doremon' };

    // Legacy arrays kept minimal for admin.html compatibility
    const BODIES = [{ id: 'potato', name: 'Chibi Sáng', ico: '🥔', price: 0, col: '#fde0b6', outline: '#b47d43', cheek: '#ff7b9c' }];
    const HAIRS  = [{ id: 'none', name: 'Mặc định', ico: '✨', price: 0 }];
    const SHIRTS = [{ id: 'math_tee', name: 'Áo π', ico: '👕', price: 0, col: '#0284c7', accent: '#38bdf8', badge: 'π' }];
    const PANTS  = [{ id: 'jeans', name: 'Quần Xanh', ico: '👖', price: 0, col: '#1d4ed8' }];

    // =========================================================
    // 10-LEVEL CHARACTER ENHANCEMENT TABLE (ĐẬP NHÂN VẬT 1 -> 10)
    // =========================================================
    const MAX_CHAR_LEVEL = 10;
    const CHAR_UPGRADE_TABLE = [
        null, // index 0 unused
        { from: 1, to: 2,  cost: 80,   rate: 92, milestone: '' },
        { from: 2, to: 3,  cost: 130,  rate: 82, milestone: '✨ Mở khóa Hào Quang Đặc Trưng Nhân Vật' },
        { from: 3, to: 4,  cost: 200,  rate: 72, milestone: '' },
        { from: 4, to: 5,  cost: 300,  rate: 60, milestone: '🔥 TIẾN HÓA I: Biến Hình Đặc Trưng + Skin Vũ Khí Bậc 2!' },
        { from: 5, to: 6,  cost: 420,  rate: 48, milestone: '' },
        { from: 6, to: 7,  cost: 580,  rate: 36, milestone: '💎 THỨC TỈNH: Mở khóa Biểu Tượng Độc Bản Nhân Vật!' },
        { from: 7, to: 8,  cost: 780,  rate: 26, milestone: '⚡ TIẾN HÓA II: Trạng Thái Chiến Thần + Skin Vũ Khí Bậc 3!' },
        { from: 8, to: 9,  cost: 1050, rate: 17, milestone: '' },
        { from: 9, to: 10, cost: 1400, rate: 10, milestone: '👑 TỐI THƯỢNG LV.10: Hình Thái Thần Thoại Độc Bản + Skin Vũ Khí Bậc 4!' }
    ];

    function getUpgradeSpec(currentLv) {
        const lv = Math.max(1, Math.min(MAX_CHAR_LEVEL, Number(currentLv) || 1));
        if (lv >= MAX_CHAR_LEVEL) return null;
        return CHAR_UPGRADE_TABLE[lv];
    }

    function getCharLevelStats(lv) {
        const l = Math.max(1, Math.min(MAX_CHAR_LEVEL, Number(lv) || 1));
        const dmgMul = 1 + (l - 1) * 0.11;
        const cdMul = Math.max(0.68, 1 - (l - 1) * 0.035);
        const hpBonus = (l - 1) * 10;
        const startTier = l >= 10 ? 4 : (l >= 8 ? 3 : (l >= 5 ? 2 : 1));
        const tierLabel = l >= 10 ? '👑 TỐI THƯỢNG' : (l >= 8 ? '🔥 CHIẾN THẦN' : (l >= 5 ? '✨ TIẾN HÓA' : (l >= 3 ? '💠 TINH ANH' : '⚪ CƠ BẢN')));
        const tierColor = l >= 10 ? '#ffe500' : (l >= 8 ? '#ff2d78' : (l >= 5 ? '#c084fc' : (l >= 3 ? '#38bdf8' : '#94a3b8')));
        return { lv: l, dmgMul, cdMul, hpBonus, startTier, tierLabel, tierColor };
    }

    // 10 Visual Signature Skill Templates
    const SKILL_TYPES = [
        { type: 'lightning',     ico: '⚡', label: 'Sấm Sét Chuỗi',      defaultColor: '#ffe500', desc: 'Giật tia sét chuỗi xuyên 3 quái xung quanh' },
        { type: 'fire_ring',     ico: '🔥', label: 'Vòng Lửa Bùng Nổ',   defaultColor: '#ff5722', desc: 'Bùng phát sóng lửa 360° thiêu đốt quái ở gần' },
        { type: 'star_nova',     ico: '🌟', label: 'Mưa Ngôi Sao',       defaultColor: '#ff2d78', desc: 'Bắn 6 ngôi sao năng lượng tỏa tròn cực đẹp' },
        { type: 'ice_wave',      ico: '❄️', label: 'Sóng Băng Đóng Cứng', defaultColor: '#00f2ff', desc: 'Phát sóng băng làm chậm & gây sát thương quái' },
        { type: 'magnet_vortex', ico: '🌀', label: 'Xoáy Hút Thần Kỳ',   defaultColor: '#38bdf8', desc: 'Hút mạnh XP/Xu & phát xung đẩy lùi quái' },
        { type: 'blade_orbit',   ico: '🗡️', label: 'Kiếm / Gậy Xoay',    defaultColor: '#00ff9d', desc: 'Vung luồng vũ khí xoay tròn bảo vệ quanh người' },
        { type: 'dash_slash',    ico: '⚔️', label: 'Chém Chữ Thập X',    defaultColor: '#ef4444', desc: 'Tung 2 nhát chém chữ X tốc độ ánh sáng' },
        { type: 'emp_blast',     ico: '📡', label: 'Xung EMP Tê Liệt',   defaultColor: '#00f2ff', desc: 'Sóng điện từ làm choáng & giật điện quái' },
        { type: 'meteor_rain',   ico: '☄️', label: 'Mưa Thiên Thạch',    defaultColor: '#f97316', desc: 'Gọi 3 thiên thạch rơi nổ tung đầu quái' },
        { type: 'arcane_nova',   ico: '🔮', label: 'Hắc Động Vi Phân',   defaultColor: '#c084fc', desc: 'Vòng phép tím nén quái & gây sát thương lớn' }
    ];

    // =========================================================
    // 18 ICONIC HEROES (BESPOKE CHIBI ART + EXCLUSIVE WEAPONS)
    // =========================================================
    const SETS = [
        {
            id: 'doremon', name: 'Mèo Máy Doremon', ico: '🐱', price: 0, group: 'anime',
            desc: 'Tân Thủ Miễn Phí! Mèo máy xanh tròn, mũi đỏ, chuông vàng & túi 4D (Lv.5 gắn Chong Chóng Tre)',
            aura: '#38bdf8',
            weapon: { id: 'sig_doremon', name: 'Chong Chóng Tre', ico: '🚁', kind: 'boomerang', tag: 'geo', dmg: 18, cd: 0.92, range: 265, pierce: 3, cost: 20, desc: 'Boomerang bay xoay xuyên quái rồi quay về!' },
            skill: { type: 'magnet_vortex', name: '🌀 Túi Thần Kỳ 4D', desc: 'Tạo xoáy hút XP/Xu toàn sân & đẩy lùi quái', color: '#38bdf8' }
        },
        {
            id: 'minion', name: 'Minion Chuối Vàng', ico: '🍌', price: 360, group: 'idol',
            desc: 'Viên nhộng vàng, kính bạc to tròn, yếm bò xanh & găng tay đen (Lv.5 đội Vương Miện Minion)',
            aura: '#fde047',
            weapon: { id: 'sig_minion', name: 'Súng Phóng Chuối', ico: '🍌', kind: 'shotgun', tag: 'alg', dmg: 13, cd: 0.90, range: 230, pellets: 3, cost: 20, desc: 'Bắn chùm 3 quả chuối tốc độ cao!' },
            skill: { type: 'ice_wave', name: '🍌 Sóng Banana Freeze', desc: 'Phóng sóng chuối làm chậm quái xung quanh', color: '#fde047' }
        },
        {
            id: 'capybara', name: 'Capybara Chill', ico: '🍊', price: 420, group: 'idol',
            desc: 'Bộ trưởng ngoại giao nâu tròn mắt lim dim đội quả quýt trên đầu (Lv.5 đeo Kính Râm + Quýt 2 tầng)',
            aura: '#fb923c',
            weapon: { id: 'sig_capybara', name: 'Quýt Thần Xoay', ico: '🍊', kind: 'boomerang', tag: 'def', dmg: 19, cd: 0.88, range: 270, pierce: 4, cost: 20, desc: 'Ném trái quýt xoay xuyên đàn quái rồi bay về!' },
            skill: { type: 'ice_wave', name: '🍊 Hào Quang Siêu Chill', desc: 'Tỏa sóng cam làm chậm & xoa dịu đàn quái', color: '#fb923c' }
        },
        {
            id: 'tungtung', name: 'Tung Tung Sahur', ico: '🪵', price: 440, group: 'idol',
            desc: 'Khúc gỗ mắt to huyền thoại cầm gậy bóng chày (Lv.5 gậy rực lửa vàng cực gắt)',
            aura: '#d97706',
            weapon: { id: 'sig_tungtung', name: 'Gậy Gỗ Sahur', ico: '🏏', kind: 'sweep', tag: 'geo', dmg: 26, cd: 1.02, range: 122, kb: 220, cost: 20, desc: 'Quét gậy 360° hất văng đàn quái!' },
            skill: { type: 'blade_orbit', name: '🌪️ Bão Gậy Xoay Tròn', desc: 'Vung gậy gỗ tạo luồng xung kích xoay quanh người', color: '#f59e0b' }
        },
        {
            id: 'conan', name: 'Thám Tử Conan', ico: '🔍', price: 480, group: 'anime',
            desc: 'Kính cận to tròn, tóc chỏm nhọn, vest xanh & nơ đỏ đổi giọng (Lv.5 Kính Lóe Sáng Trinh Thám)',
            aura: '#3b82f6',
            weapon: { id: 'sig_conan', name: 'Bóng Đá Siêu Lực', ico: '⚽', kind: 'sniper', tag: 'geo', dmg: 28, cd: 0.96, range: 350, pierce: 3, critBonus: 18, cost: 20, desc: 'Sút bóng tăng lực xuyên 3 quái cực mạnh!' },
            skill: { type: 'emp_blast', name: '⌚ Kim Gây Mê Tê Liệt', desc: 'Bắn sóng gây mê làm chậm & tê liệt đàn quái', color: '#38bdf8' }
        },
        {
            id: 'ninja', name: 'Ninja Làng Toán', ico: '🥷', price: 480, group: 'hero',
            desc: 'Băng đô thép đỏ, áo choàng hắc ảnh & phi tiêu tốc độ ánh sáng',
            aura: '#ef4444',
            weapon: { id: 'sig_ninja', name: 'Phi Tiêu Fuma', ico: '💠', kind: 'shotgun', tag: 'geo', dmg: 15, cd: 0.80, range: 255, pellets: 3, cost: 20, desc: 'Ném quạt 3 phi tiêu siêu bén!' },
            skill: { type: 'dash_slash', name: '⚔️ Chém Chữ Thập X', desc: 'Tung 2 đường kiếm đỏ chữ X cắt xuyên quái', color: '#ef4444' }
        },
        {
            id: 'j97', name: 'Đom Đóm J97', ico: '✨', price: 520, group: 'idol',
            desc: 'Tóc mullet vàng khói, kính râm vàng, áo khoác J97 & đàn đom đóm bay quanh (Lv.5 Siêu Đom Đóm)',
            aura: '#ffe500',
            weapon: { id: 'sig_j97', name: 'Mic Đom Đóm', ico: '🎤', kind: 'firefly', tag: 'trig', dmg: 18, cd: 0.76, range: 295, pierce: 2, cost: 20, desc: 'Bắn đàn đom đóm phát sáng bay lượn truy đuổi quái!' },
            skill: { type: 'fire_ring', name: '✨ Bùng Nổ Đom Đóm', desc: 'Tỏa vòng sáng vàng đom đóm đốt cháy quái ở gần', color: '#ffe500' }
        },
        {
            id: 'pika', name: 'Chuột Điện Pika', ico: '⚡', price: 540, group: 'anime',
            desc: 'Tai nhọn chóp đen, má tròn đỏ phát điện & đuôi tia sét vàng (Lv.5 Tia Sét Quanh Má)',
            aura: '#facc15',
            weapon: { id: 'sig_pika', name: 'Đuôi Sét Cao Thế', ico: '⚡', kind: 'chain', tag: 'calc', dmg: 18, cd: 0.96, range: 240, chains: 4, cost: 20, desc: 'Phóng tia điện giật lan 4 quái!' },
            skill: { type: 'lightning', name: '⚡ 100.000 Vôn', desc: 'Gọi tia sét đánh chuỗi cực mạnh vào 3 quái gần nhất', color: '#ffe500' }
        },
        {
            id: 'naruto', name: 'Ninja Cửu Vĩ Naruto', ico: '🦊', price: 560, group: 'anime',
            desc: 'Tóc vàng dựng, băng trán Làng Lá, 3 ria má & áo cam-đen (Lv.5 bật Chakra Cửu Vĩ rực đỏ!)',
            aura: '#ff7a00',
            weapon: { id: 'sig_naruto', name: 'Cầu Rasengan', ico: '🌀', kind: 'frost', tag: 'calc', dmg: 22, cd: 0.92, range: 270, aoe: 66, cost: 20, desc: 'Ném cầu xoáy Rasengan nổ lan diện rộng!' },
            skill: { type: 'blade_orbit', name: '🦊 Bão Xoáy Cửu Vĩ', desc: 'Tạo vòng xoáy Chakra cam quét sạch quái xung quanh', color: '#ff7a00' }
        },
        {
            id: 'luffy', name: 'Vua Hải Tặc Luffy', ico: '👒', price: 580, group: 'anime',
            desc: 'Mũ rơm băng đỏ, vết sẹo dưới mắt & áo gile đỏ (Lv.5 bật Hơi Nước Gear 2 · Lv.8 Haki Bá Vương)',
            aura: '#ef4444',
            weapon: { id: 'sig_luffy', name: 'Cú Đấm Cao Su', ico: '🥊', kind: 'sweep', tag: 'def', dmg: 27, cd: 0.92, range: 130, kb: 230, cost: 20, desc: 'Đấm Gum-Gum tầm xa hất bay cả đàn quái!' },
            skill: { type: 'fire_ring', name: '🔥 Gear 2: Hỏa Quyền', desc: 'Bùng phát sóng xung kích đỏ rực thiêu đốt quái gần', color: '#ef4444' }
        },
        {
            id: 'spiderman', name: 'Người Nhện Spider', ico: '🕷️', price: 580, group: 'hero',
            desc: 'Giáp đỏ-xanh họa tiết mạng nhện & mắt trắng sắc bén (Lv.5 mọc 4 Chân Nhện Iron-Spider vàng!)',
            aura: '#ef4444',
            weapon: { id: 'sig_spider', name: 'Súng Bắn Tơ Nhện', ico: '🕸️', kind: 'shotgun', tag: 'trig', dmg: 15, cd: 0.82, range: 265, pellets: 3, cost: 20, desc: 'Bắn quạt 3 tia tơ nhện siêu tốc!' },
            skill: { type: 'ice_wave', name: '🕸️ Mạng Nhện Trói Buộc', desc: 'Tung lưới tơ diện rộng làm chậm mạnh toàn bộ quái', color: '#38bdf8' }
        },
        {
            id: 'astro', name: 'Phi Hành Gia', ico: '👨‍🚀', price: 580, group: 'hero',
            desc: 'Mũ kính không gian phản quang & bộ đồ du hành vũ trụ NASA',
            aura: '#60a5fa',
            weapon: { id: 'sig_astro', name: 'Đĩa Bay Plasma', ico: '🛸', kind: 'boomerang', tag: 'geo', dmg: 21, cd: 0.88, range: 285, pierce: 4, cost: 20, desc: 'Đĩa bay plasma bay xuyên rồi quay về!' },
            skill: { type: 'meteor_rain', name: '☄️ Mưa Thiên Thạch', desc: 'Gọi 3 thiên thạch rơi nổ AoE ngay trên đầu quái', color: '#f97316' }
        },
        {
            id: 'cyber', name: 'Cyberpunk 2099', ico: '🤖', price: 600, group: 'hero',
            desc: 'Kính visor neon phát sáng, tai nghe & giáp công nghệ tương lai',
            aura: '#00f2ff',
            weapon: { id: 'sig_cyber', name: 'Railgun Laser 2099', ico: '🔫', kind: 'sniper', tag: 'alg', dmg: 30, cd: 1.02, range: 365, pierce: 4, critBonus: 20, cost: 20, desc: 'Tia laser bắn tỉa xuyên 4 mục tiêu!' },
            skill: { type: 'emp_blast', name: '📡 Quá Tải EMP', desc: 'Phát xung điện từ làm chậm & giật sét quái vật', color: '#00f2ff' }
        },
        {
            id: 'ironman', name: 'Người Sắt Iron', ico: '🦾', price: 640, group: 'hero',
            desc: 'Giáp Mark đỏ-vàng kim & Lò Hồ Quang xanh giữa ngực (Lv.5 mở Cánh Phản Lực Nano!)',
            aura: '#f59e0b',
            weapon: { id: 'sig_ironman', name: 'Tia Repulsor Nano', ico: '⚡', kind: 'sniper', tag: 'alg', dmg: 31, cd: 0.96, range: 375, pierce: 4, critBonus: 22, cost: 20, desc: 'Bắn chùm tia năng lượng xuyên 4 quái!' },
            skill: { type: 'lightning', name: '💠 Pháo Lò Hồ Quang', desc: 'Xả tia năng lượng xanh giật xuyên 3 mục tiêu gần nhất', color: '#00f2ff' }
        },
        {
            id: 'sontung', name: 'Sếp Tùng M-TP', ico: '🕶️', price: 650, group: 'idol',
            desc: 'Tóc dấu phẩy bạch kim 6/4, vest đỏ-hồng cổ lọ đen & micro siêu sao (Lv.5 Hào Quang Sky)',
            aura: '#ff2d78',
            weapon: { id: 'sig_sontung', name: 'Guitar Sân Khấu', ico: '🎸', kind: 'ranged', tag: 'trig', dmg: 22, cd: 0.72, range: 295, pierce: 3, cost: 20, desc: 'Phóng sóng nhạc xuyên thủng 3 quái!' },
            skill: { type: 'star_nova', name: '🌟 Hào Quang Sân Khấu', desc: 'Bắn 6 ngôi sao hồng rực xuyên qua quái vật', color: '#ff2d78' }
        },
        {
            id: 'goku', name: 'Siêu Chiến Binh Goku', ico: '🔥', price: 680, group: 'anime',
            desc: 'Tóc dựng nhọn & võ phục cam-xanh (Lv.5 hóa Super Saiyan Vàng · Lv.8 hóa Saiyan Thần Xanh!)',
            aura: '#f59e0b',
            weapon: { id: 'sig_goku', name: 'Sóng Kamehameha', ico: '🔵', kind: 'sniper', tag: 'calc', dmg: 32, cd: 0.98, range: 390, pierce: 5, critBonus: 20, cost: 20, desc: 'Chưởng chùm sóng Kamehameha xuyên 5 quái!' },
            skill: { type: 'fire_ring', name: '🔥 Khí Công Siêu Xayda', desc: 'Bùng nổ khí công hoàng kim quét bay mọi quái quanh thân', color: '#ffe500' }
        },
        {
            id: 'mage', name: 'Pháp Sư Giải Tích', ico: '🧙', price: 680, group: 'hero',
            desc: 'Mũ nhọn phù thủy sao vàng, áo choàng tím & phép tích phân cổ đại',
            aura: '#c084fc',
            weapon: { id: 'sig_mage', name: 'Trượng Tích Phân ∫', ico: '🪄', kind: 'frost', tag: 'calc', dmg: 21, cd: 0.92, range: 285, aoe: 70, cost: 20, desc: 'Cầu phép nổ diện rộng làm chậm quái!' },
            skill: { type: 'arcane_nova', name: '🔮 Hắc Động Vi Phân', desc: 'Tạo vòng phép tím khổng lồ làm chậm & nghiền nát quái', color: '#c084fc' }
        },
        {
            id: 'gojo', name: 'Chú Thuật Sư Gojo', ico: '👁️', price: 720, group: 'anime',
            desc: 'Tóc trắng dựng, bịt mắt đen & áo cổ cao Jujutsu (Lv.5 lộ Lục Nhãn Xanh · Lv.8 cầu Hư Thức Tử!)',
            aura: '#a855f7',
            weapon: { id: 'sig_gojo', name: 'Cầu Hư Thức Tử', ico: '🟣', kind: 'frost', tag: 'calc', dmg: 25, cd: 0.94, range: 300, aoe: 76, cost: 20, desc: 'Phóng cầu tím Hư Thức nổ lan & làm chậm quái!' },
            skill: { type: 'arcane_nova', name: '👁️ Vô Lượng Không Xứ', desc: 'Mở lãnh địa tím đóng băng & nghiền nát đàn quái', color: '#a855f7' }
        }
    ];

    // Dynamic custom skins loaded from Firestore (admin.html)
    const CUSTOM_SETS = [];
    const IMG_CACHE = new Map();

    function getCachedImage(dataUrl) {
        if (!dataUrl) return null;
        let rec = IMG_CACHE.get(dataUrl);
        if (!rec) {
            const img = new Image();
            rec = { img, loaded: false };
            img.onload = () => { rec.loaded = true; };
            img.src = dataUrl;
            IMG_CACHE.set(dataUrl, rec);
        }
        return rec.loaded ? rec.img : null;
    }

    function registerCustomSkins(list) {
        CUSTOM_SETS.length = 0;
        if (!Array.isArray(list)) return;
        list.forEach(cs => {
            if (!cs || !cs.id) return;
            if (cs.spriteDataUrl) getCachedImage(cs.spriteDataUrl);
            CUSTOM_SETS.push({
                id: String(cs.id),
                name: String(cs.name || 'Nhân Vật Độc Quyền'),
                ico: String(cs.ico || '🌟'),
                price: Number(cs.price || 0),
                group: 'custom',
                exclusive: !!cs.exclusive,
                desc: String(cs.desc || 'Nhân vật đặc biệt từ Admin'),
                aura: cs.aura || '#ffe500',
                badge: cs.badge || '★',
                skinCol: cs.skinCol || '#fde0b6',
                shirtCol: cs.shirtCol || '#7c3aed',
                accentCol: cs.accentCol || '#ffe500',
                pantsCol: cs.pantsCol || '#0f172a',
                hair: cs.hair || 'crown',
                hairCol: cs.hairCol || '#1e1b4b',
                accessories: Array.isArray(cs.accessories) ? cs.accessories : [],
                spriteDataUrl: cs.spriteDataUrl || '',
                skill: cs.skill || null,
                isCustom: true
            });
        });
    }

    function getAllSets() { return [...SETS, ...CUSTOM_SETS]; }
    function findSet(id) { return getAllSets().find(x => x.id === id) || null; }

    function normalizeSkin(s) {
        if (!s || typeof s !== 'object') return { set: 'doremon' };
        const setId = (s.set && s.set !== 'none') ? s.set : 'doremon';
        return { set: findSet(setId) ? setId : 'doremon' };
    }

    function resolveCharLv(skinObj, opts) {
        if (opts && typeof opts.charLv === 'number') return Math.max(1, Math.min(MAX_CHAR_LEVEL, opts.charLv));
        if (opts && typeof opts.level === 'number') return Math.max(1, Math.min(MAX_CHAR_LEVEL, opts.level));
        if (skinObj && typeof skinObj.lv === 'number') return Math.max(1, Math.min(MAX_CHAR_LEVEL, skinObj.lv));
        const s = normalizeSkin(skinObj);
        if (window.MWAuth && MWAuth.getCharLevel) return MWAuth.getCharLevel(s.set);
        return 1;
    }

    function getSkinSkill(skinObj, charLv) {
        const s = normalizeSkin(skinObj);
        const setObj = findSet(s.set);
        if (!setObj || !setObj.skill) return null;
        const lv = typeof charLv === 'number' ? charLv : resolveCharLv(skinObj, null);
        const st = getCharLevelStats(lv);
        return { ...setObj.skill, charLv: lv, dmgMul: st.dmgMul, cdMul: st.cdMul };
    }

    function getSkinWeapon(skinObj, charLv) {
        const s = normalizeSkin(skinObj);
        const setObj = findSet(s.set);
        if (!setObj) return null;
        const lv = typeof charLv === 'number' ? charLv : resolveCharLv(skinObj, null);
        const st = getCharLevelStats(lv);
        const base = setObj.weapon ? { ...setObj.weapon } : {
            id: 'sig_' + setObj.id,
            name: 'Vũ Khí ' + setObj.name,
            ico: setObj.ico || '🌟',
            kind: 'ranged', tag: 'alg', dmg: 20, cd: 0.8, range: 270, pierce: 2, cost: 20,
            desc: 'Vũ khí độc quyền của nhân vật AI!'
        };
        return {
            ...base,
            exclusive: true,
            charLv: lv,
            startTier: st.startTier,
            dmg: Math.round((base.dmg || 18) * st.dmgMul),
            cd: Math.max(0.28, Math.round((base.cd || 0.85) * st.cdMul * 100) / 100),
            range: Math.round((base.range || 240) + (lv - 1) * 8),
            pierce: (base.pierce || 1) + (lv >= 5 ? 1 : 0) + (lv >= 9 ? 1 : 0),
            name: lv >= 10 ? `${base.name} ★MAX` : (lv >= 5 ? `${base.name} +${lv}` : base.name)
        };
    }

    function roundRectPath(ctx, x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
    }

    // ============ CHARACTER-LEVEL BESPOKE EVOLUTION FX (UNIQUE PER HERO!) ============
    function drawLevelBackFX(ctx, r, lv, t, auraCol, setId) {
        if (lv < 3) return;
        const col = auraCol || '#00f2ff';
        ctx.save();

        if (setId === 'doremon') {
            // Lv.3+: Cổng không gian 4D xoay nhẹ; Lv.7+: Cánh Cửa Thần Kỳ màu hồng phía sau!
            ctx.save();
            ctx.rotate(t * 1.5);
            ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#38bdf8';
            ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1.5, r * 0.07);
            ctx.setLineDash([r * 0.36, r * 0.22]);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.28, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
            if (lv >= 7) {
                ctx.globalAlpha = lv >= 10 ? 0.94 : 0.78;
                ctx.fillStyle = '#f472b6'; ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#be185d';
                ctx.lineWidth = Math.max(1.8, r * 0.08);
                roundRectPath(ctx, -r * 0.88, -r * 1.14, r * 1.76, r * 2.04, r * 0.16);
                ctx.fill(); ctx.stroke();
                const portalG = ctx.createRadialGradient(0, -r * 0.15, r * 0.1, 0, -r * 0.15, r * 0.95);
                portalG.addColorStop(0, lv >= 10 ? 'rgba(255,229,0,0.55)' : 'rgba(56,189,248,0.5)');
                portalG.addColorStop(1, 'rgba(30,58,138,0.28)');
                ctx.fillStyle = portalG;
                roundRectPath(ctx, -r * 0.70, -r * 0.96, r * 1.40, r * 1.68, r * 0.10);
                ctx.fill();
                ctx.fillStyle = '#ffe500';
                ctx.beginPath(); ctx.arc(r * 0.54, -r * 0.05, r * 0.09, 0, Math.PI * 2); ctx.fill();
            }
        } else if (setId === 'minion') {
            // Lv.3+: Vòng chuối năng lượng; Lv.7+: Áo Choàng Hoàng Gia Đỏ viền lông trắng của Vua Bob!
            ctx.strokeStyle = '#fde047'; ctx.globalAlpha = 0.36; ctx.lineWidth = Math.max(1.5, r * 0.065);
            ctx.beginPath(); ctx.arc(0, 0, r * (1.22 + Math.sin(t * 4) * 0.04), 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
            if (lv >= 7) {
                const sway = Math.sin(t * 5) * r * 0.12;
                ctx.fillStyle = lv >= 10 ? '#991b1b' : '#dc2626';
                ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.8, r * 0.08);
                ctx.beginPath();
                ctx.moveTo(-r * 0.58, -r * 0.02); ctx.lineTo(r * 0.58, -r * 0.02);
                ctx.quadraticCurveTo(r * 1.06 + sway, r * 0.55, r * 0.94 + sway, r * 1.06);
                ctx.lineTo(-r * 0.94 + sway, r * 1.06);
                ctx.quadraticCurveTo(-r * 1.06 + sway, r * 0.55, -r * 0.58, -r * 0.02);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                // Cổ áo lông trắng hoàng gia
                ctx.fillStyle = '#f8fafc';
                for (let k = -2; k <= 2; k++) {
                    ctx.beginPath(); ctx.arc(k * r * 0.24, r * 0.02, r * 0.14, 0, Math.PI * 2); ctx.fill();
                }
            }
        } else if (setId === 'capybara') {
            // Lv.3+: Sóng nước suối nóng Onsen; Lv.7+: Hào quang Hoa Sen thanh tịnh!
            ctx.strokeStyle = lv >= 8 ? '#ffe500' : '#fb923c';
            ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1.5, r * 0.07);
            ctx.beginPath(); ctx.ellipse(0, r * 0.86, r * (1.28 + Math.sin(t * 3) * 0.06), r * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
            if (lv >= 7) {
                const petals = lv >= 10 ? 10 : 8;
                ctx.save(); ctx.rotate(t * 0.55);
                ctx.fillStyle = lv >= 10 ? 'rgba(255,229,0,0.28)' : 'rgba(251,146,60,0.24)';
                ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#fda4af'; ctx.lineWidth = Math.max(1.3, r * 0.055);
                for (let k = 0; k < petals; k++) {
                    ctx.save(); ctx.rotate((k / petals) * Math.PI * 2);
                    ctx.beginPath(); ctx.ellipse(0, -r * 1.12, r * 0.22, r * 0.42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                    ctx.restore();
                }
                ctx.restore();
            }
        } else if (setId === 'tungtung') {
            // Lv.3+: Sóng âm trống Sahur lan tỏa; Lv.7+: 2 Trống Sahur + Hào quang Lửa gỗ!
            const pulse = (t * 1.7) % 1;
            ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#f59e0b';
            ctx.globalAlpha = (1 - pulse) * 0.72; ctx.lineWidth = Math.max(2, r * 0.09);
            ctx.beginPath(); ctx.arc(0, 0, r * (0.95 + pulse * 0.72), 0, Math.PI * 2); ctx.stroke();
            if (lv >= 7) {
                ctx.globalAlpha = 0.95;
                [-1, 1].forEach(dir => {
                    const dy = Math.sin(t * 6 + dir) * r * 0.12;
                    ctx.fillStyle = '#92400e'; ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#f59e0b'; ctx.lineWidth = Math.max(1.5, r * 0.065);
                    ctx.beginPath(); ctx.ellipse(dir * r * 1.12, -r * 0.12 + dy, r * 0.24, r * 0.30, dir * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = '#fef3c7';
                    ctx.beginPath(); ctx.arc(dir * r * 1.12, -r * 0.12 + dy, r * 0.14, 0, Math.PI * 2); ctx.fill();
                });
            }
        } else if (setId === 'conan') {
            // Lv.3+: Radar trinh thám; Lv.7+: Lỗ Khóa Chân Lý (Detective Keyhole) tỏa sáng sau lưng!
            if (lv >= 7) {
                ctx.fillStyle = lv >= 10 ? 'rgba(255,229,0,0.24)' : 'rgba(59,130,246,0.26)';
                ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#38bdf8';
                ctx.lineWidth = Math.max(2, r * 0.09);
                ctx.beginPath();
                ctx.arc(0, -r * 0.40, r * 0.80, 0.38 * Math.PI, 0.62 * Math.PI, true);
                ctx.lineTo(r * 0.56, r * 1.12); ctx.lineTo(-r * 0.56, r * 1.12);
                ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            ctx.strokeStyle = '#38bdf8'; ctx.globalAlpha = 0.5; ctx.lineWidth = Math.max(1.4, r * 0.06);
            ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.24, t * 2.1, t * 2.1 + Math.PI * 1.35); ctx.stroke();
        } else if (setId === 'ninja') {
            // Lv.7+: Phi Tiêu Fuma khổng lồ xoay sau lưng + Lv.8+: Trăng Huyết Nguyệt!
            if (lv >= 8) {
                ctx.fillStyle = 'rgba(220,38,38,0.34)'; ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#ef4444'; ctx.lineWidth = Math.max(1.6, r * 0.07);
                ctx.beginPath(); ctx.arc(0, -r * 0.22, r * 1.28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
            if (lv >= 7) {
                ctx.save(); ctx.rotate(t * 3.8);
                ctx.fillStyle = '#0f172a'; ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#ef4444'; ctx.lineWidth = Math.max(1.6, r * 0.07);
                for (let k = 0; k < 4; k++) {
                    ctx.rotate(Math.PI / 2);
                    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 0.26, -r * 0.45); ctx.lineTo(0, -r * 1.32); ctx.lineTo(-r * 0.18, -r * 0.42); ctx.closePath();
                    ctx.fill(); ctx.stroke();
                }
                ctx.restore();
            } else {
                ctx.strokeStyle = '#ef4444'; ctx.globalAlpha = 0.42; ctx.lineWidth = Math.max(1.5, r * 0.065);
                ctx.beginPath(); ctx.arc(0, 0, r * 1.22, 0, Math.PI * 2); ctx.stroke();
            }
        } else if (setId === 'j97') {
            // Vòng Equalizer sóng nhạc ánh vàng Đom Đóm nhảy theo nhịp!
            const bars = lv >= 10 ? 18 : (lv >= 7 ? 12 : 8);
            ctx.strokeStyle = lv >= 10 ? '#fff3a1' : '#ffe500';
            ctx.lineWidth = Math.max(2, r * 0.09); ctx.lineCap = 'round';
            for (let k = 0; k < bars; k++) {
                const a = (k / bars) * Math.PI * 2 + t * 0.9;
                const amp = r * (0.14 + Math.abs(Math.sin(t * 7 + k * 1.3)) * (lv >= 7 ? 0.36 : 0.18));
                ctx.globalAlpha = 0.78;
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * r * 1.04, Math.sin(a) * r * 1.04);
                ctx.lineTo(Math.cos(a) * (r * 1.04 + amp), Math.sin(a) * (r * 1.04 + amp));
                ctx.stroke();
            }
        } else if (setId === 'pika') {
            // Vòng Lôi Thần 100.000 Vôn với tia sét zic-zac bao quanh!
            const bolts = lv >= 10 ? 6 : (lv >= 7 ? 4 : 2);
            ctx.strokeStyle = lv >= 8 ? '#00f2ff' : '#ffe500'; ctx.lineWidth = Math.max(1.8, r * 0.08);
            for (let k = 0; k < bolts; k++) {
                const a = (k / bolts) * Math.PI * 2 + t * 2.5;
                const d1 = r * 1.02, d2 = r * (lv >= 10 ? 1.54 : 1.42);
                const j = Math.sin(t * 24 + k * 3) * r * 0.16;
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * d1, Math.sin(a) * d1);
                ctx.lineTo(Math.cos(a + 0.18) * (d1 + d2) * 0.5 + j, Math.sin(a + 0.18) * (d1 + d2) * 0.5);
                ctx.lineTo(Math.cos(a) * d2, Math.sin(a) * d2);
                ctx.stroke();
            }
        } else if (setId === 'naruto') {
            // Lv.7+: Áo Choàng Hokage Lửa + Lv.8+: Cầu Đạo Ngọc (Truth-Seeking Orbs)!
            if (lv >= 7) {
                ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#ff5722'; ctx.lineWidth = Math.max(1.8, r * 0.08);
                ctx.beginPath();
                ctx.moveTo(-r * 0.55, r * 0.05); ctx.lineTo(r * 0.55, r * 0.05);
                ctx.lineTo(r * 0.92, r * 1.06); ctx.lineTo(r * 0.45, r * 0.88); ctx.lineTo(0, r * 1.08);
                ctx.lineTo(-r * 0.45, r * 0.88); ctx.lineTo(-r * 0.92, r * 1.06); ctx.closePath();
                ctx.fill(); ctx.stroke();
            }
            if (lv >= 8) {
                const cnt = lv >= 10 ? 7 : 5;
                for (let k = 0; k < cnt; k++) {
                    const a = -Math.PI * 0.88 + (k / (cnt - 1)) * Math.PI * 0.76 + Math.sin(t * 3 + k) * 0.05;
                    const ox = Math.cos(a) * r * 1.34, oy = Math.sin(a) * r * 1.24 - r * 0.06;
                    ctx.fillStyle = '#020617'; ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.4, r * 0.06);
                    ctx.beginPath(); ctx.arc(ox, oy, r * 0.145, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                }
            }
        } else if (setId === 'luffy') {
            // Lv.7+: Áo Choàng Vua Hải Tặc Đen Viền Vàng + Lv.8+: Sét Haki Bá Vương + Lv.10: Dải Mây Gear 5 Nika!
            if (lv >= 7) {
                const sway = Math.sin(t * 5.5) * r * 0.14;
                ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(1.8, r * 0.08);
                ctx.beginPath();
                ctx.moveTo(-r * 0.62, r * 0.04); ctx.lineTo(r * 0.62, r * 0.04);
                ctx.lineTo(r * 1.04 + sway, r * 1.05); ctx.lineTo(-r * 1.04 + sway, r * 1.05);
                ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            if (lv >= 8) {
                ctx.strokeStyle = '#ff2d78'; ctx.lineWidth = Math.max(2, r * 0.085);
                for (let k = 0; k < 4; k++) {
                    const a = t * 2 + k * Math.PI / 2;
                    ctx.beginPath();
                    ctx.moveTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82);
                    ctx.lineTo(Math.cos(a + 0.2) * r * 1.24, Math.sin(a + 0.2) * r * 1.24);
                    ctx.lineTo(Math.cos(a - 0.1) * r * 1.48, Math.sin(a - 0.1) * r * 1.48);
                    ctx.stroke();
                }
            }
            if (lv >= 10) {
                ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = Math.max(4.5, r * 0.24); ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.arc(0, -r * 0.18, r * 1.18, Math.PI * 1.08, -Math.PI * 0.08);
                ctx.stroke();
            }
        } else if (setId === 'spiderman') {
            // Mạng Nhện Hình Học -> Lv.7+: Mạng Nhện Đa Vũ Trụ Neon Cyan-Vàng!
            ctx.save(); ctx.rotate(t * 0.5);
            const webCol = lv >= 10 ? '#ffe500' : (lv >= 7 ? '#00f2ff' : 'rgba(255,255,255,0.55)');
            ctx.strokeStyle = webCol; ctx.globalAlpha = lv >= 7 ? 0.68 : 0.42;
            ctx.lineWidth = Math.max(1.2, r * 0.055);
            const wr = r * (lv >= 10 ? 1.48 : 1.28);
            for (let k = 0; k < 8; k++) {
                const a = (k / 8) * Math.PI * 2;
                ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * wr, Math.sin(a) * wr); ctx.stroke();
            }
            [0.64, 1.0].forEach(f => {
                ctx.beginPath();
                for (let k = 0; k <= 8; k++) {
                    const a = (k / 8) * Math.PI * 2;
                    k ? ctx.lineTo(Math.cos(a) * wr * f, Math.sin(a) * wr * f) : ctx.moveTo(Math.cos(a) * wr * f, Math.sin(a) * wr * f);
                }
                ctx.stroke();
            });
            ctx.restore();
        } else if (setId === 'astro') {
            // Lv.5+: Jetpack tên lửa + Lv.7+: Vành Đai Sao Thổ nghiêng sau lưng!
            if (lv >= 5) {
                ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#334155'; ctx.lineWidth = Math.max(1.4, r * 0.06);
                roundRectPath(ctx, -r * 0.78, r * 0.05, r * 0.28, r * 0.64, r * 0.08); ctx.fill(); ctx.stroke();
                roundRectPath(ctx, r * 0.50, r * 0.05, r * 0.28, r * 0.64, r * 0.08); ctx.fill(); ctx.stroke();
                const fl = r * (0.30 + Math.sin(t * 25) * 0.09);
                ctx.fillStyle = lv >= 8 ? '#ffe500' : '#00f2ff';
                ctx.beginPath(); ctx.moveTo(-r * 0.72, r * 0.69); ctx.lineTo(-r * 0.56, r * 0.69); ctx.lineTo(-r * 0.64, r * 0.69 + fl); ctx.closePath(); ctx.fill();
                ctx.beginPath(); ctx.moveTo(r * 0.56, r * 0.69); ctx.lineTo(r * 0.72, r * 0.69); ctx.lineTo(r * 0.64, r * 0.69 + fl); ctx.closePath(); ctx.fill();
            }
            if (lv >= 7) {
                ctx.save(); ctx.rotate(-0.34);
                ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#60a5fa'; ctx.lineWidth = Math.max(2.4, r * 0.11); ctx.globalAlpha = 0.78;
                ctx.beginPath(); ctx.ellipse(0, 0, r * 1.52, r * 0.44, 0, Math.PI, Math.PI * 2); ctx.stroke();
                ctx.restore();
            }
        } else if (setId === 'cyber') {
            // Vòng HUD Lục Giác + Lv.7+: 2 Drone Vệ Tinh AI bay 2 bên!
            ctx.save(); ctx.rotate(t * 1.4);
            ctx.strokeStyle = lv >= 8 ? '#ff2d78' : '#00f2ff'; ctx.globalAlpha = 0.64; ctx.lineWidth = Math.max(1.6, r * 0.07);
            ctx.beginPath();
            for (let k = 0; k < 6; k++) {
                const a = (k / 6) * Math.PI * 2;
                k ? ctx.lineTo(Math.cos(a) * r * 1.32, Math.sin(a) * r * 1.32) : ctx.moveTo(Math.cos(a) * r * 1.32, Math.sin(a) * r * 1.32);
            }
            ctx.closePath(); ctx.stroke(); ctx.restore();
            if (lv >= 7) {
                [-1, 1].forEach(dir => {
                    const dy = Math.sin(t * 5 + dir) * r * 0.16;
                    ctx.fillStyle = '#0f172a'; ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#00f2ff'; ctx.lineWidth = Math.max(1.4, r * 0.06);
                    roundRectPath(ctx, dir * r * 1.16 - r * 0.18, -r * 0.46 + dy, r * 0.36, r * 0.24, r * 0.08); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = lv >= 8 ? '#ff2d78' : '#00f2ff';
                    ctx.beginPath(); ctx.arc(dir * r * 1.16, -r * 0.34 + dy, r * 0.07, 0, Math.PI * 2); ctx.fill();
                });
            }
        } else if (setId === 'ironman') {
            // Vòng HUD J.A.R.V.I.S. + Lv.7+: Bộ Phản Lực Cơ Khí Mk.85 sắc cạnh!
            ctx.save(); ctx.rotate(-t * 1.8);
            ctx.strokeStyle = '#00f2ff'; ctx.globalAlpha = 0.55; ctx.lineWidth = Math.max(1.5, r * 0.065);
            ctx.setLineDash([r * 0.5, r * 0.22]);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.32, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]); ctx.restore();
            if (lv >= 7) {
                [-1, 1].forEach(dir => {
                    ctx.fillStyle = lv >= 10 ? '#facc15' : '#b91c1c'; ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.5, r * 0.07);
                    ctx.beginPath();
                    ctx.moveTo(dir * r * 0.44, -r * 0.08);
                    ctx.lineTo(dir * r * 1.24, -r * 0.62);
                    ctx.lineTo(dir * r * 1.34, -r * 0.18);
                    ctx.lineTo(dir * r * 0.85, r * 0.22);
                    ctx.lineTo(dir * r * 0.44, r * 0.26);
                    ctx.closePath(); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = '#00f2ff';
                    ctx.beginPath(); ctx.arc(dir * r * 1.16, -r * 0.34, r * 0.09, 0, Math.PI * 2); ctx.fill();
                });
            }
        } else if (setId === 'sontung') {
            // Lv.7+: Đĩa Bạch Kim (Platinum Record) xoay sau lưng + 2 luồng đèn Spotlight sân khấu!
            if (lv >= 7) {
                const sway = Math.sin(t * 2.5) * 0.25;
                [-1, 1].forEach(dir => {
                    ctx.save(); ctx.rotate(dir * (0.42 + sway * dir));
                    ctx.fillStyle = dir < 0 ? 'rgba(255,45,120,0.22)' : 'rgba(56,189,248,0.22)';
                    ctx.beginPath(); ctx.moveTo(0, r * 0.9); ctx.lineTo(-r * 0.45, -r * 1.6); ctx.lineTo(r * 0.45, -r * 1.6); ctx.closePath(); ctx.fill();
                    ctx.restore();
                });
                ctx.save(); ctx.rotate(t * 2.2);
                ctx.fillStyle = lv >= 10 ? 'rgba(255,229,0,0.24)' : 'rgba(226,232,240,0.24)';
                ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#ff2d78'; ctx.lineWidth = Math.max(2, r * 0.09);
                ctx.beginPath(); ctx.arc(0, -r * 0.12, r * 1.28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.beginPath(); ctx.arc(0, -r * 0.12, r * 0.92, 0, Math.PI * 2); ctx.stroke();
                ctx.restore();
            } else {
                ctx.strokeStyle = '#ff2d78'; ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1.5, r * 0.07);
                ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.22, 0, Math.PI * 2); ctx.stroke();
            }
        } else if (setId === 'goku') {
            // Ngọn lửa Ki Dragon Ball: Lv.3 Trắng -> Lv.5 Vàng SSJ -> Lv.8 Xanh SSJ Blue -> Lv.10 Bạc Bản Năng Vô Cực!
            const kiCol = lv >= 10 ? '#e2e8f0' : (lv >= 8 ? '#00f2ff' : (lv >= 5 ? '#ffe500' : '#f8fafc'));
            const spikes = lv >= 8 ? 10 : 7;
            ctx.fillStyle = kiCol; ctx.globalAlpha = lv >= 5 ? 0.36 : 0.22;
            ctx.beginPath();
            for (let k = 0; k < spikes * 2; k++) {
                const a = (k / (spikes * 2)) * Math.PI * 2;
                const rad = (k % 2 === 0) ? r * (1.34 + Math.sin(t * 16 + k) * 0.18) : r * 0.88;
                const px = Math.cos(a) * rad, py = Math.sin(a) * rad * 1.15 - r * 0.12;
                k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.closePath(); ctx.fill();
            if (lv >= 7) {
                ctx.strokeStyle = lv >= 10 ? '#38bdf8' : '#00f2ff'; ctx.globalAlpha = 0.85; ctx.lineWidth = Math.max(1.5, r * 0.065);
                for (let k = 0; k < 3; k++) {
                    const a = t * 5 + k * 2.1;
                    ctx.beginPath();
                    ctx.moveTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9);
                    ctx.lineTo(Math.cos(a + 0.3) * r * 1.4, Math.sin(a + 0.3) * r * 1.4);
                    ctx.stroke();
                }
            }
        } else if (setId === 'mage') {
            // Vòng Tròn Ma Pháp Tích Phân Cổ Đại (∫, π, Σ, ∞) xoay sau lưng!
            ctx.save(); ctx.rotate(t * 1.1);
            ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#c084fc'; ctx.globalAlpha = lv >= 7 ? 0.8 : 0.48;
            ctx.lineWidth = Math.max(1.6, r * 0.075);
            const mr = r * (lv >= 7 ? 1.42 : 1.22);
            ctx.beginPath(); ctx.arc(0, 0, mr, 0, Math.PI * 2); ctx.stroke();
            if (lv >= 7) {
                ctx.beginPath(); ctx.arc(0, 0, mr * 0.78, 0, Math.PI * 2); ctx.stroke();
                ctx.fillStyle = lv >= 10 ? '#ffe500' : '#e9d5ff';
                ctx.font = `900 ${Math.max(8, Math.round(r * 0.28))}px serif`;
                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ['∫', 'π', 'Σ', '∞'].forEach((sym, i) => {
                    const a = (i / 4) * Math.PI * 2;
                    ctx.fillText(sym, Math.cos(a) * mr * 0.89, Math.sin(a) * mr * 0.89);
                });
            }
            ctx.restore();
        } else if (setId === 'gojo') {
            // Lv.3+: Kết giới Vô Hạ Hạn; Lv.8+: Hư Thức Tử; Lv.10: Lãnh Địa Vô Lượng Không Xứ!
            if (lv >= 10) {
                const g = ctx.createRadialGradient(0, -r * 0.1, r * 0.4, 0, -r * 0.1, r * 1.58);
                g.addColorStop(0, 'rgba(2,6,23,0.92)'); g.addColorStop(0.62, 'rgba(168,85,247,0.55)');
                g.addColorStop(0.84, 'rgba(0,242,255,0.68)'); g.addColorStop(1, 'rgba(0,242,255,0)');
                ctx.fillStyle = g;
                ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.58, 0, Math.PI * 2); ctx.fill();
            } else {
                ctx.strokeStyle = lv >= 8 ? '#a855f7' : '#00f2ff'; ctx.globalAlpha = 0.55;
                ctx.lineWidth = Math.max(1.8, r * 0.08);
                ctx.beginPath(); ctx.arc(0, -r * 0.1, r * (1.24 + Math.sin(t * 4) * 0.06), 0, Math.PI * 2); ctx.stroke();
            }
        } else {
            // Fallback cho skin tùy chỉnh AI
            ctx.save(); ctx.rotate(t * 1.6);
            ctx.strokeStyle = lv >= 10 ? '#ffe500' : col; ctx.globalAlpha = 0.55;
            ctx.lineWidth = Math.max(1.6, r * 0.075);
            ctx.setLineDash([r * 0.4, r * 0.25]);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.30, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
        }
        ctx.restore();
    }

    function drawLevelFrontFX(ctx, r, lv, t, auraCol, setId) {
        if (lv < 5) return;
        ctx.save();
        if (setId === 'astro' && lv >= 7) {
            // Nửa trước Vành Đai Sao Thổ vòng qua người!
            ctx.rotate(-0.34);
            ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#93c5fd'; ctx.lineWidth = Math.max(2.4, r * 0.11); ctx.globalAlpha = 0.88;
            ctx.beginPath(); ctx.ellipse(0, 0, r * 1.52, r * 0.44, 0, 0, Math.PI); ctx.stroke();
        } else if (setId === 'pika' && lv >= 8) {
            // Mũ lưỡi trai đỏ Huấn Luyện Viên cho Pika!
            ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.06);
            ctx.beginPath(); ctx.arc(0, -r * 0.86, r * 0.48, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffffff'; ctx.fillRect(-r * 0.22, -r * 1.12, r * 0.44, r * 0.22);
            ctx.fillStyle = '#dc2626';
            ctx.beginPath(); ctx.ellipse(r * 0.20, -r * 0.86, r * 0.42, r * 0.10, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else if (setId === 'capybara' && lv >= 8) {
            // Tầng quýt Hoàng Kim thứ 3 cho Capybara!
            ctx.fillStyle = '#ffe500'; ctx.strokeStyle = '#9a3412'; ctx.lineWidth = Math.max(1.2, r * 0.055);
            ctx.beginPath(); ctx.ellipse(0, -r * 1.46, r * 0.13, r * 0.11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else if (setId === 'mage' && lv >= 5) {
            // Sách Ma Pháp bay lơ lửng bên cạnh!
            const bx = -r * 1.12, by = -r * 0.15 + Math.sin(t * 4) * r * 0.12;
            ctx.fillStyle = '#581c87'; ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.3, r * 0.06);
            roundRectPath(ctx, bx - r * 0.22, by - r * 0.16, r * 0.44, r * 0.32, r * 0.05); ctx.fill(); ctx.stroke();
        } else if (setId === 'sontung' && lv >= 5) {
            // Ngôi sao Sky hồng-vàng lấp lánh quanh Sếp Tùng!
            const cnt = lv >= 10 ? 5 : 3;
            for (let k = 0; k < cnt; k++) {
                const a = t * 2.2 + (k / cnt) * Math.PI * 2;
                const sx = Math.cos(a) * r * 1.18, sy = -r * 0.2 + Math.sin(a * 1.3) * r * 0.45;
                ctx.fillStyle = k % 2 ? '#ffe500' : '#ff2d78';
                ctx.beginPath(); ctx.arc(sx, sy, Math.max(2, r * 0.085), 0, Math.PI * 2); ctx.fill();
            }
        } else if (lv >= 10) {
            // Hạt tinh tú nhẹ theo màu aura của chính nhân vật ở Lv.10
            const col = auraCol || '#ffe500';
            for (let k = 0; k < 4; k++) {
                const a = t * 2.6 + (k / 4) * Math.PI * 2;
                ctx.fillStyle = k % 2 ? '#ffffff' : col; ctx.globalAlpha = 0.85;
                ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.20, Math.sin(a) * r * 0.42 - r * 0.15, Math.max(1.8, r * 0.08), 0, Math.PI * 2); ctx.fill();
            }
        }
        ctx.restore();
    }

    // ============ 18 BESPOKE ICONIC CHARACTER RENDERERS ============

    function drawDoremon(ctx, r, walk, wave, t, lv) {
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.5, r * 0.08);
        ctx.beginPath(); ctx.ellipse(-r * 0.34, r * 0.92 + walk * 0.4, r * 0.28, r * 0.16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.34, r * 0.92 - walk * 0.4, r * 0.28, r * 0.16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = r * 0.26; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.52, r * 0.32); ctx.lineTo(-r * 0.88, r * 0.48 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.52, r * 0.32); ctx.lineTo(r * 0.88, r * 0.48 - wave * 0.6); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        ctx.beginPath(); ctx.arc(-r * 0.92, r * 0.50 + wave * 0.6, r * 0.19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.92, r * 0.50 - wave * 0.6, r * 0.19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#0ea5e9'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        roundRectPath(ctx, -r * 0.56, r * 0.14, r * 1.12, r * 0.72, r * 0.32); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(0, r * 0.52, r * 0.42, r * 0.30, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.06);
        ctx.beginPath(); ctx.arc(0, r * 0.50, r * 0.27, 0.1, Math.PI - 0.1); ctx.closePath(); ctx.stroke();

        ctx.fillStyle = '#0ea5e9'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        ctx.beginPath(); ctx.arc(0, -r * 0.36, r * 0.76, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(0, -r * 0.22, r * 0.62, r * 0.52, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        ctx.beginPath(); ctx.ellipse(-r * 0.17, -r * 0.56, r * 0.17, r * 0.22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.17, -r * 0.56, r * 0.17, r * 0.22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(-r * 0.12, -r * 0.54, r * 0.065, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.12, -r * 0.54, r * 0.065, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(-r * 0.10, -r * 0.57, r * 0.025, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.14, -r * 0.57, r * 0.025, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.06);
        ctx.beginPath(); ctx.arc(0, -r * 0.34, r * 0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-r * 0.04, -r * 0.38, r * 0.035, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.06);
        ctx.beginPath(); ctx.moveTo(0, -r * 0.22); ctx.lineTo(0, -r * 0.01); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -r * 0.18, r * 0.36, 0.22, Math.PI - 0.22); ctx.stroke();

        ctx.lineWidth = Math.max(1.1, r * 0.05);
        [-1, 1].forEach(dir => {
            ctx.beginPath();
            ctx.moveTo(dir * r * 0.20, -r * 0.28); ctx.lineTo(dir * r * 0.56, -r * 0.36);
            ctx.moveTo(dir * r * 0.22, -r * 0.20); ctx.lineTo(dir * r * 0.58, -r * 0.20);
            ctx.moveTo(dir * r * 0.20, -r * 0.12); ctx.lineTo(dir * r * 0.55, -r * 0.04);
            ctx.stroke();
        });

        ctx.fillStyle = '#dc2626';
        roundRectPath(ctx, -r * 0.50, r * 0.12, r * 1.00, r * 0.14, r * 0.07); ctx.fill(); ctx.stroke();
        ctx.fillStyle = lv >= 5 ? '#ffe500' : '#facc15';
        ctx.beginPath(); ctx.arc(0, r * 0.24, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(0, r * 0.27, r * 0.035, 0, Math.PI * 2); ctx.fill();

        // Lv.5+ Evolution: Spinning Take-copter (Chong Chóng Tre) on head!
        if (lv >= 5) {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.05);
            ctx.beginPath(); ctx.arc(0, -r * 1.12, r * 0.12, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(2, r * 0.09);
            ctx.beginPath(); ctx.moveTo(0, -r * 1.12); ctx.lineTo(0, -r * 1.32); ctx.stroke();
            const span = Math.abs(Math.cos(t * 22)) * r * 0.52 + r * 0.08;
            ctx.strokeStyle = lv >= 8 ? '#00f2ff' : '#ffe500'; ctx.lineWidth = Math.max(2.5, r * 0.10);
            ctx.beginPath(); ctx.moveTo(-span, -r * 1.32); ctx.lineTo(span, -r * 1.32); ctx.stroke();
        }
    }

    function drawMinion(ctx, r, walk, wave, t, lv) {
        ctx.fillStyle = '#111827';
        roundRectPath(ctx, -r * 0.42, r * 0.78 + walk * 0.5, r * 0.30, r * 0.24, r * 0.10); ctx.fill();
        roundRectPath(ctx, r * 0.12, r * 0.78 - walk * 0.5, r * 0.30, r * 0.24, r * 0.10); ctx.fill();

        ctx.strokeStyle = '#facc15'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.58, r * 0.15); ctx.lineTo(-r * 0.90, r * 0.42 + wave * 0.7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.58, r * 0.15); ctx.lineTo(r * 0.90, r * 0.42 - wave * 0.7); ctx.stroke();
        ctx.fillStyle = '#111827';
        ctx.beginPath(); ctx.arc(-r * 0.92, r * 0.45 + wave * 0.7, r * 0.16, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.92, r * 0.45 - wave * 0.7, r * 0.16, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        roundRectPath(ctx, -r * 0.62, -r * 0.98, r * 1.24, r * 1.78, r * 0.62); ctx.fill(); ctx.stroke();

        ctx.fillStyle = lv >= 8 ? '#4c1d95' : '#1d4ed8'; ctx.strokeStyle = '#1e3a8a'; ctx.lineWidth = Math.max(1.4, r * 0.06);
        roundRectPath(ctx, -r * 0.62, r * 0.22, r * 1.24, r * 0.58, r * 0.26); ctx.fill(); ctx.stroke();
        ctx.fillRect(-r * 0.36, -r * 0.04, r * 0.72, r * 0.34);
        ctx.strokeStyle = lv >= 8 ? '#6d28d9' : '#1d4ed8'; ctx.lineWidth = r * 0.14;
        ctx.beginPath(); ctx.moveTo(-r * 0.56, r * 0.14); ctx.lineTo(-r * 0.28, -r * 0.02); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.56, r * 0.14); ctx.lineTo(r * 0.28, -r * 0.02); ctx.stroke();
        ctx.fillStyle = '#1e40af'; ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 1.2;
        roundRectPath(ctx, -r * 0.20, r * 0.12, r * 0.40, r * 0.26, r * 0.08); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#111827';
        ctx.fillRect(-r * 0.64, -r * 0.58, r * 1.28, r * 0.20);
        [-r * 0.26, r * 0.26].forEach(gx => {
            ctx.fillStyle = lv >= 5 ? '#fde047' : '#cbd5e1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = Math.max(1.6, r * 0.08);
            ctx.beginPath(); ctx.arc(gx, -r * 0.48, r * 0.28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(gx, -r * 0.48, r * 0.20, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#78350f';
            ctx.beginPath(); ctx.arc(gx, -r * 0.48, r * 0.11, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(gx, -r * 0.48, r * 0.055, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(gx + r * 0.04, -r * 0.52, r * 0.035, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.07);
        ctx.beginPath(); ctx.arc(0, -r * 0.16, r * 0.24, 0.2, Math.PI - 0.2); ctx.stroke();

        // Lv.5+ King Bob Mini Crown!
        if (lv >= 5) {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = Math.max(1.2, r * 0.06);
            ctx.beginPath();
            ctx.moveTo(-r * 0.28, -r * 0.96); ctx.lineTo(-r * 0.34, -r * 1.26); ctx.lineTo(-r * 0.10, -r * 1.08);
            ctx.lineTo(0, -r * 1.32); ctx.lineTo(r * 0.10, -r * 1.08); ctx.lineTo(r * 0.34, -r * 1.26);
            ctx.lineTo(r * 0.28, -r * 0.96); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else {
            ctx.strokeStyle = '#111827'; ctx.lineWidth = Math.max(1.5, r * 0.07);
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.96); ctx.quadraticCurveTo(-r * 0.15, -r * 1.22, -r * 0.26, -r * 1.15);
            ctx.moveTo(0, -r * 0.96); ctx.lineTo(0, -r * 1.22);
            ctx.moveTo(0, -r * 0.96); ctx.quadraticCurveTo(r * 0.16, -r * 1.22, r * 0.26, -r * 1.14);
            ctx.stroke();
        }
    }

    function drawTungTung(ctx, r, walk, wave, t, lv) {
        ctx.strokeStyle = '#92400e'; ctx.lineWidth = r * 0.20; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.24, r * 0.68); ctx.lineTo(-r * 0.28, r * 0.98 + walk * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.24, r * 0.68); ctx.lineTo(r * 0.28, r * 0.98 - walk * 0.6); ctx.stroke();

        ctx.strokeStyle = '#b45309'; ctx.lineWidth = r * 0.18;
        ctx.beginPath(); ctx.moveTo(-r * 0.46, r * 0.12); ctx.lineTo(-r * 0.84, r * 0.34 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.46, r * 0.12); ctx.lineTo(r * 0.84, r * 0.22 - wave * 0.6); ctx.stroke();

        ctx.save();
        ctx.translate(r * 0.86, r * 0.22 - wave * 0.6);
        ctx.rotate(-0.45 + wave * 0.04);
        ctx.fillStyle = lv >= 5 ? '#f59e0b' : '#d97706'; ctx.strokeStyle = lv >= 5 ? '#ffe500' : '#451a03'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        ctx.beginPath();
        ctx.moveTo(-r * 0.08, r * 0.15); ctx.lineTo(r * 0.08, r * 0.15);
        ctx.lineTo(r * 0.16, -r * 0.92); ctx.arc(0, -r * 0.92, r * 0.16, 0, Math.PI, true);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();

        const grad = ctx.createLinearGradient(-r * 0.52, 0, r * 0.52, 0);
        grad.addColorStop(0, '#92400e'); grad.addColorStop(0.35, '#d97706'); grad.addColorStop(0.7, '#b45309'); grad.addColorStop(1, '#78350f');
        ctx.fillStyle = grad; ctx.strokeStyle = lv >= 8 ? '#ffe500' : '#451a03'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        roundRectPath(ctx, -r * 0.48, -r * 1.04, r * 0.96, r * 1.78, r * 0.22); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.ellipse(0, -r * 0.98, r * 0.44, r * 0.13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        [-r * 0.20, r * 0.20].forEach(ex => {
            ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
            ctx.beginPath(); ctx.ellipse(ex, -r * 0.42, r * 0.18, r * 0.23, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = lv >= 5 ? '#ef4444' : '#0f172a';
            ctx.beginPath(); ctx.arc(ex, -r * 0.40, r * 0.085, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(ex + r * 0.03, -r * 0.44, r * 0.03, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = Math.max(1.8, r * 0.08);
        ctx.beginPath(); ctx.moveTo(-r * 0.36, -r * 0.68); ctx.lineTo(-r * 0.06, -r * 0.64); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.36, -r * 0.68); ctx.lineTo(r * 0.06, -r * 0.64); ctx.stroke();
        ctx.fillStyle = '#451a03';
        ctx.beginPath(); ctx.arc(0, -r * 0.08, r * 0.24, 0.1, Math.PI - 0.1); ctx.fill();
    }

    function drawPikachu(ctx, r, walk, wave, t, lv) {
        ctx.save();
        ctx.fillStyle = lv >= 5 ? '#ffe500' : '#facc15'; ctx.strokeStyle = lv >= 8 ? '#00f2ff' : '#713f12'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        ctx.beginPath();
        ctx.moveTo(r * 0.42, r * 0.46); ctx.lineTo(r * 0.78, r * 0.12); ctx.lineTo(r * 0.62, r * 0.04);
        ctx.lineTo(r * 1.12, -r * 0.48); ctx.lineTo(r * 0.92, -r * 0.64); ctx.lineTo(r * 0.46, -r * 0.06);
        ctx.lineTo(r * 0.62, r * 0.02); ctx.lineTo(r * 0.32, r * 0.32); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();

        [[-1, -0.55], [1, 0.48]].forEach(([dir, rot]) => {
            ctx.save();
            ctx.translate(dir * r * 0.44, -r * 0.78); ctx.rotate(rot);
            ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#854d0e'; ctx.lineWidth = Math.max(1.6, r * 0.08);
            ctx.beginPath(); ctx.ellipse(0, -r * 0.38, r * 0.16, r * 0.46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.save(); ctx.beginPath(); ctx.ellipse(0, -r * 0.38, r * 0.16, r * 0.46, 0, 0, Math.PI * 2); ctx.clip();
            ctx.fillStyle = '#111827'; ctx.fillRect(-r * 0.25, -r * 0.92, r * 0.50, r * 0.36);
            ctx.restore(); ctx.restore();
        });

        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#854d0e'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        ctx.beginPath(); ctx.ellipse(-r * 0.30, r * 0.90 + walk * 0.45, r * 0.22, r * 0.13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.30, r * 0.90 - walk * 0.45, r * 0.22, r * 0.13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#854d0e'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        roundRectPath(ctx, -r * 0.54, r * 0.10, r * 1.08, r * 0.76, r * 0.38); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(-r * 0.62, r * 0.40 + wave * 0.4, r * 0.18, r * 0.12, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.62, r * 0.40 - wave * 0.4, r * 0.18, r * 0.12, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.beginPath(); ctx.ellipse(0, -r * 0.34, r * 0.72, r * 0.62, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        [-r * 0.28, r * 0.28].forEach(ex => {
            ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(ex, -r * 0.40, r * 0.12, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ex - r * 0.03, -r * 0.44, r * 0.048, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(-r * 0.48, -r * 0.18, r * 0.16, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.48, -r * 0.18, r * 0.16, 0, Math.PI * 2); ctx.fill();

        // Lv.5+ Electric Cheek Sparks!
        if (lv >= 5) {
            ctx.strokeStyle = lv >= 8 ? '#00f2ff' : '#ffe500'; ctx.lineWidth = Math.max(1.5, r * 0.07);
            [-1, 1].forEach(dir => {
                const j = Math.sin(t * 20 + dir) * r * 0.08;
                ctx.beginPath();
                ctx.moveTo(dir * r * 0.56, -r * 0.18);
                ctx.lineTo(dir * r * 0.82, -r * 0.28 + j);
                ctx.lineTo(dir * r * 0.72, -r * 0.06);
                ctx.lineTo(dir * r * 0.96, -r * 0.16 - j);
                ctx.stroke();
            });
        }
        ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(0, -r * 0.28, r * 0.04, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#111827'; ctx.lineWidth = Math.max(1.4, r * 0.06);
        ctx.beginPath();
        ctx.arc(-r * 0.09, -r * 0.18, r * 0.09, 0.1, Math.PI - 0.1);
        ctx.arc(r * 0.09, -r * 0.18, r * 0.09, 0.1, Math.PI - 0.1);
        ctx.stroke();
    }

    function drawJackJ97(ctx, r, walk, wave, t, lv) {
        const lw = Math.max(1.5, r * 0.08);
        ctx.fillStyle = '#c89b3c'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.62, -r * 0.15); ctx.lineTo(-r * 0.74, r * 0.28); ctx.lineTo(-r * 0.42, r * 0.18);
        ctx.lineTo(r * 0.42, r * 0.18); ctx.lineTo(r * 0.74, r * 0.28); ctx.lineTo(r * 0.62, -r * 0.15);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#111827'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.34, r * 0.60, r * 0.26, r * 0.36 + walk * 0.55, r * 0.09); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.60, r * 0.26, r * 0.36 - walk * 0.55, r * 0.09); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.ellipse(-r * 0.21, r * 0.97 + walk * 0.55, r * 0.19, r * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.21, r * 0.97 - walk * 0.55, r * 0.19, r * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = '#111827'; ctx.lineWidth = r * 0.25; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.26); ctx.lineTo(-r * 0.88, r * 0.44 + wave * 0.85); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.26); ctx.lineTo(r * 0.88, r * 0.14 - wave * 0.85); ctx.stroke();
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.90, r * 0.46 + wave * 0.85, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.90, r * 0.12 - wave * 0.85, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.save();
        ctx.translate(r * 0.90, r * 0.08 - wave * 0.85); ctx.rotate(-0.35 + wave * 0.06);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(-r * 0.05, -r * 0.22, r * 0.10, r * 0.34);
        ctx.fillStyle = lv >= 5 ? '#00f2ff' : '#ffe500'; ctx.beginPath(); ctx.arc(0, -r * 0.28, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = lv >= 5 ? '#ffe500' : '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.56, r * 0.10, r * 1.12, r * 0.60, r * 0.22); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.moveTo(-r * 0.18, r * 0.10); ctx.lineTo(r * 0.18, r * 0.10); ctx.lineTo(0, r * 0.44); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.8, r * 0.08);
        ctx.beginPath(); ctx.arc(0, r * 0.18, r * 0.20, 0.18, Math.PI - 0.18); ctx.stroke();
        ctx.fillStyle = '#ffe500'; ctx.font = `900 ${Math.max(8, Math.round(r * 0.28))}px "Chakra Petch", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('J97', 0, r * 0.54);

        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.66, -r * 0.30, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.66, -r * 0.30, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, -r * 0.66, -r * 0.90, r * 1.32, r * 1.12, r * 0.50); ctx.fill(); ctx.stroke();

        const hairG = ctx.createLinearGradient(0, -r * 1.15, 0, -r * 0.35);
        hairG.addColorStop(0, lv >= 5 ? '#fff3a1' : '#f3d27a'); hairG.addColorStop(0.65, '#c89b3c'); hairG.addColorStop(1, '#5c3d12');
        ctx.fillStyle = hairG; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.74, -r * 0.34); ctx.quadraticCurveTo(-r * 0.80, -r * 1.05, -r * 0.18, -r * 1.10);
        ctx.lineTo(0, -r * 1.22); ctx.quadraticCurveTo(r * 0.45, -r * 1.14, r * 0.72, -r * 0.84);
        ctx.quadraticCurveTo(r * 0.80, -r * 0.56, r * 0.72, -r * 0.32); ctx.lineTo(r * 0.44, -r * 0.58);
        ctx.lineTo(r * 0.20, -r * 0.40); ctx.lineTo(-r * 0.06, -r * 0.62); ctx.lineTo(-r * 0.34, -r * 0.40);
        ctx.lineTo(-r * 0.54, -r * 0.56); ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        roundRectPath(ctx, -r * 0.54, -r * 0.47, r * 0.46, r * 0.25, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, -r * 0.47, r * 0.46, r * 0.25, r * 0.08); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-r * 0.08, -r * 0.36); ctx.lineTo(r * 0.08, -r * 0.36); ctx.stroke();
        ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath(); ctx.arc(r * 0.04, -r * 0.14, r * 0.16, 0.2, Math.PI - 0.15); ctx.stroke();

        const fCnt = lv >= 5 ? 5 : 3;
        for (let k = 0; k < fCnt; k++) {
            const fa = t * 2.6 + (k / fCnt) * Math.PI * 2;
            const fx = Math.cos(fa) * r * 1.14, fy = -r * 0.35 + Math.sin(fa * 1.4) * r * 0.45;
            ctx.fillStyle = '#ffe500'; ctx.globalAlpha = 0.75 + Math.sin(t * 9 + k) * 0.25;
            ctx.beginPath(); ctx.arc(fx, fy, Math.max(2, r * 0.095), 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function drawSonTungMTP(ctx, r, walk, wave, t, lv) {
        const lw = Math.max(1.5, r * 0.08);
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.32, r * 0.60, r * 0.24, r * 0.36 + walk * 0.55, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.60, r * 0.24, r * 0.36 - walk * 0.55, r * 0.08); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(-r * 0.20, r * 0.97 + walk * 0.55, r * 0.19, r * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.20, r * 0.97 - walk * 0.55, r * 0.19, r * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = '#e11d48'; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.24); ctx.lineTo(-r * 0.88, r * 0.38 + wave * 0.85); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.24); ctx.lineTo(r * 0.88, r * 0.12 - wave * 0.85); ctx.stroke();
        ctx.fillStyle = '#ffe4d6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.90, r * 0.40 + wave * 0.85, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.90, r * 0.10 - wave * 0.85, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.save();
        ctx.translate(r * 0.90, r * 0.06 - wave * 0.85); ctx.rotate(-0.32 + wave * 0.05);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(-r * 0.045, -r * 0.22, r * 0.09, r * 0.34);
        ctx.fillStyle = lv >= 5 ? '#ffe500' : '#ff2d78'; ctx.beginPath(); ctx.arc(0, -r * 0.28, r * 0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        const suitG = ctx.createLinearGradient(-r * 0.5, r * 0.1, r * 0.5, r * 0.7);
        suitG.addColorStop(0, lv >= 8 ? '#ffe500' : '#ff2d78'); suitG.addColorStop(1, '#be123c');
        ctx.fillStyle = suitG; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.56, r * 0.10, r * 1.12, r * 0.60, r * 0.20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.moveTo(-r * 0.22, r * 0.10); ctx.lineTo(r * 0.22, r * 0.10); ctx.lineTo(0, r * 0.50); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = Math.max(1.5, r * 0.065);
        ctx.beginPath(); ctx.arc(0, r * 0.16, r * 0.15, 0.15, Math.PI - 0.15); ctx.stroke();
        ctx.fillStyle = '#ffe500'; ctx.font = `900 ${Math.max(7, Math.round(r * 0.23))}px "Chakra Petch", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('M-TP', 0, r * 0.56);

        ctx.fillStyle = '#ffe4d6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.66, -r * 0.30, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.66, -r * 0.30, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, -r * 0.66, -r * 0.90, r * 1.32, r * 1.12, r * 0.52); ctx.fill(); ctx.stroke();

        const platG = ctx.createLinearGradient(0, -r * 1.18, 0, -r * 0.35);
        platG.addColorStop(0, '#ffffff'); platG.addColorStop(0.65, '#e2e8f0'); platG.addColorStop(1, '#94a3b8');
        ctx.fillStyle = platG; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.74, -r * 0.36); ctx.quadraticCurveTo(-r * 0.80, -r * 1.10, -r * 0.14, -r * 1.16);
        ctx.lineTo(r * 0.06, -r * 0.96); ctx.quadraticCurveTo(r * 0.36, -r * 1.20, r * 0.72, -r * 0.90);
        ctx.quadraticCurveTo(r * 0.82, -r * 0.62, r * 0.72, -r * 0.34);
        ctx.quadraticCurveTo(r * 0.42, -r * 0.66, r * 0.12, -r * 0.42);
        ctx.quadraticCurveTo(r * 0.14, -r * 0.68, -r * 0.06, -r * 0.74);
        ctx.quadraticCurveTo(-r * 0.34, -r * 0.40, -r * 0.56, -r * 0.58);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.fillStyle = 'rgba(225,29,72,0.82)'; ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        roundRectPath(ctx, -r * 0.54, -r * 0.46, r * 0.46, r * 0.24, r * 0.09); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, -r * 0.46, r * 0.46, r * 0.24, r * 0.09); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-r * 0.08, -r * 0.35); ctx.lineTo(r * 0.08, -r * 0.35); ctx.stroke();
        ctx.strokeStyle = '#9f1239'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath(); ctx.arc(0, -r * 0.14, r * 0.16, 0.15, Math.PI - 0.15); ctx.stroke();
    }

    // ============ 8 NEW BESPOKE ICONIC HEROES ============

    function drawGoku(ctx, r, walk, wave, t, lv) {
        const lw = Math.max(1.5, r * 0.08);
        // Saiyan Hair Evolves: Lv.1-4 Black, Lv.5-7 Golden SSJ, Lv.8-9 Cyan SSJ Blue, Lv.10 Silver Ultra Instinct!
        const hairCol = lv >= 10 ? '#f1f5f9' : (lv >= 8 ? '#00f2ff' : (lv >= 5 ? '#ffe500' : '#0f172a'));
        const eyeCol  = lv >= 10 ? '#cbd5e1' : (lv >= 8 ? '#00f2ff' : (lv >= 5 ? '#10b981' : '#0f172a'));

        // Boots (Blue martial arts boots with yellow stripes)
        ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.36, r * 0.62, r * 0.28, r * 0.34 + walk * 0.45, r * 0.09); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.62, r * 0.28, r * 0.34 - walk * 0.45, r * 0.09); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffe500'; ctx.fillRect(-r * 0.34, r * 0.82 + walk * 0.4, r * 0.24, r * 0.06);
        ctx.fillRect(r * 0.10, r * 0.82 - walk * 0.4, r * 0.24, r * 0.06);

        // Muscular Arms with blue wristbands
        ctx.strokeStyle = '#fde0b6'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.26); ctx.lineTo(-r * 0.86, r * 0.44 + wave * 0.7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.26); ctx.lineTo(r * 0.86, r * 0.44 - wave * 0.7); ctx.stroke();
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath(); ctx.arc(-r * 0.82, r * 0.42 + wave * 0.65, r * 0.13, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.82, r * 0.42 - wave * 0.65, r * 0.13, 0, Math.PI * 2); ctx.fill();

        // Orange Martial Arts Gi + Blue Undershirt + Blue Belt
        ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.56, r * 0.10, r * 1.12, r * 0.60, r * 0.20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath(); ctx.moveTo(-r * 0.22, r * 0.10); ctx.lineTo(r * 0.22, r * 0.10); ctx.lineTo(0, r * 0.36); ctx.closePath(); ctx.fill();
        ctx.fillRect(-r * 0.55, r * 0.50, r * 1.10, r * 0.12);
        // White Kanji Circle
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(r * 0.24, r * 0.32, r * 0.13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.font = `900 ${Math.max(7, Math.round(r * 0.19))}px sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('悟', r * 0.24, r * 0.33);

        // Head
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.64, -r * 0.88, r * 1.28, r * 1.08, r * 0.48); ctx.fill(); ctx.stroke();

        // Iconic Giant Spiky Saiyan Hair!
        ctx.fillStyle = hairCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.68, -r * 0.38);
        ctx.lineTo(-r * 1.05, -r * 0.68); ctx.lineTo(-r * 0.66, -r * 0.76);
        ctx.lineTo(-r * 0.94, -r * 1.16); ctx.lineTo(-r * 0.42, -r * 0.98);
        ctx.lineTo(0, -r * 1.44);
        ctx.lineTo(r * 0.42, -r * 0.98); ctx.lineTo(r * 0.94, -r * 1.16);
        ctx.lineTo(r * 0.66, -r * 0.76); ctx.lineTo(r * 1.05, -r * 0.68);
        ctx.lineTo(r * 0.68, -r * 0.38);
        ctx.lineTo(r * 0.36, -r * 0.64); ctx.lineTo(r * 0.10, -r * 0.44);
        ctx.lineTo(-r * 0.14, -r * 0.66); ctx.lineTo(-r * 0.38, -r * 0.46);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Sharp Determined Eyes + Eyebrows + Grin
        [-1, 1].forEach(dir => {
            ctx.fillStyle = eyeCol;
            ctx.beginPath(); ctx.arc(dir * r * 0.24, -r * 0.34, r * 0.10, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(dir * r * 0.21, -r * 0.38, r * 0.04, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = hairCol === '#0f172a' ? '#0f172a' : '#ca8a04'; ctx.lineWidth = Math.max(1.8, r * 0.08);
            ctx.beginPath(); ctx.moveTo(dir * r * 0.08, -r * 0.46); ctx.lineTo(dir * r * 0.40, -r * 0.54); ctx.stroke();
        });
        ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath(); ctx.arc(0, -r * 0.14, r * 0.16, 0.15, Math.PI - 0.15); ctx.stroke();
    }

    function drawNaruto(ctx, r, walk, wave, t, lv) {
        const lw = Math.max(1.5, r * 0.08);
        // Lv.5+ Glowing Nine-Tails Chakra Tails behind!
        if (lv >= 5) {
            ctx.save();
            const tailCnt = lv >= 8 ? 5 : 3;
            for (let k = 0; k < tailCnt; k++) {
                const a = -0.8 + (k / Math.max(1, tailCnt - 1)) * 1.6 + Math.sin(t * 7 + k) * 0.16;
                ctx.strokeStyle = lv >= 8 ? '#ffe500' : '#ff5722';
                ctx.globalAlpha = 0.72; ctx.lineWidth = Math.max(3, r * 0.16); ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(0, r * 0.38);
                ctx.quadraticCurveTo(Math.sin(a) * r * 1.1, r * 0.1, Math.sin(a) * r * 1.35, -r * 0.45);
                ctx.stroke();
            }
            ctx.restore();
        }

        // Shinobi Sandals & Orange Pants
        ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.34, r * 0.62, r * 0.26, r * 0.34 + walk * 0.45, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.62, r * 0.26, r * 0.34 - walk * 0.45, r * 0.08); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-r * 0.34, r * 0.88 + walk * 0.45, r * 0.26, r * 0.12);
        ctx.fillRect(r * 0.08, r * 0.88 - walk * 0.45, r * 0.26, r * 0.12);

        // Arms + Glowing Rasengan in Right Hand!
        ctx.strokeStyle = '#f97316'; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.26); ctx.lineTo(-r * 0.86, r * 0.42 + wave * 0.7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.26); ctx.lineTo(r * 0.86, r * 0.18 - wave * 0.7); ctx.stroke();
        // Rasengan Spiral Orb
        ctx.fillStyle = 'rgba(0,242,255,0.35)';
        ctx.beginPath(); ctx.arc(r * 0.90, r * 0.12 - wave * 0.7, r * 0.26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(r * 0.90, r * 0.12 - wave * 0.7, r * 0.17, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(r * 0.90, r * 0.12 - wave * 0.7, r * 0.08, 0, Math.PI * 2); ctx.fill();

        // Orange & Black Shinobi Jumpsuit
        ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.56, r * 0.10, r * 1.12, r * 0.60, r * 0.20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.fillRect(-r * 0.54, r * 0.10, r * 1.08, r * 0.20);
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.5, r * 0.06);
        ctx.beginPath(); ctx.moveTo(0, r * 0.12); ctx.lineTo(0, r * 0.68); ctx.stroke();

        // Head
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.66, -r * 0.88, r * 1.32, r * 1.08, r * 0.50); ctx.fill(); ctx.stroke();

        // Spiky Blonde Hair
        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.70, -r * 0.54); ctx.lineTo(-r * 0.82, -r * 0.98); ctx.lineTo(-r * 0.42, -r * 0.90);
        ctx.lineTo(-r * 0.26, -r * 1.24); ctx.lineTo(0, -r * 0.98); ctx.lineTo(r * 0.24, -r * 1.26);
        ctx.lineTo(r * 0.44, -r * 0.90); ctx.lineTo(r * 0.82, -r * 0.98); ctx.lineTo(r * 0.70, -r * 0.54);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Iconic Metal Leaf Headband!
        ctx.fillStyle = '#1e293b'; roundRectPath(ctx, -r * 0.68, -r * 0.70, r * 1.36, r * 0.20, r * 0.06); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#cbd5e1'; roundRectPath(ctx, -r * 0.28, -r * 0.68, r * 0.56, r * 0.16, r * 0.04); ctx.fill(); ctx.stroke();

        // Blue/Sage Eyes + 3 Iconic Whisker Marks Each Side!
        [-1, 1].forEach(dir => {
            ctx.fillStyle = lv >= 5 ? '#ff5722' : '#0284c7';
            ctx.beginPath(); ctx.arc(dir * r * 0.26, -r * 0.34, r * 0.10, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(dir * r * 0.23, -r * 0.38, r * 0.04, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1.1, r * 0.05);
            ctx.beginPath();
            ctx.moveTo(dir * r * 0.36, -r * 0.22); ctx.lineTo(dir * r * 0.56, -r * 0.24);
            ctx.moveTo(dir * r * 0.36, -r * 0.15); ctx.lineTo(dir * r * 0.58, -r * 0.15);
            ctx.moveTo(dir * r * 0.36, -r * 0.08); ctx.lineTo(dir * r * 0.54, -r * 0.06);
            ctx.stroke();
        });
        ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath(); ctx.arc(0, -r * 0.12, r * 0.18, 0.15, Math.PI - 0.15); ctx.stroke();
    }

    function drawLuffy(ctx, r, walk, wave, t, lv) {
        const lw = Math.max(1.5, r * 0.08);
        // Blue Shorts + Sandals
        ctx.fillStyle = '#2563eb'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.36, r * 0.60, r * 0.28, r * 0.32 + walk * 0.45, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.60, r * 0.28, r * 0.32 - walk * 0.45, r * 0.08); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#d97706';
        ctx.beginPath(); ctx.ellipse(-r * 0.22, r * 0.96 + walk * 0.45, r * 0.17, r * 0.08, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(r * 0.22, r * 0.96 - walk * 0.45, r * 0.17, r * 0.08, 0, 0, Math.PI * 2); ctx.fill();

        // Arms
        ctx.strokeStyle = '#fde0b6'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.26); ctx.lineTo(-r * 0.88, r * 0.42 + wave * 0.8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.26); ctx.lineTo(r * 0.88, r * 0.24 - wave * 0.8); ctx.stroke();

        // Red Pirate Vest + Yellow Sash + X Chest Scar
        ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.54, r * 0.12, r * 1.08, r * 0.56, r * 0.20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fde0b6'; ctx.fillRect(-r * 0.18, r * 0.12, r * 0.36, r * 0.42);
        ctx.fillStyle = '#facc15'; ctx.fillRect(-r * 0.54, r * 0.52, r * 1.08, r * 0.13);

        // Head + Messy Black Hair
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.64, -r * 0.86, r * 1.28, r * 1.04, r * 0.48); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.moveTo(-r * 0.68, -r * 0.44); ctx.lineTo(-r * 0.56, -r * 0.72); ctx.lineTo(r * 0.56, -r * 0.72);
        ctx.lineTo(r * 0.68, -r * 0.44); ctx.lineTo(r * 0.34, -r * 0.58); ctx.lineTo(0, -r * 0.44);
        ctx.lineTo(-r * 0.34, -r * 0.58); ctx.closePath(); ctx.fill();

        // Iconic STRAW HAT with RED BAND!
        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.ellipse(0, -r * 0.72, r * 0.98, r * 0.22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -r * 0.74, r * 0.56, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-r * 0.54, -r * 0.88, r * 1.08, r * 0.14);

        // Bright Eyes, Cheek Scar & Huge Pirate Grin!
        [-r * 0.24, r * 0.24].forEach(ex => {
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(ex, -r * 0.34, r * 0.10, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex - r * 0.03, -r * 0.38, r * 0.04, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1.2, r * 0.055);
        ctx.beginPath(); ctx.moveTo(-r * 0.36, -r * 0.18); ctx.lineTo(-r * 0.16, -r * 0.18); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.055);
        ctx.beginPath(); ctx.arc(0, -r * 0.12, r * 0.26, 0.05, Math.PI - 0.05); ctx.closePath(); ctx.fill(); ctx.stroke();

        // Lv.5+ Gear 2 Pink Steam Puffs!
        if (lv >= 5) {
            ctx.fillStyle = lv >= 8 ? 'rgba(255,45,120,0.45)' : 'rgba(255,255,255,0.55)';
            for (let k = 0; k < 3; k++) {
                const py = r * 0.2 - ((t * 1.4 + k * 0.33) % 1) * r * 1.2;
                const px = (k - 1) * r * 0.58 + Math.sin(t * 6 + k) * r * 0.1;
                ctx.beginPath(); ctx.arc(px, py, r * 0.13, 0, Math.PI * 2); ctx.fill();
            }
        }
    }

    function drawSpiderman(ctx, r, walk, wave, t, lv) {
        const lw = Math.max(1.5, r * 0.08);
        // Lv.5+ 4 Golden Iron-Spider Mechanical Legs!
        if (lv >= 5) {
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(2.4, r * 0.11); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            [-1, 1].forEach(dir => {
                [-0.35, 0.25].forEach((off, idx) => {
                    const mv = Math.sin(t * 8 + idx + dir) * r * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(dir * r * 0.32, r * 0.22);
                    ctx.lineTo(dir * r * 1.05, r * (off - 0.38) + mv);
                    ctx.lineTo(dir * r * 1.24, r * (off + 0.18) + mv);
                    ctx.stroke();
                });
            });
        }

        // Red-Blue Boots & Legs
        ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.34, r * 0.60, r * 0.26, r * 0.36 + walk * 0.45, r * 0.09); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.60, r * 0.26, r * 0.36 - walk * 0.45, r * 0.09); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-r * 0.34, r * 0.80 + walk * 0.45, r * 0.26, r * 0.16);
        ctx.fillRect(r * 0.08, r * 0.80 - walk * 0.45, r * 0.26, r * 0.16);

        // Arms
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.26); ctx.lineTo(-r * 0.88, r * 0.42 + wave * 0.7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.26); ctx.lineTo(r * 0.88, r * 0.26 - wave * 0.7); ctx.stroke();

        // Suit Torso (Red center + Blue sides + Spider emblem)
        ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.54, r * 0.12, r * 1.08, r * 0.58, r * 0.22); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#dc2626';
        roundRectPath(ctx, -r * 0.32, r * 0.12, r * 0.64, r * 0.58, r * 0.14); ctx.fill();
        ctx.fillStyle = lv >= 5 ? '#facc15' : '#0f172a';
        ctx.beginPath(); ctx.arc(0, r * 0.38, r * 0.12, 0, Math.PI * 2); ctx.fill();

        // Full Red Spider Mask Head + Web Lines
        ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        ctx.beginPath(); ctx.ellipse(0, -r * 0.36, r * 0.66, r * 0.60, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(15,23,42,0.45)'; ctx.lineWidth = 1;
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
            ctx.beginPath(); ctx.moveTo(0, -r * 0.36); ctx.lineTo(Math.cos(a) * r * 0.64, -r * 0.36 + Math.sin(a) * r * 0.58); ctx.stroke();
        }

        // Iconic Big Sharp White Spider Eyes with Black Rim!
        [-1, 1].forEach(dir => {
            ctx.fillStyle = lv >= 8 ? '#00f2ff' : '#ffffff';
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(2, r * 0.10);
            ctx.beginPath();
            ctx.moveTo(dir * r * 0.12, -r * 0.30);
            ctx.quadraticCurveTo(dir * r * 0.26, -r * 0.60, dir * r * 0.54, -r * 0.48);
            ctx.quadraticCurveTo(dir * r * 0.44, -r * 0.18, dir * r * 0.12, -r * 0.30);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        });
    }

    function drawIronman(ctx, r, walk, wave, t, lv) {
        const lw = Math.max(1.5, r * 0.08);
        // Thruster Boots
        ctx.fillStyle = '#b91c1c'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.36, r * 0.60, r * 0.28, r * 0.36 + walk * 0.4, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.60, r * 0.28, r * 0.36 - walk * 0.4, r * 0.08); ctx.fill(); ctx.stroke();
        // Thruster Flame
        ctx.fillStyle = '#00f2ff';
        ctx.beginPath(); ctx.arc(-r * 0.22, r * 1.00 + walk * 0.4, r * 0.10, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.22, r * 1.00 - walk * 0.4, r * 0.10, 0, Math.PI * 2); ctx.fill();

        // Red-Gold Armor Arms
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.52, r * 0.26); ctx.lineTo(-r * 0.88, r * 0.42 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.52, r * 0.26); ctx.lineTo(r * 0.88, r * 0.24 - wave * 0.6); ctx.stroke();
        ctx.fillStyle = '#00f2ff'; ctx.beginPath(); ctx.arc(r * 0.90, r * 0.24 - wave * 0.6, r * 0.12, 0, Math.PI * 2); ctx.fill();

        // Red Armored Chest + Glowing Cyan Arc Reactor!
        ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.56, r * 0.10, r * 1.12, r * 0.60, r * 0.20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.fillRect(-r * 0.44, r * 0.50, r * 0.88, r * 0.12);
        // Arc Reactor
        ctx.fillStyle = '#00f2ff'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.4, r * 0.06);
        ctx.beginPath(); ctx.arc(0, r * 0.34, r * 0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (lv >= 5) {
            ctx.fillStyle = 'rgba(0,242,255,0.35)';
            ctx.beginPath(); ctx.arc(0, r * 0.34, r * (0.28 + Math.sin(t * 10) * 0.05), 0, Math.PI * 2); ctx.fill();
        }

        // Iconic Red & Gold Iron Man Helmet!
        ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        roundRectPath(ctx, -r * 0.66, -r * 0.92, r * 1.32, r * 1.12, r * 0.46); ctx.fill(); ctx.stroke();
        // Gold Faceplate
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(-r * 0.46, -r * 0.72); ctx.lineTo(-r * 0.16, -r * 0.62); ctx.lineTo(r * 0.16, -r * 0.62);
        ctx.lineTo(r * 0.46, -r * 0.72); ctx.lineTo(r * 0.50, -r * 0.06); ctx.lineTo(r * 0.24, r * 0.12);
        ctx.lineTo(-r * 0.24, r * 0.12); ctx.lineTo(-r * 0.50, -r * 0.06); ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Glowing Cyan Eye Slits!
        ctx.fillStyle = '#00f2ff';
        roundRectPath(ctx, -r * 0.38, -r * 0.42, r * 0.28, r * 0.12, r * 0.04); ctx.fill();
        roundRectPath(ctx, r * 0.10, -r * 0.42, r * 0.28, r * 0.12, r * 0.04); ctx.fill();
    }

    function drawConan(ctx, r, walk, wave, t, lv) {
        const lw = Math.max(1.5, r * 0.08);
        // Shorts + Red Power-Kick Sneakers!
        ctx.fillStyle = '#475569'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.34, r * 0.60, r * 0.26, r * 0.28 + walk * 0.4, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.60, r * 0.26, r * 0.28 - walk * 0.4, r * 0.08); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.ellipse(-r * 0.21, r * 0.94 + walk * 0.45, r * 0.20, r * 0.10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.21, r * 0.94 - walk * 0.45, r * 0.20, r * 0.10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Blue Blazer Arms
        ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = r * 0.23; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.26); ctx.lineTo(-r * 0.86, r * 0.42 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.26); ctx.lineTo(r * 0.86, r * 0.26 - wave * 0.6); ctx.stroke();

        // Blue School Blazer + White Shirt + Iconic RED BOWTIE!
        ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.54, r * 0.12, r * 1.08, r * 0.56, r * 0.20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(-r * 0.22, r * 0.12); ctx.lineTo(r * 0.22, r * 0.12); ctx.lineTo(0, r * 0.44); ctx.closePath(); ctx.fill();
        // Red Bowtie!
        ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.055);
        ctx.beginPath();
        ctx.moveTo(-r * 0.24, r * 0.10); ctx.lineTo(0, r * 0.20); ctx.lineTo(-r * 0.24, r * 0.30); ctx.closePath();
        ctx.moveTo(r * 0.24, r * 0.10); ctx.lineTo(0, r * 0.20); ctx.lineTo(r * 0.24, r * 0.30); ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Head
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.66, -r * 0.88, r * 1.32, r * 1.06, r * 0.50); ctx.fill(); ctx.stroke();

        // Dark Brown Hair with Iconic Cowlick Spike!
        ctx.fillStyle = '#291d14'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.70, -r * 0.42); ctx.quadraticCurveTo(-r * 0.74, -r * 1.06, -r * 0.08, -r * 1.04);
        ctx.lineTo(r * 0.22, -r * 1.30); ctx.lineTo(r * 0.26, -r * 1.02);
        ctx.quadraticCurveTo(r * 0.76, -r * 0.98, r * 0.70, -r * 0.42);
        ctx.lineTo(r * 0.36, -r * 0.64); ctx.lineTo(0, -r * 0.48); ctx.lineTo(-r * 0.36, -r * 0.64);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Big Round Detective Glasses (Lv.5+ Iconic White Anime Glint!)
        [-r * 0.26, r * 0.26].forEach(gx => {
            ctx.fillStyle = lv >= 5 ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.28)';
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.8, r * 0.08);
            ctx.beginPath(); ctx.arc(gx, -r * 0.34, r * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            if (lv < 5) {
                ctx.fillStyle = '#1d4ed8'; ctx.beginPath(); ctx.arc(gx, -r * 0.34, r * 0.09, 0, Math.PI * 2); ctx.fill();
            }
        });
        ctx.beginPath(); ctx.moveTo(-r * 0.02, -r * 0.34); ctx.lineTo(r * 0.02, -r * 0.34); ctx.stroke();
        ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1.4, r * 0.06);
        ctx.beginPath(); ctx.arc(r * 0.04, -r * 0.08, r * 0.14, 0.2, Math.PI - 0.15); ctx.stroke();
    }

    function drawCapybara(ctx, r, walk, wave, t, lv) {
        const lw = Math.max(1.6, r * 0.08);
        // Cute Stubby Brown Paws
        ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.ellipse(-r * 0.34, r * 0.88 + walk * 0.4, r * 0.24, r * 0.15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.34, r * 0.88 - walk * 0.4, r * 0.24, r * 0.15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Chubby Warm-Brown Round Body (Very cute silhouette!)
        const bg = ctx.createRadialGradient(-r * 0.15, -r * 0.2, r * 0.1, 0, 0, r * 1.1);
        bg.addColorStop(0, '#c28550'); bg.addColorStop(1, '#854d27');
        ctx.fillStyle = bg; ctx.strokeStyle = '#451a03'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        roundRectPath(ctx, -r * 0.70, -r * 0.78, r * 1.40, r * 1.62, r * 0.64); ctx.fill(); ctx.stroke();

        // Tiny Round Ears on top-sides
        ctx.fillStyle = '#854d27';
        ctx.beginPath(); ctx.arc(-r * 0.56, -r * 0.64, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.56, -r * 0.64, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Big Adorable Lighter Snout!
        ctx.fillStyle = '#d6a472'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = Math.max(1.4, r * 0.065);
        ctx.beginPath(); ctx.ellipse(0, -r * 0.12, r * 0.44, r * 0.30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Nostrils & 'w' chill mouth
        ctx.fillStyle = '#451a03';
        ctx.beginPath(); ctx.arc(-r * 0.14, -r * 0.18, r * 0.05, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.14, -r * 0.18, r * 0.05, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = Math.max(1.4, r * 0.065);
        ctx.beginPath(); ctx.moveTo(0, -r * 0.12); ctx.lineTo(0, r * 0.02); ctx.stroke();
        ctx.beginPath(); ctx.arc(-r * 0.10, r * 0.02, r * 0.10, 0, Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.10, r * 0.02, r * 0.10, 0, Math.PI); ctx.stroke();

        // Sleepy Chill Eyes OR Lv.5+ Cool Black Sunglasses!
        if (lv >= 5) {
            ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.4, r * 0.065);
            roundRectPath(ctx, -r * 0.56, -r * 0.52, r * 0.44, r * 0.22, r * 0.07); ctx.fill(); ctx.stroke();
            roundRectPath(ctx, r * 0.12, -r * 0.52, r * 0.44, r * 0.22, r * 0.07); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-r * 0.12, -r * 0.42); ctx.lineTo(r * 0.12, -r * 0.42); ctx.stroke();
        } else {
            ctx.strokeStyle = '#291507'; ctx.lineWidth = Math.max(2, r * 0.09); ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(-r * 0.44, -r * 0.42); ctx.lineTo(-r * 0.22, -r * 0.42); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(r * 0.22, -r * 0.42); ctx.lineTo(r * 0.44, -r * 0.42); ctx.stroke();
        }
        // Cute rosy cheeks
        ctx.fillStyle = 'rgba(255,115,130,0.45)';
        ctx.beginPath(); ctx.ellipse(-r * 0.46, -r * 0.22, r * 0.12, r * 0.07, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(r * 0.46, -r * 0.22, r * 0.12, r * 0.07, 0, 0, Math.PI * 2); ctx.fill();

        // Iconic Orange Tangerine balancing on head! (Lv.5+ Double Stack / Lv.8+ Golden Tangerine!)
        ctx.fillStyle = lv >= 8 ? '#ffe500' : '#fb923c'; ctx.strokeStyle = '#9a3412'; ctx.lineWidth = Math.max(1.4, r * 0.065);
        ctx.beginPath(); ctx.ellipse(0, -r * 0.94, r * 0.26, r * 0.21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (lv >= 5) {
            ctx.beginPath(); ctx.ellipse(0, -r * 1.24, r * 0.18, r * 0.15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#22c55e';
            ctx.beginPath(); ctx.ellipse(r * 0.08, -r * 1.40, r * 0.12, r * 0.06, -0.4, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.fillStyle = '#22c55e';
            ctx.beginPath(); ctx.ellipse(r * 0.08, -r * 1.16, r * 0.12, r * 0.06, -0.4, 0, Math.PI * 2); ctx.fill();
        }
    }

    function drawGojo(ctx, r, walk, wave, t, lv) {
        const lw = Math.max(1.5, r * 0.08);
        // Dark Jujutsu Trousers & Boots
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.32, r * 0.60, r * 0.24, r * 0.36 + walk * 0.5, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.60, r * 0.24, r * 0.36 - walk * 0.5, r * 0.08); ctx.fill(); ctx.stroke();

        // Arms
        ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = r * 0.23; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.24); ctx.lineTo(-r * 0.86, r * 0.40 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.24); ctx.lineTo(r * 0.86, r * 0.16 - wave * 0.6); ctx.stroke();

        // Dark Navy High-Collar Jujutsu Uniform
        ctx.fillStyle = '#1e1b4b'; ctx.strokeStyle = '#020617'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.56, r * 0.06, r * 1.12, r * 0.62, r * 0.20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(r * 0.12, r * 0.26, r * 0.06, 0, Math.PI * 2); ctx.fill();

        // Fair Head
        ctx.fillStyle = '#fff1e6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.64, -r * 0.88, r * 1.28, r * 1.06, r * 0.50); ctx.fill(); ctx.stroke();

        // Iconic Tall Spiky Snow-White Hair!
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.68, -r * 0.52); ctx.lineTo(-r * 0.78, -r * 1.12); ctx.lineTo(-r * 0.42, -r * 0.96);
        ctx.lineTo(-r * 0.22, -r * 1.38); ctx.lineTo(0, -r * 1.06); ctx.lineTo(r * 0.22, -r * 1.40);
        ctx.lineTo(r * 0.46, -r * 0.98); ctx.lineTo(r * 0.78, -r * 1.12); ctx.lineTo(r * 0.68, -r * 0.52);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Iconic Black Blindfold (Lv.5-6 lifts 1 side; Lv.7+ removes blindfold for Dual Glowing Six Eyes!)
        ctx.fillStyle = '#020617';
        if (lv >= 7) {
            [-r * 0.26, r * 0.26].forEach(ex => {
                ctx.fillStyle = '#00f2ff';
                ctx.beginPath(); ctx.arc(ex, -r * 0.34, r * 0.13, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#ffffff';
                ctx.beginPath(); ctx.arc(ex, -r * 0.34, r * 0.06, 0, Math.PI * 2); ctx.fill();
            });
        } else if (lv >= 5) {
            ctx.beginPath();
            ctx.moveTo(-r * 0.66, -r * 0.54); ctx.lineTo(r * 0.66, -r * 0.64);
            ctx.lineTo(r * 0.66, -r * 0.44); ctx.lineTo(-r * 0.66, -r * 0.24);
            ctx.closePath(); ctx.fill();
            // Glowing Six Eye (Lục Nhãn!)
            ctx.fillStyle = '#00f2ff';
            ctx.beginPath(); ctx.arc(r * 0.26, -r * 0.34, r * 0.13, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(r * 0.26, -r * 0.34, r * 0.06, 0, Math.PI * 2); ctx.fill();
        } else {
            roundRectPath(ctx, -r * 0.66, -r * 0.56, r * 1.32, r * 0.32, r * 0.08); ctx.fill();
        }

        // Cool Confident Smirk
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath(); ctx.arc(0, -r * 0.10, r * 0.17, 0.15, Math.PI - 0.15); ctx.stroke();

        // Lv.5+ Orbiting Red/Blue Orbs -> Lv.8+ Hollow Purple Orb!
        if (lv >= 5) {
            const a1 = t * 3.2;
            const c1 = lv >= 8 ? '#a855f7' : '#ef4444';
            const c2 = lv >= 8 ? '#c084fc' : '#00f2ff';
            ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(Math.cos(a1) * r * 1.08, -r * 0.2 + Math.sin(a1) * r * 0.35, r * 0.14, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = c2; ctx.beginPath(); ctx.arc(Math.cos(a1 + Math.PI) * r * 1.08, -r * 0.2 + Math.sin(a1 + Math.PI) * r * 0.35, r * 0.14, 0, Math.PI * 2); ctx.fill();
        }
    }

    // ============ STANDARD / AI CUSTOMIZABLE CHIBI RENDERER ============
    function drawStandardChibi(ctx, r, walk, wave, cfg) {
        const lw = Math.max(1.5, r * 0.08);
        const acc = cfg.accessories || [];

        if (acc.includes('cape')) {
            ctx.fillStyle = cfg.accentCol || '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
            ctx.beginPath();
            ctx.moveTo(-r * 0.48, r * 0.10); ctx.lineTo(r * 0.48, r * 0.10);
            ctx.lineTo(r * 0.78, r * 0.96); ctx.lineTo(-r * 0.78, r * 0.96);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        if (acc.includes('wings')) {
            ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.strokeStyle = cfg.aura || '#38bdf8'; ctx.lineWidth = lw;
            [-1, 1].forEach(dir => {
                ctx.beginPath();
                ctx.moveTo(dir * r * 0.42, r * 0.22);
                ctx.quadraticCurveTo(dir * r * 1.35, -r * 0.35, dir * r * 1.15, r * 0.42);
                ctx.quadraticCurveTo(dir * r * 0.85, r * 0.62, dir * r * 0.42, r * 0.48);
                ctx.closePath(); ctx.fill(); ctx.stroke();
            });
        }

        ctx.fillStyle = cfg.pantsCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.36, r * 0.62, r * 0.28, r * 0.34 + walk * 0.45, r * 0.10); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.62, r * 0.28, r * 0.34 - walk * 0.45, r * 0.10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.ellipse(-r * 0.22, r * 0.96 + walk * 0.45, r * 0.18, r * 0.09, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(r * 0.22, r * 0.96 - walk * 0.45, r * 0.18, r * 0.09, 0, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = cfg.shirtCol; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.48, r * 0.26); ctx.lineTo(-r * 0.82, r * 0.46 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.48, r * 0.26); ctx.lineTo(r * 0.82, r * 0.46 - wave * 0.6); ctx.stroke();
        ctx.fillStyle = cfg.skinCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.86, r * 0.48 + wave * 0.6, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.86, r * 0.48 - wave * 0.6, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.fillStyle = cfg.shirtCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.54, r * 0.12, r * 1.08, r * 0.58, r * 0.22); ctx.fill(); ctx.stroke();
        ctx.fillStyle = cfg.accentCol; ctx.fillRect(-r * 0.50, r * 0.52, r * 1.00, r * 0.10);
        if (cfg.badge) {
            ctx.fillStyle = '#ffffff'; ctx.font = `900 ${Math.max(8, Math.round(r * 0.30))}px 'Chakra Petch', sans-serif`;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(cfg.badge, 0, r * 0.35);
        }

        ctx.fillStyle = cfg.skinCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.68, -r * 0.30, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.68, -r * 0.30, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, -r * 0.68, -r * 0.90, r * 1.36, r * 1.12, r * 0.54); ctx.fill(); ctx.stroke();

        [-r * 0.26, r * 0.26].forEach(ex => {
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.ellipse(ex, -r * 0.38, r * 0.11, r * 0.14, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ex - r * 0.03, -r * 0.43, r * 0.045, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        ctx.beginPath(); ctx.arc(0, -r * 0.20, r * 0.14, 0.2, Math.PI - 0.2); ctx.stroke();

        drawHairHat(ctx, r, cfg.hair, cfg.hairCol || '#1e1b4b', cfg.accentCol);

        if (acc.includes('glasses') || cfg.setId === 'cyber') {
            ctx.fillStyle = cfg.setId === 'cyber' ? 'rgba(0,242,255,0.65)' : '#0f172a';
            ctx.strokeStyle = cfg.setId === 'cyber' ? '#00f2ff' : '#facc15'; ctx.lineWidth = Math.max(1.4, r * 0.06);
            roundRectPath(ctx, -r * 0.54, -r * 0.49, r * 1.08, r * 0.24, r * 0.08); ctx.fill(); ctx.stroke();
        }
        if (acc.includes('headphones')) {
            ctx.strokeStyle = '#00f2ff'; ctx.lineWidth = r * 0.12;
            ctx.beginPath(); ctx.arc(0, -r * 0.42, r * 0.76, Math.PI * 1.05, -0.05); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            roundRectPath(ctx, -r * 0.84, -r * 0.46, r * 0.18, r * 0.34, r * 0.08); ctx.fill();
            roundRectPath(ctx, r * 0.66, -r * 0.46, r * 0.18, r * 0.34, r * 0.08); ctx.fill();
        }
        if (cfg.setId === 'astro') {
            ctx.fillStyle = 'rgba(147,197,253,0.22)'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = Math.max(2, r * 0.1);
            ctx.beginPath(); ctx.arc(0, -r * 0.36, r * 0.86, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
    }

    function drawHairHat(ctx, r, hair, hairCol, accentCol) {
        const lw = Math.max(1.4, r * 0.07);
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        if (hair === 'spiky') {
            ctx.fillStyle = hairCol;
            ctx.beginPath();
            ctx.moveTo(-r * 0.64, -r * 0.66); ctx.lineTo(-r * 0.48, -r * 1.18); ctx.lineTo(-r * 0.18, -r * 0.86);
            ctx.lineTo(0, -r * 1.28); ctx.lineTo(r * 0.22, -r * 0.86); ctx.lineTo(r * 0.52, -r * 1.16);
            ctx.lineTo(r * 0.64, -r * 0.66); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (hair === 'crown') {
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.moveTo(-r * 0.44, -r * 0.84); ctx.lineTo(-r * 0.52, -r * 1.32); ctx.lineTo(-r * 0.16, -r * 1.04);
            ctx.lineTo(0, -r * 1.40); ctx.lineTo(r * 0.16, -r * 1.04); ctx.lineTo(r * 0.52, -r * 1.32);
            ctx.lineTo(r * 0.44, -r * 0.84); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (hair === 'headband') {
            ctx.fillStyle = '#ef4444'; roundRectPath(ctx, -r * 0.70, -r * 0.72, r * 1.40, r * 0.18, r * 0.06); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#cbd5e1'; roundRectPath(ctx, -r * 0.24, -r * 0.70, r * 0.48, r * 0.14, r * 0.04); ctx.fill();
        } else if (hair === 'wizard') {
            ctx.fillStyle = '#581c87';
            ctx.beginPath(); ctx.moveTo(-r * 0.86, -r * 0.76); ctx.lineTo(0, -r * 1.62); ctx.lineTo(r * 0.86, -r * 0.76); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#facc15'; ctx.fillRect(-r * 0.46, -r * 0.90, r * 0.92, r * 0.12);
        }
    }

    // ============ MAIN DRAW ENTRY ============
    function drawCharacter(ctx, x, y, r, skinObj, opts) {
        // Support legacy positional signature (ctx, x, y, r, skinObj, time, moving, ang)
        if (typeof opts === 'number') {
            opts = { time: opts, moving: !!arguments[6] };
        }
        opts = opts || {};
        const s = normalizeSkin(skinObj);
        const t = opts.time || 0;
        const moving = !!opts.moving;
        const lv = resolveCharLv(skinObj, opts);
        const bounce = moving ? Math.abs(Math.sin(t * 14)) * (r * 0.15) : Math.sin(t * 3.5) * (r * 0.05);
        const walk = moving ? Math.sin(t * 15) * (r * 0.24) : 0;
        const wave = Math.sin(t * (moving ? 14 : 4)) * (r * 0.16);
        const setObj = findSet(s.set) || SETS[0];

        ctx.save();
        ctx.translate(x, y);

        // Ground shadow / Rank foot-aura
        const rk = opts.rankId || (window.MWAuth && MWAuth.getRank ? MWAuth.getRank().id : 'bronze');
        ctx.fillStyle = rk === 'god' ? 'rgba(192,132,252,0.34)' : (rk === 'master' ? 'rgba(255,45,120,0.30)' : (rk === 'diamond' ? 'rgba(0,242,255,0.28)' : 'rgba(15,23,42,0.45)'));
        ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * (0.85 + Math.min(0.3, (lv - 1) * 0.03)), r * 0.30, 0, 0, Math.PI * 2); ctx.fill();

        // Back Level Evolution FX (Halos, Energy Wings, Sacred Geometry!)
        drawLevelBackFX(ctx, r, lv, t, setObj.aura, s.set);

        ctx.translate(0, -bounce);
        if (opts.flash) ctx.globalAlpha = 0.65;

        if (setObj && (setObj.spriteDataUrl || setObj.spriteUrl)) {
            const img = getCachedImage(setObj.spriteDataUrl || setObj.spriteUrl);
            if (img) {
                const tilt = moving ? Math.sin(t * 14) * 0.08 : Math.sin(t * 3) * 0.025;
                ctx.save(); ctx.rotate(tilt);
                const sz = r * 2.45;
                ctx.drawImage(img, -sz / 2, -sz / 2 - r * 0.14, sz, sz);
                ctx.restore();
            } else {
                drawStandardChibi(ctx, r, walk, wave, {
                    skinCol: setObj.skinCol || '#fde0b6', shirtCol: setObj.shirtCol || '#7c3aed', accentCol: setObj.accentCol || '#ffe500',
                    pantsCol: setObj.pantsCol || '#0f172a', hair: setObj.hair || 'crown', hairCol: setObj.hairCol || '#1e1b4b',
                    badge: setObj.badge || '★', cheek: '#ff7b9c', aura: setObj.aura, accessories: setObj.accessories
                });
            }
        } else if (s.set === 'doremon')   drawDoremon(ctx, r, walk, wave, t, lv);
        else if (s.set === 'minion')       drawMinion(ctx, r, walk, wave, t, lv);
        else if (s.set === 'tungtung')     drawTungTung(ctx, r, walk, wave, t, lv);
        else if (s.set === 'pika')         drawPikachu(ctx, r, walk, wave, t, lv);
        else if (s.set === 'j97')          drawJackJ97(ctx, r, walk, wave, t, lv);
        else if (s.set === 'sontung')      drawSonTungMTP(ctx, r, walk, wave, t, lv);
        else if (s.set === 'goku')         drawGoku(ctx, r, walk, wave, t, lv);
        else if (s.set === 'naruto')       drawNaruto(ctx, r, walk, wave, t, lv);
        else if (s.set === 'luffy')        drawLuffy(ctx, r, walk, wave, t, lv);
        else if (s.set === 'spiderman')    drawSpiderman(ctx, r, walk, wave, t, lv);
        else if (s.set === 'ironman')      drawIronman(ctx, r, walk, wave, t, lv);
        else if (s.set === 'conan')        drawConan(ctx, r, walk, wave, t, lv);
        else if (s.set === 'capybara')     drawCapybara(ctx, r, walk, wave, t, lv);
        else if (s.set === 'gojo')         drawGojo(ctx, r, walk, wave, t, lv);
        else if (s.set === 'ninja') {
            drawStandardChibi(ctx, r, walk, wave, {
                setId: 'ninja', skinCol: '#fde0b6', shirtCol: '#0f172a', accentCol: lv >= 5 ? '#ffe500' : '#ef4444',
                pantsCol: '#111827', hair: 'headband', hairCol: '#0f172a', badge: '忍', cheek: '#ff7b9c', accessories: ['cape']
            });
        } else if (s.set === 'cyber') {
            drawStandardChibi(ctx, r, walk, wave, {
                setId: 'cyber', skinCol: '#5eead4', shirtCol: '#0f172a', accentCol: lv >= 5 ? '#ff2d78' : '#00f2ff',
                pantsCol: '#1e1b4b', hair: 'spiky', hairCol: '#00f2ff', badge: '99', cheek: '#00f2ff', accessories: ['glasses', 'headphones']
            });
        } else if (s.set === 'astro') {
            drawStandardChibi(ctx, r, walk, wave, {
                setId: 'astro', skinCol: '#fde0b6', shirtCol: '#f8fafc', accentCol: lv >= 5 ? '#ffe500' : '#3b82f6',
                pantsCol: '#e2e8f0', hair: 'none', badge: '★', cheek: '#ff7b9c'
            });
        } else if (s.set === 'mage') {
            drawStandardChibi(ctx, r, walk, wave, {
                setId: 'mage', skinCol: '#fde0b6', shirtCol: '#4c1d95', accentCol: '#facc15',
                pantsCol: '#2e1065', hair: 'wizard', badge: '∫', cheek: '#ff7b9c', accessories: ['cape']
            });
        } else {
            drawStandardChibi(ctx, r, walk, wave, {
                skinCol: setObj.skinCol || '#fde0b6', shirtCol: setObj.shirtCol || '#7c3aed', accentCol: setObj.accentCol || '#ffe500',
                pantsCol: setObj.pantsCol || '#0f172a', hair: setObj.hair || 'crown', hairCol: setObj.hairCol || '#1e1b4b',
                badge: setObj.badge || '★', cheek: '#ff7b9c', aura: setObj.aura, accessories: setObj.accessories
            });
        }

        // Front Orbiting Sparks & Lv.10 Mythic Crown!
        drawLevelFrontFX(ctx, r, lv, t, setObj.aura, s.set);

        ctx.restore();
    }

    // ============ VISUAL SKILL PREVIEW RENDERER ============
    function drawSkillPreview(ctx, x, y, r, skill, prog) {
        if (!skill || prog <= 0 || prog >= 1) return;
        const col = skill.color || '#00f2ff';
        const alpha = Math.max(0, 1 - prog);
        ctx.save();
        ctx.translate(x, y);
        ctx.globalAlpha = alpha;

        if (skill.type === 'lightning') {
            ctx.strokeStyle = col; ctx.lineWidth = 3;
            for (let k = 0; k < 4; k++) {
                const a = (Math.PI * 2 / 4) * k + prog * 1.2;
                ctx.beginPath(); ctx.moveTo(0, 0);
                for (let s = 1; s <= 4; s++) {
                    const dist = r * (0.6 + s * 0.55 * (0.5 + prog));
                    const jit = (s % 2 ? 1 : -1) * 10;
                    ctx.lineTo(Math.cos(a) * dist - Math.sin(a) * jit, Math.sin(a) * dist + Math.cos(a) * jit);
                }
                ctx.stroke();
            }
        } else if (skill.type === 'fire_ring' || skill.type === 'ice_wave') {
            const rad = r * (0.8 + prog * 2.4);
            ctx.strokeStyle = col; ctx.lineWidth = 6 * (1 - prog * 0.6);
            ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = col; ctx.globalAlpha = alpha * 0.25;
            ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.fill();
        } else if (skill.type === 'star_nova') {
            ctx.fillStyle = col;
            for (let k = 0; k < 6; k++) {
                const a = (Math.PI * 2 / 6) * k + prog * 1.5;
                const d = r * (0.7 + prog * 2.5);
                ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, 7 * (1 - prog * 0.4), 0, Math.PI * 2); ctx.fill();
            }
        } else if (skill.type === 'magnet_vortex') {
            ctx.strokeStyle = col; ctx.lineWidth = 3;
            for (let k = 0; k < 3; k++) {
                const rad = r * (2.8 - ((prog + k * 0.33) % 1) * 2.2);
                ctx.beginPath(); ctx.arc(0, 0, Math.max(4, rad), 0, Math.PI * 2); ctx.stroke();
            }
        } else if (skill.type === 'blade_orbit') {
            ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
            for (let k = 0; k < 4; k++) {
                const a = (Math.PI * 2 / 4) * k + prog * Math.PI * 4;
                const d = r * 1.9;
                ctx.save(); ctx.translate(Math.cos(a) * d, Math.sin(a) * d); ctx.rotate(a + Math.PI / 2);
                ctx.beginPath(); ctx.ellipse(0, 0, 14, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.restore();
            }
        } else if (skill.type === 'dash_slash') {
            ctx.strokeStyle = col; ctx.lineWidth = 6 * (1 - prog * 0.5); ctx.lineCap = 'round';
            const len = r * (1.2 + prog * 1.5);
            ctx.beginPath(); ctx.moveTo(-len, -len); ctx.lineTo(len, len); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(len, -len); ctx.lineTo(-len, len); ctx.stroke();
        } else if (skill.type === 'emp_blast' || skill.type === 'arcane_nova') {
            const rad = r * (0.6 + prog * 2.5);
            ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.setLineDash([8, 6]);
            ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
            ctx.beginPath(); ctx.arc(0, 0, rad * 0.65, 0, Math.PI * 2); ctx.stroke();
        } else if (skill.type === 'meteor_rain') {
            for (let k = 0; k < 3; k++) {
                const ox = (k - 1) * r * 1.3;
                const oy = -r * 2.2 + prog * r * 3.4;
                ctx.fillStyle = col;
                ctx.beginPath(); ctx.arc(ox, oy, 10, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox - 12, oy - 22); ctx.stroke();
            }
        }
        ctx.restore();
    }


    // ============ 4-TIER VECTOR WEAPON SKIN ENGINE (SLEEK FIXED SIZE, REAL SKIN EVOLUTION!) ============
    const WP_SKIN_CACHE = new Map();

    function getWeaponSkinCanvas(meta, tier) {
        const t = Math.max(1, Math.min(4, Number(tier) || 1));
        const id = (meta && meta.id) || 'generic';
        const kind = (meta && meta.kind) || 'ranged';
        const tag = (meta && meta.tag) || 'alg';
        const key = `${id}|${kind}|${tag}|${t}`;
        if (WP_SKIN_CACHE.has(key)) return WP_SKIN_CACHE.get(key);

        const cv = document.createElement('canvas');
        cv.width = 56; cv.height = 56; // Kích thước chuẩn cố định ở mọi bậc — KHÔNG phóng to thô!
        const c = cv.getContext('2d');
        c.translate(28, 28);
        c.lineCap = 'round'; c.lineJoin = 'round';

        const PAL = [
            null,
            { body: '#334155', trim: '#cbd5e1', core: '#f8fafc', glow: '#94a3b8' },
            { body: '#0c4a6e', trim: '#38bdf8', core: '#7dd3fc', glow: '#00f2ff' },
            { body: '#3b0764', trim: '#c084fc', core: '#f472b6', glow: '#a855f7' },
            { body: '#451a03', trim: '#ffe500', core: '#ffffff', glow: '#f59e0b' }
        ][t];

        // ---- 18 VŨ KHÍ ĐỘC QUYỀN — MỖI BẬC ĐỔI HẲN SKIN ----
        if (id === 'sig_doremon') {
            const blades = t >= 3 ? 3 : 2;
            c.fillStyle = t === 1 ? '#facc15' : PAL.trim;
            c.strokeStyle = '#0f172a'; c.lineWidth = 1.8;
            for (let k = 0; k < blades; k++) {
                c.save(); c.rotate((k / blades) * Math.PI * 2);
                c.beginPath(); c.ellipse(10, 0, 9.5, t >= 3 ? 3.5 : 3, 0, 0, Math.PI * 2); c.fill(); c.stroke();
                if (t >= 2) { c.fillStyle = PAL.core; c.fillRect(5, -1, 10, 2); c.fillStyle = PAL.trim; }
                c.restore();
            }
            c.fillStyle = t === 1 ? '#ef4444' : PAL.core;
            c.beginPath(); c.arc(0, 0, 5, 0, Math.PI * 2); c.fill(); c.stroke();
        } else if (id === 'sig_minion') {
            // Súng Phóng Chuối: Ống chuối vàng -> Súng 2 nòng Lam -> Pháo Plasma Tím -> Pháo Chuối Hoàng Gia!
            c.fillStyle = t === 1 ? '#facc15' : PAL.body;
            c.strokeStyle = t === 1 ? '#854d0e' : PAL.trim; c.lineWidth = 1.9;
            roundRectPath(c, -14, -6, 22, 12, 5); c.fill(); c.stroke();
            c.fillStyle = t === 1 ? '#fde047' : PAL.trim;
            const bs = t >= 3 ? [-4.5, 0, 4.5] : (t === 2 ? [-3, 3] : [0]);
            bs.forEach(by => c.fillRect(7, by - 1.8, 10, 3.6));
            c.fillStyle = t === 4 ? '#ffe500' : (t === 1 ? '#1d4ed8' : PAL.core);
            c.beginPath(); c.arc(-4, 0, 3.5, 0, Math.PI * 2); c.fill();
        } else if (id === 'sig_capybara') {
            c.fillStyle = t === 1 ? '#fb923c' : PAL.trim;
            c.strokeStyle = t >= 3 ? '#ffffff' : '#9a3412'; c.lineWidth = 1.8;
            c.beginPath(); c.arc(0, 0, 10, 0, Math.PI * 2); c.fill(); c.stroke();
            if (t >= 2) {
                c.strokeStyle = PAL.core; c.lineWidth = 1.6;
                c.beginPath(); c.arc(0, 0, 14, 0.3, Math.PI * 1.1); c.stroke();
                c.beginPath(); c.arc(0, 0, 14, Math.PI + 0.3, Math.PI * 2.1); c.stroke();
            }
            c.fillStyle = t >= 4 ? '#ffe500' : '#22c55e';
            c.beginPath(); c.ellipse(3, -10, 5, 2.5, -0.4, 0, Math.PI * 2); c.fill();
        } else if (id === 'sig_tungtung') {
            c.fillStyle = t === 1 ? '#b45309' : PAL.body;
            c.strokeStyle = t === 1 ? '#451a03' : PAL.trim; c.lineWidth = 1.8;
            c.beginPath(); c.moveTo(-16, -2.5); c.lineTo(13, -6.5); c.arc(13, 0, 6.5, -Math.PI / 2, Math.PI / 2); c.lineTo(-16, 2.5); c.closePath();
            c.fill(); c.stroke();
            if (t >= 2) {
                c.strokeStyle = PAL.core; c.lineWidth = 2;
                c.beginPath(); c.moveTo(3, -5); c.lineTo(3, 5); c.moveTo(9, -6); c.lineTo(9, 6); c.stroke();
            }
            if (t >= 4) {
                c.fillStyle = '#ffe500';
                c.beginPath(); c.arc(14, 0, 3, 0, Math.PI * 2); c.fill();
            }
        } else if (id === 'sig_conan') {
            c.fillStyle = t === 1 ? '#f8fafc' : PAL.body;
            c.strokeStyle = t === 1 ? '#0f172a' : PAL.trim; c.lineWidth = 2;
            c.beginPath(); c.arc(0, 0, 10.5, 0, Math.PI * 2); c.fill(); c.stroke();
            c.fillStyle = t === 1 ? '#0f172a' : PAL.trim;
            c.beginPath(); c.arc(0, 0, 4.2, 0, Math.PI * 2); c.fill();
            if (t >= 2) {
                c.strokeStyle = PAL.core; c.lineWidth = 1.6;
                c.beginPath(); c.moveTo(-16, -5); c.lineTo(-9, -5); c.moveTo(-18, 0); c.lineTo(-10, 0); c.moveTo(-16, 5); c.lineTo(-9, 5); c.stroke();
            }
        } else if (id === 'sig_ninja') {
            const blades = t >= 4 ? 8 : (t === 3 ? 6 : 4);
            c.fillStyle = t === 1 ? '#334155' : PAL.body;
            c.strokeStyle = t === 1 ? '#ef4444' : PAL.trim; c.lineWidth = 1.6;
            for (let k = 0; k < blades; k++) {
                c.save(); c.rotate((k / blades) * Math.PI * 2);
                c.beginPath(); c.moveTo(0, -2.5); c.lineTo(15.5, 0); c.lineTo(3, 3.5); c.closePath(); c.fill(); c.stroke();
                c.restore();
            }
            c.fillStyle = PAL.core; c.beginPath(); c.arc(0, 0, 3.5, 0, Math.PI * 2); c.fill();
        } else if (id === 'sig_j97') {
            c.fillStyle = t === 1 ? '#1e293b' : PAL.body;
            c.strokeStyle = t === 1 ? '#ffe500' : PAL.trim; c.lineWidth = 1.8;
            roundRectPath(c, -15, -3.5, 19, 7, 3); c.fill(); c.stroke();
            c.fillStyle = t === 1 ? '#ffe500' : PAL.trim;
            c.beginPath(); c.arc(10, 0, 7.5, 0, Math.PI * 2); c.fill(); c.stroke();
            c.strokeStyle = '#0f172a'; c.lineWidth = 1.2;
            c.beginPath(); c.moveTo(10, -7); c.lineTo(10, 7); c.stroke();
            if (t >= 3) {
                c.fillStyle = '#ffe500';
                c.beginPath(); c.arc(16, -9, 2.2, 0, Math.PI * 2); c.arc(15, 9, 2.2, 0, Math.PI * 2); c.fill();
            }
        } else if (id === 'sig_pika') {
            c.fillStyle = t === 1 ? '#facc15' : PAL.trim;
            c.strokeStyle = t >= 2 ? PAL.core : '#713f12'; c.lineWidth = 1.8;
            c.beginPath();
            c.moveTo(-16, 4); c.lineTo(-2, -6); c.lineTo(-1, 1); c.lineTo(17, -6);
            c.lineTo(4, 6); c.lineTo(3, 0); c.closePath(); c.fill(); c.stroke();
            if (t >= 3) {
                c.strokeStyle = '#ffffff'; c.lineWidth = 1.5;
                c.beginPath(); c.moveTo(-10, 1); c.lineTo(12, -3); c.stroke();
            }
        } else if (id === 'sig_naruto') {
            if (t >= 3) {
                c.fillStyle = t === 4 ? '#ffe500' : '#e0f2fe';
                c.strokeStyle = t === 4 ? '#f97316' : '#38bdf8'; c.lineWidth = 1.6;
                for (let k = 0; k < 4; k++) {
                    c.save(); c.rotate(k * Math.PI / 2);
                    c.beginPath(); c.moveTo(0, -3); c.quadraticCurveTo(10, -8, 18, 0); c.quadraticCurveTo(10, 8, 0, 3); c.closePath();
                    c.fill(); c.stroke(); c.restore();
                }
            }
            c.fillStyle = t === 4 ? '#ff5722' : (t === 3 ? '#c084fc' : '#38bdf8');
            c.beginPath(); c.arc(0, 0, 9.5, 0, Math.PI * 2); c.fill();
            c.strokeStyle = '#ffffff'; c.lineWidth = 1.8;
            c.beginPath(); c.arc(0, 0, 6, 0, Math.PI * 1.4); c.stroke();
            c.fillStyle = '#ffffff'; c.beginPath(); c.arc(0, 0, 3.2, 0, Math.PI * 2); c.fill();
        } else if (id === 'sig_luffy') {
            c.fillStyle = t === 1 ? '#ef4444' : (t === 2 ? '#fb7185' : (t === 3 ? '#1e1b4b' : '#f8fafc'));
            c.strokeStyle = t === 3 ? '#ff2d78' : (t === 4 ? '#ffe500' : '#0f172a'); c.lineWidth = 2;
            roundRectPath(c, -13, -7, 13, 14, 4); c.fill(); c.stroke();
            roundRectPath(c, -2, -9, 16, 18, 6); c.fill(); c.stroke();
            if (t >= 2) {
                c.strokeStyle = t === 4 ? '#ffe500' : (t === 3 ? '#ff2d78' : '#ffffff'); c.lineWidth = 1.8;
                c.beginPath(); c.arc(6, 0, 5, -0.8, 0.8); c.stroke();
            }
        } else if (id === 'sig_spider') {
            // Súng Bắn Tơ Nhện -> Vòng Tơ Lam -> Iron-Spider Phóng Tơ -> Tơ Đa Vũ Trụ Hoàng Kim!
            c.fillStyle = t === 1 ? '#dc2626' : PAL.body;
            c.strokeStyle = t === 1 ? '#f8fafc' : PAL.trim; c.lineWidth = 1.8;
            roundRectPath(c, -13, -5.5, 22, 11, 4); c.fill(); c.stroke();
            c.fillStyle = PAL.core;
            c.beginPath(); c.moveTo(9, -4); c.lineTo(18, 0); c.lineTo(9, 4); c.closePath(); c.fill();
            if (t >= 2) {
                c.strokeStyle = PAL.trim; c.lineWidth = 1.4;
                c.beginPath(); c.arc(-2, 0, 4.5, 0, Math.PI * 2); c.stroke();
            }
        } else if (id === 'sig_astro') {
            // Đĩa Bay Plasma -> Đĩa Vành Sao Thổ -> Đĩa Đôi Tử Quang -> Chiến Hạm Hoàng Kim!
            c.fillStyle = t === 1 ? '#64748b' : PAL.body;
            c.strokeStyle = t === 1 ? '#60a5fa' : PAL.trim; c.lineWidth = 1.9;
            c.beginPath(); c.ellipse(0, 1, 15, 6.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
            c.fillStyle = PAL.core;
            c.beginPath(); c.arc(0, -1.5, 6.5, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
            if (t >= 3) {
                c.fillStyle = '#ffe500';
                [-8, 0, 8].forEach(lx => { c.beginPath(); c.arc(lx, 2.5, 1.8, 0, Math.PI * 2); c.fill(); });
            }
        } else if (id === 'sig_cyber') {
            // Railgun Laser 2099: Nòng đơn Neon -> 2 Nòng Điện Từ -> Pháo Tách Hồng-Tím -> Railgun Hoàng Kim!
            c.fillStyle = '#0f172a'; c.strokeStyle = t === 1 ? '#00f2ff' : PAL.trim; c.lineWidth = 2;
            if (t >= 2) {
                roundRectPath(c, -16, -7, 29, 4.8, 2); c.fill(); c.stroke();
                roundRectPath(c, -16, 2.2, 29, 4.8, 2); c.fill(); c.stroke();
                c.fillStyle = PAL.core; c.fillRect(-10, -1.5, 27, 3);
            } else {
                roundRectPath(c, -15, -4.5, 28, 9, 2); c.fill(); c.stroke();
            }
            c.fillStyle = t === 1 ? '#00f2ff' : PAL.trim;
            c.beginPath(); c.moveTo(20, 0); c.lineTo(12, -5); c.lineTo(12, 5); c.closePath(); c.fill();
        } else if (id === 'sig_ironman') {
            // Găng Tay Repulsor Nano -> Pháo Mark 50 -> Pháo Mark 85 Tử Quang -> Pháo Vô Cực Hoàng Kim!
            c.fillStyle = t === 1 ? '#dc2626' : PAL.body;
            c.strokeStyle = t === 1 ? '#facc15' : PAL.trim; c.lineWidth = 2;
            roundRectPath(c, -14, -7, 24, 14, 5); c.fill(); c.stroke();
            c.fillStyle = '#00f2ff'; c.strokeStyle = '#ffffff'; c.lineWidth = 1.5;
            c.beginPath(); c.arc(6, 0, 5.2, 0, Math.PI * 2); c.fill(); c.stroke();
            if (t >= 3) {
                c.strokeStyle = PAL.trim; c.lineWidth = 2;
                c.beginPath(); c.moveTo(10, -6); c.lineTo(18, -3); c.moveTo(10, 6); c.lineTo(18, 3); c.stroke();
            }
        } else if (id === 'sig_sontung') {
            c.fillStyle = t === 1 ? '#ff2d78' : PAL.trim;
            c.strokeStyle = '#0f172a'; c.lineWidth = 1.8;
            if (t >= 2) {
                c.beginPath(); c.moveTo(-14, -9); c.lineTo(4, -3); c.lineTo(4, 3); c.lineTo(-14, 9); c.lineTo(-7, 0); c.closePath(); c.fill(); c.stroke();
            } else {
                c.beginPath(); c.ellipse(-6, 0, 10, 7, 0, 0, Math.PI * 2); c.fill(); c.stroke();
            }
            c.strokeStyle = t >= 4 ? '#ffe500' : '#f8fafc'; c.lineWidth = 3;
            c.beginPath(); c.moveTo(2, 0); c.lineTo(17, 0); c.stroke();
            c.fillStyle = PAL.core; c.beginPath(); c.arc(-5, 0, 3, 0, Math.PI * 2); c.fill();
        } else if (id === 'sig_goku') {
            // Cầu Kamehameha: Xanh cổ điển -> Super Kamehameha Lam -> Kamehameha Hồng/Tím -> Bản Năng Vô Cực Bạc-Vàng!
            const outer = t === 1 ? '#0284c7' : (t === 2 ? '#00f2ff' : (t === 3 ? '#c084fc' : '#ffe500'));
            c.fillStyle = outer; c.globalAlpha = 0.35;
            c.beginPath(); c.arc(0, 0, 15, 0, Math.PI * 2); c.fill();
            c.globalAlpha = 1;
            c.fillStyle = outer; c.strokeStyle = '#ffffff'; c.lineWidth = 2;
            c.beginPath(); c.arc(0, 0, 10, 0, Math.PI * 2); c.fill(); c.stroke();
            c.fillStyle = '#ffffff';
            c.beginPath(); c.arc(2, 0, 5, 0, Math.PI * 2); c.fill();
            if (t >= 2) {
                c.strokeStyle = '#ffffff'; c.lineWidth = 1.6;
                c.beginPath(); c.moveTo(-15, -5); c.lineTo(-6, -2); c.moveTo(-17, 0); c.lineTo(-7, 0); c.moveTo(-15, 5); c.lineTo(-6, 2); c.stroke();
            }
        } else if (id === 'sig_mage') {
            // Trượng Tích Phân: Trượng gỗ -> Trượng Lam -> Trượng Trăng Khuyết Tím -> Quyền Trượng Vô Cực Hoàng Kim!
            c.strokeStyle = t >= 4 ? '#ffe500' : '#cbd5e1'; c.lineWidth = 3;
            c.beginPath(); c.moveTo(-16, 0); c.lineTo(7, 0); c.stroke();
            if (t >= 2) {
                c.strokeStyle = PAL.trim; c.lineWidth = 2.2;
                c.beginPath(); c.arc(10, 0, 9.5, -1.9, 1.9); c.stroke();
            }
            c.fillStyle = t === 1 ? '#c084fc' : PAL.trim;
            c.beginPath(); c.arc(11, 0, 6.2, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#020617'; c.font = '900 9px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText('∫', 11, 0.5);
        } else if (id === 'sig_gojo') {
            if (t === 2) {
                c.fillStyle = '#00f2ff'; c.beginPath(); c.arc(-6, -4, 6.5, 0, Math.PI * 2); c.fill();
                c.fillStyle = '#ef4444'; c.beginPath(); c.arc(6, 4, 6.5, 0, Math.PI * 2); c.fill();
            } else {
                c.fillStyle = t === 1 ? '#00f2ff' : (t === 3 ? '#a855f7' : '#020617');
                c.strokeStyle = t === 4 ? '#ffe500' : '#ffffff'; c.lineWidth = 2;
                c.beginPath(); c.arc(0, 0, 10, 0, Math.PI * 2); c.fill(); c.stroke();
                c.strokeStyle = t === 4 ? '#c084fc' : '#ffffff'; c.lineWidth = 1.6;
                c.beginPath(); c.ellipse(0, 0, 15, 5.5, 0.5, 0, Math.PI * 2); c.stroke();
            }
        } else {
            // ---- 40 VŨ KHÍ TOÁN HỌC PHỤ & CUSTOM SKIN — ĐỔI SKIN 4 BẬC KHÔNG PHÓNG TO ----
            const tagSym = tag === 'geo' ? '△' : tag === 'calc' ? '∫' : tag === 'trig' ? 'sin' : tag === 'def' ? 'π' : '∑';
            c.fillStyle = PAL.body; c.strokeStyle = PAL.trim; c.lineWidth = 2;

            if (kind === 'melee' || kind === 'sweep') {
                c.beginPath();
                c.moveTo(-15, -3.5); c.lineTo(12, t >= 3 ? -5.5 : -3.5); c.lineTo(19, 0);
                c.lineTo(12, t >= 3 ? 5.5 : 3.5); c.lineTo(-15, 3.5); c.closePath();
                c.fill(); c.stroke();
                if (t >= 2) { c.fillStyle = PAL.trim; c.fillRect(-10, -8, 3.5, 16); }
                if (t >= 3) { c.strokeStyle = PAL.core; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-5, 0); c.lineTo(14, 0); c.stroke(); }
                if (t >= 4) { c.strokeStyle = '#ffe500'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-8, -9); c.lineTo(2, -7); c.moveTo(-8, 9); c.lineTo(2, 7); c.stroke(); }
            } else if (kind === 'sniper') {
                if (t >= 3) {
                    roundRectPath(c, -16, -6.5, 29, 4.5, 2); c.fill(); c.stroke();
                    roundRectPath(c, -16, 2, 29, 4.5, 2); c.fill(); c.stroke();
                    c.fillStyle = PAL.core; c.fillRect(-10, -1.5, 26, 3);
                } else {
                    roundRectPath(c, -16, -4, 28, 8, 2); c.fill(); c.stroke();
                    if (t >= 2) { c.fillStyle = PAL.core; c.fillRect(-6, -8, 12, 3); }
                }
                c.fillStyle = PAL.trim;
                c.beginPath(); c.moveTo(20, 0); c.lineTo(12, -5); c.lineTo(12, 5); c.closePath(); c.fill();
            } else if (kind === 'shotgun') {
                roundRectPath(c, -14, -6, 22, 12, 3); c.fill(); c.stroke();
                c.fillStyle = PAL.trim;
                const barrels = t >= 3 ? [-5, 0, 5] : (t === 2 ? [-3.5, 3.5] : [0]);
                barrels.forEach(by => c.fillRect(7, by - 1.8, 9, 3.6));
                if (t >= 4) { c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; c.strokeRect(-10, -4, 14, 8); }
            } else if (kind === 'boomerang') {
                if (t >= 3) {
                    for (let k = 0; k < 3; k++) {
                        c.save(); c.rotate((k / 3) * Math.PI * 2);
                        c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(10, -9, 16, 2); c.lineTo(3, 3); c.closePath(); c.fill(); c.stroke();
                        c.restore();
                    }
                    c.fillStyle = PAL.core; c.beginPath(); c.arc(0, 0, 4, 0, Math.PI * 2); c.fill();
                } else {
                    c.beginPath(); c.moveTo(15, 0); c.lineTo(-10, -10); c.lineTo(-5, 0); c.lineTo(-10, 10); c.closePath(); c.fill(); c.stroke();
                    if (t === 2) { c.fillStyle = PAL.core; c.beginPath(); c.arc(0, 0, 3.5, 0, Math.PI * 2); c.fill(); }
                }
            } else if (kind === 'frost' || kind === 'chain' || kind === 'aoe') {
                c.strokeStyle = t >= 4 ? '#ffe500' : '#cbd5e1'; c.lineWidth = 3;
                c.beginPath(); c.moveTo(-16, 0); c.lineTo(7, 0); c.stroke();
                if (t >= 3) { c.strokeStyle = PAL.trim; c.lineWidth = 2.2; c.beginPath(); c.arc(10, 0, 9.5, -1.9, 1.9); c.stroke(); }
                c.fillStyle = PAL.trim; c.beginPath(); c.arc(11, 0, 6.2, 0, Math.PI * 2); c.fill();
                c.fillStyle = '#020617'; c.font = '900 8px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
                c.fillText(kind === 'chain' ? '⚡' : '∫', 11, 0.5);
            } else if (kind === 'sin') {
                c.strokeStyle = PAL.trim; c.lineWidth = 2.8;
                c.beginPath(); c.arc(-4, 0, 12, -1.15, 1.15); c.stroke();
                if (t >= 3) { c.strokeStyle = PAL.core; c.lineWidth = 1.6; c.beginPath(); c.arc(-7, 0, 14, -0.95, 0.95); c.stroke(); }
                c.strokeStyle = '#ffffff'; c.lineWidth = 1.8;
                c.beginPath(); c.moveTo(-8, 0); c.lineTo(15, 0); c.stroke();
            } else {
                roundRectPath(c, -13, -6, 21, 12, 3); c.fill(); c.stroke();
                c.fillStyle = PAL.trim; c.fillRect(8, -3, 8, 6);
                if (t >= 3) { c.fillStyle = PAL.core; c.fillRect(-10, -9, 12, 2.5); }
                c.fillStyle = '#ffffff'; c.font = '900 8px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
                c.fillText(tagSym, -2, 0.5);
            }
        }

        WP_SKIN_CACHE.set(key, cv);
        return cv;
    }

    function drawWeaponSkin(ctx, tx, ty, meta, tier, ang, nowSec, idx) {
        const t = Math.max(1, Math.min(4, Number(tier) || 1));
        const glowCols = ['#94a3b8', '#38bdf8', '#c084fc', '#ffe500'];
        const gCol = glowCols[t - 1];
        const sp = getWeaponSkinCanvas(meta, t);

        ctx.save();
        ctx.translate(tx, ty);
        ctx.fillStyle = 'rgba(0,0,0,0.26)';
        ctx.beginPath(); ctx.ellipse(0, 13, 9, 3, 0, 0, Math.PI * 2); ctx.fill();

        if (t >= 2) {
            ctx.fillStyle = gCol; ctx.globalAlpha = t === 4 ? 0.22 : 0.14;
            ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 0.85;
            const sa = (nowSec || 0) * (2.5 + t * 0.6) + (idx || 0);
            ctx.fillStyle = t === 4 ? '#ffe500' : gCol;
            ctx.beginPath(); ctx.arc(Math.cos(sa) * 16, Math.sin(sa) * 16, 2.1, 0, Math.PI * 2); ctx.fill();
            if (t >= 4) {
                ctx.beginPath(); ctx.arc(Math.cos(sa + Math.PI) * 16, Math.sin(sa + Math.PI) * 16, 2.1, 0, Math.PI * 2); ctx.fill();
            }
            ctx.globalAlpha = 1;
        }

        const spinKind = meta && (meta.kind === 'boomerang' || meta.id === 'sig_ninja' || meta.id === 'sig_doremon' || meta.id === 'sig_naruto' || meta.id === 'sig_gojo');
        if (spinKind) {
            ctx.rotate((nowSec || 0) * (5 + t * 1.1) + (idx || 0));
        } else {
            ctx.rotate(ang || 0);
            if (Math.cos(ang || 0) < 0) ctx.scale(1, -1);
        }
        ctx.drawImage(sp, -28, -28);
        ctx.restore();
    }

    window.MWSkins = {
        DEFAULT_SKIN, BODIES, HAIRS, SHIRTS, PANTS, SETS, CUSTOM_SETS, SKILL_TYPES,
        MAX_CHAR_LEVEL, CHAR_UPGRADE_TABLE, getUpgradeSpec, getCharLevelStats,
        registerCustomSkins, getAllSets, findSet, normalizeSkin, getSkinSkill, getSkinWeapon,
        drawCharacter, drawSkillPreview, drawWeaponSkin
    };
})();
