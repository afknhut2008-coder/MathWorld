/* =========================================================
   MathWorld Animated Chibi Soldiers & Siege Tank Renderer
   (units-render.js)
   - Shared across game-online.html (Arena 2-4P) & game-duel.html (1v1)
   - Animated walking legs, swinging weapons, tower shield, wizard robe,
     and rolling tank treads — zero shadowBlur in Lite mode for 60fps!
   ========================================================= */
(function () {
    'use strict';

    function rr(ctx, x, y, w, h, r) {
        const rad = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rad, y);
        ctx.arcTo(x + w, y, x + w, y + h, rad);
        ctx.arcTo(x + w, y + h, x, y + h, rad);
        ctx.arcTo(x, y + h, x, y, rad);
        ctx.arcTo(x, y, x + w, y, rad);
        ctx.closePath();
    }

    function drawUnit(ctx, u, opts) {
        opts = opts || {};
        const t = opts.time || 0;
        const type = u.type || 'sword';
        const col = u.color || '#00f2ff';
        const hit = (u.hitFlash || 0) > 0;
        const frozen = (u.freezeT || 0) > 0;
        const elite = !!(u.elite || opts.giant);
        const raging = !!opts.raging;
        const facing = opts.facing === -1 ? -1 : 1;
        const sc = (opts.scale || 1) * (u.elite ? 1.22 : 1) * (opts.giant ? 1.25 : 1);
        const seed = (u.id || 1) * 1.73;

        const speedFreq = type === 'sword' ? 14 : type === 'archer' ? 13 : type === 'tank' ? 8.5 : 10.5;
        const step = frozen ? 0 : Math.sin(t * speedFreq + seed);
        const bob = frozen ? 0 : Math.abs(Math.cos(t * speedFreq + seed)) * 2.2;
        const swing = frozen ? 0 : Math.sin(t * (speedFreq * 0.9) + seed) * 0.42;

        ctx.save();
        ctx.translate(u.x, u.y);
        ctx.scale(sc, sc);

        // Ground shadow
        ctx.fillStyle = 'rgba(0,0,0,0.42)';
        ctx.beginPath();
        ctx.ellipse(0, type === 'titan' ? 17 : 13, type === 'titan' ? 20 : (type === 'tank' ? 14 : 11), 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Rage aura under feet
        if (raging) {
            ctx.strokeStyle = '#ffb703';
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.72;
            ctx.beginPath();
            ctx.ellipse(0, 12, 16 + Math.sin(t * 14) * 2, 6, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
        }

        // Elite golden halo under feet
        if (elite) {
            ctx.strokeStyle = '#ffe500';
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.75;
            ctx.beginPath();
            ctx.ellipse(0, type === 'titan' ? 17 : 13, type === 'titan' ? 23 : 15, 6, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
        }

        // Flip horizontally based on movement direction
        ctx.save();
        ctx.scale(facing, 1);

        const bodyFill = hit ? '#ffffff' : col;
        const darkTrim = '#0b1224';

        if (type === 'titan') {
            // ===== CHIẾN XA Σ (SIEGE TANK WITH ROLLING TREADS!) =====
            const vib = frozen ? 0 : Math.sin(t * 20 + seed) * 0.8;
            ctx.translate(0, vib);

            // Top & Bottom Treads
            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.6;
            rr(ctx, -20, -17, 40, 8, 3); ctx.fill(); ctx.stroke();
            rr(ctx, -20, 9, 40, 8, 3); ctx.fill(); ctx.stroke();

            // Moving tread cleats
            const off = frozen ? 0 : ((t * 36) % 8);
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 1.6;
            for (let gx = -16 + off; gx <= 17; gx += 8) {
                ctx.beginPath();
                ctx.moveTo(gx, -17); ctx.lineTo(gx, -9);
                ctx.moveTo(gx, 9); ctx.lineTo(gx, 17);
                ctx.stroke();
            }

            // Main armored hull
            ctx.fillStyle = hit ? '#ffffff' : '#111c36';
            ctx.strokeStyle = elite ? '#ffe500' : col;
            ctx.lineWidth = 2.4;
            rr(ctx, -18, -12, 36, 24, 6);
            ctx.fill(); ctx.stroke();

            // Front ram bumper
            ctx.fillStyle = bodyFill;
            ctx.fillRect(15, -9, 4, 18);

            // Twin Cannons
            ctx.fillStyle = '#94a3b8';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.2;
            ctx.fillRect(8, -6.5, 17, 4.5); ctx.strokeRect(8, -6.5, 17, 4.5);
            ctx.fillRect(8, 2, 17, 4.5); ctx.strokeRect(8, 2, 17, 4.5);
            ctx.fillStyle = '#ffe500';
            ctx.fillRect(23, -6, 3, 3.5);
            ctx.fillRect(23, 2.5, 3, 3.5);

            // Turret Dome + Σ emblem
            ctx.fillStyle = bodyFill;
            ctx.strokeStyle = darkTrim;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(-1, 0, 10.5, 0, Math.PI * 2);
            ctx.fill(); ctx.stroke();

            ctx.save();
            ctx.scale(facing, 1); // keep Σ readable!
            ctx.fillStyle = '#020617';
            ctx.font = '900 12px Chakra Petch, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('Σ', facing * -1, 0.5);
            ctx.restore();
        } else {
            // ===== HUMANOID CHIBI SOLDIERS WITH ANIMATED LEGS & WEAPONS =====
            const legSpread = type === 'tank' ? 4.8 : 3.8;
            const legLen = type === 'tank' ? 6.5 : 6;
            const lFootX = -legSpread + step * 4.2;
            const rFootX = legSpread - step * 4.2;
            const lFootY = 11 - Math.max(0, step) * 2.4;
            const rFootY = 11 - Math.max(0, -step) * 2.4;

            // Animated Legs + Boots
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = type === 'tank' ? 4.2 : 3.4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-legSpread * 0.7, 5); ctx.lineTo(lFootX, lFootY);
            ctx.moveTo(legSpread * 0.7, 5); ctx.lineTo(rFootX, rFootY);
            ctx.stroke();

            // Little glowing shoe tips
            ctx.fillStyle = bodyFill;
            ctx.beginPath(); ctx.arc(lFootX + 1.2, lFootY, type === 'tank' ? 2.6 : 2.1, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(rFootX + 1.2, rFootY, type === 'tank' ? 2.6 : 2.1, 0, Math.PI * 2); ctx.fill();

            ctx.translate(0, -bob);

            if (type === 'sword') {
                // Cape flutter behind
                ctx.fillStyle = col;
                ctx.globalAlpha = 0.65;
                ctx.beginPath();
                ctx.moveTo(-4, -3);
                ctx.lineTo(-13, 5 + step * 1.5);
                ctx.lineTo(-6, 7);
                ctx.closePath();
                ctx.fill();
                ctx.globalAlpha = 1;

                // Armored Body
                ctx.fillStyle = bodyFill; ctx.strokeStyle = darkTrim; ctx.lineWidth = 1.6;
                rr(ctx, -7, -4, 14, 11, 4); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#0f172a'; ctx.fillRect(-7, 2.5, 14, 2.5);

                // Head + Helmet Plume
                ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = darkTrim; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.arc(0, -8.5, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                // Helmet dome
                ctx.fillStyle = bodyFill;
                ctx.beginPath(); ctx.arc(0, -9.5, 6.6, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
                // Plume crest
                ctx.fillStyle = '#ffe500';
                ctx.beginPath(); ctx.ellipse(-1, -16, 4.5, 2.2, -0.25, 0, Math.PI * 2); ctx.fill();
                // Eyes
                ctx.fillStyle = '#020617';
                ctx.fillRect(1.5, -8.8, 1.8, 2.2);
                ctx.fillRect(4.3, -8.8, 1.8, 2.2);

                // Swinging Glowing Sword!
                ctx.save();
                ctx.translate(7, 0);
                ctx.rotate(-0.55 + swing);
                ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#020617'; ctx.lineWidth = 1.1;
                ctx.beginPath();
                ctx.moveTo(0, -2); ctx.lineTo(13, -1.5); ctx.lineTo(16, 0); ctx.lineTo(13, 1.5); ctx.lineTo(0, 2);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#ffe500'; ctx.fillRect(-1.5, -4, 3, 8);
                ctx.restore();

            } else if (type === 'archer') {
                // Quiver on back
                ctx.fillStyle = '#78350f'; ctx.strokeStyle = darkTrim; ctx.lineWidth = 1.2;
                ctx.save(); ctx.translate(-7, -3); ctx.rotate(-0.35);
                ctx.fillRect(-2, -6, 4, 10); ctx.strokeRect(-2, -6, 4, 10);
                ctx.restore();

                // Cloak Body
                ctx.fillStyle = bodyFill; ctx.strokeStyle = darkTrim; ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(-6, -4); ctx.lineTo(6, -4); ctx.lineTo(8, 7.5); ctx.lineTo(-8, 7.5);
                ctx.closePath(); ctx.fill(); ctx.stroke();

                // Head + Ranger Hood
                ctx.fillStyle = '#fde0b6'; ctx.strokeStyle = darkTrim; ctx.lineWidth = 1.4;
                ctx.beginPath(); ctx.arc(0.5, -8.5, 5.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.fillStyle = bodyFill;
                ctx.beginPath();
                ctx.arc(0, -9, 6.4, Math.PI * 0.72, Math.PI * 2.02);
                ctx.lineTo(-8.5, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
                // Eyes
                ctx.fillStyle = '#020617';
                ctx.fillRect(2, -8.8, 1.8, 2.2);

                // Curved Energy Bow + Arrow
                ctx.save();
                ctx.translate(7.5, -1);
                ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.2;
                ctx.beginPath(); ctx.arc(-2, 0, 9.5, -1.15, 1.15); ctx.stroke();
                ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(2, -8.5); ctx.lineTo(-2, 0); ctx.lineTo(2, 8.5); ctx.stroke();
                // Glowing arrow
                ctx.strokeStyle = '#ffe500'; ctx.lineWidth = 1.8;
                ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(12, 0); ctx.stroke();
                ctx.fillStyle = '#ffe500';
                ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(10, -2.5); ctx.lineTo(10, 2.5); ctx.closePath(); ctx.fill();
                ctx.restore();

            } else if (type === 'tank') {
                // Wide Heavy Armored Body
                ctx.fillStyle = hit ? '#ffffff' : '#1e293b';
                ctx.strokeStyle = bodyFill; ctx.lineWidth = 2.2;
                rr(ctx, -10.5, -5, 21, 13, 5); ctx.fill(); ctx.stroke();

                // Pauldron shoulder
                ctx.fillStyle = bodyFill; ctx.strokeStyle = darkTrim; ctx.lineWidth = 1.4;
                ctx.beginPath(); ctx.arc(-8.5, -3, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

                // Heavy Knight Helmet + Glowing Visor
                ctx.fillStyle = bodyFill; ctx.strokeStyle = darkTrim; ctx.lineWidth = 1.8;
                rr(ctx, -8, -16.5, 16, 12.5, 5); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#020617'; rr(ctx, -1, -12.5, 8.5, 3.8, 1.5); ctx.fill();
                ctx.fillStyle = '#ffe500'; ctx.fillRect(1, -11.5, 5.5, 1.8);

                // Huge Front Tower Shield with π!
                ctx.save();
                ctx.translate(10.5, -1 + step * 0.6);
                ctx.fillStyle = '#0f172a'; ctx.strokeStyle = bodyFill; ctx.lineWidth = 2.4;
                rr(ctx, -4.5, -11, 9.5, 22, 3.5); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#ffe500';
                ctx.font = '900 10px Chakra Petch, sans-serif';
                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.fillText('π', 0.3, 0.5);
                ctx.restore();

            } else if (type === 'mage') {
                // Flowing Wizard Robe
                ctx.fillStyle = bodyFill; ctx.strokeStyle = darkTrim; ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(-6, -4); ctx.lineTo(6, -4);
                ctx.lineTo(9.5, 9 + step * 0.7); ctx.lineTo(-9.5, 9 - step * 0.7);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                // Gold robe trim
                ctx.strokeStyle = '#ffe500'; ctx.lineWidth = 1.4;
                ctx.beginPath(); ctx.moveTo(-8.5, 7.5); ctx.lineTo(8.5, 7.5); ctx.stroke();

                // Face + Glowing Mage Eyes
                ctx.fillStyle = '#1e1b4b'; ctx.strokeStyle = darkTrim; ctx.lineWidth = 1.4;
                ctx.beginPath(); ctx.arc(0, -8.5, 5.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#ffe500';
                ctx.beginPath(); ctx.arc(1.8, -8.5, 1.4, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(4.6, -8.5, 1.4, 0, Math.PI * 2); ctx.fill();

                // Pointy Wizard Hat!
                ctx.fillStyle = hit ? '#ffffff' : '#3b0764';
                ctx.strokeStyle = bodyFill; ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(-10, -11.5); ctx.lineTo(10, -11.5); ctx.lineTo(-1, -23.5);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#ffe500'; ctx.fillRect(-6, -13.5, 12, 2);

                // Arcane Integral Staff (∫)
                ctx.save();
                ctx.translate(9, -2);
                ctx.rotate(0.15 + swing * 0.45);
                ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.2;
                ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, -10); ctx.stroke();
                const pulse = 5.2 + Math.sin(t * 9 + seed) * 1.1;
                ctx.fillStyle = '#bf5fff'; ctx.globalAlpha = 0.35;
                ctx.beginPath(); ctx.arc(0, -12, pulse + 2.5, 0, Math.PI * 2); ctx.fill();
                ctx.globalAlpha = 1;
                ctx.fillStyle = '#e9d5ff';
                ctx.beginPath(); ctx.arc(0, -12, pulse * 0.72, 0, Math.PI * 2); ctx.fill();
                ctx.restore();
            }
        }

        ctx.restore(); // undo facing flip

        // Elite Crown above head
        if (elite) {
            const cy = type === 'titan' ? -24 : (type === 'mage' ? -29 : -23);
            ctx.fillStyle = '#ffe500';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-6, cy + 4); ctx.lineTo(-7, cy - 2); ctx.lineTo(-2.5, cy + 1);
            ctx.lineTo(0, cy - 4); ctx.lineTo(2.5, cy + 1); ctx.lineTo(7, cy - 2);
            ctx.lineTo(6, cy + 4); ctx.closePath();
            ctx.fill(); ctx.stroke();
        }

        // Frozen crystal overlay
        if (frozen) {
            ctx.fillStyle = 'rgba(125, 211, 252, 0.36)';
            ctx.strokeStyle = '#7dd3fc';
            ctx.lineWidth = 1.8;
            const sz = type === 'titan' ? 22 : 15;
            rr(ctx, -sz, -sz, sz * 2, sz * 2, 5);
            ctx.fill(); ctx.stroke();
        }

        // Compact HP Bar above unit
        const barW = type === 'titan' ? 38 : (type === 'tank' ? 30 : 24);
        const barY = type === 'titan' ? -22 : (type === 'mage' ? -26 : -20);
        const pct = Math.max(0, Math.min(1, (u.hp || 0) / Math.max(1, u.maxHp || 1)));
        ctx.fillStyle = 'rgba(0,0,0,0.78)';
        ctx.fillRect(-barW / 2, barY, barW, 4);
        ctx.fillStyle = elite ? '#ffe500' : col;
        ctx.fillRect(-barW / 2, barY, barW * pct, 4);

        ctx.restore();
    }

    window.MWUnits = { drawUnit };
})();
