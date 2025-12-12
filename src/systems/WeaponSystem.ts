import { Weapon, WeaponType } from '../types/game.types';
import { generateId } from '../utils/gameHelpers';

export class WeaponSystem {
  static createWeapon(
    name: string,
    type: WeaponType,
    damage: number,
    range: number,
    attackSpeed: number,
    maxDurability: number
  ): Weapon {
    return {
      id: generateId(),
      name,
      type,
      damage,
      durability: maxDurability,
      maxDurability,
      range,
      attackSpeed,
      lastAttackTime: 0,
    };
  }

  static getStartingWeapons(): Weapon[] {
    return [
      this.createWeapon('Rusty Knife', 'melee', 10, 30, 1.5, 100),
      this.createWeapon('Baseball Bat', 'melee', 15, 35, 1.2, 150),
      this.createWeapon('Pistol', 'ranged', 20, 150, 2.0, 80),
    ];
  }

  static getCommonWeapons(): Weapon[] {
    return [
      this.createWeapon('Machete', 'melee', 25, 40, 1.8, 200),
      this.createWeapon('Crowbar', 'melee', 20, 35, 1.5, 250),
      this.createWeapon('Shotgun', 'ranged', 40, 120, 0.8, 100),
      this.createWeapon('Rifle', 'ranged', 30, 200, 1.5, 120),
      this.createWeapon('Crossbow', 'ranged', 35, 180, 1.0, 150),
    ];
  }

  static getRareWeapons(): Weapon[] {
    return [
      this.createWeapon('Katana', 'melee', 45, 45, 2.5, 300),
      this.createWeapon('Fire Axe', 'melee', 50, 40, 1.3, 350),
      this.createWeapon('Assault Rifle', 'ranged', 35, 220, 3.0, 200),
      this.createWeapon('Sniper Rifle', 'ranged', 70, 300, 0.5, 150),
      this.createWeapon('Compound Bow', 'ranged', 45, 200, 1.8, 250),
    ];
  }

  static getWeaponsByTier(tier: 'starting' | 'common' | 'rare'): Weapon[] {
    switch (tier) {
      case 'starting':
        return this.getStartingWeapons();
      case 'common':
        return this.getCommonWeapons();
      case 'rare':
        return this.getRareWeapons();
      default:
        return this.getStartingWeapons();
    }
  }
}
