export { activateDefense, updateDefense, drawDefense } from './combat/defense.js';
export { activateAttack, updateAttack, drawAttack } from './combat/attack.js';

/**
 * Seleciona um item de defesa (shield, ghost) ou ataque (sword, magic) no HUD.
 */
export function selectCombatItem(runner, itemId) {
    if (itemId === 'shield' || itemId === 'ghost') {
        runner.equippedDefense = itemId;
        return true;
    }
    if (itemId === 'sword' || itemId === 'magic') {
        runner.equippedWeapon = { key: itemId };
        return true;
    }
    return false;
}
