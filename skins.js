/* ============================================================
 * MathWorld Chibi Brotato Character & Skin Engine (MWSkins)
 * - Nhân vật Chibi cute có ĐẦU + TAI + THÂN + 2 TAY + 2 CHÂN!
 * - Hỗ trợ 44+ món đồ + 10 Gói Cả Bộ + Trang phục Độc quyền từ Admin!
 * ============================================================ */
window.MWSkins = (function () {
    'use strict';

    const BODIES = [
        { id: 'potato', name: 'Khoai Cute',    color: '#f3c69f', stroke: '#9a6234', price: 0 },
        { id: 'cyan',   name: 'Băng Neon',     color: '#67e8f9', stroke: '#0e7490', price: 30 },
        { id: 'gold',   name: 'Vàng Hoàng Kim',color: '#fde047', stroke: '#a16207', price: 50 },
        { id: 'pink',   name: 'Hồng Đào Cute', color: '#fbcfe8', stroke: '#db2777', price: 40 },
        { id: 'mint',   name: 'Xanh Bạc Hà',   color: '#6ee7b7', stroke: '#047857', price: 40 },
        { id: 'galaxy', name: 'Vũ Trụ Tím',    color: '#d8b4fe', stroke: '#6b21a8', price: 70 }
    ];

    const HAIRS = [
        { id: 'none',    name: 'Mái Nhỏ Cute',  ico: '🌱', price: 0 },
        { id: 'spiky',   name: 'Tóc Đinh Neon', ico: '⚡', price: 35, color: '#00f2ff' },
        { id: 'j97hair', name: 'Tóc Bạch Kim',  ico: '🌟', price: 65, color: '#f8fafc' },
        { id: 'bowl',    name: 'Tóc Mái Ngố',   ico: '🍄', price: 30, color: '#334155' },
        { id: 'crown',   name: 'Vương Miện',    ico: '👑', price: 90, color: '#facc15' },
        { id: 'cap',     name: 'Mũ Street Đỏ',  ico: '🧢', price: 45, color: '#ef4444' },
        { id: 'ninja',   name: 'Băng Đô Ninja', ico: '🥷', price: 55, color: '#1e293b' },
        { id: 'wizard',  name: 'Mũ Pháp Sư',    ico: '🧙', price: 75, color: '#7c3aed' },
        { id: 'cat',     name: 'Tai Mèo Neon',  ico: '🐱', price: 60, color: '#ff2d78' },
        { id: 'astro',   name: 'Mũ Phi Hành',   ico: '👨‍🚀', price: 85, color: '#e2e8f0' }
    ];

    const SHIRTS = [
        { id: 'none',    name: 'Áo Thun Xanh',  color: '#38bdf8', accent: '#e0f2fe', price: 0 },
        { id: 'white',   name: 'Áo Thun Trắng', color: '#f8fafc', accent: '#94a3b8', price: 25 },
        { id: 'bomber',  name: 'Bomber Đen',    color: '#0f172a', accent: '#00f2ff', price: 50 },
        { id: 'vest',    name: 'Vest Sân Khấu', color: '#fdf2f8', accent: '#f43f5e', price: 75 },
        { id: 'hoodie',  name: 'Hoodie Neon',   color: '#1e1b4b', accent: '#00ff9d', price: 55 },
        { id: 'jersey97',name: 'Áo Số 97',      color: '#1e293b', accent: '#facc15', price: 70 },
        { id: 'knight',  name: 'Giáp Hiệp Sĩ',  color: '#94a3b8', accent: '#38bdf8', price: 80 },
        { id: 'redhip',  name: 'Hiphop Đỏ',     color: '#dc2626', accent: '#fde047', price: 45 },
        { id: 'robe',    name: 'Áo Choàng ∫',   color: '#581c87', accent: '#fde047', price: 75 },
        { id: 'overalls',name: 'Áo Yếm Xanh',   color: '#2563eb', accent: '#facc15', price: 50 }
    ];

    const PANTS = [
        { id: 'none',    name: 'Quần Short Đen',color: '#1e293b', price: 0 },
        { id: 'jeans',   name: 'Jean Xanh',     color: '#2563eb', price: 25 },
        { id: 'black',   name: 'Jogger Đen',    color: '#0f172a', price: 35 },
        { id: 'gold',    name: 'Quần Vàng Sọc', color: '#eab308', price: 55 },
        { id: 'red',     name: 'Short Thể Thao',color: '#e11d48', price: 35 },
        { id: 'white',   name: 'Quần Âu Trắng', color: '#e2e8f0', price: 50 },
        { id: 'purple',  name: 'Quần Tím Neon', color: '#7c3aed', price: 45 },
        { id: 'steel',   name: 'Quần Giáp Thép',color: '#64748b', price: 65 }
    ];

    const SETS = [
        { id: 'none',     name: 'Tự Phối Đồ',      ico: '🎨', price: 0,   desc: 'Phối tự do Thân + Tóc + Áo + Quần.' },
        { id: 'j97',      name: 'Bộ Jack J97',     ico: '🎤', price: 140, desc: 'Tóc bạch kim, áo khoác sao 97 & đom đóm vàng!' },
        { id: 'sontung',  name: 'Bộ Sếp Tùng',     ico: '👑', price: 150, desc: 'Tóc vuốt, kính râm ngầu, vest hồng-trắng & hào quang Sky!' },
        { id: 'tungtung', name: 'Tung Tung Sahur', ico: '🪵', price: 120, desc: 'Nhân vật gỗ nâu meme, mắt to tròn cầm chày gỗ!' },
        { id: 'minion',   name: 'Bộ Minion Vàng',  ico: '🍌', price: 130, desc: 'Thân vàng rực, kính tròn Minion, quần yếm xanh!' },
        { id: 'doremon',  name: 'Mèo Máy Xanh',    ico: '🐱', price: 140, desc: 'Tai tròn xanh, túi thần kỳ bụng trắng, chuông vàng!' },
        { id: 'pika',     name: 'Chuột Điện Vàng', ico: '⚡', price: 130, desc: 'Tai dài chóp đen, má hồng đỏ rực & tia sét!' },
        { id: 'ninja',    name: 'Ninja Làng Lá',   ico: '🥷', price: 125, desc: 'Băng đô kim loại, áo cam-đen & hào quang chakra!' },
        { id: 'cyber',    name: 'Cyber Robot 2099',ico: '🤖', price: 160, desc: 'Visor LED xanh phát sáng, giáp thép tương lai!' },
        { id: 'astro',    name: 'Phi Hành Gia',    ico: '👨‍🚀', price: 145, desc: 'Mũ kính không gian trong suốt, đồ du hành vũ trụ!' },
        { id: 'mage',     name: 'Đại Pháp Sư ∫',   ico: '🧙', price: 155, desc: 'Mũ chóp sao tím, áo choàng huyền bí!' }
    ];

    const DEFAULT_EQUIP = { body: 'potato', hair: 'none', shirt: 'none', pants: 'none', set: 'none' };
    const customSets = new Map(); // Loaded from Firestore custom_skins!

    function registerCustomSkins(list) {
        if (!Array.isArray(list)) return;
        list.forEach(s => { if (s && s.id) customSets.set(s.id, s); });
    }
    function getAllSets() {
        return [...SETS, ...Array.from(customSets.values())];
    }

    const getMap = arr => Object.fromEntries(arr.map(x => [x.id, x]));
    const BODY_MAP = getMap(BODIES), SHIRT_MAP = getMap(SHIRTS), PANTS_MAP = getMap(PANTS);

    // VẼ NHÂN VẬT CHIBI CUTE (CÓ ĐẦU + TAI + THÂN + 2 TAY VUNG VẨY + 2 CHÂN BƯỚC ĐI!)
    function drawCharacter(ctx, x, y, r, equip, opts = {}) {
        const eq = { ...DEFAULT_EQUIP, ...(equip || {}) };
        const t = opts.time || 0;
        const moving = !!opts.moving;
        const bob = moving ? Math.abs(Math.sin(t * 14)) * (-r * 0.14) : Math.sin(t * 3) * (r * 0.04);
        const legSwing = moving ? Math.sin(t * 15) * (r * 0.24) : 0;
        const armSwing = moving ? Math.sin(t * 15) * 0.45 : Math.sin(t * 3) * 0.08;

        const setId = eq.set && eq.set !== 'none' ? eq.set : null;
        const customDef = setId && customSets.has(setId) ? customSets.get(setId) : (opts.customPreview || null);

        ctx.save();
        ctx.translate(x, y + bob);

        // Ground shadow
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.beginPath(); ctx.ellipse(0, r * 1.15 - bob * 0.5, r * 0.72, r * 0.22, 0, 0, Math.PI * 2); ctx.fill();

        // Colors & aura
        const bodyDef = BODY_MAP[eq.body] || BODIES[0];
        let skinCol = bodyDef.color, skinStroke = bodyDef.stroke;
        let shirtCol = (SHIRT_MAP[eq.shirt] || SHIRTS[0]).color;
        let shirtAcc = (SHIRT_MAP[eq.shirt] || SHIRTS[0]).accent;
        let pantsCol = (PANTS_MAP[eq.pants] || PANTS[0]).color;
        let badgeTxt = eq.shirt === 'jersey97' ? '97' : '';
        let aura = '';
        let hairId = eq.hair || 'none';

        if (customDef) {
            skinCol = customDef.skinCol || '#f3c69f'; skinStroke = '#334155';
            shirtCol = customDef.shirtCol || '#00f2ff'; shirtAcc = customDef.accentCol || '#ffe500';
            pantsCol = customDef.pantsCol || '#1e293b';
            hairId = customDef.hair || 'crown';
            badgeTxt = customDef.badge || '';
            aura = customDef.aura || 'fireflies';
        } else if (setId === 'j97')      { skinCol = '#fde68a'; skinStroke = '#92400e'; shirtCol = '#0f172a'; shirtAcc = '#facc15'; pantsCol = '#020617'; hairId = 'j97hair'; badgeTxt = '97'; aura = 'fireflies'; }
        else if (setId === 'sontung')    { skinCol = '#fed7aa'; skinStroke = '#9a3412'; shirtCol = '#fdf2f8'; shirtAcc = '#f43f5e'; pantsCol = '#1e293b'; hairId = 'spiky'; aura = 'pink'; }
        else if (setId === 'tungtung')   { skinCol = '#a16207'; skinStroke = '#451a03'; shirtCol = '#854d0e'; shirtAcc = '#d97706'; pantsCol = '#713f12'; hairId = 'none'; }
        else if (setId === 'minion')     { skinCol = '#facc15'; skinStroke = '#a16207'; shirtCol = '#2563eb'; shirtAcc = '#1d4ed8'; pantsCol = '#1d4ed8'; hairId = 'none'; }
        else if (setId === 'doremon')    { skinCol = '#0ea5e9'; skinStroke = '#0369a1'; shirtCol = '#0ea5e9'; shirtAcc = '#facc15'; pantsCol = '#0ea5e9'; hairId = 'none'; }
        else if (setId === 'pika')       { skinCol = '#fde047'; skinStroke = '#a16207'; shirtCol = '#fde047'; shirtAcc = '#ef4444'; pantsCol = '#fde047'; hairId = 'none'; aura = 'spark'; }
        else if (setId === 'ninja')      { skinCol = '#fed7aa'; skinStroke = '#7c2d12'; shirtCol = '#f97316'; shirtAcc = '#0f172a'; pantsCol = '#0f172a'; hairId = 'ninja'; aura = 'fire'; }
        else if (setId === 'cyber')      { skinCol = '#475569'; skinStroke = '#00f2ff'; shirtCol = '#0f172a'; shirtAcc = '#00f2ff'; pantsCol = '#1e293b'; hairId = 'none'; aura = 'cyan'; }
        else if (setId === 'astro')      { skinCol = '#f8fafc'; skinStroke = '#64748b'; shirtCol = '#f1f5f9'; shirtAcc = '#f97316'; pantsCol = '#cbd5e1'; hairId = 'astro'; }
        else if (setId === 'mage')       { skinCol = '#e9d5ff'; skinStroke = '#6b21a8'; shirtCol = '#581c87'; shirtAcc = '#facc15'; pantsCol = '#3b0764'; hairId = 'wizard'; aura = 'purple'; }

        // Auras
        if (aura === 'fireflies') {
            for (let i = 0; i < 4; i++) {
                const a = t * 2.4 + i * 1.57;
                ctx.fillStyle = '#fde047';
                ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.35, Math.sin(a) * r * 1.05, r * 0.12, 0, Math.PI * 2); ctx.fill();
            }
        } else if (aura) {
            const ac = aura === 'pink' ? '#f43f5e' : aura === 'fire' ? '#f97316' : aura === 'spark' ? '#fde047' : aura === 'purple' ? '#c084fc' : '#00f2ff';
            ctx.strokeStyle = ac; ctx.globalAlpha = 0.55; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.32, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]); ctx.globalAlpha = 1;
        }

        const outline = opts.flash ? '#ffffff' : skinStroke;
        ctx.lineWidth = Math.max(1.8, r * 0.1);

        // 1. TWO CUTE WALKING LEGS + SHOES
        ctx.fillStyle = pantsCol; ctx.strokeStyle = outline;
        // Left leg
        ctx.beginPath(); ctx.roundRect(-r * 0.42, r * 0.52 + legSwing, r * 0.3, r * 0.54, r * 0.14); ctx.fill(); ctx.stroke();
        // Right leg
        ctx.beginPath(); ctx.roundRect(r * 0.12, r * 0.52 - legSwing, r * 0.3, r * 0.54, r * 0.14); ctx.fill(); ctx.stroke();
        // Little cute shoes
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.ellipse(-r * 0.27, r * 1.04 + legSwing, r * 0.2, r * 0.11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(r * 0.27, r * 1.04 - legSwing, r * 0.2, r * 0.11, 0, 0, Math.PI * 2); ctx.fill();

        // 2. TWO CUTE SWINGING ARMS
        ctx.save(); ctx.translate(-r * 0.54, r * 0.14); ctx.rotate(0.45 + armSwing);
        ctx.fillStyle = shirtCol; ctx.strokeStyle = outline;
        ctx.beginPath(); ctx.roundRect(-r * 0.18, 0, r * 0.26, r * 0.52, r * 0.13); ctx.fill(); ctx.stroke();
        ctx.fillStyle = skinCol;
        ctx.beginPath(); ctx.arc(-r * 0.05, r * 0.5, r * 0.13, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.save(); ctx.translate(r * 0.54, r * 0.14); ctx.rotate(-0.45 - armSwing);
        ctx.fillStyle = shirtCol; ctx.strokeStyle = outline;
        ctx.beginPath(); ctx.roundRect(-r * 0.08, 0, r * 0.26, r * 0.52, r * 0.13); ctx.fill(); ctx.stroke();
        ctx.fillStyle = skinCol;
        ctx.beginPath(); ctx.arc(r * 0.05, r * 0.5, r * 0.13, 0, Math.PI * 2); ctx.fill();
        if (setId === 'tungtung') {
            ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#451a03';
            ctx.beginPath(); ctx.roundRect(0, -r * 0.35, r * 0.24, r * 0.95, 4); ctx.fill(); ctx.stroke();
        }
        ctx.restore();

        // 3. TORSO (SHIRT + PANTS)
        ctx.fillStyle = shirtCol; ctx.strokeStyle = outline;
        ctx.beginPath(); ctx.roundRect(-r * 0.52, r * 0.05, r * 1.04, r * 0.66, r * 0.28); ctx.fill(); ctx.stroke();
        ctx.fillStyle = shirtAcc;
        ctx.fillRect(-r * 0.14, r * 0.08, r * 0.28, r * 0.44);
        // Pants waistband
        ctx.fillStyle = pantsCol;
        ctx.beginPath(); ctx.roundRect(-r * 0.5, r * 0.48, r * 1.0, r * 0.24, r * 0.12); ctx.fill();
        if (badgeTxt) {
            ctx.fillStyle = '#facc15'; ctx.font = `900 ${Math.round(r * 0.34)}px Orbitron,sans-serif`;
            ctx.textAlign = 'center'; ctx.fillText(badgeTxt.slice(0, 4), 0, r * 0.42);
        }
        if (setId === 'doremon') {
            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, r * 0.38, r * 0.38, r * 0.28, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(0, r * 0.4, r * 0.22, 0, Math.PI); ctx.closePath(); ctx.stroke();
            ctx.fillStyle = '#ef4444'; ctx.fillRect(-r * 0.46, r * 0.04, r * 0.92, r * 0.11);
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, r * 0.13, r * 0.12, 0, Math.PI * 2); ctx.fill();
        }

        // 4. CUTE EARS (LEFT & RIGHT!)
        ctx.fillStyle = skinCol; ctx.strokeStyle = outline;
        if (setId === 'pika') {
            ctx.beginPath(); ctx.moveTo(-r * 0.45, -r * 0.72); ctx.lineTo(-r * 0.85, -r * 1.45); ctx.lineTo(-r * 0.15, -r * 0.86); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(r * 0.45, -r * 0.72); ctx.lineTo(r * 0.85, -r * 1.45); ctx.lineTo(r * 0.15, -r * 0.86); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (setId !== 'minion' && setId !== 'cyber') {
            ctx.beginPath(); ctx.arc(-r * 0.68, -r * 0.42, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(r * 0.68, -r * 0.42, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        // 5. BIG CHIBI HEAD (Rounded squircle/bean — NOT a plain circle!)
        ctx.fillStyle = skinCol; ctx.strokeStyle = outline;
        ctx.beginPath();
        if (setId === 'tungtung') ctx.roundRect(-r * 0.56, -r * 1.08, r * 1.12, r * 1.15, r * 0.34);
        else ctx.roundRect(-r * 0.7, -r * 0.98, r * 1.4, r * 1.08, r * 0.48);
        ctx.fill(); ctx.stroke();

        // 6. CUTE FACE (Sparkling eyes, rosy cheeks, happy mouth!)
        if (setId === 'minion') {
            ctx.fillStyle = '#1e293b'; ctx.fillRect(-r * 0.7, -r * 0.56, r * 1.4, r * 0.18);
            ctx.fillStyle = '#fff'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.arc(-r * 0.22, -r * 0.46, r * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(r * 0.22, -r * 0.46, r * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(-r * 0.22, -r * 0.46, r * 0.09, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(r * 0.22, -r * 0.46, r * 0.09, 0, Math.PI * 2); ctx.fill();
        } else if (setId === 'cyber') {
            ctx.fillStyle = '#00f2ff';
            ctx.beginPath(); ctx.roundRect(-r * 0.5, -r * 0.58, r * 1.0, r * 0.26, 6); ctx.fill();
        } else if (setId === 'sontung') {
            ctx.fillStyle = '#020617';
            ctx.beginPath(); ctx.roundRect(-r * 0.54, -r * 0.56, r * 0.46, r * 0.26, 4); ctx.fill();
            ctx.beginPath(); ctx.roundRect(r * 0.08, -r * 0.56, r * 0.46, r * 0.26, 4); ctx.fill();
            ctx.fillRect(-r * 0.1, -r * 0.46, r * 0.2, r * 0.06);
        } else {
            if (setId === 'doremon') {
                ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, -r * 0.34, r * 0.54, r * 0.42, 0, 0, Math.PI * 2); ctx.fill();
            }
            const ey = -r * 0.46, er = setId === 'tungtung' ? r * 0.18 : r * 0.14;
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(-r * 0.27, ey, er, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(r * 0.27, ey, er, 0, Math.PI * 2); ctx.fill();
            // Cute eye sparkles!
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(-r * 0.3, ey - er * 0.3, er * 0.38, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(r * 0.24, ey - er * 0.3, er * 0.38, 0, Math.PI * 2); ctx.fill();
            // Rosy cheeks!
            ctx.fillStyle = setId === 'pika' ? 'rgba(239,68,68,0.85)' : 'rgba(255,107,154,0.45)';
            ctx.beginPath(); ctx.ellipse(-r * 0.44, -r * 0.26, r * 0.13, r * 0.08, 0, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(r * 0.44, -r * 0.26, r * 0.13, r * 0.08, 0, 0, Math.PI * 2); ctx.fill();
            if (setId === 'doremon') {
                ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(0, -r * 0.34, r * 0.1, 0, Math.PI * 2); ctx.fill();
            }
        }
        if (setId !== 'cyber') {
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.4, r * 0.07);
            ctx.beginPath(); ctx.arc(0, -r * 0.24, r * 0.16, 0.15, Math.PI - 0.15); ctx.stroke();
        }

        // 7. HAIR / HAT ON TOP OF CHIBI HEAD
        if (hairId === 'none' && !setId) {
            // Little cute sprout hair
            ctx.strokeStyle = '#00ff9d'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(0, -r * 0.96); ctx.quadraticCurveTo(r * 0.18, -r * 1.25, r * 0.3, -r * 1.15); ctx.stroke();
        } else if (hairId === 'spiky') {
            ctx.fillStyle = setId === 'sontung' ? '#0f172a' : '#00f2ff';
            ctx.beginPath();
            ctx.moveTo(-r * 0.65, -r * 0.85); ctx.lineTo(-r * 0.45, -r * 1.4); ctx.lineTo(-r * 0.12, -r * 1.05);
            ctx.lineTo(0, -r * 1.48); ctx.lineTo(r * 0.22, -r * 1.05); ctx.lineTo(r * 0.55, -r * 1.38); ctx.lineTo(r * 0.65, -r * 0.85);
            ctx.closePath(); ctx.fill();
        } else if (hairId === 'j97hair') {
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(0, -r * 0.82, r * 0.72, Math.PI, 0); ctx.lineTo(r * 0.65, -r * 0.55); ctx.lineTo(0, -r * 0.82); ctx.lineTo(-r * 0.65, -r * 0.55); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (hairId === 'bowl') {
            ctx.fillStyle = '#1e293b';
            ctx.beginPath(); ctx.arc(0, -r * 0.76, r * 0.74, Math.PI, 0); ctx.closePath(); ctx.fill();
        } else if (hairId === 'crown') {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(-r * 0.48, -r * 0.94); ctx.lineTo(-r * 0.52, -r * 1.4); ctx.lineTo(-r * 0.18, -r * 1.14);
            ctx.lineTo(0, -r * 1.48); ctx.lineTo(r * 0.18, -r * 1.14); ctx.lineTo(r * 0.52, -r * 1.4); ctx.lineTo(r * 0.48, -r * 0.94);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (hairId === 'cap') {
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.arc(0, -r * 0.84, r * 0.72, Math.PI, 0); ctx.fill();
            ctx.fillRect(-r * 0.18, -r * 0.92, r * 1.12, r * 0.18);
        } else if (hairId === 'ninja') {
            ctx.fillStyle = '#0f172a'; ctx.fillRect(-r * 0.72, -r * 0.88, r * 1.44, r * 0.22);
            ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-r * 0.3, -r * 0.85, r * 0.6, r * 0.16);
        } else if (hairId === 'wizard') {
            ctx.fillStyle = '#6d28d9'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.ellipse(0, -r * 0.94, r * 0.92, r * 0.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-r * 0.52, -r * 0.96); ctx.lineTo(0, -r * 1.78); ctx.lineTo(r * 0.52, -r * 0.96); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (hairId === 'cat') {
            ctx.fillStyle = '#ff2d78';
            ctx.beginPath(); ctx.moveTo(-r * 0.62, -r * 0.86); ctx.lineTo(-r * 0.48, -r * 1.42); ctx.lineTo(-r * 0.14, -r * 0.98); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(r * 0.62, -r * 0.86); ctx.lineTo(r * 0.48, -r * 1.42); ctx.lineTo(r * 0.14, -r * 0.98); ctx.closePath(); ctx.fill();
        } else if (hairId === 'astro') {
            ctx.strokeStyle = 'rgba(186,230,253,0.9)'; ctx.lineWidth = 2.4;
            ctx.fillStyle = 'rgba(186,230,253,0.16)';
            ctx.beginPath(); ctx.arc(0, -r * 0.44, r * 0.92, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        ctx.restore();
    }

    return { BODIES, HAIRS, SHIRTS, PANTS, SETS, DEFAULT_EQUIP, registerCustomSkins, getAllSets, drawCharacter };
})();
