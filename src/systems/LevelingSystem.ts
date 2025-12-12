import { PlayerCharacter } from '../types/game.types';

export class LevelingSystem {
  static calculateExperienceForLevel(level: number): number {
    // Exponential scaling: base 100 * level^1.5
    return Math.floor(100 * Math.pow(level, 1.5));
  }

  static getExperienceReward(zombieLevel: number, baseReward: number): number {
    return Math.floor(baseReward * (1 + zombieLevel * 0.1));
  }

  static getExpeditionReward(difficulty: string, baseReward: number): number {
    const multipliers: { [key: string]: number } = {
      easy: 1.0,
      medium: 1.5,
      hard: 2.0,
      extreme: 3.0,
    };
    return Math.floor(baseReward * (multipliers[difficulty] || 1.0));
  }

  static checkLevelUp(player: PlayerCharacter): boolean {
    return player.experience >= player.experienceToNextLevel;
  }

  static applyLevelUpBonuses(player: PlayerCharacter): void {
    player.level += 1;
    player.experience -= player.experienceToNextLevel;
    player.experienceToNextLevel = this.calculateExperienceForLevel(player.level + 1);

    // Stat increases
    player.stats.maxHealth += 20;
    player.stats.health = player.stats.maxHealth;
    player.stats.maxStamina += 10;
    player.stats.stamina = player.stats.maxStamina;
    player.stats.attack += 5;
    player.stats.defense += 3;
    player.stats.speed += 2;
  }
}
