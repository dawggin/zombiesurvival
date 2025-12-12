import { PlayerCharacter, Zombie, NPC, Weapon } from '../types/game.types';
import { distance } from '../utils/gameHelpers';

export class CombatSystem {
  static canAttack(weapon: Weapon | null, currentTime: number): boolean {
    if (!weapon) return false;
    if (weapon.durability <= 0) return false;

    const timeSinceLastAttack = currentTime - weapon.lastAttackTime;
    const attackCooldown = 1000 / weapon.attackSpeed; // milliseconds

    return timeSinceLastAttack >= attackCooldown;
  }

  static performAttack(
    attacker: PlayerCharacter | NPC,
    target: Zombie,
    currentTime: number
  ): { damage: number; weaponDamaged: boolean } | null {
    const weapon = attacker.equippedWeapon;

    if (!weapon || !this.canAttack(weapon, currentTime)) {
      return null;
    }

    // Check if target is in range
    const dist = distance(attacker.position, target.position);
    if (dist > weapon.range) {
      return null;
    }

    // Calculate damage
    const baseDamage = weapon.damage + attacker.stats.attack;
    const actualDamage = Math.max(1, baseDamage);

    // Update weapon
    weapon.lastAttackTime = currentTime;
    weapon.durability = Math.max(0, weapon.durability - 1);

    return {
      damage: actualDamage,
      weaponDamaged: true,
    };
  }

  static zombieAttack(
    zombie: Zombie,
    target: PlayerCharacter | NPC,
    currentTime: number
  ): number | null {
    const timeSinceLastAttack = currentTime - zombie.lastAttackTime;
    const attackCooldown = 1000; // 1 second

    if (timeSinceLastAttack < attackCooldown) {
      return null;
    }

    const dist = distance(zombie.position, target.position);
    if (dist > zombie.attackRange) {
      return null;
    }

    zombie.lastAttackTime = currentTime;

    // Calculate damage with defense
    const damage = Math.max(1, zombie.damage - target.stats.defense);
    return damage;
  }

  static applyDamage(character: PlayerCharacter | NPC, damage: number): boolean {
    character.stats.health = Math.max(0, character.stats.health - damage);
    return character.stats.health <= 0; // returns true if dead
  }

  static isWeaponBroken(weapon: Weapon): boolean {
    return weapon.durability <= 0;
  }

  static repairWeapon(weapon: Weapon, amount: number): void {
    weapon.durability = Math.min(weapon.maxDurability, weapon.durability + amount);
  }
}
