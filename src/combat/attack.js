// Copyright (c) 2014 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Based on the original Chromium T-Rex Runner (extracted by @liuwayong).
// Modified and extended version (c) 2026 vndmtrx — all modifications
// (combat system, HUD, power-ups, Web Audio SFX, localStorage) by vndmtrx.

import { COMBAT_TIMINGS } from '../constants.js';

/**
 * Ativa o ataque selecionado (Espada ou Magia) se houver carga e não estiver em cooldown.
 */
export function activateAttack(runner) {
    if (runner.crashed || !runner.started) {
        return false;
    }

    const weaponKey = runner.equippedWeapon.key;
    if (weaponKey === 'sword') {
        if (runner.inventory.sword > 0 && runner.meleeActiveTimer <= 0 && runner.meleeCooldown <= 0) {
            runner.inventory.sword -= 1;
            runner.meleeActiveTimer = COMBAT_TIMINGS.SWORD_DURATION;
            runner.saveInventory();
            runner.playSynthSfx('sword');
            return true;
        }
    } else if (weaponKey === 'magic') {
        if (runner.inventory.magic > 0 && runner.rangedCooldown <= 0) {
            runner.inventory.magic -= 1;
            runner.rangedCooldown = COMBAT_TIMINGS.MAGIC_COOLDOWN;
            runner.projectiles.push({
                x: runner.tRex.xPos + runner.tRex.config.WIDTH + 6,
                y: runner.tRex.yPos + 18,
                radius: 5,
                speed: 10
            });
            runner.saveInventory();
            runner.playSynthSfx('magic');
            return true;
        }
    }

    return false;
}

/**
 * Atualiza timers de espada, cooldowns e projéteis de magia.
 */
export function updateAttack(runner, deltaTime) {
    if (runner.meleeActiveTimer > 0) {
        runner.meleeActiveTimer = Math.max(0, runner.meleeActiveTimer - deltaTime);
        if (runner.meleeActiveTimer === 0) {
            runner.meleeCooldown = COMBAT_TIMINGS.SWORD_COOLDOWN;
        }
    } else if (runner.meleeCooldown > 0) {
        runner.meleeCooldown = Math.max(0, runner.meleeCooldown - deltaTime);
    }

    if (runner.rangedCooldown > 0) {
        runner.rangedCooldown = Math.max(0, runner.rangedCooldown - deltaTime);
    }

    for (let p = runner.projectiles.length - 1; p >= 0; p--) {
        const proj = runner.projectiles[p];
        proj.x += proj.speed * (deltaTime / 16.666);
        proj.radius = Math.min(12, proj.radius + 0.08 * (deltaTime / 16.666));
        if (proj.x > runner.dimensions.WIDTH + 20) {
            runner.projectiles.splice(p, 1);
        }
    }
}

/**
 * Desenha o golpe de espada e os projéteis de magia.
 */
export function drawAttack(ctx, runner) {
    if (runner.meleeActiveTimer > 0) {
        ctx.save();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(
            runner.tRex.xPos + runner.tRex.config.WIDTH + 10,
            runner.tRex.yPos + 20,
            22,
            -Math.PI / 2.5,
            Math.PI / 2.5
        );
        ctx.stroke();
        ctx.restore();
    }

    for (let p = 0; p < runner.projectiles.length; p++) {
        const proj = runner.projectiles[p];
        ctx.save();
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, proj.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}
