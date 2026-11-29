/* ============================================================
 * MathWorld Brotato Character & Skin System (MWSkins)
 * - Tùy chỉnh nhân vật: Thân, Đầu/Tóc, Áo, Quần + 10 Bộ Cả Set
 *   (J97, Sếp Tùng, Tung Tung, Minion, Mèo Máy Xanh, Chuột Điện,
 *    Ninja, Cyber Robot, Phi Hành Gia, Đại Pháp Sư ∫)
 * ============================================================ */
window.MWSkins = (function () {
    'use strict';

    const BODIES = [
        { id: 'potato', name: 'Khoai Classic', color: '#e6b88a', stroke: '#8c5a2b', price: 0 },
        { id: 'cyan',   name: 'Băng Neon',     color: '#67e8f9', stroke: '#0891b2', price: 30 },
        { id: 'gold',   name: 'Vàng Hoàng Kim',color: '#fde047', stroke: '#ca8a04', price: 50 },
        { id: 'pink',   name: 'Hồng Đào Cute', color: '#f9a8d4', stroke: '#db2777', price: 40 },
        { id: 'mint',   name: 'Xanh Bạc Hà',   color: '#6ee7b7', stroke: '#059669', price: 40 },
        { id: 'galaxy', name: 'Vũ Trụ Tím',    color: '#c084fc', stroke: '#6b21a8', price: 70 }
    ];

    const HAIRS = [
        { id: 'none',    name: 'Trọc Vui Vẻ',   ico: '🥚', price: 0 },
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
        { id: 'none',    name: 'Áo Cơ Bản',     color: '#334155', accent: '#64748b', price: 0 },
        { id: 'white',   name: 'Áo Thun Trắng', color: '#f8fafc', accent: '#cbd5e1', price: 25 },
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
        { id: 'none',    name: 'Quần Cơ Bản',   color: '#1e293b', price: 0 },
        { id: 'jeans',   name: 'Jean Xanh',     color: '#2563eb', price: 25 },
        { id: 'black',   name: 'Jogger Đen',    color: '#0f172a', price: 35 },
        { id: 'gold',    name: 'Quần Vàng Sọc', color: '#eab308', price: 55 },
        { id: 'red',     name: 'Short Thể Thao',color: '#e11d48', price: 35 },
        { id: 'white',   name: 'Quần Âu Trắng', color: '#e2e8f0', price: 50 },
        { id: 'purple',  name: 'Quần Tím Neon', color: '#7c3aed', price: 45 },
        { id: 'steel',   name: 'Quần Giáp Thép',color: '#64748b', price: 65 }
    ];

    // 10 GÓI CẢ BỘ ĐẶC BIỆT (FULL SETS)
    const SETS = [
        { id: 'none',     name: 'Tự Phối Đồ',      ico: '🎨', price: 0,   desc: 'Dùng đồ Thân + Tóc + Áo + Quần bạn tự phối.' },
        { id: 'j97',      name: 'Bộ Jack J97',     ico: '🎤', price: 140, desc: 'Tóc bạch kim rẽ ngôi, áo khoác sao 97 & hào quang đom đóm vàng!' },
        { id: 'sontung',  name: 'Bộ Sếp Tùng',     ico: '👑', price: 150, desc: 'Tóc vuốt lịch lãm, kính râm ngầu, vest hồng-trắng & hào quang Sky!' },
        { id: 'tungtung', name: 'Tung Tung Sahur', ico: '🪵', price: 120, desc: 'Thân gỗ nâu hài hước, mắt to tròn, cầm chày gỗ meme cực chất!' },
        { id: 'minion',   name: 'Bộ Minion Vàng',  ico: '🍌', price: 130, desc: 'Thân vàng rực, kính tròn đặc trưng, quần yếm xanh & tóc 3 sợi!' },
        { id: 'doremon',  name: 'Mèo Máy Xanh',    ico: '🐱', price: 140, desc: 'Thân xanh dương, túi thần kỳ bụng trắng, chuông vàng & ria mèo!' },
        { id: 'pika',     name: 'Chuột Điện Vàng', ico: '⚡', price: 130, desc: 'Tai dài chóp đen, má hồng đỏ rực & tia sét vàng!' },
        { id: 'ninja',    name: 'Ninja Làng Lá',   ico: '🥷', price: 125, desc: 'Băng đô kim loại, áo cam-đen rực lửa & hào quang chakra!' },
        { id: 'cyber',    name: 'Cyber Robot 2099',ico: '🤖', price: 160, desc: 'Visor LED xanh phát sáng, giáp thép tương lai!' },
        { id: 'astro',    name: 'Phi Hành Gia',    ico: '👨‍🚀', price: 145, desc: 'Mũ kính không gian trong suốt, đồ du hành vũ trụ!' },
        { id: 'mage',     name: 'Đại Pháp Sư ∫',   ico: '🧙', price: 155, desc: 'Mũ chóp sao tím, áo choàng huyền bí & vòng công thức!' }
    ];

    const DEFAULT_EQUIP = { body: 'potato', hair: 'none', shirt: 'none', pants: 'none', set: 'none' };

    function getMap(arr) { return Object.fromEntries(arr.map(x => [x.id, x])); }
    const BODY_MAP = getMap(BODIES), HAIR_MAP = getMap(HAIRS), SHIRT_MAP = getMap(SHIRTS), PANTS_MAP = getMap(PANTS), SET_MAP = getMap(SETS);

    // Vẽ nhân vật Brotato (dùng cho cả Canvas Game 60fps & Preview trong Tài khoản!)
    function drawCharacter(ctx, x, y, r, equip, opts = {}) {
        const eq = { ...DEFAULT_EQUIP, ...(equip || {}) };
        const t = opts.time || 0;
        const bob = opts.moving ? Math.sin(t * 14) * (r * 0.08) : Math.sin(t * 3) * (r * 0.04);
        const set = eq.set && eq.set !== 'none' ? eq.set : null;

        ctx.save();
        ctx.translate(x, y + bob);

        // Ground shadow
        ctx.fillStyle = 'rgba(0,0,0,0.38)';
        ctx.beginPath(); ctx.ellipse(0, r * 0.92, r * 0.78, r * 0.25, 0, 0, Math.PI * 2); ctx.fill();

        // Special Set Auras
        if (set === 'j97') {
            for (let i = 0; i < 4; i++) {
                const a = t * 2.2 + i * 1.57;
                ctx.fillStyle = '#fde047';
                ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.35, Math.sin(a) * r * 1.1, r * 0.12, 0, Math.PI * 2); ctx.fill();
            }
        } else if (set === 'sontung') {
            ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, r * 1.25 + Math.sin(t * 5) * 2, 0, Math.PI * 2); ctx.stroke();
        } else if (set === 'ninja' || set === 'mage') {
            ctx.strokeStyle = set === 'ninja' ? 'rgba(249,115,22,0.55)' : 'rgba(191,95,255,0.6)';
            ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
            ctx.beginPath(); ctx.arc(0, 0, r * 1.25, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        }

        // Determine colors from Set or Mix-and-Match
        const bodyDef = BODY_MAP[eq.body] || BODIES[0];
        let bodyCol = bodyDef.color, bodyStroke = bodyDef.stroke;
        let shirtCol = (SHIRT_MAP[eq.shirt] || SHIRTS[0]).color;
        let shirtAcc = (SHIRT_MAP[eq.shirt] || SHIRTS[0]).accent;
        let pantsCol = (PANTS_MAP[eq.pants] || PANTS[0]).color;

        if (set === 'j97')      { bodyCol = '#fde68a'; bodyStroke = '#92400e'; shirtCol = '#0f172a'; shirtAcc = '#facc15'; pantsCol = '#020617'; }
        else if (set === 'sontung') { bodyCol = '#fed7aa'; bodyStroke = '#9a3412'; shirtCol = '#fdf2f8'; shirtAcc = '#f43f5e'; pantsCol = '#1e293b'; }
        else if (set === 'tungtung'){ bodyCol = '#a16207'; bodyStroke = '#451a03'; shirtCol = '#854d0e'; shirtAcc = '#713f12'; pantsCol = '#713f12'; }
        else if (set === 'minion')  { bodyCol = '#facc15'; bodyStroke = '#a16207'; shirtCol = '#2563eb'; shirtAcc = '#1d4ed8'; pantsCol = '#1d4ed8'; }
        else if (set === 'doremon') { bodyCol = '#0ea5e9'; bodyStroke = '#0369a1'; shirtCol = '#0ea5e9'; shirtAcc = '#facc15'; pantsCol = '#0ea5e9'; }
        else if (set === 'pika')    { bodyCol = '#fde047'; bodyStroke = '#a16207'; shirtCol = '#fde047'; shirtAcc = '#ef4444'; pantsCol = '#fde047'; }
        else if (set === 'ninja')   { bodyCol = '#fed7aa'; bodyStroke = '#7c2d12'; shirtCol = '#f97316'; shirtAcc = '#0f172a'; pantsCol = '#0f172a'; }
        else if (set === 'cyber')   { bodyCol = '#334155'; bodyStroke = '#00f2ff'; shirtCol = '#0f172a'; shirtAcc = '#00f2ff'; pantsCol = '#1e293b'; }
        else if (set === 'astro')   { bodyCol = '#f8fafc'; bodyStroke = '#64748b'; shirtCol = '#f1f5f9'; shirtAcc = '#f97316'; pantsCol = '#cbd5e1'; }
        else if (set === 'mage')    { bodyCol = '#e9d5ff'; bodyStroke = '#6b21a8'; shirtCol = '#581c87'; shirtAcc = '#facc15'; pantsCol = '#3b0764'; }

        // 1. Feet / Legs (animated walking!)
        const legSwing = opts.moving ? Math.sin(t * 16) * r * 0.22 : 0;
        ctx.fillStyle = pantsCol;
        ctx.beginPath(); ctx.ellipse(-r * 0.32, r * 0.78 + legSwing, r * 0.22, r * 0.16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(r * 0.32, r * 0.78 - legSwing, r * 0.22, r * 0.16, 0, 0, Math.PI * 2); ctx.fill();

        // 2. Potato / Character Body
        ctx.fillStyle = bodyCol;
        ctx.strokeStyle = opts.flash ? '#ffffff' : bodyStroke;
        ctx.lineWidth = Math.max(2, r * 0.12);
        ctx.beginPath();
        if (set === 'tungtung') {
            ctx.roundRect(-r * 0.62, -r * 1.05, r * 1.24, r * 1.85, r * 0.35);
        } else {
            ctx.ellipse(0, 0, r * 0.88, r * 0.96, 0, 0, Math.PI * 2);
        }
        ctx.fill(); ctx.stroke();

        // 3. Pants & Shirt overlay on lower body
        if (set !== 'tungtung' && set !== 'doremon' && set !== 'pika') {
            ctx.save();
            ctx.beginPath(); ctx.ellipse(0, 0, r * 0.84, r * 0.92, 0, 0, Math.PI * 2); ctx.clip();
            // Shirt band
            if (eq.shirt !== 'none' || set) {
                ctx.fillStyle = shirtCol;
                ctx.fillRect(-r, r * 0.15, r * 2, r * 0.55);
                ctx.fillStyle = shirtAcc;
                ctx.fillRect(-r * 0.16, r * 0.15, r * 0.32, r * 0.45);
            }
            // Pants band
            if (eq.pants !== 'none' || set) {
                ctx.fillStyle = pantsCol;
                ctx.fillRect(-r, r * 0.58, r * 2, r * 0.5);
            }
            // Special badge on J97 / jersey97
            if (set === 'j97' || eq.shirt === 'jersey97') {
                ctx.fillStyle = '#facc15'; ctx.font = `900 ${Math.round(r * 0.4)}px Orbitron,sans-serif`;
                ctx.textAlign = 'center'; ctx.fillText('97', 0, r * 0.52);
            }
            ctx.restore();
        }

        // 4. Special Set Body Details
        if (set === 'doremon') {
            // White face/belly + pocket + red collar + yellow bell
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.ellipse(0, r * 0.22, r * 0.66, r * 0.64, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(0, r * 0.36, r * 0.34, 0, Math.PI); ctx.closePath(); ctx.stroke();
            ctx.fillStyle = '#ef4444'; ctx.fillRect(-r * 0.65, r * 0.08, r * 1.3, r * 0.14);
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, r * 0.18, r * 0.16, 0, Math.PI * 2); ctx.fill();
        } else if (set === 'pika') {
            // Pointy ears + red cheeks
            ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.75); ctx.lineTo(-r * 0.85, -r * 1.45); ctx.lineTo(-r * 0.15, -r * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(r * 0.5, -r * 0.75); ctx.lineTo(r * 0.85, -r * 1.45); ctx.lineTo(r * 0.15, -r * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.arc(-r * 0.46, -r * 0.05, r * 0.15, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(r * 0.46, -r * 0.05, r * 0.15, 0, Math.PI * 2); ctx.fill();
        } else if (set === 'tungtung') {
            // Wood bat on right side
            ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 1.5;
            ctx.save(); ctx.translate(r * 0.82, r * 0.1); ctx.rotate(0.25);
            ctx.roundRect(-r * 0.14, -r * 0.65, r * 0.28, r * 1.05, 4); ctx.fill(); ctx.stroke();
            ctx.restore();
        }

        // 5. Eyes & Face (Brotato style!)
        if (set === 'minion') {
            // Iconic Minion Goggles!
            ctx.fillStyle = '#1e293b'; ctx.fillRect(-r * 0.85, -r * 0.36, r * 1.7, r * 0.2);
            ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(-r * 0.24, -r * 0.26, r * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(r * 0.24, -r * 0.26, r * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(-r * 0.24, -r * 0.26, r * 0.1, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(r * 0.24, -r * 0.26, r * 0.1, 0, Math.PI * 2); ctx.fill();
            // 3 little hairs
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(0, -r * 0.92); ctx.lineTo(0, -r * 1.2); ctx.moveTo(-4, -r * 0.9); ctx.lineTo(-9, -r * 1.15); ctx.moveTo(4, -r * 0.9); ctx.lineTo(9, -r * 1.15); ctx.stroke();
        } else if (set === 'cyber') {
            ctx.fillStyle = '#00f2ff';
            ctx.roundRect(-r * 0.56, -r * 0.38, r * 1.12, r * 0.28, 5); ctx.fill();
        } else if (set === 'sontung') {
            // Cool sunglasses!
            ctx.fillStyle = '#020617';
            ctx.fillRect(-r * 0.56, -r * 0.36, r * 0.46, r * 0.24);
            ctx.fillRect(r * 0.10, -r * 0.36, r * 0.46, r * 0.24);
            ctx.fillRect(-r * 0.12, -r * 0.28, r * 0.24, r * 0.06);
        } else {
            const eyeY = set === 'tungtung' ? -r * 0.42 : -r * 0.24;
            const eyeR = set === 'tungtung' ? r * 0.2 : r * 0.13;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(-r * 0.28, eyeY, eyeR, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(r * 0.28, eyeY, eyeR, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#020617';
            ctx.beginPath(); ctx.arc(-r * 0.26, eyeY, eyeR * 0.55, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(r * 0.30, eyeY, eyeR * 0.55, 0, Math.PI * 2); ctx.fill();
            if (set === 'doremon') {
                ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(0, -r * 0.08, r * 0.12, 0, Math.PI * 2); ctx.fill();
            }
        }
        // Cute mouth
        if (set !== 'cyber') {
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(1.5, r * 0.08);
            ctx.beginPath(); ctx.arc(0, -r * 0.02, r * 0.18, 0.15, Math.PI - 0.15); ctx.stroke();
        }

        // 6. Hair / Hat (from Set or selected Hair)
        const hairId = set === 'j97' ? 'j97hair'
            : set === 'sontung' ? 'spiky'
            : set === 'ninja' ? 'ninja'
            : set === 'mage' ? 'wizard'
            : set === 'astro' ? 'astro'
            : (set ? 'none' : eq.hair);

        if (hairId === 'spiky') {
            ctx.fillStyle = set === 'sontung' ? '#0f172a' : '#00f2ff';
            ctx.beginPath();
            ctx.moveTo(-r * 0.65, -r * 0.68); ctx.lineTo(-r * 0.45, -r * 1.25); ctx.lineTo(-r * 0.12, -r * 0.9);
            ctx.lineTo(0, -r * 1.35); ctx.lineTo(r * 0.22, -r * 0.9); ctx.lineTo(r * 0.55, -r * 1.22); ctx.lineTo(r * 0.65, -r * 0.68);
            ctx.closePath(); ctx.fill();
        } else if (hairId === 'j97hair') {
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(0, -r * 0.65, r * 0.72, Math.PI, 0); ctx.lineTo(r * 0.68, -r * 0.4); ctx.lineTo(0, -r * 0.65); ctx.lineTo(-r * 0.68, -r * 0.4); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (hairId === 'bowl') {
            ctx.fillStyle = '#1e293b';
            ctx.beginPath(); ctx.arc(0, -r * 0.58, r * 0.78, Math.PI, 0); ctx.closePath(); ctx.fill();
        } else if (hairId === 'crown') {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-r * 0.5, -r * 0.8); ctx.lineTo(-r * 0.55, -r * 1.25); ctx.lineTo(-r * 0.2, -r * 1.0);
            ctx.lineTo(0, -r * 1.35); ctx.lineTo(r * 0.2, -r * 1.0); ctx.lineTo(r * 0.55, -r * 1.25); ctx.lineTo(r * 0.5, -r * 0.8);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (hairId === 'cap') {
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.arc(0, -r * 0.66, r * 0.76, Math.PI, 0); ctx.fill();
            ctx.fillRect(-r * 0.2, -r * 0.74, r * 1.15, r * 0.18);
        } else if (hairId === 'ninja') {
            ctx.fillStyle = '#0f172a'; ctx.fillRect(-r * 0.8, -r * 0.68, r * 1.6, r * 0.22);
            ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-r * 0.34, -r * 0.65, r * 0.68, r * 0.16);
        } else if (hairId === 'wizard') {
            ctx.fillStyle = '#6d28d9'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.ellipse(0, -r * 0.76, r * 0.95, r * 0.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-r * 0.55, -r * 0.78); ctx.lineTo(0, -r * 1.65); ctx.lineTo(r * 0.55, -r * 0.78); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (hairId === 'cat') {
            ctx.fillStyle = '#ff2d78';
            ctx.beginPath(); ctx.moveTo(-r * 0.62, -r * 0.7); ctx.lineTo(-r * 0.5, -r * 1.25); ctx.lineTo(-r * 0.15, -r * 0.85); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(r * 0.62, -r * 0.7); ctx.lineTo(r * 0.5, -r * 1.25); ctx.lineTo(r * 0.15, -r * 0.85); ctx.closePath(); ctx.fill();
        } else if (hairId === 'astro') {
            ctx.strokeStyle = 'rgba(186,230,253,0.85)'; ctx.lineWidth = 2.5;
            ctx.fillStyle = 'rgba(186,230,253,0.18)';
            ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.05, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        ctx.restore();
    }

    return { BODIES, HAIRS, SHIRTS, PANTS, SETS, DEFAULT_EQUIP, drawCharacter };
})();
