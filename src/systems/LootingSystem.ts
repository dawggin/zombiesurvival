import {
  LootContainer,
  InventoryItem,
  Position,
  ResourceItem,
  ClothingItem,
  ClothingSlot,
} from '../types/game.types';
import { generateId, randomChoice, randomInt } from '../utils/gameHelpers';
import { WeaponSystem } from './WeaponSystem';

export class LootingSystem {
  static createLootContainer(position: Position, tier: 'low' | 'medium' | 'high'): LootContainer {
    const items = this.generateLoot(tier);
    return {
      id: generateId(),
      position,
      items,
      isLooted: false,
      radius: 40,
    };
  }

  static generateLoot(tier: 'low' | 'medium' | 'high'): InventoryItem[] {
    const items: InventoryItem[] = [];
    const itemCount = tier === 'low' ? randomInt(1, 3) : tier === 'medium' ? randomInt(2, 5) : randomInt(3, 7);

    for (let i = 0; i < itemCount; i++) {
      const itemType = Math.random();

      if (itemType < 0.4) {
        // Resource
        items.push(this.generateResource(tier));
      } else if (itemType < 0.7) {
        // Weapon
        const weaponTier = tier === 'low' ? 'starting' : tier === 'medium' ? 'common' : 'rare';
        const weapons = WeaponSystem.getWeaponsByTier(weaponTier);
        items.push(randomChoice(weapons));
      } else {
        // Clothing
        items.push(this.generateClothing(tier));
      }
    }

    return items;
  }

  static generateResource(tier: 'low' | 'medium' | 'high'): ResourceItem {
    const resources = [
      { name: 'Wood', description: 'Basic building material' },
      { name: 'Metal Scraps', description: 'Useful for repairs and upgrades' },
      { name: 'Cloth', description: 'Can be used for clothing and bandages' },
      { name: 'Food', description: 'Restores health' },
      { name: 'Medicine', description: 'Heals injuries' },
      { name: 'Electronics', description: 'Advanced crafting material' },
    ];

    const resource = randomChoice(resources);
    const quantity = tier === 'low' ? randomInt(1, 5) : tier === 'medium' ? randomInt(3, 10) : randomInt(5, 15);

    return {
      id: generateId(),
      name: resource.name,
      type: 'resource',
      quantity,
      description: resource.description,
    };
  }

  static generateClothing(tier: 'low' | 'medium' | 'high'): ClothingItem {
    const slots: ClothingSlot[] = ['head', 'chest', 'legs', 'feet', 'hands'];
    const slot = randomChoice(slots);

    const clothingTypes: { [key in ClothingSlot]: string[] } = {
      head: ['Leather Cap', 'Tactical Helmet', 'Motorcycle Helmet', 'Hard Hat'],
      chest: ['Leather Jacket', 'Tactical Vest', 'Body Armor', 'Padded Jacket'],
      legs: ['Cargo Pants', 'Tactical Pants', 'Reinforced Jeans', 'Padded Pants'],
      feet: ['Combat Boots', 'Steel-Toe Boots', 'Tactical Boots', 'Running Shoes'],
      hands: ['Leather Gloves', 'Tactical Gloves', 'Work Gloves', 'Padded Gloves'],
    };

    const name = randomChoice(clothingTypes[slot]);
    const defenseBonus = tier === 'low' ? randomInt(5, 10) : tier === 'medium' ? randomInt(10, 20) : randomInt(20, 35);
    const maxDurability = tier === 'low' ? randomInt(50, 100) : tier === 'medium' ? randomInt(100, 200) : randomInt(200, 300);

    return {
      id: generateId(),
      name,
      slot,
      defenseBonus,
      durability: maxDurability,
      maxDurability,
    };
  }

  static canLoot(containerPos: Position, playerPos: Position, radius: number): boolean {
    const dx = containerPos.x - playerPos.x;
    const dy = containerPos.y - playerPos.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance <= radius;
  }
}
