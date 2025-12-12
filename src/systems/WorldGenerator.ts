import { Zombie, NPC, LootContainer, GameWorld, Gender } from '../types/game.types';
import { generateId, randomPosition, randomInt, randomChoice } from '../utils/gameHelpers';
import { LootingSystem } from './LootingSystem';
import { WeaponSystem } from './WeaponSystem';

export class WorldGenerator {
  static generateWorld(width: number, height: number, playerLevel: number): GameWorld {
    const zombieCount = 20 + playerLevel * 5;
    const npcCount = 10;
    const lootContainerCount = 15;

    return {
      width,
      height,
      zombies: this.generateZombies(zombieCount, width, height, playerLevel),
      npcs: this.generateNPCs(npcCount, width, height),
      lootContainers: this.generateLootContainers(lootContainerCount, width, height, playerLevel),
      obstacles: [],
    };
  }

  static generateZombies(count: number, worldWidth: number, worldHeight: number, playerLevel: number): Zombie[] {
    const zombies: Zombie[] = [];

    for (let i = 0; i < count; i++) {
      const position = randomPosition(worldWidth, worldHeight);

      // Ensure zombies don't spawn too close to fortress (0, 0)
      if (Math.abs(position.x) < 200 && Math.abs(position.y) < 200) {
        continue;
      }

      const levelVariance = randomInt(-2, 3);
      const zombieLevel = Math.max(1, playerLevel + levelVariance);

      zombies.push({
        id: generateId(),
        position,
        velocity: { x: 0, y: 0 },
        rotation: 0,
        health: 50 + zombieLevel * 10,
        maxHealth: 50 + zombieLevel * 10,
        damage: 10 + zombieLevel * 2,
        speed: 40 + zombieLevel * 3,
        attackRange: 40,
        detectionRange: 300,
        experienceReward: 10 + zombieLevel * 5,
        lastAttackTime: 0,
      });
    }

    return zombies;
  }

  static generateNPCs(count: number, worldWidth: number, worldHeight: number): NPC[] {
    const npcs: NPC[] = [];
    const maleNames = [
      'Marcus', 'Jake', 'Ryan', 'Tom', 'Alex', 'David', 'Michael', 'Chris', 'Brandon', 'Jason',
    ];
    const femaleNames = [
      'Sarah', 'Emma', 'Lisa', 'Anna', 'Jessica', 'Rachel', 'Amy', 'Michelle', 'Ashley', 'Kelly',
    ];

    for (let i = 0; i < count; i++) {
      const position = randomPosition(worldWidth, worldHeight);

      // Ensure NPCs don't spawn too close to fortress
      if (Math.abs(position.x) < 200 && Math.abs(position.y) < 200) {
        continue;
      }

      const gender: Gender = Math.random() > 0.5 ? 'male' : 'female';
      const names = gender === 'male' ? maleNames : femaleNames;
      const name = randomChoice(names);

      const startingWeapon = randomChoice(WeaponSystem.getStartingWeapons());

      npcs.push({
        id: generateId(),
        name,
        gender,
        position,
        velocity: { x: 0, y: 0 },
        rotation: 0,
        stats: {
          health: randomInt(80, 120),
          maxHealth: randomInt(80, 120),
          stamina: 100,
          maxStamina: 100,
          attack: randomInt(8, 15),
          defense: randomInt(3, 8),
          speed: randomInt(80, 120),
        },
        role: 'none',
        isInParty: false,
        isRecruited: false,
        equippedWeapon: startingWeapon,
        inventory: [startingWeapon],
      });
    }

    return npcs;
  }

  static generateLootContainers(
    count: number,
    worldWidth: number,
    worldHeight: number,
    playerLevel: number
  ): LootContainer[] {
    const containers: LootContainer[] = [];

    for (let i = 0; i < count; i++) {
      const position = randomPosition(worldWidth, worldHeight);

      // Determine tier based on distance from fortress and player level
      const distanceFromFortress = Math.sqrt(position.x * position.x + position.y * position.y);
      let tier: 'low' | 'medium' | 'high';

      if (distanceFromFortress < 1000) {
        tier = 'low';
      } else if (distanceFromFortress < 2500) {
        tier = 'medium';
      } else {
        tier = 'high';
      }

      containers.push(LootingSystem.createLootContainer(position, tier));
    }

    return containers;
  }

  static spawnZombieWave(
    currentZombies: Zombie[],
    playerPosition: { x: number; y: number },
    waveSize: number,
    playerLevel: number
  ): Zombie[] {
    const newZombies: Zombie[] = [];

    for (let i = 0; i < waveSize; i++) {
      // Spawn zombies at a distance from player
      const angle = Math.random() * Math.PI * 2;
      const distance = 500 + Math.random() * 300;

      const position = {
        x: playerPosition.x + Math.cos(angle) * distance,
        y: playerPosition.y + Math.sin(angle) * distance,
      };

      const levelVariance = randomInt(-1, 2);
      const zombieLevel = Math.max(1, playerLevel + levelVariance);

      newZombies.push({
        id: generateId(),
        position,
        velocity: { x: 0, y: 0 },
        rotation: 0,
        health: 50 + zombieLevel * 10,
        maxHealth: 50 + zombieLevel * 10,
        damage: 10 + zombieLevel * 2,
        speed: 40 + zombieLevel * 3,
        attackRange: 40,
        detectionRange: 300,
        experienceReward: 10 + zombieLevel * 5,
        lastAttackTime: 0,
      });
    }

    return [...currentZombies, ...newZombies];
  }
}
