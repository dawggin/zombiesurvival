// Core Types
export type Gender = 'male' | 'female';
export type WeaponType = 'melee' | 'ranged';
export type ClothingSlot = 'head' | 'chest' | 'legs' | 'feet' | 'hands';
export type NPCRole = 'builder' | 'scavenger' | 'guard' | 'medic' | 'none';
export type ExpeditionDifficulty = 'easy' | 'medium' | 'hard' | 'extreme';

// Position and Movement
export interface Position {
  x: number;
  y: number;
}

export interface Velocity {
  x: number;
  y: number;
}

// Character Stats
export interface CharacterStats {
  health: number;
  maxHealth: number;
  stamina: number;
  maxStamina: number;
  attack: number;
  defense: number;
  speed: number;
}

// Player Character
export interface PlayerCharacter {
  id: string;
  name: string;
  gender: Gender;
  position: Position;
  velocity: Velocity;
  rotation: number; // angle in radians
  stats: CharacterStats;
  level: number;
  experience: number;
  experienceToNextLevel: number;
  inventory: InventoryItem[];
  equippedWeapon: Weapon | null;
  equippedClothing: { [key in ClothingSlot]?: ClothingItem };
}

// Weapons
export interface Weapon {
  id: string;
  name: string;
  type: WeaponType;
  damage: number;
  durability: number;
  maxDurability: number;
  range: number;
  attackSpeed: number; // attacks per second
  lastAttackTime: number;
}

// Clothing/Armor
export interface ClothingItem {
  id: string;
  name: string;
  slot: ClothingSlot;
  defenseBonus: number;
  durability: number;
  maxDurability: number;
}

// Inventory
export type InventoryItem = Weapon | ClothingItem | ResourceItem;

export interface ResourceItem {
  id: string;
  name: string;
  type: 'resource';
  quantity: number;
  description: string;
}

// NPCs
export interface NPC {
  id: string;
  name: string;
  gender: Gender;
  position: Position;
  velocity: Velocity;
  rotation: number;
  stats: CharacterStats;
  role: NPCRole;
  isInParty: boolean;
  isRecruited: boolean;
  equippedWeapon: Weapon | null;
  inventory: InventoryItem[];
}

// Zombies
export interface Zombie {
  id: string;
  position: Position;
  velocity: Velocity;
  rotation: number;
  health: number;
  maxHealth: number;
  damage: number;
  speed: number;
  attackRange: number;
  detectionRange: number;
  experienceReward: number;
  lastAttackTime: number;
}

// Fortress
export interface FortressUpgrade {
  id: string;
  name: string;
  level: number;
  maxLevel: number;
  cost: { [resourceName: string]: number };
  description: string;
  benefit: string;
}

export interface Fortress {
  position: Position;
  health: number;
  maxHealth: number;
  level: number;
  upgrades: FortressUpgrade[];
  assignedNPCs: { [role in NPCRole]: NPC[] };
  storage: InventoryItem[];
}

// Expeditions
export interface Expedition {
  id: string;
  name: string;
  description: string;
  difficulty: ExpeditionDifficulty;
  recommendedLevel: number;
  duration: number; // in seconds
  rewards: {
    experience: number;
    guaranteedLoot: InventoryItem[];
    possibleLoot: InventoryItem[];
  };
  zombieCount: number;
  completed: boolean;
}

// Loot Containers
export interface LootContainer {
  id: string;
  position: Position;
  items: InventoryItem[];
  isLooted: boolean;
  radius: number; // interaction radius
}

// Game World
export interface GameWorld {
  width: number;
  height: number;
  zombies: Zombie[];
  npcs: NPC[];
  lootContainers: LootContainer[];
  obstacles: Obstacle[];
}

export interface Obstacle {
  id: string;
  position: Position;
  width: number;
  height: number;
  type: 'building' | 'wall' | 'tree' | 'rock';
}

// Game State
export interface GameState {
  isInitialized: boolean;
  isPaused: boolean;
  player: PlayerCharacter | null;
  fortress: Fortress;
  world: GameWorld;
  party: NPC[]; // max 5
  availableExpeditions: Expedition[];
  currentExpedition: Expedition | null;
  gameTime: number; // in seconds
  lastFrameTime: number;
}

// UI States
export interface MenuState {
  isInventoryOpen: boolean;
  isJobBoardOpen: boolean;
  isNPCManagementOpen: boolean;
  isFortressUpgradeOpen: boolean;
  isCharacterCreationOpen: boolean;
}

// Touch Controls
export interface TouchControl {
  identifier: number;
  startPosition: Position;
  currentPosition: Position;
  isActive: boolean;
}

export interface ControlsState {
  movement: TouchControl | null;
  attack: TouchControl | null;
}
