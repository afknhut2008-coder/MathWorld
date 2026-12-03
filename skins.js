/* =========================================================
   MathWorld Skins & Visual Skills Engine (skins.js)
   - Dedicated iconic Chibi character art (Doremon, Minion,
     Tung Tung, Pikachu, Jack J97, Son Tung M-TP, Ninja, ...)
   - Supports Real Photo-Sprite Skins & AI Accessories
   - Built-in Visual Signature Skills (lightning, fire_ring,
     star_nova, ice_wave, magnet_vortex, blade_orbit)
   - Shared across character.html, admin.html, game.html
   ========================================================= */
(function () {
    'use strict';

    const DEFAULT_SKIN = {
        set: null,
        body: 'potato',
        hair: 'none',
        shirt: 'math_tee',
        pants: 'jeans'
    };

    const BODIES = [
        { id: 'potato', name: 'Chibi Sáng',   ico: '🥔', price: 0,   col: '#fde0b6', outline: '#b47d43', cheek: '#ff7b9c' },
        { id: 'peach',  name: 'Da Hồng Hào',  ico: '🍑', price: 80,  col: '#ffcfb3', outline: '#c27b5e', cheek: '#ff5d8f' },
        { id: 'gold',   name: 'Vàng Ròng',    ico: '🌟', price: 150, col: '#fde047', outline: '#ca8a04', cheek: '#f97316' },
        { id: 'sky',    name: 'Xanh Bầu Trời',ico: '💧', price: 140, col: '#7dd3fc', outline: '#0284c7', cheek: '#38bdf8' },
        { id: 'neon',   name: 'Cyber Neon',   ico: '⚡', price: 220, col: '#5eead4', outline: '#0d9488', cheek: '#00f2ff' },
        { id: 'dark',   name: 'Hắc Ám',       ico: '🌑', price: 250, col: '#64748b', outline: '#1e293b', cheek: '#a855f7' }
    ];

    const HAIRS = [
        { id: 'none',      name: 'Trọc Cute',       ico: '🥚', price: 0 },
        { id: 'spiky',     name: 'Tóc Dựng Ngầu',   ico: '🦔', price: 70 },
        { id: 'idol',      name: 'Tóc Idol 7/3',    ico: '💇', price: 130 },
        { id: 'cap',       name: 'Mũ Lưỡi Trai',    ico: '🧢', price: 110 },
        { id: 'crown',     name: 'Vương Miện Vàng', ico: '👑', price: 320 },
        { id: 'beanie',    name: 'Mũ Len Street',   ico: '🧶', price: 140 },
        { id: 'cat_ears',  name: 'Tai Mèo Cute',    ico: '🐱', price: 180 },
        { id: 'halo',      name: 'Vòng Thiên Thần', ico: '😇', price: 260 },
        { id: 'headband',  name: 'Băng Đô Ninja',   ico: '🥷', price: 160 },
        { id: 'grad',      name: 'Mũ Cử Nhân',      ico: '🎓', price: 200 }
    ];

    const SHIRTS = [
        { id: 'math_tee', name: 'Áo Thun π',       ico: '👕', price: 0,   col: '#0284c7', accent: '#38bdf8', badge: 'π' },
        { id: 'hoodie',   name: 'Hoodie Đen',      ico: '🧥', price: 120, col: '#1e293b', accent: '#00f2ff', badge: '∑' },
        { id: 'vest',     name: 'Vest Đỏ Đô',      ico: '🤵', price: 220, col: '#be123c', accent: '#ffe500', badge: '★' },
        { id: 'jersey',   name: 'Áo Đấu Số 97',    ico: '🎽', price: 180, col: '#f59e0b', accent: '#111827', badge: '97' },
        { id: 'armor',    name: 'Giáp Chiến Binh', ico: '🛡️', price: 260, col: '#475569', accent: '#38bdf8', badge: '⚡' },
        { id: 'pink_sw',  name: 'Áo Len Hồng',     ico: '👚', price: 140, col: '#ec4899', accent: '#fbcfe8', badge: '♥' },
        { id: 'kimono',   name: 'Áo Võ Sĩ',        ico: '🥋', price: 200, col: '#f8fafc', accent: '#ef4444', badge: '武' },
        { id: 'galaxy',   name: 'Áo Thiên Hà',     ico: '🌌', price: 300, col: '#4c1d95', accent: '#c084fc', badge: '∞' }
    ];

    const PANTS = [
        { id: 'jeans',  name: 'Quần Jean Xanh',  ico: '👖', price: 0,   col: '#1d4ed8' },
        { id: 'black',  name: 'Quần Đen Ngầu',   ico: '🖤', price: 80,  col: '#0f172a' },
        { id: 'cargo',  name: 'Quần Túi Hộp',    ico: '🥾', price: 110, col: '#4d7c0f' },
        { id: 'gold',   name: 'Quần Vàng Chói',  ico: '✨', price: 180, col: '#ca8a04' },
        { id: 'red',    name: 'Quần Thể Thao',   ico: '🩳', price: 100, col: '#dc2626' },
        { id: 'cyber',  name: 'Quần Neon Tím',   ico: '💜', price: 220, col: '#7e22ce' }
    ];

    // 10 Visual Signature Skill Templates (also usable in admin.html & game.html)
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

    const SETS = [
        {
            id: 'doremon', name: 'Mèo Máy Doremon', ico: '🐱', price: 500,
            desc: 'Đầu xanh tròn, mũi đỏ, ria mép, chuông vàng & túi thần kỳ 4D',
            aura: '#38bdf8',
            weapon: { id: 'sig_doremon', name: 'Chong Chóng Tre', ico: '🚁', kind: 'boomerang', tag: 'geo', dmg: 18, cd: 0.95, range: 260, pierce: 3, cost: 20, desc: 'Vũ khí độc quyền: Boomerang bay xoay xuyên quái rồi quay về!' },
            skill: { type: 'magnet_vortex', name: '🌀 Túi Thần Kỳ 4D', desc: 'Tạo xoáy hút XP/Xu toàn sân & đẩy lùi quái', color: '#38bdf8' }
        },
        {
            id: 'minion', name: 'Minion Chuối Vàng', ico: '🍌', price: 420,
            desc: 'Thân viên nhộng vàng, kính bạc to tròn, yếm bò xanh & găng tay đen',
            aura: '#fde047',
            weapon: { id: 'sig_minion', name: 'Súng Phóng Chuối', ico: '🍌', kind: 'shotgun', tag: 'alg', dmg: 12, cd: 0.92, range: 220, pellets: 3, cost: 20, desc: 'Vũ khí độc quyền: Bắn chùm 3 quả chuối tốc độ cao!' },
            skill: { type: 'ice_wave', name: '🍌 Sóng Banana Freeze', desc: 'Phóng sóng chuối làm chậm quái xung quanh', color: '#fde047' }
        },
        {
            id: 'tungtung', name: 'Tung Tung Sahur', ico: '🪵', price: 450,
            desc: 'Nhân vật khúc gỗ mắt to huyền thoại cầm gậy bóng chày gỗ',
            aura: '#d97706',
            weapon: { id: 'sig_tungtung', name: 'Gậy Gỗ Sahur', ico: '🏏', kind: 'sweep', tag: 'geo', dmg: 26, cd: 1.05, range: 118, kb: 210, cost: 20, desc: 'Vũ khí độc quyền: Quét gậy 360° hất văng đàn quái!' },
            skill: { type: 'blade_orbit', name: '🌪️ Bão Gậy Xoay Tròn', desc: 'Vung gậy gỗ tạo luồng xung kích xoay quanh người', color: '#f59e0b' }
        },
        {
            id: 'pika', name: 'Chuột Điện Pika', ico: '⚡', price: 550,
            desc: 'Tai nhọn chóp đen, má tròn đỏ phát điện & đuôi tia sét vàng',
            aura: '#facc15',
            weapon: { id: 'sig_pika', name: 'Đuôi Sét Cao Thế', ico: '⚡', kind: 'chain', tag: 'calc', dmg: 17, cd: 0.98, range: 235, chains: 4, cost: 20, desc: 'Vũ khí độc quyền: Phóng tia điện giật lan 4 quái!' },
            skill: { type: 'lightning', name: '⚡ 100.000 Vôn', desc: 'Gọi tia sét đánh chuỗi cực mạnh vào 3 quái gần nhất', color: '#ffe500' }
        },
        {
            id: 'j97', name: 'Đom Đóm J97', ico: '✨', price: 520,
            desc: 'Tóc mullet vàng khói, kính râm gọng vàng, áo khoác J97, micro & đàn đom đóm bay quanh',
            aura: '#ffe500',
            weapon: { id: 'sig_j97', name: 'Mic Đom Đóm', ico: '🎤', kind: 'firefly', tag: 'trig', dmg: 18, cd: 0.76, range: 290, pierce: 2, cost: 20, desc: 'Vũ khí độc quyền: Bắn đàn đom đóm phát sáng bay lượn truy đuổi quái!' },
            skill: { type: 'fire_ring', name: '✨ Bùng Nổ Đom Đóm', desc: 'Tỏa vòng sáng vàng đom đóm đốt cháy quái ở gần', color: '#ffe500' }
        },
        {
            id: 'sontung', name: 'Sếp Tùng M-TP', ico: '🕶️', price: 650,
            desc: 'Tóc dấu phẩy bạch kim 6/4, vest đỏ-hồng cổ lọ đen, khuyên tai & micro siêu sao',
            aura: '#ff2d78',
            weapon: { id: 'sig_sontung', name: 'Guitar Sân Khấu', ico: '🎸', kind: 'ranged', tag: 'trig', dmg: 22, cd: 0.72, range: 290, pierce: 3, cost: 20, desc: 'Vũ khí độc quyền: Phóng sóng nhạc xuyên thủng 3 quái!' },
            skill: { type: 'star_nova', name: '🌟 Hào Quang Sân Khấu', desc: 'Bắn 6 ngôi sao hồng rực xuyên qua quái vật', color: '#ff2d78' }
        },
        {
            id: 'ninja', name: 'Ninja Làng Toán', ico: '🥷', price: 480,
            desc: 'Băng đô thép, áo choàng ninja & phi tiêu tốc độ cao',
            aura: '#ef4444',
            weapon: { id: 'sig_ninja', name: 'Phi Tiêu Fuma', ico: '💠', kind: 'shotgun', tag: 'geo', dmg: 15, cd: 0.82, range: 250, pellets: 3, cost: 20, desc: 'Vũ khí độc quyền: Ném quạt 3 phi tiêu siêu bén!' },
            skill: { type: 'dash_slash', name: '⚔️ Chém Chữ Thập X', desc: 'Tung 2 đường kiếm đỏ chữ X cắt xuyên quái xung quanh', color: '#ef4444' }
        },
        {
            id: 'cyber', name: 'Cyberpunk 2099', ico: '🤖', price: 600,
            desc: 'Kính visor neon phát sáng, tai nghe & giáp công nghệ tương lai',
            aura: '#00f2ff',
            weapon: { id: 'sig_cyber', name: 'Railgun Laser 2099', ico: '🔫', kind: 'sniper', tag: 'alg', dmg: 30, cd: 1.05, range: 360, pierce: 4, critBonus: 20, cost: 20, desc: 'Vũ khí độc quyền: Tia laser bắn tỉa xuyên 4 mục tiêu!' },
            skill: { type: 'emp_blast', name: '📡 Quá Tải EMP', desc: 'Phát xung điện từ làm chậm & giật sét quái vật', color: '#00f2ff' }
        },
        {
            id: 'astro', name: 'Phi Hành Gia', ico: '👨‍🚀', price: 580,
            desc: 'Mũ kính không gian phản quang & bộ đồ du hành NASA',
            aura: '#60a5fa',
            weapon: { id: 'sig_astro', name: 'Đĩa Bay Plasma', ico: '🛸', kind: 'boomerang', tag: 'prob', dmg: 21, cd: 0.9, range: 280, pierce: 4, cost: 20, desc: 'Vũ khí độc quyền: Đĩa bay plasma bay xuyên rồi quay về!' },
            skill: { type: 'meteor_rain', name: '☄️ Mưa Thiên Thạch', desc: 'Gọi 3 thiên thạch rơi nổ AoE ngay trên đầu quái', color: '#f97316' }
        },
        {
            id: 'mage', name: 'Pháp Sư Giải Tích', ico: '🧙', price: 680,
            desc: 'Mũ nhọn phù thủy sao vàng, áo choàng tím & phép tích phân',
            aura: '#c084fc',
            weapon: { id: 'sig_mage', name: 'Trượng Tích Phân ∫', ico: '🪄', kind: 'frost', tag: 'calc', dmg: 20, cd: 0.95, range: 280, aoe: 68, cost: 20, desc: 'Vũ khí độc quyền: Cầu phép nổ diện rộng làm chậm quái!' },
            skill: { type: 'arcane_nova', name: '🔮 Hắc Động Vi Phân', desc: 'Tạo vòng phép tím khổng lồ làm chậm & nghiền nát quái', color: '#c084fc' }
        },
        {
            id: 'goku', name: 'Chiến Binh Goku', ico: '🐉', price: 720,
            desc: 'Tóc dựng Saiyan biến hình theo cấp: SSJ Vàng (+6) → SSJ Blue (+8) → Bản Năng Vô Cực (+10)!',
            aura: '#f97316',
            weapon: { id: 'sig_goku', name: 'Cầu Kamehameha', ico: '🔵', kind: 'sniper', tag: 'calc', dmg: 32, cd: 1.0, range: 370, pierce: 5, critBonus: 22, cost: 20, desc: 'Vũ khí độc quyền: Chưởng Kamehameha xuyên thủng 5 quái!' },
            skill: { type: 'meteor_rain', name: '☄️ Quả Cầu Kênh Khi', desc: 'Tụ năng lượng thả 3 cầu Genkidama nổ tung đầu quái', color: '#38bdf8' }
        },
        {
            id: 'conan', name: 'Thám Tử Conan', ico: '🔎', price: 660,
            desc: 'Vest xanh, nơ đỏ biến đổi giọng, kính lóe sáng anime & ván trượt phản lực phá án!',
            aura: '#38bdf8',
            weapon: { id: 'sig_conan', name: 'Giày Sút Bóng Tăng Lực', ico: '⚽', kind: 'boomerang', tag: 'geo', dmg: 23, cd: 0.88, range: 290, pierce: 4, cost: 20, desc: 'Vũ khí độc quyền: Cú sút bóng sấm sét xuyên quái rồi bật ngược về!' },
            skill: { type: 'emp_blast', name: '⌚ Đồng Hồ Kim Gây Mê', desc: 'Bắn xung gây mê làm tê liệt và choáng toàn bộ quái xung quanh', color: '#00f2ff' }
        },
        {
            id: 'shin', name: 'Shin Bút Chì', ico: '🖍️', price: 590,
            desc: 'Lông mày sâu róm huyền thoại, áo đỏ quần vàng, tiến hóa thành Siêu Nhân Hành Động & chó Bạch Tuyết!',
            aura: '#ef4444',
            weapon: { id: 'sig_shin', name: 'Bánh Gấu ChocoBi', ico: '⭐', kind: 'shotgun', tag: 'prob', dmg: 14, cd: 0.82, range: 240, pellets: 4, cost: 20, desc: 'Vũ khí độc quyền: Ném chùm 4 bánh ngôi sao ChocoBi cực bựa!' },
            skill: { type: 'star_nova', name: '⚡ Action Kamen Beam', desc: 'Phóng 6 tia sao Siêu Nhân Hành Động cực ngầu', color: '#fde047' }
        },
        {
            id: 'luffy', name: 'Vua Hải Tặc Luffy', ico: '👒', price: 700,
            desc: 'Mũ rơm huyền thoại, sẹo chữ X, tiến hóa Gear 2 → Haki → Thức tỉnh Gear 5 Nika (+10)!',
            aura: '#ef4444',
            weapon: { id: 'sig_luffy', name: 'Cú Đấm Cao Su Gomu', ico: '👊', kind: 'sweep', tag: 'alg', dmg: 28, cd: 0.96, range: 132, kb: 230, cost: 20, desc: 'Vũ khí độc quyền: Quét cú đấm cao su tầm rộng hất văng đàn quái!' },
            skill: { type: 'dash_slash', name: '🔥 Hỏa Quyền Red Hawk', desc: 'Tung đòn chém lửa chữ X thiêu đốt quái vật', color: '#f97316' }
        },
        {
            id: 'gojo', name: 'Chú Thuật Sư Gojo', ico: '👁️', price: 760,
            desc: 'Tóc trắng bịt mắt đen, lên +6 kéo bịt mắt lộ Lục Nhãn Xanh & +10 mở Lãnh Địa Vô Lượng Không Xứ!',
            aura: '#a855f7',
            weapon: { id: 'sig_gojo', name: 'Hư Thức: Tử', ico: '🟣', kind: 'frost', tag: 'calc', dmg: 24, cd: 0.92, range: 300, aoe: 76, cost: 20, desc: 'Vũ khí độc quyền: Cầu năng lượng tím nghiền nát & làm chậm diện rộng!' },
            skill: { type: 'arcane_nova', name: '🌌 Vô Lượng Không Xứ', desc: 'Triển khai Lãnh Địa làm bất động & gây sát thương cực lớn', color: '#c084fc' }
        },
        {
            id: 'ironman', name: 'Người Sắt Mark-85', ico: '🦾', price: 740,
            desc: 'Giáp đỏ-vàng, lò phản ứng hồ quang, tiến hóa Pháo Nano (+6) & 6 Viên Đá Vô Cực (+10)!',
            aura: '#f59e0b',
            weapon: { id: 'sig_ironman', name: 'Tia Repulsor Mark-85', ico: '⚡', kind: 'chain', tag: 'trig', dmg: 20, cd: 0.9, range: 265, chains: 5, cost: 20, desc: 'Vũ khí độc quyền: Tia Repulsor bắn lan 5 mục tiêu liên tiếp!' },
            skill: { type: 'lightning', name: '⚡ Unibeam Quá Tải', desc: 'Phóng chùm năng lượng hồ quang đánh chuỗi siêu mạnh', color: '#00f2ff' }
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
                name: String(cs.name || 'Skin Độc Quyền'),
                ico: String(cs.ico || '🌟'),
                price: Number(cs.price || 0),
                exclusive: !!cs.exclusive,
                desc: String(cs.desc || 'Trang phục đặc biệt từ Admin'),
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
    function findById(arr, id) { return arr.find(x => x.id === id) || arr[0]; }
    function findSet(id) { return getAllSets().find(x => x.id === id) || null; }

    function normalizeSkin(s) {
        if (!s || typeof s !== 'object') return { ...DEFAULT_SKIN };
        return {
            set: s.set || null,
            body: s.body || 'potato',
            hair: s.hair || 'none',
            shirt: s.shirt || 'math_tee',
            pants: s.pants || 'jeans',
            pet: s.pet || 'none'
        };
    }

    function getSkinSkill(skinObj) {
        const s = normalizeSkin(skinObj);
        if (!s.set) return null;
        const setObj = findSet(s.set);
        return (setObj && setObj.skill) ? setObj.skill : null;
    }

    function getSkinWeapon(skinObj) {
        const s = normalizeSkin(skinObj);
        if (!s.set) return null;
        const setObj = findSet(s.set);
        if (!setObj) return null;
        if (setObj.weapon) return { ...setObj.weapon, exclusive: true };
        if (setObj.isCustom) {
            return {
                id: 'sig_' + setObj.id,
                name: 'Vũ Khí ' + setObj.name,
                ico: setObj.ico || '🌟',
                kind: 'ranged', tag: 'alg', dmg: 20, cd: 0.8, range: 270, pierce: 2, cost: 20,
                exclusive: true,
                desc: 'Vũ khí độc quyền của trang phục AI!'
            };
        }
        return null;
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

    // ============ BESPOKE ICONIC CHARACTER RENDERERS ============

    function drawDoremon(ctx, r, walk, wave) {
        // Feet (stubby white ovals)
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.5, r * 0.08);
        ctx.beginPath(); ctx.ellipse(-r * 0.34, r * 0.92 + walk * 0.4, r * 0.28, r * 0.16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.34, r * 0.92 - walk * 0.4, r * 0.28, r * 0.16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Arms (blue sleeves + round white hands)
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = r * 0.26; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.52, r * 0.32); ctx.lineTo(-r * 0.88, r * 0.48 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.52, r * 0.32); ctx.lineTo(r * 0.88, r * 0.48 - wave * 0.6); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        ctx.beginPath(); ctx.arc(-r * 0.92, r * 0.50 + wave * 0.6, r * 0.19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.92, r * 0.50 - wave * 0.6, r * 0.19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Chubby Blue Body
        ctx.fillStyle = '#0ea5e9'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        roundRectPath(ctx, -r * 0.56, r * 0.14, r * 1.12, r * 0.72, r * 0.32); ctx.fill(); ctx.stroke();

        // White Belly + 4D Pocket
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(0, r * 0.52, r * 0.42, r * 0.30, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.06);
        ctx.beginPath(); ctx.arc(0, r * 0.50, r * 0.27, 0.1, Math.PI - 0.1); ctx.closePath(); ctx.stroke();

        // Big Round Blue Robot-Cat Head (NO ears!)
        ctx.fillStyle = '#0ea5e9'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        ctx.beginPath(); ctx.arc(0, -r * 0.36, r * 0.76, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // White Lower Face Mask
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(0, -r * 0.22, r * 0.62, r * 0.52, 0, 0, Math.PI * 2); ctx.fill();

        // Big Oval White Eyes
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        ctx.beginPath(); ctx.ellipse(-r * 0.17, -r * 0.56, r * 0.17, r * 0.22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.17, -r * 0.56, r * 0.17, r * 0.22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(-r * 0.12, -r * 0.54, r * 0.065, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.12, -r * 0.54, r * 0.065, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(-r * 0.10, -r * 0.57, r * 0.025, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.14, -r * 0.57, r * 0.025, 0, Math.PI * 2); ctx.fill();

        // Shiny Red Nose + Center Line + Big Smile
        ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.06);
        ctx.beginPath(); ctx.arc(0, -r * 0.34, r * 0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-r * 0.04, -r * 0.38, r * 0.035, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.06);
        ctx.beginPath(); ctx.moveTo(0, -r * 0.22); ctx.lineTo(0, -r * 0.01); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -r * 0.18, r * 0.36, 0.22, Math.PI - 0.22); ctx.stroke();

        // 3 Whiskers Each Side
        ctx.lineWidth = Math.max(1.1, r * 0.05);
        [-1, 1].forEach(dir => {
            ctx.beginPath();
            ctx.moveTo(dir * r * 0.20, -r * 0.28); ctx.lineTo(dir * r * 0.56, -r * 0.36);
            ctx.moveTo(dir * r * 0.22, -r * 0.20); ctx.lineTo(dir * r * 0.58, -r * 0.20);
            ctx.moveTo(dir * r * 0.20, -r * 0.12); ctx.lineTo(dir * r * 0.55, -r * 0.04);
            ctx.stroke();
        });

        // Red Collar & Golden Bell
        ctx.fillStyle = '#dc2626';
        roundRectPath(ctx, -r * 0.50, r * 0.12, r * 1.00, r * 0.14, r * 0.07); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.arc(0, r * 0.24, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(0, r * 0.27, r * 0.035, 0, Math.PI * 2); ctx.fill();
    }

    function drawMinion(ctx, r, walk, wave) {
        // Black Boots
        ctx.fillStyle = '#111827';
        roundRectPath(ctx, -r * 0.42, r * 0.78 + walk * 0.5, r * 0.30, r * 0.24, r * 0.10); ctx.fill();
        roundRectPath(ctx, r * 0.12, r * 0.78 - walk * 0.5, r * 0.30, r * 0.24, r * 0.10); ctx.fill();

        // Yellow Arms + Black Gloves
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.58, r * 0.15); ctx.lineTo(-r * 0.90, r * 0.42 + wave * 0.7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.58, r * 0.15); ctx.lineTo(r * 0.90, r * 0.42 - wave * 0.7); ctx.stroke();
        ctx.fillStyle = '#111827';
        ctx.beginPath(); ctx.arc(-r * 0.92, r * 0.45 + wave * 0.7, r * 0.16, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.92, r * 0.45 - wave * 0.7, r * 0.16, 0, Math.PI * 2); ctx.fill();

        // Yellow Pill / Capsule Body
        ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        roundRectPath(ctx, -r * 0.62, -r * 0.98, r * 1.24, r * 1.78, r * 0.62); ctx.fill(); ctx.stroke();

        // Blue Denim Overalls
        ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#1e3a8a'; ctx.lineWidth = Math.max(1.4, r * 0.06);
        roundRectPath(ctx, -r * 0.62, r * 0.22, r * 1.24, r * 0.58, r * 0.26); ctx.fill(); ctx.stroke();
        // Bib & Straps
        ctx.fillRect(-r * 0.36, -r * 0.04, r * 0.72, r * 0.34);
        ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = r * 0.14;
        ctx.beginPath(); ctx.moveTo(-r * 0.56, r * 0.14); ctx.lineTo(-r * 0.28, -r * 0.02); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.56, r * 0.14); ctx.lineTo(r * 0.28, -r * 0.02); ctx.stroke();
        // Front Pocket + G symbol
        ctx.fillStyle = '#1e40af'; ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 1.2;
        roundRectPath(ctx, -r * 0.20, r * 0.12, r * 0.40, r * 0.26, r * 0.08); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#111827';
        ctx.beginPath(); ctx.arc(-r * 0.28, r * 0.02, r * 0.05, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.28, r * 0.02, r * 0.05, 0, Math.PI * 2); ctx.fill();

        // Black Goggle Strap
        ctx.fillStyle = '#111827';
        ctx.fillRect(-r * 0.64, -r * 0.58, r * 1.28, r * 0.20);

        // Two Big Silver Metallic Goggles!
        [-r * 0.26, r * 0.26].forEach(gx => {
            ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = Math.max(1.6, r * 0.08);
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

        // Big Goofy Smile
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.07);
        ctx.beginPath(); ctx.arc(0, -r * 0.16, r * 0.24, 0.2, Math.PI - 0.2); ctx.stroke();

        // Cute Black Sprout Hairs on top
        ctx.strokeStyle = '#111827'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.96); ctx.quadraticCurveTo(-r * 0.15, -r * 1.22, -r * 0.26, -r * 1.15);
        ctx.moveTo(0, -r * 0.96); ctx.lineTo(0, -r * 1.22);
        ctx.moveTo(0, -r * 0.96); ctx.quadraticCurveTo(r * 0.16, -r * 1.22, r * 0.26, -r * 1.14);
        ctx.stroke();
    }

    function drawTungTung(ctx, r, walk, wave) {
        // Wooden Legs
        ctx.strokeStyle = '#92400e'; ctx.lineWidth = r * 0.20; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.24, r * 0.68); ctx.lineTo(-r * 0.28, r * 0.98 + walk * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.24, r * 0.68); ctx.lineTo(r * 0.28, r * 0.98 - walk * 0.6); ctx.stroke();

        // Wooden Arms
        ctx.strokeStyle = '#b45309'; ctx.lineWidth = r * 0.18;
        ctx.beginPath(); ctx.moveTo(-r * 0.46, r * 0.12); ctx.lineTo(-r * 0.84, r * 0.34 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.46, r * 0.12); ctx.lineTo(r * 0.84, r * 0.22 - wave * 0.6); ctx.stroke();

        // Iconic Wooden Baseball Bat in Right Hand!
        ctx.save();
        ctx.translate(r * 0.86, r * 0.22 - wave * 0.6);
        ctx.rotate(-0.45 + wave * 0.04);
        ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath();
        ctx.moveTo(-r * 0.08, r * 0.15);
        ctx.lineTo(r * 0.08, r * 0.15);
        ctx.lineTo(r * 0.16, -r * 0.92);
        ctx.arc(0, -r * 0.92, r * 0.16, 0, Math.PI, true);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();

        // Tall Cylindrical Wooden Log Body
        const grad = ctx.createLinearGradient(-r * 0.52, 0, r * 0.52, 0);
        grad.addColorStop(0, '#92400e');
        grad.addColorStop(0.35, '#d97706');
        grad.addColorStop(0.7, '#b45309');
        grad.addColorStop(1, '#78350f');
        ctx.fillStyle = grad; ctx.strokeStyle = '#451a03'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        roundRectPath(ctx, -r * 0.48, -r * 1.04, r * 0.96, r * 1.78, r * 0.22); ctx.fill(); ctx.stroke();

        // Wood Ring Top & Grain Lines
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.ellipse(0, -r * 0.98, r * 0.44, r * 0.13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(69,26,3,0.45)'; ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-r * 0.28, -r * 0.72); ctx.lineTo(-r * 0.28, r * 0.55);
        ctx.moveTo(r * 0.30, -r * 0.65); ctx.lineTo(r * 0.30, r * 0.58);
        ctx.stroke();

        // Huge Expressive Cartoon Eyes (Iconic Tung Tung stare!)
        [-r * 0.20, r * 0.20].forEach(ex => {
            ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
            ctx.beginPath(); ctx.ellipse(ex, -r * 0.42, r * 0.18, r * 0.23, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(ex, -r * 0.40, r * 0.085, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(ex + r * 0.03, -r * 0.44, r * 0.03, 0, Math.PI * 2); ctx.fill();
        });
        // Expressive Eyebrows + Wide Smile
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = Math.max(1.8, r * 0.08);
        ctx.beginPath(); ctx.moveTo(-r * 0.36, -r * 0.68); ctx.lineTo(-r * 0.06, -r * 0.64); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.36, -r * 0.68); ctx.lineTo(r * 0.06, -r * 0.64); ctx.stroke();
        ctx.fillStyle = '#451a03';
        ctx.beginPath(); ctx.arc(0, -r * 0.08, r * 0.24, 0.1, Math.PI - 0.1); ctx.fill();
    }

    function drawPikachu(ctx, r, walk, wave) {
        // Lightning Bolt Tail behind body!
        ctx.save();
        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#713f12'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        ctx.beginPath();
        ctx.moveTo(r * 0.42, r * 0.46);
        ctx.lineTo(r * 0.78, r * 0.12);
        ctx.lineTo(r * 0.62, r * 0.04);
        ctx.lineTo(r * 1.12, -r * 0.48);
        ctx.lineTo(r * 0.92, -r * 0.64);
        ctx.lineTo(r * 0.46, -r * 0.06);
        ctx.lineTo(r * 0.62, r * 0.02);
        ctx.lineTo(r * 0.32, r * 0.32);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();

        // Long Pointy Ears with Black Tips!
        [[-1, -0.55], [1, 0.48]].forEach(([dir, rot]) => {
            ctx.save();
            ctx.translate(dir * r * 0.44, -r * 0.78);
            ctx.rotate(rot);
            ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#854d0e'; ctx.lineWidth = Math.max(1.6, r * 0.08);
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.38, r * 0.16, r * 0.46, 0, 0, Math.PI * 2);
            ctx.fill(); ctx.stroke();
            // Black tip
            ctx.save();
            ctx.beginPath(); ctx.ellipse(0, -r * 0.38, r * 0.16, r * 0.46, 0, 0, Math.PI * 2); ctx.clip();
            ctx.fillStyle = '#111827';
            ctx.fillRect(-r * 0.25, -r * 0.92, r * 0.50, r * 0.36);
            ctx.restore();
            ctx.restore();
        });

        // Cute Yellow Feet
        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#854d0e'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        ctx.beginPath(); ctx.ellipse(-r * 0.30, r * 0.90 + walk * 0.45, r * 0.22, r * 0.13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.30, r * 0.90 - walk * 0.45, r * 0.22, r * 0.13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Chubby Yellow Body & Arms
        ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#854d0e'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        roundRectPath(ctx, -r * 0.54, r * 0.10, r * 1.08, r * 0.76, r * 0.38); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(-r * 0.62, r * 0.40 + wave * 0.4, r * 0.18, r * 0.12, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.62, r * 0.40 - wave * 0.4, r * 0.18, r * 0.12, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Round Yellow Chibi Head
        ctx.beginPath(); ctx.ellipse(0, -r * 0.34, r * 0.72, r * 0.62, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Sparkling Black Eyes
        [-r * 0.28, r * 0.28].forEach(ex => {
            ctx.fillStyle = '#111827';
            ctx.beginPath(); ctx.arc(ex, -r * 0.40, r * 0.12, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(ex - r * 0.03, -r * 0.44, r * 0.048, 0, Math.PI * 2); ctx.fill();
        });

        // Big Red Electric Cheeks!
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(-r * 0.48, -r * 0.18, r * 0.16, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.48, -r * 0.18, r * 0.16, 0, Math.PI * 2); ctx.fill();

        // Tiny Nose & 'w' Cat Mouth
        ctx.fillStyle = '#111827';
        ctx.beginPath(); ctx.arc(0, -r * 0.28, r * 0.04, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#111827'; ctx.lineWidth = Math.max(1.4, r * 0.06);
        ctx.beginPath();
        ctx.arc(-r * 0.09, -r * 0.18, r * 0.09, 0.1, Math.PI - 0.1);
        ctx.arc(r * 0.09, -r * 0.18, r * 0.09, 0.1, Math.PI - 0.1);
        ctx.stroke();
    }

    function drawJackJ97(ctx, r, walk, wave, t) {
        const lw = Math.max(1.5, r * 0.08);
        // Back Mullet Hair Layer (signature wavy ash-blonde mullet behind neck!)
        ctx.fillStyle = '#c89b3c'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.62, -r * 0.15);
        ctx.lineTo(-r * 0.74, r * 0.28);
        ctx.lineTo(-r * 0.42, r * 0.18);
        ctx.lineTo(r * 0.42, r * 0.18);
        ctx.lineTo(r * 0.74, r * 0.28);
        ctx.lineTo(r * 0.62, -r * 0.15);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Animated Walking Street Jeans + Black-Gold High-Top Sneakers
        ctx.fillStyle = '#111827'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.34, r * 0.60, r * 0.26, r * 0.36 + walk * 0.55, r * 0.09); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.60, r * 0.26, r * 0.36 - walk * 0.55, r * 0.09); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.ellipse(-r * 0.21, r * 0.97 + walk * 0.55, r * 0.19, r * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.21, r * 0.97 - walk * 0.55, r * 0.19, r * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Animated Swinging Arms (Left arm pumps, Right arm holds glowing Golden Firefly Mic!)
        ctx.strokeStyle = '#111827'; ctx.lineWidth = r * 0.25; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.26); ctx.lineTo(-r * 0.88, r * 0.44 + wave * 0.85); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.26); ctx.lineTo(r * 0.88, r * 0.14 - wave * 0.85); ctx.stroke();
        // Gold sleeve stripes
        ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath(); ctx.moveTo(-r * 0.72, r * 0.36 + wave * 0.55); ctx.lineTo(-r * 0.82, r * 0.41 + wave * 0.75); ctx.stroke();
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.90, r * 0.46 + wave * 0.85, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.90, r * 0.12 - wave * 0.85, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Glowing Golden Stage Mic in Right Hand
        ctx.save();
        ctx.translate(r * 0.90, r * 0.08 - wave * 0.85);
        ctx.rotate(-0.35 + wave * 0.06);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(-r * 0.05, -r * 0.22, r * 0.10, r * 0.34);
        ctx.fillStyle = '#ffe500'; ctx.beginPath(); ctx.arc(0, -r * 0.28, r * 0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        // Oversized Black-Gold Varsity Streetwear Hoodie + White Tee + Gold Chain + J97
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.56, r * 0.10, r * 1.12, r * 0.60, r * 0.22); ctx.fill(); ctx.stroke();
        // Gold jacket trim + White inner tee
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.moveTo(-r * 0.18, r * 0.10); ctx.lineTo(r * 0.18, r * 0.10); ctx.lineTo(0, r * 0.44); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.8, r * 0.08);
        ctx.beginPath(); ctx.arc(0, r * 0.18, r * 0.20, 0.18, Math.PI - 0.18); ctx.stroke();
        // J97 Gold Emblem
        ctx.fillStyle = '#ffe500';
        ctx.font = `900 ${Math.max(8, Math.round(r * 0.28))}px "Chakra Petch", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('J97', 0, r * 0.54);

        // Ears (with tiny silver stud on left ear) + Chibi Head
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.66, -r * 0.30, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.66, -r * 0.30, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffe500'; ctx.beginPath(); ctx.arc(-r * 0.68, -r * 0.22, r * 0.05, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fde0b6';
        roundRectPath(ctx, -r * 0.66, -r * 0.90, r * 1.32, r * 1.12, r * 0.50); ctx.fill(); ctx.stroke();

        // Iconic Wavy Ash-Blonde / Brown Mullet Bangs!
        const hairG = ctx.createLinearGradient(0, -r * 1.15, 0, -r * 0.35);
        hairG.addColorStop(0, '#f3d27a'); hairG.addColorStop(0.65, '#c89b3c'); hairG.addColorStop(1, '#5c3d12');
        ctx.fillStyle = hairG; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.74, -r * 0.34);
        ctx.quadraticCurveTo(-r * 0.80, -r * 1.05, -r * 0.18, -r * 1.10);
        ctx.lineTo(0, -r * 1.22);
        ctx.quadraticCurveTo(r * 0.45, -r * 1.14, r * 0.72, -r * 0.84);
        ctx.quadraticCurveTo(r * 0.80, -r * 0.56, r * 0.72, -r * 0.32);
        ctx.lineTo(r * 0.44, -r * 0.58);
        ctx.lineTo(r * 0.20, -r * 0.40);
        ctx.lineTo(-r * 0.06, -r * 0.62);
        ctx.lineTo(-r * 0.34, -r * 0.40);
        ctx.lineTo(-r * 0.54, -r * 0.56);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Cool Gold-Rimmed Dark Shades + Confident Smirk
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        roundRectPath(ctx, -r * 0.54, -r * 0.47, r * 0.46, r * 0.25, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, -r * 0.47, r * 0.46, r * 0.25, r * 0.08); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-r * 0.08, -r * 0.36); ctx.lineTo(r * 0.08, -r * 0.36); ctx.stroke();
        ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath(); ctx.arc(r * 0.04, -r * 0.14, r * 0.16, 0.2, Math.PI - 0.15); ctx.stroke();

        // 3 Orbiting Glowing Golden Fireflies (Đom Đóm!)
        for (let k = 0; k < 3; k++) {
            const fa = t * 2.6 + k * 2.094;
            const fx = Math.cos(fa) * r * 1.12, fy = -r * 0.35 + Math.sin(fa * 1.4) * r * 0.45;
            ctx.fillStyle = '#ffe500'; ctx.globalAlpha = 0.75 + Math.sin(t * 9 + k) * 0.25;
            ctx.beginPath(); ctx.arc(fx, fy, Math.max(2, r * 0.09), 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function drawSonTungMTP(ctx, r, walk, wave, t) {
        const lw = Math.max(1.5, r * 0.08);
        // Animated Walking Slim Black Trousers + White Luxury Sneakers
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.32, r * 0.60, r * 0.24, r * 0.36 + walk * 0.55, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.60, r * 0.24, r * 0.36 - walk * 0.55, r * 0.08); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(-r * 0.20, r * 0.97 + walk * 0.55, r * 0.19, r * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.20, r * 0.97 - walk * 0.55, r * 0.19, r * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Animated Superstar Arms (Crimson-Pink Blazer Sleeves + Singing Silver Mic!)
        ctx.strokeStyle = '#e11d48'; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.24); ctx.lineTo(-r * 0.88, r * 0.38 + wave * 0.85); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.24); ctx.lineTo(r * 0.88, r * 0.12 - wave * 0.85); ctx.stroke();
        ctx.fillStyle = '#ffe4d6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.90, r * 0.40 + wave * 0.85, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.90, r * 0.10 - wave * 0.85, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Sleek Silver Superstar Mic
        ctx.save();
        ctx.translate(r * 0.90, r * 0.06 - wave * 0.85);
        ctx.rotate(-0.32 + wave * 0.05);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(-r * 0.045, -r * 0.22, r * 0.09, r * 0.34);
        ctx.fillStyle = '#ff2d78'; ctx.beginPath(); ctx.arc(0, -r * 0.28, r * 0.11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        // Luxury Crimson/Hot-Pink Designer Blazer over Black Turtleneck + Silver Chain
        const suitG = ctx.createLinearGradient(-r * 0.5, r * 0.1, r * 0.5, r * 0.7);
        suitG.addColorStop(0, '#ff2d78'); suitG.addColorStop(1, '#be123c');
        ctx.fillStyle = suitG; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.56, r * 0.10, r * 1.12, r * 0.60, r * 0.20); ctx.fill(); ctx.stroke();
        // Black turtleneck V + Sharp Blazer Lapels
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.moveTo(-r * 0.22, r * 0.10); ctx.lineTo(r * 0.22, r * 0.10); ctx.lineTo(0, r * 0.50); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#fbcfe8'; ctx.lineWidth = Math.max(1.4, r * 0.06);
        ctx.beginPath(); ctx.moveTo(-r * 0.22, r * 0.10); ctx.lineTo(-r * 0.34, r * 0.34); ctx.lineTo(0, r * 0.50); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.22, r * 0.10); ctx.lineTo(r * 0.34, r * 0.34); ctx.lineTo(0, r * 0.50); ctx.stroke();
        // Silver Necklace + M-TP Badge
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = Math.max(1.5, r * 0.065);
        ctx.beginPath(); ctx.arc(0, r * 0.16, r * 0.15, 0.15, Math.PI - 0.15); ctx.stroke();
        ctx.fillStyle = '#ffe500';
        ctx.font = `900 ${Math.max(7, Math.round(r * 0.23))}px "Chakra Petch", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('M-TP', 0, r * 0.56);

        // Ears + Silver Hoop Earring + Fair Chibi Head
        ctx.fillStyle = '#ffe4d6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.66, -r * 0.30, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.66, -r * 0.30, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(-r * 0.69, -r * 0.18, r * 0.07, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ffe4d6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.66, -r * 0.90, r * 1.32, r * 1.12, r * 0.52); ctx.fill(); ctx.stroke();

        // Iconic Voluminous Platinum-White 6/4 Comma Idol Hair!
        const platG = ctx.createLinearGradient(0, -r * 1.18, 0, -r * 0.35);
        platG.addColorStop(0, '#ffffff'); platG.addColorStop(0.65, '#e2e8f0'); platG.addColorStop(1, '#94a3b8');
        ctx.fillStyle = platG; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.74, -r * 0.36);
        ctx.quadraticCurveTo(-r * 0.80, -r * 1.10, -r * 0.14, -r * 1.16);
        // Iconic 6/4 part notch
        ctx.lineTo(r * 0.06, -r * 0.96);
        ctx.quadraticCurveTo(r * 0.36, -r * 1.20, r * 0.72, -r * 0.90);
        ctx.quadraticCurveTo(r * 0.82, -r * 0.62, r * 0.72, -r * 0.34);
        // Comma swoop bangs!
        ctx.quadraticCurveTo(r * 0.42, -r * 0.66, r * 0.12, -r * 0.42);
        ctx.quadraticCurveTo(r * 0.14, -r * 0.68, -r * 0.06, -r * 0.74);
        ctx.quadraticCurveTo(-r * 0.34, -r * 0.40, -r * 0.56, -r * 0.58);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Tinted Pink-Gold Designer Shades + Superstar Smile
        ctx.fillStyle = 'rgba(225,29,72,0.82)'; ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        roundRectPath(ctx, -r * 0.54, -r * 0.46, r * 0.46, r * 0.24, r * 0.09); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, -r * 0.46, r * 0.46, r * 0.24, r * 0.09); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-r * 0.08, -r * 0.35); ctx.lineTo(r * 0.08, -r * 0.35); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(-r * 0.44, -r * 0.42); ctx.lineTo(-r * 0.32, -r * 0.28); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.18, -r * 0.42); ctx.lineTo(r * 0.30, -r * 0.28); ctx.stroke();
        ctx.strokeStyle = '#9f1239'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath(); ctx.arc(0, -r * 0.14, r * 0.16, 0.15, Math.PI - 0.15); ctx.stroke();

        // Floating Superstar Sparkles
        for (let k = 0; k < 2; k++) {
            const sa = t * 2.8 + k * Math.PI;
            const sx = Math.cos(sa) * r * 1.10, sy = -r * 0.55 + Math.sin(sa * 1.5) * r * 0.35;
            ctx.fillStyle = k ? '#ffe500' : '#ff2d78';
            ctx.beginPath(); ctx.arc(sx, sy, Math.max(2, r * 0.085), 0, Math.PI * 2); ctx.fill();
        }
    }


    // ============ 6 NEW ICONIC CHARACTERS WITH REAL FORM TRANSFORMATIONS (+1 -> +10) ============
    function drawGoku(ctx, r, walk, wave, t, lv) {
        const isUI = lv >= 10, isSSB = lv >= 8 && lv < 10, isSSJ = lv >= 6 && lv < 8;
        const hairCol = isUI ? '#f8fafc' : isSSB ? '#00d2ff' : isSSJ ? '#fde047' : '#0f172a';
        const hairStroke = isUI ? '#94a3b8' : isSSB ? '#0369a1' : isSSJ ? '#ca8a04' : '#020617';
        const eyeCol = isUI ? '#cbd5e1' : isSSB ? '#00f2ff' : isSSJ ? '#10b981' : '#0f172a';

        // Blue Martial Arts Boots with Yellow Trim
        ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        roundRectPath(ctx, -r * 0.42, r * 0.72 + walk * 0.5, r * 0.30, r * 0.28, r * 0.09); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.12, r * 0.72 - walk * 0.5, r * 0.30, r * 0.28, r * 0.09); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-r * 0.40, r * 0.76 + walk * 0.5, r * 0.26, r * 0.07);
        ctx.fillRect(r * 0.14, r * 0.76 - walk * 0.5, r * 0.26, r * 0.07);

        // Arms + Blue Wristbands
        ctx.strokeStyle = '#fde0b6'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.46, r * 0.34); ctx.lineTo(-r * 0.82, r * 0.48 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.46, r * 0.34); ctx.lineTo(r * 0.82, r * 0.48 - wave * 0.6); ctx.stroke();
        ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = r * 0.24;
        ctx.beginPath(); ctx.moveTo(-r * 0.68, r * 0.42 + wave * 0.35); ctx.lineTo(-r * 0.78, r * 0.46 + wave * 0.5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.68, r * 0.42 - wave * 0.35); ctx.lineTo(r * 0.78, r * 0.46 - wave * 0.5); ctx.stroke();

        // Orange Gi Body + Blue Undershirt + Belt
        ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.5, r * 0.075);
        roundRectPath(ctx, -r * 0.52, r * 0.16, r * 1.04, r * 0.62, r * 0.22); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath(); ctx.moveTo(-r * 0.24, r * 0.16); ctx.lineTo(0, r * 0.40); ctx.lineTo(r * 0.24, r * 0.16); ctx.closePath(); ctx.fill();
        ctx.fillRect(-r * 0.52, r * 0.54, r * 1.04, r * 0.11);
        // White Kanji Circle Badge
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(r * 0.22, r * 0.38, r * 0.12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.font = `900 ${Math.max(7, Math.round(r * 0.17))}px sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('悟', r * 0.22, r * 0.39);

        // Head
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        ctx.beginPath(); ctx.arc(0, -r * 0.30, r * 0.64, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Iconic Spiky Saiyan Hair (stands taller & glows when transformed!)
        const spikeBoost = lv >= 6 ? 1.18 : 1.0;
        ctx.fillStyle = hairCol; ctx.strokeStyle = hairStroke; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath();
        ctx.moveTo(-r * 0.62, -r * 0.28);
        ctx.lineTo(-r * 1.05 * spikeBoost, -r * 0.45);
        ctx.lineTo(-r * 0.72, -r * 0.62);
        ctx.lineTo(-r * 0.96 * spikeBoost, -r * 0.98 * spikeBoost);
        ctx.lineTo(-r * 0.42, -r * 0.86);
        ctx.lineTo(-r * 0.22, -r * 1.32 * spikeBoost);
        ctx.lineTo(r * 0.10, -r * 0.94);
        ctx.lineTo(r * 0.48 * spikeBoost, -r * 1.28 * spikeBoost);
        ctx.lineTo(r * 0.52, -r * 0.82);
        ctx.lineTo(r * 1.04 * spikeBoost, -r * 0.90 * spikeBoost);
        ctx.lineTo(r * 0.74, -r * 0.56);
        ctx.lineTo(r * 1.02 * spikeBoost, -r * 0.36);
        ctx.lineTo(r * 0.60, -r * 0.26);
        ctx.lineTo(r * 0.28, -r * 0.56);
        ctx.lineTo(0, -r * 0.38);
        ctx.lineTo(-r * 0.28, -r * 0.56);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Fierce Anime Eyes & Determined Eyebrows
        ctx.fillStyle = eyeCol;
        ctx.beginPath(); ctx.ellipse(-r * 0.22, -r * 0.26, r * 0.10, r * 0.12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(r * 0.22, -r * 0.26, r * 0.10, r * 0.12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(-r * 0.19, -r * 0.30, r * 0.035, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.25, -r * 0.30, r * 0.035, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = hairCol === '#0f172a' ? '#0f172a' : hairStroke; ctx.lineWidth = Math.max(1.6, r * 0.07);
        ctx.beginPath(); ctx.moveTo(-r * 0.36, -r * 0.42); ctx.lineTo(-r * 0.10, -r * 0.36); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.36, -r * 0.42); ctx.lineTo(r * 0.10, -r * 0.36); ctx.stroke();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.055);
        ctx.beginPath(); ctx.arc(0, -r * 0.10, r * 0.18, 0.15, Math.PI - 0.15); ctx.stroke();
    }

    function drawConan(ctx, r, walk, wave, t, lv) {
        // Red Power-Enhancing Sneakers (+6 sparks red lightning!)
        ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        roundRectPath(ctx, -r * 0.42, r * 0.76 + walk * 0.5, r * 0.32, r * 0.24, r * 0.10); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.10, r * 0.76 - walk * 0.5, r * 0.32, r * 0.24, r * 0.10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-r * 0.38, r * 0.90 + walk * 0.5, r * 0.24, r * 0.06);
        ctx.fillRect(r * 0.14, r * 0.90 - walk * 0.5, r * 0.24, r * 0.06);
        if (lv >= 6) {
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(1.3, r * 0.055);
            ctx.beginPath();
            ctx.moveTo(-r * 0.52, r * 0.86); ctx.lineTo(-r * 0.32, r * 0.78); ctx.lineTo(-r * 0.42, r * 0.94);
            ctx.moveTo(r * 0.52, r * 0.86); ctx.lineTo(r * 0.32, r * 0.78); ctx.lineTo(r * 0.42, r * 0.94);
            ctx.stroke();
        }

        // Grey Shorts
        ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        roundRectPath(ctx, -r * 0.46, r * 0.58, r * 0.92, r * 0.24, r * 0.08); ctx.fill(); ctx.stroke();

        // Blue Blazer Sleeves + Stun-Gun Wristwatch
        ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = r * 0.23; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.48, r * 0.28); ctx.lineTo(-r * 0.82, r * 0.44 + wave * 0.5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.48, r * 0.28); ctx.lineTo(r * 0.82, r * 0.44 - wave * 0.5); ctx.stroke();
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.06);
        ctx.beginPath(); ctx.arc(-r * 0.84, r * 0.46 + wave * 0.5, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.84, r * 0.46 - wave * 0.5, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#00f2ff'; ctx.beginPath(); ctx.arc(-r * 0.74, r * 0.41 + wave * 0.4, r * 0.075, 0, Math.PI * 2); ctx.fill();

        // Blue Blazer + White Shirt + Iconic Red Voice-Changing Bowtie
        ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.5, r * 0.075);
        roundRectPath(ctx, -r * 0.50, r * 0.16, r * 1.00, r * 0.48, r * 0.18); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(-r * 0.22, r * 0.16); ctx.lineTo(0, r * 0.48); ctx.lineTo(r * 0.22, r * 0.16); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.1, r * 0.05);
        ctx.beginPath(); ctx.moveTo(0, r * 0.24); ctx.lineTo(-r * 0.20, r * 0.16); ctx.lineTo(-r * 0.20, r * 0.32); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, r * 0.24); ctx.lineTo(r * 0.20, r * 0.16); ctx.lineTo(r * 0.20, r * 0.32); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, r * 0.24, r * 0.06, 0, Math.PI * 2); ctx.fill();

        // Head
        ctx.fillStyle = '#ffe4d0'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        ctx.beginPath(); ctx.arc(0, -r * 0.32, r * 0.65, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Dark Brown-Black Hair with Iconic Conan Ahoge Spike!
        ctx.fillStyle = '#1e1b4b';
        ctx.beginPath();
        ctx.arc(0, -r * 0.38, r * 0.68, Math.PI * 0.96, Math.PI * 2.04);
        ctx.lineTo(r * 0.46, -r * 0.46); ctx.lineTo(r * 0.16, -r * 0.64);
        ctx.lineTo(-r * 0.08, -r * 0.44); ctx.lineTo(-r * 0.36, -r * 0.62);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(r * 0.18, -r * 0.98);
        ctx.quadraticCurveTo(r * 0.62, -r * 1.32, r * 0.80, -r * 0.96);
        ctx.quadraticCurveTo(r * 0.48, -r * 1.06, r * 0.30, -r * 0.92);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Big Round Detective Glasses + Anime White Glint!
        const glint = Math.sin(t * 4) > 0.35 || lv >= 4;
        ctx.fillStyle = glint ? 'rgba(255,255,255,0.9)' : 'rgba(224,242,254,0.45)';
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.07);
        ctx.beginPath(); ctx.ellipse(-r * 0.26, -r * 0.28, r * 0.22, r * 0.19, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.26, -r * 0.28, r * 0.22, r * 0.19, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-r * 0.04, -r * 0.28); ctx.lineTo(r * 0.04, -r * 0.28); ctx.stroke();
        if (!glint) {
            ctx.fillStyle = '#1e3a8a';
            ctx.beginPath(); ctx.arc(-r * 0.24, -r * 0.28, r * 0.08, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(r * 0.24, -r * 0.28, r * 0.08, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = Math.max(1.4, r * 0.06);
            ctx.beginPath(); ctx.moveTo(-r * 0.38, -r * 0.18); ctx.lineTo(-r * 0.16, -r * 0.40); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(r * 0.14, -r * 0.18); ctx.lineTo(r * 0.36, -r * 0.40); ctx.stroke();
        }
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.055);
        ctx.beginPath(); ctx.arc(r * 0.04, -r * 0.04, r * 0.14, 0.2, Math.PI * 0.85); ctx.stroke();
    }

    function drawShin(ctx, r, walk, wave, t, lv) {
        const isActionKamen = lv >= 6;
        // Yellow Shoes
        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        roundRectPath(ctx, -r * 0.40, r * 0.78 + walk * 0.5, r * 0.30, r * 0.22, r * 0.09); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.10, r * 0.78 - walk * 0.5, r * 0.30, r * 0.22, r * 0.09); ctx.fill(); ctx.stroke();

        // Yellow Shorts + Red T-Shirt (turns Action Kamen Hero Suit at +6!)
        ctx.fillStyle = isActionKamen ? '#0284c7' : '#facc15';
        roundRectPath(ctx, -r * 0.46, r * 0.54, r * 0.92, r * 0.28, r * 0.10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isActionKamen ? '#f8fafc' : '#ef4444';
        roundRectPath(ctx, -r * 0.52, r * 0.16, r * 1.04, r * 0.44, r * 0.20); ctx.fill(); ctx.stroke();
        if (isActionKamen) {
            ctx.fillStyle = '#ef4444'; ctx.fillRect(-r * 0.50, r * 0.48, r * 1.00, r * 0.10);
            ctx.fillStyle = '#ffe500'; ctx.beginPath(); ctx.arc(0, r * 0.53, r * 0.10, 0, Math.PI * 2); ctx.fill();
        }

        // Stubby Arms
        ctx.strokeStyle = isActionKamen ? '#0284c7' : '#ef4444'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.48, r * 0.28); ctx.lineTo(-r * 0.80, r * 0.42 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.48, r * 0.28); ctx.lineTo(r * 0.80, r * 0.42 - wave * 0.6); ctx.stroke();
        ctx.fillStyle = '#ffcfb3'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.06);
        ctx.beginPath(); ctx.arc(-r * 0.84, r * 0.44 + wave * 0.6, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.84, r * 0.44 - wave * 0.6, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Iconic Potato-Shaped Chubby Shin Head!
        ctx.fillStyle = '#ffcfb3'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.7, r * 0.08);
        ctx.beginPath(); ctx.ellipse(-r * 0.06, -r * 0.28, r * 0.68, r * 0.58, -0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(-r * 0.54, -r * 0.12, r * 0.26, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(-r * 0.54, -r * 0.12, r * 0.26, Math.PI * 0.4, Math.PI * 1.45); ctx.stroke();

        // Buzz Hair OR Action Kamen Helmet (+6)!
        if (isActionKamen) {
            ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.075);
            ctx.beginPath(); ctx.arc(0, -r * 0.36, r * 0.72, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.moveTo(-r * 0.58, -r * 0.44); ctx.lineTo(0, -r * 0.24); ctx.lineTo(r * 0.58, -r * 0.44);
            ctx.lineTo(r * 0.50, -r * 0.58); ctx.lineTo(0, -r * 0.40); ctx.lineTo(-r * 0.50, -r * 0.58); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffe500'; ctx.beginPath(); ctx.arc(0, -r * 0.74, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else {
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(0, -r * 0.40, r * 0.62, Math.PI * 1.08, Math.PI * 1.92); ctx.closePath(); ctx.fill();
            // Legendary Thick Caterpillar Eyebrows!
            roundRectPath(ctx, -r * 0.48, -r * 0.60, r * 0.36, r * 0.16, r * 0.08); ctx.fill();
            roundRectPath(ctx, r * 0.10, -r * 0.60, r * 0.36, r * 0.16, r * 0.08); ctx.fill();
        }

        // Big Round Shin Eyes + Rosy Cheek + Cheeky 'O' Mouth
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(-r * 0.26, -r * 0.28, r * 0.11, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.24, -r * 0.28, r * 0.11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(-r * 0.23, -r * 0.31, r * 0.04, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.27, -r * 0.31, r * 0.04, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,93,143,0.45)';
        ctx.beginPath(); ctx.ellipse(-r * 0.48, -r * 0.12, r * 0.13, r * 0.09, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.05);
        ctx.beginPath(); ctx.ellipse(0, -r * 0.05, r * 0.13, r * 0.10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    function drawLuffy(ctx, r, walk, wave, t, lv) {
        const isGear5 = lv >= 10, hasHaki = lv >= 4;
        const hairCol = isGear5 ? '#ffffff' : '#0f172a';
        const vestCol = isGear5 ? '#f8fafc' : '#dc2626';
        const shortsCol = isGear5 ? '#e2e8f0' : '#1d4ed8';

        // Sandals + Shorts
        ctx.fillStyle = '#a16207'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.065);
        roundRectPath(ctx, -r * 0.38, r * 0.80 + walk * 0.5, r * 0.28, r * 0.18, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.10, r * 0.80 - walk * 0.5, r * 0.28, r * 0.18, r * 0.08); ctx.fill(); ctx.stroke();
        ctx.fillStyle = shortsCol;
        roundRectPath(ctx, -r * 0.46, r * 0.54, r * 0.92, r * 0.28, r * 0.09); ctx.fill(); ctx.stroke();

        // Arms (Black-Red Armament Haki fists at +4..+9!)
        ctx.strokeStyle = '#fde0b6'; ctx.lineWidth = r * 0.21; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.48, r * 0.28); ctx.lineTo(-r * 0.86, r * 0.44 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.48, r * 0.28); ctx.lineTo(r * 0.86, r * 0.44 - wave * 0.6); ctx.stroke();
        ctx.fillStyle = hasHaki && !isGear5 ? '#111827' : '#fde0b6';
        ctx.strokeStyle = hasHaki && !isGear5 ? '#ef4444' : '#0f172a';
        ctx.beginPath(); ctx.arc(-r * 0.88, r * 0.46 + wave * 0.6, r * 0.17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.88, r * 0.46 - wave * 0.6, r * 0.17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Red Open Vest + Yellow Sash + X-Scar on Chest
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.5, r * 0.075);
        roundRectPath(ctx, -r * 0.50, r * 0.16, r * 1.00, r * 0.44, r * 0.18); ctx.fill(); ctx.stroke();
        ctx.fillStyle = vestCol;
        roundRectPath(ctx, -r * 0.52, r * 0.16, r * 0.34, r * 0.44, r * 0.12); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.18, r * 0.16, r * 0.34, r * 0.44, r * 0.12); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#b45309'; ctx.lineWidth = Math.max(1.3, r * 0.055);
        ctx.beginPath(); ctx.moveTo(-r * 0.11, r * 0.26); ctx.lineTo(r * 0.11, r * 0.46); ctx.moveTo(r * 0.11, r * 0.26); ctx.lineTo(-r * 0.11, r * 0.46); ctx.stroke();
        ctx.fillStyle = isGear5 ? '#c084fc' : '#facc15';
        ctx.fillRect(-r * 0.50, r * 0.50, r * 1.00, r * 0.11);

        // Head
        ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        ctx.beginPath(); ctx.arc(0, -r * 0.30, r * 0.62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Messy Hair + Straw Hat (turns flaming white clouds in Gear 5 +10!)
        ctx.fillStyle = hairCol;
        if (isGear5) {
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = Math.max(1.2, r * 0.05);
            for (let i = 0; i < 7; i++) {
                const a = Math.PI * 0.95 + (i / 6) * Math.PI * 1.1;
                ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.64, -r * 0.36 + Math.sin(a) * r * 0.58, r * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
        } else {
            ctx.beginPath(); ctx.arc(0, -r * 0.38, r * 0.64, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.5, r * 0.07);
            ctx.beginPath(); ctx.ellipse(0, -r * 0.66, r * 0.96, r * 0.22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(0, -r * 0.68, r * 0.56, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#dc2626';
            ctx.fillRect(-r * 0.54, -r * 0.79, r * 1.08, r * 0.12);
        }

        // Eyes + Cheek Scar + Big Tooth Grin
        ctx.fillStyle = isGear5 ? '#ef4444' : '#0f172a';
        ctx.beginPath(); ctx.arc(-r * 0.22, -r * 0.28, r * 0.095, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.22, -r * 0.28, r * 0.095, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.1, r * 0.045);
        ctx.beginPath(); ctx.moveTo(-r * 0.34, -r * 0.14); ctx.lineTo(-r * 0.14, -r * 0.14); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(0, -r * 0.10, r * 0.28, 0.1, Math.PI - 0.1); ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    function drawGojo(ctx, r, walk, wave, t, lv) {
        const sixEyes = lv >= 6; // +6 removes blindfold to reveal glowing Six Eyes!
        ctx.fillStyle = '#020617'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        roundRectPath(ctx, -r * 0.40, r * 0.72 + walk * 0.5, r * 0.28, r * 0.28, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.12, r * 0.72 - walk * 0.5, r * 0.28, r * 0.28, r * 0.08); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        roundRectPath(ctx, -r * 0.50, r * 0.14, r * 1.00, r * 0.64, r * 0.20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e293b';
        roundRectPath(ctx, -r * 0.36, r * 0.06, r * 0.72, r * 0.18, r * 0.07); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.48, r * 0.30); ctx.lineTo(-r * 0.80, r * 0.46 + wave * 0.5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.48, r * 0.30); ctx.lineTo(r * 0.80, r * 0.46 - wave * 0.5); ctx.stroke();

        // Pale Face
        ctx.fillStyle = '#fff1f2'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        ctx.beginPath(); ctx.arc(0, -r * 0.32, r * 0.62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Fluffy Spiky White Hair
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = Math.max(1.4, r * 0.065);
        ctx.beginPath();
        ctx.moveTo(-r * 0.64, -r * 0.38);
        ctx.lineTo(-r * 0.88, -r * 0.78); ctx.lineTo(-r * 0.52, -r * 0.76);
        ctx.lineTo(-r * 0.46, -r * 1.24); ctx.lineTo(-r * 0.10, -r * 0.94);
        ctx.lineTo(r * 0.14, -r * 1.30); ctx.lineTo(r * 0.34, -r * 0.92);
        ctx.lineTo(r * 0.72, -r * 1.14); ctx.lineTo(r * 0.62, -r * 0.72);
        ctx.lineTo(r * 0.90, -r * 0.66); ctx.lineTo(r * 0.62, -r * 0.36);
        ctx.lineTo(0, -r * 0.54);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Black Blindfold (+1..+5) OR Glowing Cyan Six Eyes (+6..+10)!
        if (!sixEyes) {
            ctx.fillStyle = '#020617';
            roundRectPath(ctx, -r * 0.64, -r * 0.52, r * 1.28, r * 0.34, r * 0.08); ctx.fill();
        } else {
            ctx.fillStyle = 'rgba(0,242,255,0.38)';
            ctx.beginPath(); ctx.ellipse(-r * 0.24, -r * 0.30, r * 0.19, r * 0.15, 0, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(r * 0.24, -r * 0.30, r * 0.19, r * 0.15, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#00f2ff'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = Math.max(1.2, r * 0.05);
            ctx.beginPath(); ctx.arc(-r * 0.24, -r * 0.30, r * 0.11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(r * 0.24, -r * 0.30, r * 0.11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(-r * 0.21, -r * 0.33, r * 0.045, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(r * 0.27, -r * 0.33, r * 0.045, 0, Math.PI * 2); ctx.fill();
        }
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.055);
        ctx.beginPath(); ctx.arc(0, -r * 0.06, r * 0.16, 0.15, Math.PI * 0.85); ctx.stroke();
    }

    function drawIronMan(ctx, r, walk, wave, t, lv) {
        const pulse = 1 + Math.sin(t * 9) * 0.12;
        ctx.fillStyle = '#b91c1c'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        roundRectPath(ctx, -r * 0.42, r * 0.72 + walk * 0.5, r * 0.30, r * 0.28, r * 0.08); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.12, r * 0.72 - walk * 0.5, r * 0.30, r * 0.28, r * 0.08); ctx.fill(); ctx.stroke();

        // Arms + Glowing Repulsor Palms
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.48, r * 0.28); ctx.lineTo(-r * 0.84, r * 0.44 + wave * 0.5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.48, r * 0.28); ctx.lineTo(r * 0.84, r * 0.44 - wave * 0.5); ctx.stroke();
        ctx.fillStyle = '#00f2ff';
        ctx.beginPath(); ctx.arc(-r * 0.86, r * 0.46 + wave * 0.5, r * 0.10 * pulse, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.86, r * 0.46 - wave * 0.5, r * 0.10 * pulse, 0, Math.PI * 2); ctx.fill();

        // Red-Gold Chest Armor + Glowing Arc Reactor (Upgrades to Mark-50 Triangle at +6!)
        ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.5, r * 0.075);
        roundRectPath(ctx, -r * 0.54, r * 0.14, r * 1.08, r * 0.64, r * 0.22); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-r * 0.38, r * 0.50, r * 0.76, r * 0.14);
        ctx.fillStyle = 'rgba(0,242,255,0.4)';
        ctx.beginPath(); ctx.arc(0, r * 0.36, r * 0.20 * pulse, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#00f2ff'; ctx.lineWidth = Math.max(1.3, r * 0.06);
        if (lv >= 6) {
            ctx.beginPath(); ctx.moveTo(-r * 0.16, r * 0.28); ctx.lineTo(r * 0.16, r * 0.28); ctx.lineTo(0, r * 0.49); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else {
            ctx.beginPath(); ctx.arc(0, r * 0.36, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        // Iconic Red Helmet + Gold Faceplate
        ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        roundRectPath(ctx, -r * 0.64, -r * 0.96, r * 1.28, r * 1.14, r * 0.46); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(-r * 0.46, -r * 0.72); ctx.lineTo(-r * 0.22, -r * 0.72); ctx.lineTo(-r * 0.12, -r * 0.56);
        ctx.lineTo(r * 0.12, -r * 0.56); ctx.lineTo(r * 0.22, -r * 0.72); ctx.lineTo(r * 0.46, -r * 0.72);
        ctx.lineTo(r * 0.52, -r * 0.14); ctx.lineTo(r * 0.32, r * 0.10); ctx.lineTo(-r * 0.32, r * 0.10); ctx.lineTo(-r * 0.52, -r * 0.14);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Glowing Cyan Slit Eyes
        ctx.fillStyle = '#00f2ff';
        roundRectPath(ctx, -r * 0.42, -r * 0.42, r * 0.30, r * 0.12, r * 0.04); ctx.fill();
        roundRectPath(ctx, r * 0.12, -r * 0.42, r * 0.30, r * 0.12, r * 0.04); ctx.fill();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.05);
        ctx.beginPath(); ctx.moveTo(-r * 0.22, -r * 0.06); ctx.lineTo(r * 0.22, -r * 0.06); ctx.stroke();
    }

    function drawIdolChibi(ctx, r, walk, wave, cfg) {
        // Generic Chibi base customized for Idol (Jack J97 / Son Tung M-TP)
        const strokeCol = '#0f172a';
        const lw = Math.max(1.5, r * 0.08);

        // Legs + Stylish Sneakers
        ctx.fillStyle = cfg.pantsCol; ctx.strokeStyle = strokeCol; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.34, r * 0.62, r * 0.26, r * 0.34 + walk * 0.4, r * 0.09); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.62, r * 0.26, r * 0.34 - walk * 0.4, r * 0.09); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(-r * 0.21, r * 0.96 + walk * 0.4, r * 0.18, r * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.21, r * 0.96 - walk * 0.4, r * 0.18, r * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Arms holding Mic!
        ctx.strokeStyle = cfg.shirtCol; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.50, r * 0.26); ctx.lineTo(-r * 0.84, r * 0.44 + wave * 0.5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.50, r * 0.26); ctx.lineTo(r * 0.84, r * 0.18 - wave * 0.5); ctx.stroke();
        ctx.fillStyle = cfg.skinCol; ctx.strokeStyle = strokeCol; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.86, r * 0.46 + wave * 0.5, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.86, r * 0.16 - wave * 0.5, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Stage Mic in Right Hand
        ctx.save();
        ctx.translate(r * 0.86, r * 0.12 - wave * 0.5);
        ctx.rotate(-0.35);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(-r * 0.05, -r * 0.24, r * 0.10, r * 0.34);
        ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(0, -r * 0.28, r * 0.11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        // Stylish Jacket / Hoodie Torso
        ctx.fillStyle = cfg.shirtCol; ctx.strokeStyle = strokeCol; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.54, r * 0.12, r * 1.08, r * 0.58, r * 0.20); ctx.fill(); ctx.stroke();
        // Inner shirt V + Gold Chain!
        ctx.fillStyle = cfg.innerCol || '#0f172a';
        ctx.beginPath(); ctx.moveTo(-r * 0.18, r * 0.12); ctx.lineTo(r * 0.18, r * 0.12); ctx.lineTo(0, r * 0.48); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(1.6, r * 0.08);
        ctx.beginPath(); ctx.arc(0, r * 0.18, r * 0.18, 0.15, Math.PI - 0.15); ctx.stroke();
        // Badge text (J97 or M-TP)
        ctx.fillStyle = cfg.accentCol;
        ctx.font = `900 ${Math.max(8, Math.round(r * 0.26))}px 'Chakra Petch', sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(cfg.badge, 0, r * 0.52);

        // Cute Ears + Chibi Head
        ctx.fillStyle = cfg.skinCol; ctx.strokeStyle = strokeCol; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.66, -r * 0.30, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.66, -r * 0.30, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, -r * 0.66, -r * 0.90, r * 1.32, r * 1.12, r * 0.52); ctx.fill(); ctx.stroke();

        // Stylish Idol Hair!
        ctx.fillStyle = cfg.hairCol; ctx.strokeStyle = strokeCol; ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(-r * 0.72, -r * 0.38);
        ctx.quadraticCurveTo(-r * 0.76, -r * 1.06, -r * 0.10, -r * 1.04);
        ctx.quadraticCurveTo(r * 0.18, -r * 1.18, r * 0.58, -r * 0.98);
        ctx.quadraticCurveTo(r * 0.78, -r * 0.78, r * 0.72, -r * 0.36);
        ctx.lineTo(r * 0.42, -r * 0.62);
        ctx.lineTo(r * 0.14, -r * 0.46);
        ctx.lineTo(-r * 0.16, -r * 0.64);
        ctx.lineTo(-r * 0.46, -r * 0.48);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Cool Sunglasses!
        ctx.fillStyle = cfg.glassCol || '#0f172a'; ctx.strokeStyle = cfg.glassRim || '#facc15'; ctx.lineWidth = Math.max(1.4, r * 0.06);
        roundRectPath(ctx, -r * 0.52, -r * 0.48, r * 0.44, r * 0.25, r * 0.07); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, -r * 0.48, r * 0.44, r * 0.25, r * 0.07); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-r * 0.08, -r * 0.38); ctx.lineTo(r * 0.08, -r * 0.38); ctx.stroke();
        // Lens glare
        ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(-r * 0.42, -r * 0.43); ctx.lineTo(-r * 0.30, -r * 0.31); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.18, -r * 0.43); ctx.lineTo(r * 0.30, -r * 0.31); ctx.stroke();

        // Confident Smile
        ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1.5, r * 0.07);
        ctx.beginPath(); ctx.arc(0, -r * 0.14, r * 0.16, 0.15, Math.PI - 0.15); ctx.stroke();
    }

    // ============ PHOTO-SPRITE CUSTOM SKIN RENDERER ============
    function drawPhotoSpriteSkin(ctx, r, img, walk, setObj) {
        // Cute tiny Chibi legs poking under the photo sprite so it walks like Brotato!
        ctx.fillStyle = setObj.pantsCol || '#0f172a';
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        ctx.beginPath(); ctx.ellipse(-r * 0.30, r * 0.90 + walk * 0.5, r * 0.20, r * 0.12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(r * 0.30, r * 0.90 - walk * 0.5, r * 0.20, r * 0.12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Draw crisp sprite image (fits nicely in [-r*1.05, r*1.05])
        const sz = r * 2.15;
        ctx.drawImage(img, -sz / 2, -sz / 2 - r * 0.10, sz, sz);
    }

    // ============ STANDARD / AI CUSTOMIZABLE CHIBI RENDERER ============
    function drawStandardChibi(ctx, r, walk, wave, cfg) {
        const lw = Math.max(1.5, r * 0.08);
        const acc = cfg.accessories || [];

        // Back Accessories: Cape / Wings / Tail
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

        // Legs + Shoes
        ctx.fillStyle = cfg.pantsCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.36, r * 0.62, r * 0.28, r * 0.34 + walk * 0.45, r * 0.10); ctx.fill(); ctx.stroke();
        roundRectPath(ctx, r * 0.08, r * 0.62, r * 0.28, r * 0.34 - walk * 0.45, r * 0.10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.ellipse(-r * 0.22, r * 0.96 + walk * 0.45, r * 0.18, r * 0.09, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(r * 0.22, r * 0.96 - walk * 0.45, r * 0.18, r * 0.09, 0, 0, Math.PI * 2); ctx.fill();

        // Arms + Cute Round Hands
        ctx.strokeStyle = cfg.shirtCol; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-r * 0.48, r * 0.26); ctx.lineTo(-r * 0.82, r * 0.46 + wave * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.48, r * 0.26); ctx.lineTo(r * 0.82, r * 0.46 - wave * 0.6); ctx.stroke();
        ctx.fillStyle = cfg.skinCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.86, r * 0.48 + wave * 0.6, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.86, r * 0.48 - wave * 0.6, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Torso (Shirt + Accent + Badge)
        ctx.fillStyle = cfg.shirtCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        roundRectPath(ctx, -r * 0.54, r * 0.12, r * 1.08, r * 0.58, r * 0.22); ctx.fill(); ctx.stroke();
        ctx.fillStyle = cfg.accentCol;
        ctx.fillRect(-r * 0.50, r * 0.52, r * 1.00, r * 0.10);
        if (cfg.badge) {
            ctx.fillStyle = '#ffffff';
            ctx.font = `900 ${Math.max(8, Math.round(r * 0.30))}px 'Chakra Petch', sans-serif`;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(cfg.badge, 0, r * 0.35);
        }

        // Cute Ears
        ctx.fillStyle = cfg.skinCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(-r * 0.68, -r * 0.30, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(r * 0.68, -r * 0.30, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = cfg.cheek; ctx.globalAlpha = 0.4;
        ctx.beginPath(); ctx.arc(-r * 0.68, -r * 0.30, r * 0.08, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(r * 0.68, -r * 0.30, r * 0.08, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;

        // Chibi Squircle Head
        ctx.fillStyle = cfg.skinCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.8, r * 0.09);
        roundRectPath(ctx, -r * 0.68, -r * 0.90, r * 1.36, r * 1.12, r * 0.54); ctx.fill(); ctx.stroke();

        // Sparkling Eyes + Rosy Cheeks + Smile
        [-r * 0.26, r * 0.26].forEach(ex => {
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.ellipse(ex, -r * 0.38, r * 0.11, r * 0.14, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(ex - r * 0.03, -r * 0.43, r * 0.045, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = cfg.cheek; ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.ellipse(-r * 0.44, -r * 0.20, r * 0.12, r * 0.07, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(r * 0.44, -r * 0.20, r * 0.12, r * 0.07, 0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1.4, r * 0.07);
        ctx.beginPath(); ctx.arc(0, -r * 0.20, r * 0.14, 0.2, Math.PI - 0.2); ctx.stroke();

        // Hair / Hat
        drawHairHat(ctx, r, cfg.hair, cfg.hairCol || '#1e1b4b', cfg.accentCol);

        // Front Accessories
        if (acc.includes('glasses') || cfg.setId === 'cyber') {
            ctx.fillStyle = cfg.setId === 'cyber' ? 'rgba(0,242,255,0.65)' : '#0f172a';
            ctx.strokeStyle = cfg.setId === 'cyber' ? '#00f2ff' : '#facc15';
            ctx.lineWidth = Math.max(1.4, r * 0.06);
            roundRectPath(ctx, -r * 0.54, -r * 0.49, r * 1.08, r * 0.24, r * 0.08); ctx.fill(); ctx.stroke();
        }
        if (acc.includes('horns')) {
            ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = lw;
            [-1, 1].forEach(dir => {
                ctx.beginPath();
                ctx.moveTo(dir * r * 0.34, -r * 0.84);
                ctx.lineTo(dir * r * 0.62, -r * 1.32);
                ctx.lineTo(dir * r * 0.56, -r * 0.76);
                ctx.closePath(); ctx.fill(); ctx.stroke();
            });
        }
        if (acc.includes('headphones')) {
            ctx.strokeStyle = '#00f2ff'; ctx.lineWidth = r * 0.12;
            ctx.beginPath(); ctx.arc(0, -r * 0.42, r * 0.76, Math.PI * 1.05, -0.05); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            roundRectPath(ctx, -r * 0.84, -r * 0.46, r * 0.18, r * 0.34, r * 0.08); ctx.fill();
            roundRectPath(ctx, r * 0.66, -r * 0.46, r * 0.18, r * 0.34, r * 0.08); ctx.fill();
        }
        if (cfg.setId === 'astro') {
            // Glass Space Helmet dome!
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
        } else if (hair === 'idol') {
            ctx.fillStyle = hairCol;
            ctx.beginPath();
            ctx.moveTo(-r * 0.72, -r * 0.42);
            ctx.quadraticCurveTo(-r * 0.70, -r * 1.08, 0, -r * 1.05);
            ctx.quadraticCurveTo(r * 0.72, -r * 1.08, r * 0.72, -r * 0.42);
            ctx.lineTo(r * 0.30, -r * 0.64); ctx.lineTo(-r * 0.18, -r * 0.50); ctx.lineTo(-r * 0.46, -r * 0.64);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (hair === 'cap') {
            ctx.fillStyle = accentCol || '#ef4444';
            ctx.beginPath(); ctx.arc(0, -r * 0.72, r * 0.68, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            roundRectPath(ctx, -r * 0.20, -r * 0.80, r * 1.02, r * 0.16, r * 0.07); ctx.fill();
        } else if (hair === 'crown') {
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.moveTo(-r * 0.44, -r * 0.84); ctx.lineTo(-r * 0.52, -r * 1.32); ctx.lineTo(-r * 0.16, -r * 1.04);
            ctx.lineTo(0, -r * 1.40); ctx.lineTo(r * 0.16, -r * 1.04); ctx.lineTo(r * 0.52, -r * 1.32);
            ctx.lineTo(r * 0.44, -r * 0.84); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (hair === 'beanie') {
            ctx.fillStyle = accentCol || '#7c3aed';
            ctx.beginPath(); ctx.arc(0, -r * 0.74, r * 0.68, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#1e293b'; roundRectPath(ctx, -r * 0.70, -r * 0.84, r * 1.40, r * 0.18, r * 0.08); ctx.fill();
        } else if (hair === 'cat_ears') {
            ctx.fillStyle = hairCol;
            [[-1, -0.2], [1, 0.2]].forEach(([dir]) => {
                ctx.beginPath();
                ctx.moveTo(dir * r * 0.22, -r * 0.84); ctx.lineTo(dir * r * 0.56, -r * 1.32); ctx.lineTo(dir * r * 0.64, -r * 0.74);
                ctx.closePath(); ctx.fill(); ctx.stroke();
            });
        } else if (hair === 'halo') {
            ctx.strokeStyle = '#fde047'; ctx.lineWidth = Math.max(2.5, r * 0.12);
            ctx.beginPath(); ctx.ellipse(0, -r * 1.12, r * 0.50, r * 0.14, 0, 0, Math.PI * 2); ctx.stroke();
        } else if (hair === 'headband') {
            ctx.fillStyle = '#ef4444';
            roundRectPath(ctx, -r * 0.70, -r * 0.72, r * 1.40, r * 0.18, r * 0.06); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#cbd5e1'; roundRectPath(ctx, -r * 0.24, -r * 0.70, r * 0.48, r * 0.14, r * 0.04); ctx.fill();
        } else if (hair === 'grad' || hair === 'wizard') {
            ctx.fillStyle = hair === 'wizard' ? '#581c87' : '#0f172a';
            if (hair === 'wizard') {
                ctx.beginPath(); ctx.moveTo(-r * 0.86, -r * 0.76); ctx.lineTo(0, -r * 1.62); ctx.lineTo(r * 0.86, -r * 0.76); ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#facc15'; ctx.fillRect(-r * 0.46, -r * 0.90, r * 0.92, r * 0.12);
            } else {
                ctx.beginPath(); ctx.moveTo(0, -r * 1.24); ctx.lineTo(r * 0.78, -r * 0.96); ctx.lineTo(0, -r * 0.72); ctx.lineTo(-r * 0.78, -r * 0.96); ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(r * 0.65, -r * 0.96); ctx.lineTo(r * 0.72, -r * 0.56); ctx.stroke();
            }
        }
    }

    // ============ CHARACTER ENHANCEMENT +1 -> +10 VISUAL EVOLUTION (60FPS, 0 shadowBlur) ============
    function drawMiniCrown(ctx, y, r, primary, gemCol, mythic, t) {
        const cw = r * (mythic ? 0.56 : 0.44);
        const ch = r * (mythic ? 0.36 : 0.28);
        const bob = Math.sin(t * 5) * r * 0.04;
        ctx.save();
        ctx.translate(0, y + bob);
        if (mythic) {
            ctx.fillStyle = primary; ctx.globalAlpha = 0.28 + Math.sin(t * 7) * 0.1;
            ctx.beginPath(); ctx.ellipse(0, -ch * 0.35, cw * 1.45, ch * 1.15, 0, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 1;
        }
        ctx.fillStyle = primary;
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = Math.max(1.2, r * 0.06);
        ctx.beginPath();
        ctx.moveTo(-cw, 0);
        ctx.lineTo(-cw * 1.12, -ch * 0.85);
        ctx.lineTo(-cw * 0.48, -ch * 0.42);
        ctx.lineTo(0, -ch * 1.18);
        ctx.lineTo(cw * 0.48, -ch * 0.42);
        ctx.lineTo(cw * 1.12, -ch * 0.85);
        ctx.lineTo(cw, 0);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Crown gem
        ctx.fillStyle = gemCol;
        ctx.beginPath(); ctx.arc(0, -ch * 0.35, Math.max(1.8, r * 0.095), 0, Math.PI * 2); ctx.fill();
        if (mythic) {
            // Floating diamond star above crown
            const fy = -ch * 1.55 + Math.sin(t * 8) * r * 0.05;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.moveTo(0, fy - r * 0.14); ctx.lineTo(r * 0.09, fy);
            ctx.lineTo(0, fy + r * 0.14); ctx.lineTo(-r * 0.09, fy);
            ctx.closePath(); ctx.fill();
        }
        ctx.restore();
    }

    function drawEnhancementBack(ctx, r, setId, lv, t, accentCol) {
        if (!lv || lv < 2) return;
        const id = setId || 'none';
        const pulse = 1 + Math.sin(t * 5.2) * 0.06;
        ctx.save();

        if (id === 'goku') {
            // Rising Saiyan Ki Flames (Orange -> SSJ Gold -> SSB Cyan -> Ultra Instinct Galaxy!)
            const kiCol = lv >= 10 ? '#e2e8f0' : lv >= 8 ? '#00d2ff' : lv >= 6 ? '#ffe500' : '#fb923c';
            ctx.fillStyle = kiCol; ctx.globalAlpha = lv >= 6 ? 0.32 : 0.20;
            const flames = lv >= 8 ? 8 : 5;
            for (let i = 0; i < flames; i++) {
                const a = (i / flames) * Math.PI * 2 + t * 2.5;
                const fl = r * (1.28 + Math.sin(t * 14 + i * 2) * 0.18);
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5);
                ctx.lineTo(Math.cos(a - 0.25) * fl * 0.85, Math.sin(a - 0.25) * fl * 0.85 - r * 0.2);
                ctx.lineTo(Math.cos(a) * fl * 1.18, Math.sin(a) * fl * 1.18 - r * 0.35);
                ctx.lineTo(Math.cos(a + 0.25) * fl * 0.85, Math.sin(a + 0.25) * fl * 0.85 - r * 0.2);
                ctx.closePath(); ctx.fill();
            }
            ctx.globalAlpha = 1;
            if (lv >= 4 && lv < 10) {
                // Flying Nimbus Cloud (Cân Đẩu Vân) under feet!
                ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#ca8a04'; ctx.lineWidth = Math.max(1.2, r * 0.055);
                const bob = Math.sin(t * 5) * r * 0.06;
                ctx.beginPath();
                ctx.arc(-r * 0.55, r * 0.95 + bob, r * 0.28, 0, Math.PI * 2);
                ctx.arc(0, r * 0.90 + bob, r * 0.36, 0, Math.PI * 2);
                ctx.arc(r * 0.55, r * 0.95 + bob, r * 0.28, 0, Math.PI * 2);
                ctx.fill(); ctx.stroke();
            }
            if (lv >= 10) {
                // Ultra Instinct Silver-Violet Galaxy Spiral Aura!
                ctx.save(); ctx.rotate(t * 2.2);
                ctx.strokeStyle = '#c084fc'; ctx.globalAlpha = 0.6; ctx.lineWidth = Math.max(1.8, r * 0.08);
                ctx.setLineDash([r * 0.38, r * 0.18]);
                ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.62, 0, Math.PI * 2); ctx.stroke();
                ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.4, r * 0.06);
                ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.44, 0, Math.PI * 2); ctx.stroke();
                ctx.setLineDash([]); ctx.restore();
            }
        } else if (id === 'conan') {
            // Detective Radar Scan Ring
            ctx.strokeStyle = '#00f2ff'; ctx.globalAlpha = 0.42; ctx.lineWidth = Math.max(1.5, r * 0.07);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.32 * pulse, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
            if (lv >= 4) {
                // Solar-Powered Turbo Skateboard under feet!
                ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.06);
                roundRectPath(ctx, -r * 0.84, r * 0.88, r * 1.68, r * 0.20, r * 0.10); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#00f2ff';
                ctx.beginPath(); ctx.arc(-r * 0.98, r * 0.98, r * 0.14 + Math.sin(t * 20) * r * 0.05, 0, Math.PI * 2); ctx.fill();
            }
            if (lv >= 8) {
                // Rotating 12-Hour Detective Clock Face behind Conan!
                ctx.save(); ctx.rotate(t * 1.1);
                ctx.strokeStyle = '#38bdf8'; ctx.globalAlpha = 0.55; ctx.lineWidth = Math.max(1.5, r * 0.065);
                ctx.beginPath(); ctx.arc(0, -r * 0.12, r * 1.52, 0, Math.PI * 2); ctx.stroke();
                for (let k = 0; k < 12; k++) {
                    const a = k * Math.PI / 6;
                    ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 1.36, -r * 0.12 + Math.sin(a) * r * 1.36);
                    ctx.lineTo(Math.cos(a) * r * 1.52, -r * 0.12 + Math.sin(a) * r * 1.52); ctx.stroke();
                }
                ctx.restore();
            }
            if (lv >= 10) {
                // Flowing White Phantom Detective Cape!
                const sway = Math.sin(t * 6) * r * 0.14;
                ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = Math.max(1.4, r * 0.06);
                ctx.beginPath(); ctx.moveTo(-r * 0.55, 0); ctx.lineTo(r * 0.55, 0);
                ctx.lineTo(r * 0.96 + sway, r * 1.05); ctx.lineTo(-r * 0.96 + sway, r * 1.05); ctx.closePath(); ctx.fill(); ctx.stroke();
            }
        } else if (id === 'shin') {
            // Playful Crayon Dashed Aura
            ctx.strokeStyle = lv >= 8 ? '#f43f5e' : '#facc15'; ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1.6, r * 0.075);
            ctx.setLineDash([r * 0.22, r * 0.14]);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.32 * pulse, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]); ctx.globalAlpha = 1;
            if (lv >= 6) {
                // Action Kamen Red/Gold Hero Cape!
                const sway = Math.sin(t * 7) * r * 0.16;
                ctx.fillStyle = lv >= 10 ? '#facc15' : '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.06);
                ctx.beginPath(); ctx.moveTo(-r * 0.52, r * 0.08); ctx.lineTo(r * 0.52, r * 0.08);
                ctx.lineTo(r * 0.92 + sway, r * 0.96); ctx.lineTo(-r * 0.92 + sway, r * 0.96); ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            if (lv >= 8) {
                // 4-Color Rainbow Action Vortex Ring!
                const cols = ['#ef4444', '#facc15', '#22c55e', '#38bdf8'];
                ctx.save(); ctx.rotate(t * 2.4);
                cols.forEach((c, idx) => {
                    ctx.strokeStyle = c; ctx.lineWidth = Math.max(1.8, r * 0.08);
                    ctx.beginPath(); ctx.arc(0, -r * 0.05, r * 1.52, idx * Math.PI / 2, idx * Math.PI / 2 + 1.25); ctx.stroke();
                });
                ctx.restore();
            }
        } else if (id === 'luffy') {
            // Gear 2 Pink Steam (+2+) -> Gear 5 White Clouds (+10)
            ctx.fillStyle = lv >= 10 ? 'rgba(255,255,255,0.42)' : 'rgba(244,114,182,0.28)';
            for (let i = 0; i < 6; i++) {
                const a = t * 2 + i * 1.05;
                ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.12, -r * 0.1 + Math.sin(a) * r * 0.9, r * 0.22, 0, Math.PI * 2); ctx.fill();
            }
            if (lv >= 6 && lv < 10) {
                // Gear 4 Haki Smoke Ring around shoulders!
                ctx.strokeStyle = '#ef4444'; ctx.globalAlpha = 0.65; ctx.lineWidth = Math.max(2, r * 0.09);
                ctx.setLineDash([r * 0.26, r * 0.14]);
                ctx.beginPath(); ctx.arc(0, -r * 0.05, r * 1.36, 0, Math.PI * 2); ctx.stroke();
                ctx.setLineDash([]); ctx.globalAlpha = 1;
            }
            if (lv >= 8 && lv < 10) {
                // Pirate Captain Red Coat on Shoulders!
                const sway = Math.sin(t * 5.5) * r * 0.15;
                ctx.fillStyle = '#991b1b'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(1.4, r * 0.06);
                ctx.beginPath(); ctx.moveTo(-r * 0.62, 0); ctx.lineTo(r * 0.62, 0);
                ctx.lineTo(r * 1.02 + sway, r * 1.04); ctx.lineTo(-r * 1.02 + sway, r * 1.04); ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            if (lv >= 10) {
                // Gear 5 Full Moon + White Hagoromo Divine Cloud Scarf!
                ctx.fillStyle = 'rgba(254,249,195,0.34)';
                ctx.beginPath(); ctx.arc(0, -r * 0.25, r * 1.62, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2.4, r * 0.14);
                ctx.beginPath(); ctx.arc(0, -r * 0.05, r * 1.22, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke();
            }
        } else if (id === 'gojo') {
            // Infinity Barrier Blue Ring
            ctx.strokeStyle = '#38bdf8'; ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1.6, r * 0.075);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.32 * pulse, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
            if (lv >= 8 && lv < 10) {
                // Hollow Purple Vortex Sphere behind Gojo!
                ctx.fillStyle = 'rgba(168,85,247,0.36)';
                ctx.beginPath(); ctx.arc(0, -r * 0.15, r * 1.48 * pulse, 0, Math.PI * 2); ctx.fill();
            }
            if (lv >= 10) {
                // Domain Expansion: Infinite Void Black-Hole Eclipse!
                ctx.fillStyle = '#020617'; ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = Math.max(2.2, r * 0.10);
                ctx.beginPath(); ctx.arc(0, -r * 0.15, r * 1.62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.strokeStyle = '#c084fc'; ctx.lineWidth = Math.max(1.5, r * 0.065);
                ctx.save(); ctx.rotate(-t * 2.6); ctx.setLineDash([r * 0.4, r * 0.2]);
                ctx.beginPath(); ctx.arc(0, -r * 0.15, r * 1.76, 0, Math.PI * 2); ctx.stroke();
                ctx.setLineDash([]); ctx.restore();
            }
        } else if (id === 'ironman') {
            // J.A.R.V.I.S HUD Ring
            ctx.save(); ctx.rotate(t * 1.5);
            ctx.strokeStyle = '#00f2ff'; ctx.globalAlpha = 0.48; ctx.lineWidth = Math.max(1.5, r * 0.065);
            ctx.setLineDash([r * 0.3, r * 0.18]);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.38, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]); ctx.restore();
            if (lv >= 4) {
                // Repulsor Thruster Flames under boots!
                const fl = r * (0.28 + Math.sin(t * 24) * 0.08);
                ctx.fillStyle = '#00f2ff';
                ctx.beginPath(); ctx.ellipse(-r * 0.26, r * 1.05, r * 0.12, fl, 0, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.ellipse(r * 0.26, r * 1.05, r * 0.12, fl, 0, 0, Math.PI * 2); ctx.fill();
            }
            if (lv >= 6) {
                // Mark-50 Back Nano-Cannons!
                for (let side of [-1, 1]) {
                    ctx.save(); ctx.translate(side * r * 0.46, -r * 0.10); ctx.rotate(side * 0.42);
                    ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(1.2, r * 0.055);
                    roundRectPath(ctx, -r * 0.14, -r * 1.05, r * 0.28, r * 0.92, r * 0.08); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = '#00f2ff'; ctx.beginPath(); ctx.arc(0, -r * 1.05, r * 0.12, 0, Math.PI * 2); ctx.fill();
                    ctx.restore();
                }
            }
            if (lv >= 8) {
                // Hexagonal Energy Shield Ring!
                ctx.save(); ctx.rotate(-t * 1.2);
                ctx.strokeStyle = '#00f2ff'; ctx.globalAlpha = 0.52; ctx.lineWidth = Math.max(1.6, r * 0.07);
                ctx.beginPath();
                for (let i = 0; i < 6; i++) {
                    const a = i * Math.PI / 3;
                    if (i === 0) ctx.moveTo(Math.cos(a) * r * 1.56, Math.sin(a) * r * 1.56);
                    else ctx.lineTo(Math.cos(a) * r * 1.56, Math.sin(a) * r * 1.56);
                }
                ctx.closePath(); ctx.stroke(); ctx.restore();
            }
        } else if (id === 'doremon') {
            // 4D Future Ring + Pink Anywhere Door (+6) + Time Machine Portal (+8/+10)
            ctx.strokeStyle = '#00f2ff'; ctx.globalAlpha = 0.42; ctx.lineWidth = Math.max(1.5, r * 0.07);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.3 * pulse, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
            if (lv >= 6) {
                // Pink Anywhere Door (Cánh Cửa Thần Kỳ) behind Doremon!
                ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#831843'; ctx.lineWidth = Math.max(1.4, r * 0.06);
                roundRectPath(ctx, -r * 0.88, -r * 1.15, r * 1.76, r * 2.15, r * 0.12); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#38bdf8';
                roundRectPath(ctx, -r * 0.72, -r * 0.98, r * 1.44, r * 1.82, r * 0.08); ctx.fill();
                ctx.fillStyle = '#ffe500'; ctx.beginPath(); ctx.arc(r * 0.56, 0, r * 0.09, 0, Math.PI * 2); ctx.fill();
            }
            if (lv >= 8) {
                ctx.save(); ctx.rotate(-t * 2.2);
                ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#38bdf8'; ctx.lineWidth = Math.max(1.8, r * 0.08);
                ctx.setLineDash([r * 0.30, r * 0.15]);
                ctx.beginPath(); ctx.arc(0, -r * 0.05, r * 1.62, 0, Math.PI * 2); ctx.stroke();
                ctx.setLineDash([]); ctx.restore();
            }
        } else if (id === 'ninja') {
            ctx.fillStyle = 'rgba(139,92,246,0.22)';
            ctx.beginPath(); ctx.arc(0, 0, r * 1.35 * pulse, 0, Math.PI * 2); ctx.fill();
            if (lv >= 6) {
                for (let side of [-1, 1]) {
                    ctx.save(); ctx.rotate(side * 0.68);
                    ctx.fillStyle = lv >= 10 ? '#ff2d78' : '#e2e8f0'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(1.1, r * 0.05);
                    ctx.fillRect(-r * 0.09, -r * 1.55, r * 0.18, r * 2.55); ctx.strokeRect(-r * 0.09, -r * 1.55, r * 0.18, r * 2.55);
                    ctx.fillStyle = '#ef4444'; ctx.fillRect(-r * 0.22, -r * 1.15, r * 0.44, r * 0.11);
                    ctx.restore();
                }
            }
            if (lv >= 8) {
                ctx.save(); ctx.rotate(t * 1.8);
                ctx.strokeStyle = '#c084fc'; ctx.globalAlpha = 0.55; ctx.lineWidth = Math.max(1.5, r * 0.07);
                ctx.beginPath(); ctx.arc(0, 0, r * 1.5, 0, Math.PI * 2); ctx.stroke();
                ctx.restore();
            }
            if (lv >= 10) {
                // 6 Truth-Seeking Orbs (Cầu Đạo Ngọc) in an arc behind Ninja!
                for (let k = 0; k < 6; k++) {
                    const a = Math.PI * 0.92 + (k / 5) * Math.PI * 1.16;
                    ctx.fillStyle = '#020617'; ctx.strokeStyle = '#c084fc'; ctx.lineWidth = Math.max(1.4, r * 0.06);
                    ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.48, -r * 0.1 + Math.sin(a) * r * 1.48, r * 0.17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                }
            }
        } else if (id === 'tungtung') {
            ctx.strokeStyle = '#f59e0b'; ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1.6, r * 0.075);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.32 * pulse, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
            if (lv >= 6) {
                // Crossed Giant Wooden Baseball Bats on back!
                for (let side of [-1, 1]) {
                    ctx.save(); ctx.rotate(side * 0.62);
                    ctx.fillStyle = lv >= 10 ? '#facc15' : '#b45309'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = Math.max(1.2, r * 0.055);
                    roundRectPath(ctx, -r * 0.12, -r * 1.52, r * 0.24, r * 2.45, r * 0.10); ctx.fill(); ctx.stroke();
                    ctx.restore();
                }
            }
            if (lv >= 8) {
                ctx.save(); ctx.rotate(-t * 2);
                ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.8, r * 0.08);
                ctx.setLineDash([r * 0.3, r * 0.15]);
                ctx.beginPath(); ctx.arc(0, 0, r * 1.56, 0, Math.PI * 2); ctx.stroke();
                ctx.setLineDash([]); ctx.restore();
            }
        } else if (id === 'j97' || id === 'sontung') {
            const col = id === 'j97' ? '#ffe500' : '#ff2d78';
            ctx.strokeStyle = col; ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1.6, r * 0.08);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.32 * pulse, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
            if (lv >= 6) {
                // Animated Concert Equalizer Bars behind Idol!
                for (let b = -3; b <= 3; b++) {
                    const bh = r * (0.45 + Math.abs(Math.sin(t * 8 + b * 1.1)) * 0.8);
                    ctx.fillStyle = id === 'j97' ? 'rgba(255,229,0,0.48)' : 'rgba(255,45,120,0.48)';
                    ctx.fillRect(b * r * 0.24 - r * 0.08, r * 0.45 - bh, r * 0.16, bh);
                }
            }
            if (lv >= 8) {
                ctx.save(); ctx.rotate(t * 1.4);
                ctx.strokeStyle = lv >= 10 ? '#ffe500' : col; ctx.lineWidth = Math.max(1.7, r * 0.07);
                ctx.beginPath();
                for (let i = 0; i < 10; i++) {
                    const a = i * Math.PI / 5;
                    const rr = (i % 2 === 0 ? 1.58 : 1.24) * r;
                    if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
                    else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
                }
                ctx.closePath(); ctx.stroke(); ctx.restore();
            }
        } else if (id === 'minion' || id === 'astro') {
            const col = id === 'astro' ? '#60a5fa' : '#fde047';
            ctx.strokeStyle = col; ctx.globalAlpha = 0.42; ctx.lineWidth = Math.max(1.5, r * 0.075);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.32 * pulse, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
            if (lv >= 6) {
                // Twin Rocket Jetpack with Exhaust Flames!
                ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.055);
                roundRectPath(ctx, -r * 0.80, -r * 0.25, r * 0.34, r * 0.85, r * 0.12); ctx.fill(); ctx.stroke();
                roundRectPath(ctx, r * 0.46, -r * 0.25, r * 0.34, r * 0.85, r * 0.12); ctx.fill(); ctx.stroke();
                ctx.fillStyle = id === 'astro' ? '#00f2ff' : '#f97316';
                ctx.beginPath(); ctx.arc(-r * 0.63, r * 0.74 + Math.sin(t * 22) * r * 0.08, r * 0.16, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(r * 0.63, r * 0.74 + Math.cos(t * 22) * r * 0.08, r * 0.16, 0, Math.PI * 2); ctx.fill();
            }
            if (lv >= 8) {
                ctx.save(); ctx.rotate(-t * 1.8);
                ctx.strokeStyle = lv >= 10 ? '#ffe500' : col; ctx.lineWidth = Math.max(1.6, r * 0.07);
                ctx.setLineDash([r * 0.32, r * 0.16]);
                ctx.beginPath(); ctx.arc(0, 0, r * 1.56, 0, Math.PI * 2); ctx.stroke();
                ctx.setLineDash([]); ctx.restore();
            }
        } else if (id === 'pika') {
            ctx.strokeStyle = '#facc15'; ctx.globalAlpha = 0.48; ctx.lineWidth = Math.max(1.6, r * 0.08);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.28 * pulse, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
            if (lv >= 8) {
                // Electric Zigzag Thunder Ring!
                ctx.strokeStyle = lv >= 10 ? '#ffe500' : '#00f2ff'; ctx.globalAlpha = 0.65; ctx.lineWidth = Math.max(1.6, r * 0.07);
                ctx.beginPath();
                for (let i = 0; i <= 16; i++) {
                    const a = (i / 16) * Math.PI * 2 + t * 2.8;
                    const rr = r * (i % 2 === 0 ? 1.58 : 1.32);
                    if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
                    else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
                }
                ctx.stroke();
            }
        } else {
            // Cyber, Mage & Custom/AI Skins: Geometric Energy Matrix!
            const col = accentCol || '#00f2ff';
            ctx.strokeStyle = col; ctx.globalAlpha = lv >= 8 ? 0.58 : 0.36; ctx.lineWidth = Math.max(1.5, r * 0.075);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.32 * pulse, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
            if (lv >= 6) {
                ctx.save(); ctx.rotate(t * 1.2);
                ctx.strokeStyle = col; ctx.globalAlpha = 0.65; ctx.lineWidth = Math.max(1.4, r * 0.06);
                ctx.strokeRect(-r * 1.05, -r * 1.05, r * 2.1, r * 2.1);
                ctx.rotate(Math.PI / 4);
                ctx.strokeRect(-r * 1.05, -r * 1.05, r * 2.1, r * 2.1);
                ctx.restore();
            }
            if (lv >= 8) {
                ctx.save(); ctx.rotate(-t * 2);
                ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.6, r * 0.07);
                ctx.setLineDash([r * 0.34, r * 0.16]);
                ctx.beginPath(); ctx.arc(0, 0, r * 1.58, 0, Math.PI * 2); ctx.stroke();
                ctx.setLineDash([]); ctx.restore();
            }
        }
        ctx.restore();
    }

    function drawEnhancementFront(ctx, r, setId, lv, t, accentCol) {
        if (!lv || lv < 4) return;
        const id = setId || 'none';
        ctx.save();

        // 1) Unique Orbiting Props per Character!
        if (id === 'goku') {
            const balls = lv >= 8 ? 7 : 3;
            for (let i = 0; i < balls; i++) {
                const a = t * 2.4 + (i * Math.PI * 2 / balls);
                const ox = Math.cos(a) * r * 1.44, oy = Math.sin(a) * r * 0.72;
                ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = Math.max(1, r * 0.04);
                ctx.beginPath(); ctx.arc(ox, oy, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(ox, oy, r * 0.045, 0, Math.PI * 2); ctx.fill();
            }
        } else if (id === 'gojo') {
            // Orbiting Blue (Lam) & Red (Hách) Cursed Technique Orbs!
            const a = t * 3.0;
            const bx = Math.cos(a) * r * 1.38, by = Math.sin(a) * r * 0.68;
            ctx.fillStyle = '#00f2ff'; ctx.beginPath(); ctx.arc(bx, by, r * 0.17, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(-bx, -by, r * 0.17, 0, Math.PI * 2); ctx.fill();
        } else if (id === 'ironman' && lv >= 10) {
            // 6 Infinity Stones orbiting Mark-85!
            const stones = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'];
            stones.forEach((sc, i) => {
                const a = t * 2.8 + i * Math.PI / 3;
                ctx.fillStyle = sc; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1, r * 0.04);
                ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.48, Math.sin(a) * r * 0.74, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            });
        } else if (id === 'shin') {
            // Floating Cute Shiro (Chó Bạch Tuyết) companion!
            const sx = r * 1.28, sy = -r * 0.32 + Math.sin(t * 5) * r * 0.12;
            ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.05);
            ctx.beginPath(); ctx.arc(sx, sy, r * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(sx - r * 0.07, sy - r * 0.03, r * 0.035, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(sx + r * 0.07, sy - r * 0.03, r * 0.035, 0, Math.PI * 2); ctx.fill();
        } else if (id === 'ninja') {
            // Spinning Shurikens!
            const cnt = lv >= 10 ? 6 : 3;
            for (let i = 0; i < cnt; i++) {
                const a = t * 3.0 + (i * Math.PI * 2 / cnt);
                const ox = Math.cos(a) * r * 1.42, oy = Math.sin(a) * r * 0.68;
                ctx.save(); ctx.translate(ox, oy); ctx.rotate(t * 10 + i);
                ctx.fillStyle = lv >= 10 ? '#ff2d78' : '#e2e8f0'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(1, r * 0.04);
                ctx.beginPath();
                for (let k = 0; k < 8; k++) {
                    const sa = k * Math.PI / 4, sr = k % 2 === 0 ? r * 0.16 : r * 0.055;
                    if (k === 0) ctx.moveTo(Math.cos(sa) * sr, Math.sin(sa) * sr);
                    else ctx.lineTo(Math.cos(sa) * sr, Math.sin(sa) * sr);
                }
                ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
            }
        } else if (id === 'pika') {
            // Orbiting Electric Lightning Sparks!
            const cnt = lv >= 10 ? 5 : 3;
            for (let i = 0; i < cnt; i++) {
                const a = t * 4.2 + (i * Math.PI * 2 / cnt);
                const ox = Math.cos(a) * r * 1.38, oy = Math.sin(a) * r * 0.68;
                ctx.strokeStyle = i % 2 === 0 ? '#ffe500' : '#00f2ff'; ctx.lineWidth = Math.max(1.4, r * 0.065);
                ctx.beginPath();
                ctx.moveTo(ox - r * 0.08, oy - r * 0.12); ctx.lineTo(ox + r * 0.05, oy);
                ctx.lineTo(ox - r * 0.04, oy + r * 0.04); ctx.lineTo(ox + r * 0.09, oy + r * 0.14);
                ctx.stroke();
            }
        } else if (id === 'astro') {
            // Orbiting Mini Ringed Saturn Planets!
            for (let i = 0; i < 3; i++) {
                const a = t * 2.2 + i * 2.094;
                const ox = Math.cos(a) * r * 1.44, oy = Math.sin(a) * r * 0.68;
                ctx.fillStyle = i === 0 ? '#38bdf8' : i === 1 ? '#f59e0b' : '#c084fc';
                ctx.beginPath(); ctx.arc(ox, oy, r * 0.13, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = '#fde68a'; ctx.lineWidth = Math.max(1, r * 0.04);
                ctx.beginPath(); ctx.ellipse(ox, oy, r * 0.24, r * 0.07, -0.3, 0, Math.PI * 2); ctx.stroke();
            }
        } else {
            // Signature Orbs / Fireflies / Shooting Stars
            const orbCount = lv >= 10 ? 6 : (lv >= 7 ? 4 : 3);
            for (let i = 0; i < orbCount; i++) {
                const a = t * 2.6 + (i * Math.PI * 2 / orbCount);
                const ox = Math.cos(a) * r * 1.38, oy = Math.sin(a) * r * 0.68;
                ctx.fillStyle = i % 2 === 0 ? (accentCol || '#00f2ff') : '#ffe500';
                ctx.beginPath(); ctx.arc(ox, oy, r * 0.11, 0, Math.PI * 2); ctx.fill();
            }
        }

        // 2) Bespoke Signature Headpiece (ZERO generic copy-paste crown!)
        if (id === 'doremon' && lv >= 4) {
            // Spinning Bamboo Copter (Chong Chóng Tre) on Doremon's head!
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.05);
            ctx.fillRect(-r * 0.05, -r * 1.34, r * 0.10, r * 0.26);
            const spinW = Math.max(r * 0.14, Math.abs(Math.cos(t * 28)) * r * 0.72);
            ctx.beginPath(); ctx.ellipse(0, -r * 1.36, spinW, r * 0.08, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else if (id === 'pika' && lv >= 6) {
            if (lv >= 8) {
                // 3 Gigantamax Red Storm Clouds above Pikachu!
                ctx.fillStyle = 'rgba(239,68,68,0.88)';
                for (let k = -1; k <= 1; k++) {
                    ctx.beginPath(); ctx.ellipse(k * r * 0.42, -r * 1.34 + Math.sin(t * 6 + k) * r * 0.05, r * 0.26, r * 0.12, 0, 0, Math.PI * 2); ctx.fill();
                }
            } else {
                // Ash's Iconic Red-White Cap!
                ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.3, r * 0.06);
                ctx.beginPath(); ctx.arc(0, -r * 0.92, r * 0.42, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#ffffff'; ctx.fillRect(-r * 0.20, -r * 1.10, r * 0.40, r * 0.14);
            }
        } else if (id === 'minion' && lv >= 8) {
            // Flashing Red "BEE-DO" Siren Light on Head!
            ctx.fillStyle = Math.sin(t * 16) > 0 ? '#ef4444' : '#fca5a5';
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.2, r * 0.055);
            roundRectPath(ctx, -r * 0.18, -r * 1.36, r * 0.36, r * 0.28, r * 0.10); ctx.fill(); ctx.stroke();
        } else if (id === 'mage' && lv >= 10) {
            // Floating Golden Infinity Symbol ∞ above Mage!
            ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(2, r * 0.09);
            ctx.beginPath(); ctx.arc(-r * 0.18, -r * 1.36, r * 0.14, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.arc(r * 0.18, -r * 1.36, r * 0.14, 0, Math.PI * 2); ctx.stroke();
        } else if (id === 'conan' && lv >= 10) {
            // Glowing Truth-Deduction Crosshair above Conan!
            const cy = -r * 1.40;
            ctx.strokeStyle = '#00f2ff'; ctx.lineWidth = Math.max(1.4, r * 0.06);
            ctx.beginPath(); ctx.arc(0, cy, r * 0.18, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-r * 0.26, cy); ctx.lineTo(r * 0.26, cy); ctx.moveTo(0, cy - r * 0.26); ctx.lineTo(0, cy + r * 0.26); ctx.stroke();
        }
        ctx.restore();
    }

    // Pre-rendered offscreen bitmap cache for +1..+10 Level Emblem Badges (0 fillText per frame!)
    const LV_BADGE_CACHE = {};
    function getLevelBadgeCanvas(lv) {
        if (LV_BADGE_CACHE[lv]) return LV_BADGE_CACHE[lv];
        const c = document.createElement('canvas');
        c.width = 96; c.height = 38;
        const g = c.getContext('2d');
        const palette = lv >= 10
            ? { bg: '#f59e0b', bg2: '#ffe500', bd: '#fffbeb', fg: '#020617', txt: '★+10' }
            : lv >= 8
            ? { bg: '#6d28d9', bg2: '#c084fc', bd: '#f5d0fe', fg: '#ffffff', txt: '+' + lv }
            : lv >= 6
            ? { bg: '#c2410c', bg2: '#fb923c', bd: '#fed7aa', fg: '#ffffff', txt: '+' + lv }
            : lv >= 4
            ? { bg: '#047857', bg2: '#10b981', bd: '#a7f3d0', fg: '#ffffff', txt: '+' + lv }
            : lv >= 2
            ? { bg: '#0369a1', bg2: '#00f2ff', bd: '#bae6fd', fg: '#020617', txt: '+' + lv }
            : { bg: '#1e293b', bg2: '#334155', bd: '#94a3b8', fg: '#e2e8f0', txt: '+1' };
        const grad = g.createLinearGradient(0, 0, 96, 38);
        grad.addColorStop(0, palette.bg); grad.addColorStop(1, palette.bg2);
        const w = lv >= 10 ? 84 : 62, h = 28, x = (96 - w) / 2, y = 5, rad = 14;
        g.fillStyle = grad;
        g.beginPath();
        g.moveTo(x + rad, y); g.lineTo(x + w - rad, y); g.quadraticCurveTo(x + w, y, x + w, y + rad);
        g.lineTo(x + w, y + h - rad); g.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
        g.lineTo(x + rad, y + h); g.quadraticCurveTo(x, y + h, x, y + h - rad);
        g.lineTo(x, y + rad); g.quadraticCurveTo(x, y, x + rad, y);
        g.closePath();
        g.fill();
        g.strokeStyle = palette.bd; g.lineWidth = 2.6; g.stroke();
        g.fillStyle = palette.fg;
        g.font = '900 18px "JetBrains Mono", monospace';
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(palette.txt, 48, 20);
        LV_BADGE_CACHE[lv] = c;
        return c;
    }

    function drawLevelBadge(ctx, r, lv) {
        try {
            const bmp = getLevelBadgeCanvas(lv);
            const bw = r * 1.42;
            const bh = bw * (38 / 96);
            ctx.drawImage(bmp, -bw / 2, r * 0.86, bw, bh);
        } catch (e) {}
    }

    // ============ MAIN DRAW ENTRY ============
    function drawCharacter(ctx, x, y, r, skinObj, opts) {
        opts = opts || {};
        const s = normalizeSkin(skinObj);
        const t = opts.time || 0;
        const moving = !!opts.moving;
        const bounce = moving ? Math.abs(Math.sin(t * 14)) * (r * 0.15) : Math.sin(t * 3.5) * (r * 0.05);
        const walk = moving ? Math.sin(t * 15) * (r * 0.24) : 0;
        const wave = Math.sin(t * (moving ? 14 : 4)) * (r * 0.16);
        const setObj = s.set ? findSet(s.set) : null;
        const enhLv = Math.max(1, Math.min(10, Number(opts.level || s.level || 1) || 1));
        const enhAccent = (setObj && (setObj.aura || setObj.accentCol)) || '#00f2ff';

        ctx.save();
        ctx.translate(x, y);

        // Rank Foot-Aura Shadow FX (6 Tiers: Bronze -> Silver -> Gold -> Diamond -> Master -> Thần Toán!)
        const rk = opts.rankId || (window.MWAuth && MWAuth.getRank ? MWAuth.getRank().id : 'bronze');
        if (rk === 'god') {
            // Royal Purple-Gold Dual Pulsing Shadow Pool + Orbiting Foot Sparks
            ctx.fillStyle = 'rgba(192,132,252,0.34)';
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * 1.15, r * 0.42, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.8, r * 0.08);
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * (1.02 + Math.sin(t * 5) * 0.08), r * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
            for (let k = 0; k < 3; k++) {
                const a = t * 3.5 + k * 2.094;
                ctx.fillStyle = k % 2 ? '#ffe500' : '#00f2ff';
                ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.05, r * 0.98 + Math.sin(a) * r * 0.34, Math.max(2, r * 0.1), 0, Math.PI * 2); ctx.fill();
            }
        } else if (rk === 'master') {
            ctx.fillStyle = 'rgba(255,45,120,0.32)';
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * 1.05, r * 0.38, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#ff8c00'; ctx.lineWidth = Math.max(1.6, r * 0.07);
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * (0.95 + Math.sin(t * 6) * 0.07), r * 0.33, 0, 0, Math.PI * 2); ctx.stroke();
        } else if (rk === 'diamond') {
            ctx.fillStyle = 'rgba(0,242,255,0.28)';
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * 0.98, r * 0.34, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#00f2ff'; ctx.lineWidth = Math.max(1.5, r * 0.065);
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * 0.92, r * 0.30, 0, 0, Math.PI * 2); ctx.stroke();
            const da = t * 3;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(Math.cos(da) * r * 0.92, r * 0.98 + Math.sin(da) * r * 0.30, Math.max(1.8, r * 0.08), 0, Math.PI * 2); ctx.fill();
        } else if (rk === 'gold') {
            ctx.fillStyle = 'rgba(255,229,0,0.24)';
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * 0.90, r * 0.30, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#ffe500'; ctx.lineWidth = Math.max(1.3, r * 0.06);
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * 0.86, r * 0.28, 0, 0, Math.PI * 2); ctx.stroke();
        } else if (rk === 'silver') {
            ctx.fillStyle = 'rgba(203,213,225,0.22)';
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * 0.82, r * 0.28, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(226,232,240,0.65)'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * 0.78, r * 0.26, 0, 0, Math.PI * 2); ctx.stroke();
        } else {
            ctx.fillStyle = 'rgba(205,127,50,0.25)';
            ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * 0.76, r * 0.25, 0, 0, Math.PI * 2); ctx.fill();
        }

        // Aura Ring (for Full Sets & Custom Exclusive Skins)
        if (setObj && setObj.aura) {
            ctx.strokeStyle = setObj.aura;
            ctx.globalAlpha = 0.42 + Math.sin(t * 5) * 0.16;
            ctx.lineWidth = Math.max(2, r * 0.09);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.22, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
        }

        ctx.translate(0, -bounce);

        if (opts.flash) {
            ctx.globalAlpha = 0.65;
        }

        // Back layer of +1..+10 Character Visual Evolution (Wings, Capes, Portals, Swords, Halo Rings)
        if (enhLv >= 2) {
            drawEnhancementBack(ctx, r, s.set, enhLv, t, enhAccent);
        }

        // Dispatch to Dedicated Iconic Character or Photo-Sprite or Built-in Chibi PNG Sprite
        if (setObj && (setObj.spriteDataUrl || setObj.spriteUrl)) {
            const img = getCachedImage(setObj.spriteDataUrl || setObj.spriteUrl);
            if (img) {
                const tilt = moving ? Math.sin(t * 14) * 0.08 : Math.sin(t * 3) * 0.025;
                ctx.save();
                ctx.rotate(tilt);
                const sz = r * 2.45;
                ctx.drawImage(img, -sz / 2, -sz / 2 - r * 0.14, sz, sz);
                ctx.restore();
            } else if (s.set === 'j97') {
                drawIdolChibi(ctx, r, walk, wave, {
                    skinCol: '#fde0b6', hairCol: '#d97706', shirtCol: '#111827', innerCol: '#1f2937',
                    accentCol: '#ffe500', pantsCol: '#0f172a', glassCol: '#0f172a', glassRim: '#ffe500', badge: 'J97'
                });
            } else if (s.set === 'sontung') {
                drawIdolChibi(ctx, r, walk, wave, {
                    skinCol: '#ffe4d0', hairCol: '#e2e8f0', shirtCol: '#e11d48', innerCol: '#0f172a',
                    accentCol: '#fbcfe8', pantsCol: '#111827', glassCol: '#be123c', glassRim: '#ffe500', badge: 'M-TP'
                });
            } else {
                drawStandardChibi(ctx, r, walk, wave, {
                    skinCol: setObj.skinCol, shirtCol: setObj.shirtCol, accentCol: setObj.accentCol,
                    pantsCol: setObj.pantsCol, hair: setObj.hair, hairCol: setObj.hairCol,
                    badge: setObj.badge, cheek: '#ff7b9c', aura: setObj.aura, accessories: setObj.accessories
                });
            }
        } else if (s.set === 'doremon') {
            drawDoremon(ctx, r, walk, wave);
        } else if (s.set === 'minion') {
            drawMinion(ctx, r, walk, wave);
        } else if (s.set === 'tungtung') {
            drawTungTung(ctx, r, walk, wave);
        } else if (s.set === 'pika') {
            drawPikachu(ctx, r, walk, wave);
        } else if (s.set === 'j97') {
            drawJackJ97(ctx, r, walk, wave, t);
        } else if (s.set === 'sontung') {
            drawSonTungMTP(ctx, r, walk, wave, t);
        } else if (s.set === 'goku') {
            drawGoku(ctx, r, walk, wave, t, enhLv);
        } else if (s.set === 'conan') {
            drawConan(ctx, r, walk, wave, t, enhLv);
        } else if (s.set === 'shin') {
            drawShin(ctx, r, walk, wave, t, enhLv);
        } else if (s.set === 'luffy') {
            drawLuffy(ctx, r, walk, wave, t, enhLv);
        } else if (s.set === 'gojo') {
            drawGojo(ctx, r, walk, wave, t, enhLv);
        } else if (s.set === 'ironman') {
            drawIronMan(ctx, r, walk, wave, t, enhLv);
        } else if (s.set === 'ninja') {
            drawStandardChibi(ctx, r, walk, wave, {
                setId: 'ninja', skinCol: '#fde0b6', shirtCol: '#0f172a', accentCol: '#ef4444',
                pantsCol: '#111827', hair: 'headband', hairCol: '#0f172a', badge: '忍', cheek: '#ff7b9c', accessories: ['cape']
            });
        } else if (s.set === 'cyber') {
            drawStandardChibi(ctx, r, walk, wave, {
                setId: 'cyber', skinCol: '#5eead4', shirtCol: '#0f172a', accentCol: '#00f2ff',
                pantsCol: '#1e1b4b', hair: 'spiky', hairCol: '#00f2ff', badge: '99', cheek: '#00f2ff', accessories: ['glasses', 'headphones']
            });
        } else if (s.set === 'astro') {
            drawStandardChibi(ctx, r, walk, wave, {
                setId: 'astro', skinCol: '#fde0b6', shirtCol: '#f8fafc', accentCol: '#3b82f6',
                pantsCol: '#e2e8f0', hair: 'none', badge: '★', cheek: '#ff7b9c'
            });
        } else if (s.set === 'mage') {
            drawStandardChibi(ctx, r, walk, wave, {
                setId: 'mage', skinCol: '#fde0b6', shirtCol: '#4c1d95', accentCol: '#facc15',
                pantsCol: '#2e1065', hair: 'wizard', badge: '∫', cheek: '#ff7b9c', accessories: ['cape']
            });
        } else if (setObj) {
            // Custom Admin / AI Chibi Skin
            drawStandardChibi(ctx, r, walk, wave, {
                skinCol: setObj.skinCol, shirtCol: setObj.shirtCol, accentCol: setObj.accentCol,
                pantsCol: setObj.pantsCol, hair: setObj.hair, hairCol: setObj.hairCol,
                badge: setObj.badge, cheek: '#ff7b9c', aura: setObj.aura, accessories: setObj.accessories
            });
        } else {
            // Mix & Match parts
            const b = findById(BODIES, s.body);
            const sh = findById(SHIRTS, s.shirt);
            const pa = findById(PANTS, s.pants);
            drawStandardChibi(ctx, r, walk, wave, {
                skinCol: b.col, shirtCol: sh.col, accentCol: sh.accent,
                pantsCol: pa.col, hair: s.hair, hairCol: '#1e1b4b',
                badge: sh.badge, cheek: b.cheek
            });
        }

        // Front layer of +1..+10 Character Visual Evolution (Orbiting Signature Particles & Crowns)
        if (enhLv >= 4) {
            drawEnhancementFront(ctx, r, s.set, enhLv, t, enhAccent);
        }

        if (s.pet && s.pet !== 'none') {
            drawPet(ctx, -r * 1.45, -r * 0.85, s.pet, t || 0, r * 0.48);
        }
        ctx.restore();

        // Crisp +1..+10 Level Emblem right below feet (cached offscreen bitmap, 0 fillText/frame!)
        if (opts.showLevel !== false && (enhLv >= 2 || opts.alwaysShowLevel)) {
            ctx.save();
            ctx.translate(x, y);
            drawLevelBadge(ctx, r, enhLv);
            ctx.restore();
        }
    }

    // ============ MATH PETS (6 ANIMATED COMPANION PETS — 60FPS PURE CANVAS) ============
    const PETS = [
        { id: 'none',         ico: '✖️', name: 'Không mang Pet',   price: 0,   col: '#64748b', bonus: 'Không có hiệu ứng phụ', stat: {} },
        { id: 'firefly_king', ico: '✨', name: 'Đom Đóm Chúa',     price: 180, col: '#ffe500', bonus: 'Tăng +35% tầm hút Xu & Ngọc', stat: { pickup: 35 } },
        { id: 'pi_cat',       ico: '🐱', name: 'Mèo Số π',         price: 260, col: '#00f2ff', bonus: 'Hồi +2 HP mỗi 5 giây',        stat: { regen: 0.4 } },
        { id: 'sin_fox',      ico: '🦊', name: 'Cáo Lượng Giác',   price: 320, col: '#ff8c00', bonus: 'Tăng +10% Tốc độ di chuyển',  stat: { spdPct: 10 } },
        { id: 'sum_bot',      ico: '🤖', name: 'Mini Bot ∑',       price: 420, col: '#00ff9d', bonus: 'Tăng +10% Tốc độ tấn công',   stat: { atkPct: 10 } },
        { id: 'inf_dragon',   ico: '🐉', name: 'Rồng Vô Cực ∞',    price: 600, col: '#c084fc', bonus: 'Tăng +14% Chí mạng & +8% Dame', stat: { crit: 14, dmgPct: 8 } }
    ];

    function drawPet(ctx, x, y, petId, t, pr) {
        if (!petId || petId === 'none') return;
        const p = PETS.find(k => k.id === petId);
        if (!p) return;
        const bob = Math.sin(t * 5.2) * (pr * 0.32);
        const flap = Math.sin(t * 18) * 0.52;
        const wag = Math.sin(t * 8) * 0.28;
        ctx.save();
        ctx.translate(x, y + bob);
        // Soft aura halo
        ctx.fillStyle = p.col; ctx.globalAlpha = 0.2;
        ctx.beginPath(); ctx.arc(0, 0, pr * 1.45, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        const lw = Math.max(1.2, pr * 0.13);

        if (petId === 'firefly_king') {
            // ✨ Đom Đóm Chúa: Cánh côn trùng vỗ + đuôi phát sáng vàng + râu + vương miện nhỏ!
            ctx.fillStyle = 'rgba(255,253,224,0.82)';
            ctx.save(); ctx.translate(-pr * 0.2, -pr * 0.3); ctx.rotate(-0.65 + flap);
            ctx.beginPath(); ctx.ellipse(-pr * 0.55, 0, pr * 0.72, pr * 0.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
            ctx.save(); ctx.translate(pr * 0.2, -pr * 0.3); ctx.rotate(0.65 - flap);
            ctx.beginPath(); ctx.ellipse(pr * 0.55, 0, pr * 0.72, pr * 0.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
            // Glowing lantern abdomen
            const pulse = 0.8 + Math.sin(t * 12) * 0.2;
            ctx.fillStyle = `rgba(255,229,0,${(0.45 * pulse).toFixed(2)})`;
            ctx.beginPath(); ctx.arc(0, pr * 0.52, pr * 0.85 * pulse, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffe500'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = lw;
            ctx.beginPath(); ctx.ellipse(0, pr * 0.45, pr * 0.52, pr * 0.58, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(0, pr * 0.52, pr * 0.26, 0, Math.PI * 2); ctx.fill();
            // Cute dark head + antennae
            ctx.fillStyle = '#1e1b4b';
            ctx.beginPath(); ctx.arc(0, -pr * 0.25, pr * 0.46, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#ffe500'; ctx.lineWidth = lw;
            ctx.beginPath(); ctx.moveTo(-pr * 0.2, -pr * 0.62); ctx.quadraticCurveTo(-pr * 0.5, -pr * 1.1, -pr * 0.7, -pr * 0.95);
            ctx.moveTo(pr * 0.2, -pr * 0.62); ctx.quadraticCurveTo(pr * 0.5, -pr * 1.1, pr * 0.7, -pr * 0.95); ctx.stroke();
            // Tiny golden crown
            ctx.fillStyle = '#ffe500';
            ctx.beginPath(); ctx.moveTo(-pr * 0.3, -pr * 0.65); ctx.lineTo(-pr * 0.22, -pr * 1.0); ctx.lineTo(0, -pr * 0.82); ctx.lineTo(pr * 0.22, -pr * 1.0); ctx.lineTo(pr * 0.3, -pr * 0.65); ctx.closePath(); ctx.fill();
            // Bright eyes
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(-pr * 0.16, -pr * 0.28, pr * 0.11, 0, Math.PI * 2); ctx.arc(pr * 0.16, -pr * 0.28, pr * 0.11, 0, Math.PI * 2); ctx.fill();
        } else if (petId === 'pi_cat') {
            // 🐱 Mèo Số π: Tai mèo hồng + râu mèo + mũi hồng + đuôi cong vẫy + kí hiệu π!
            ctx.strokeStyle = '#00f2ff'; ctx.lineWidth = pr * 0.22; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(pr * 0.6, pr * 0.3); ctx.quadraticCurveTo(pr * 1.35, -pr * 0.1 + wag * pr, pr * 1.05, -pr * 0.65); ctx.stroke();
            // Cat ears
            ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#0369a1'; ctx.lineWidth = lw;
            ctx.beginPath(); ctx.moveTo(-pr * 0.75, -pr * 0.3); ctx.lineTo(-pr * 0.6, -pr * 1.15); ctx.lineTo(-pr * 0.1, -pr * 0.65); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(pr * 0.75, -pr * 0.3); ctx.lineTo(pr * 0.6, -pr * 1.15); ctx.lineTo(pr * 0.1, -pr * 0.65); ctx.closePath(); ctx.fill(); ctx.stroke();
            // Pink inner ears
            ctx.fillStyle = '#f472b6';
            ctx.beginPath(); ctx.moveTo(-pr * 0.62, -pr * 0.42); ctx.lineTo(-pr * 0.54, -pr * 0.92); ctx.lineTo(-pr * 0.22, -pr * 0.6); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(pr * 0.62, -pr * 0.42); ctx.lineTo(pr * 0.54, -pr * 0.92); ctx.lineTo(pr * 0.22, -pr * 0.6); ctx.closePath(); ctx.fill();
            // Round cute cat head
            ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = lw;
            ctx.beginPath(); ctx.ellipse(0, 0, pr * 0.92, pr * 0.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Eyes + pink nose + whiskers
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(-pr * 0.32, -pr * 0.08, pr * 0.15, 0, Math.PI * 2); ctx.arc(pr * 0.32, -pr * 0.08, pr * 0.15, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(-pr * 0.28, -pr * 0.13, pr * 0.06, 0, Math.PI * 2); ctx.arc(pr * 0.36, -pr * 0.13, pr * 0.06, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#f472b6';
            ctx.beginPath(); ctx.moveTo(-pr * 0.12, pr * 0.1); ctx.lineTo(pr * 0.12, pr * 0.1); ctx.lineTo(0, pr * 0.24); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#0369a1'; ctx.lineWidth = Math.max(1, pr * 0.09);
            ctx.beginPath();
            ctx.moveTo(-pr * 0.55, pr * 0.05); ctx.lineTo(-pr * 1.05, -pr * 0.02);
            ctx.moveTo(-pr * 0.55, pr * 0.2); ctx.lineTo(-pr * 1.05, pr * 0.26);
            ctx.moveTo(pr * 0.55, pr * 0.05); ctx.lineTo(pr * 1.05, -pr * 0.02);
            ctx.moveTo(pr * 0.55, pr * 0.2); ctx.lineTo(pr * 1.05, pr * 0.26); ctx.stroke();
            // Forehead cyan π stripe
            ctx.strokeStyle = '#00f2ff'; ctx.lineWidth = Math.max(1.2, pr * 0.11);
            ctx.beginPath(); ctx.moveTo(-pr * 0.2, -pr * 0.48); ctx.lineTo(pr * 0.2, -pr * 0.48);
            ctx.moveTo(-pr * 0.08, -pr * 0.48); ctx.lineTo(-pr * 0.08, -pr * 0.28);
            ctx.moveTo(pr * 0.08, -pr * 0.48); ctx.lineTo(pr * 0.08, -pr * 0.28); ctx.stroke();
        } else if (petId === 'sin_fox') {
            // 🦊 Cáo Lượng Giác: Tai cáo dài chóp đen + má trắng + mõm nhọn + đuôi cáo xù!
            ctx.save(); ctx.translate(pr * 0.55, pr * 0.35); ctx.rotate(-0.4 + wag);
            ctx.fillStyle = '#f97316';
            ctx.beginPath(); ctx.ellipse(pr * 0.48, 0, pr * 0.62, pr * 0.3, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff7ed';
            ctx.beginPath(); ctx.arc(pr * 0.92, 0, pr * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.restore();
            // Tall fox ears with dark tips
            ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = lw;
            ctx.beginPath(); ctx.moveTo(-pr * 0.72, -pr * 0.2); ctx.lineTo(-pr * 0.68, -pr * 1.28); ctx.lineTo(-pr * 0.08, -pr * 0.62); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(pr * 0.72, -pr * 0.2); ctx.lineTo(pr * 0.68, -pr * 1.28); ctx.lineTo(pr * 0.08, -pr * 0.62); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#1e1b4b';
            ctx.beginPath(); ctx.moveTo(-pr * 0.7, -pr * 0.88); ctx.lineTo(-pr * 0.68, -pr * 1.28); ctx.lineTo(-pr * 0.4, -pr * 0.92); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(pr * 0.7, -pr * 0.88); ctx.lineTo(pr * 0.68, -pr * 1.28); ctx.lineTo(pr * 0.4, -pr * 0.92); ctx.closePath(); ctx.fill();
            // Pointed orange fox face + white cheeks
            ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = lw;
            ctx.beginPath(); ctx.moveTo(-pr * 0.95, -pr * 0.15); ctx.quadraticCurveTo(0, -pr * 0.95, pr * 0.95, -pr * 0.15);
            ctx.quadraticCurveTo(pr * 0.6, pr * 0.72, 0, pr * 0.82); ctx.quadraticCurveTo(-pr * 0.6, pr * 0.72, -pr * 0.95, -pr * 0.15); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fff7ed';
            ctx.beginPath(); ctx.moveTo(-pr * 0.82, 0); ctx.quadraticCurveTo(-pr * 0.25, pr * 0.1, 0, pr * 0.76);
            ctx.quadraticCurveTo(pr * 0.25, pr * 0.1, pr * 0.82, 0); ctx.quadraticCurveTo(pr * 0.5, pr * 0.65, 0, pr * 0.78); ctx.quadraticCurveTo(-pr * 0.5, pr * 0.65, -pr * 0.82, 0); ctx.fill();
            // Fox eyes + black nose
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(-pr * 0.34, -pr * 0.12, pr * 0.14, 0, Math.PI * 2); ctx.arc(pr * 0.34, -pr * 0.12, pr * 0.14, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(0, pr * 0.56, pr * 0.15, 0, Math.PI * 2); ctx.fill();
        } else if (petId === 'sum_bot') {
            // 🤖 Mini Bot ∑: Đầu robot vuông bo góc + ăng-ten neon + màn hình mắt LED xanh + lửa phản lực!
            const thr = 0.7 + Math.sin(t * 22) * 0.3;
            ctx.fillStyle = '#00f2ff';
            ctx.beginPath(); ctx.moveTo(-pr * 0.35, pr * 0.75); ctx.lineTo(0, pr * (1.28 * thr)); ctx.lineTo(pr * 0.35, pr * 0.75); ctx.closePath(); ctx.fill();
            // Antenna
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = lw;
            ctx.beginPath(); ctx.moveTo(0, -pr * 0.75); ctx.lineTo(0, -pr * 1.18); ctx.stroke();
            ctx.fillStyle = '#00ff9d';
            ctx.beginPath(); ctx.arc(0, -pr * 1.22, pr * 0.2, 0, Math.PI * 2); ctx.fill();
            // Metallic rounded square chassis
            ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#334155'; ctx.lineWidth = lw;
            ctx.beginPath(); ctx.roundRect(-pr * 0.85, -pr * 0.72, pr * 1.7, pr * 1.44, pr * 0.32); ctx.fill(); ctx.stroke();
            // Side ear bolts
            ctx.fillStyle = '#00ff9d';
            ctx.fillRect(-pr * 1.02, -pr * 0.22, pr * 0.18, pr * 0.44);
            ctx.fillRect(pr * 0.84, -pr * 0.22, pr * 0.18, pr * 0.44);
            // Dark LED screen visor
            ctx.fillStyle = '#020617';
            ctx.beginPath(); ctx.roundRect(-pr * 0.66, -pr * 0.44, pr * 1.32, pr * 0.88, pr * 0.2); ctx.fill();
            // Glowing green LED eyes
            ctx.fillStyle = '#00ff9d';
            ctx.fillRect(-pr * 0.44, -pr * 0.18, pr * 0.28, pr * 0.32);
            ctx.fillRect(pr * 0.16, -pr * 0.18, pr * 0.28, pr * 0.32);
        } else {
            // 🐉 Rồng Vô Cực ∞: Cánh rồng dơi vỗ + sừng vàng cong + đầu rồng tím-vàng + đuôi gai!
            ctx.fillStyle = '#7e22ce'; ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = lw;
            // Bat-like dragon wings
            ctx.save(); ctx.translate(-pr * 0.45, -pr * 0.1); ctx.rotate(-0.35 + flap);
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-pr * 1.15, -pr * 0.72); ctx.lineTo(-pr * 0.95, pr * 0.22); ctx.lineTo(-pr * 0.48, pr * 0.05); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
            ctx.save(); ctx.translate(pr * 0.45, -pr * 0.1); ctx.rotate(0.35 - flap);
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(pr * 1.15, -pr * 0.72); ctx.lineTo(pr * 0.95, pr * 0.22); ctx.lineTo(pr * 0.48, pr * 0.05); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
            // Curved golden dragon horns
            ctx.strokeStyle = '#ffe500'; ctx.lineWidth = pr * 0.22; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(-pr * 0.35, -pr * 0.55); ctx.quadraticCurveTo(-pr * 0.72, -pr * 1.15, -pr * 0.32, -pr * 1.25);
            ctx.moveTo(pr * 0.35, -pr * 0.55); ctx.quadraticCurveTo(pr * 0.72, -pr * 1.15, pr * 0.32, -pr * 1.25); ctx.stroke();
            // Dragon head + snout
            ctx.fillStyle = '#9333ea'; ctx.strokeStyle = '#3b0764'; ctx.lineWidth = lw;
            ctx.beginPath(); ctx.ellipse(0, 0, pr * 0.85, pr * 0.74, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Golden under-snout + fierce glowing yellow eyes
            ctx.fillStyle = '#fde047';
            ctx.beginPath(); ctx.ellipse(0, pr * 0.38, pr * 0.52, pr * 0.28, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffe500';
            ctx.beginPath(); ctx.moveTo(-pr * 0.48, -pr * 0.18); ctx.lineTo(-pr * 0.15, -pr * 0.05); ctx.lineTo(-pr * 0.38, pr * 0.1); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(pr * 0.48, -pr * 0.18); ctx.lineTo(pr * 0.15, -pr * 0.05); ctx.lineTo(pr * 0.38, pr * 0.1); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
    }

    // ============ VISUAL SKILL PREVIEW RENDERER (for admin.html & character.html) ============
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

    window.MWSkins = {
        DEFAULT_SKIN, BODIES, HAIRS, SHIRTS, PANTS, SETS, CUSTOM_SETS, SKILL_TYPES, PETS,
        registerCustomSkins, getAllSets, findSet, normalizeSkin, getSkinSkill, getSkinWeapon,
        drawCharacter, drawPet, drawSkillPreview
    };
})();
