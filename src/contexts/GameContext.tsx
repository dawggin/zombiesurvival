import React, { createContext, useContext, useReducer, useCallback, useEffect, useRef } from 'react';
import {
  GameState,
  MenuState,
  ControlsState,
  PlayerCharacter,
  NPC,
  Zombie,
  InventoryItem,
  Weapon,
  ClothingItem,
  Expedition,
  Position,
} from '../types/game.types';

// Initial States
const initialGameState: GameState = {
  isInitialized: false,
  isPaused: false,
  player: null,
  fortress: {
    position: { x: 0, y: 0 },
    health: 1000,
    maxHealth: 1000,
    level: 1,
    upgrades: [],
    assignedNPCs: {
      builder: [],
      scavenger: [],
      guard: [],
      medic: [],
      none: [],
    },
    storage: [],
  },
  world: {
    width: 5000,
    height: 5000,
    zombies: [],
    npcs: [],
    lootContainers: [],
    obstacles: [],
  },
  party: [],
  availableExpeditions: [],
  currentExpedition: null,
  gameTime: 0,
  lastFrameTime: 0,
};

const initialMenuState: MenuState = {
  isInventoryOpen: false,
  isJobBoardOpen: false,
  isNPCManagementOpen: false,
  isFortressUpgradeOpen: false,
  isCharacterCreationOpen: true,
};

const initialControlsState: ControlsState = {
  movement: null,
  attack: null,
};

// Action Types
type GameAction =
  | { type: 'INITIALIZE_GAME'; payload: { player: PlayerCharacter } }
  | { type: 'UPDATE_PLAYER_POSITION'; payload: Position }
  | { type: 'UPDATE_PLAYER_ROTATION'; payload: number }
  | { type: 'UPDATE_PLAYER_STATS'; payload: Partial<PlayerCharacter> }
  | { type: 'ADD_EXPERIENCE'; payload: number }
  | { type: 'LEVEL_UP' }
  | { type: 'EQUIP_WEAPON'; payload: Weapon | null }
  | { type: 'EQUIP_CLOTHING'; payload: ClothingItem }
  | { type: 'ADD_TO_INVENTORY'; payload: InventoryItem }
  | { type: 'REMOVE_FROM_INVENTORY'; payload: string }
  | { type: 'RECRUIT_NPC'; payload: NPC }
  | { type: 'ADD_TO_PARTY'; payload: NPC }
  | { type: 'REMOVE_FROM_PARTY'; payload: string }
  | { type: 'ASSIGN_NPC_ROLE'; payload: { npcId: string; role: NPC['role'] } }
  | { type: 'UPDATE_ZOMBIES'; payload: Zombie[] }
  | { type: 'ADD_ZOMBIE'; payload: Zombie }
  | { type: 'REMOVE_ZOMBIE'; payload: string }
  | { type: 'DAMAGE_ZOMBIE'; payload: { id: string; damage: number } }
  | { type: 'UPDATE_FORTRESS'; payload: Partial<GameState['fortress']> }
  | { type: 'START_EXPEDITION'; payload: Expedition }
  | { type: 'COMPLETE_EXPEDITION' }
  | { type: 'UPDATE_GAME_TIME'; payload: number }
  | { type: 'TOGGLE_PAUSE' }
  | { type: 'UPDATE_WORLD'; payload: Partial<GameState['world']> };

type MenuAction =
  | { type: 'TOGGLE_INVENTORY' }
  | { type: 'TOGGLE_JOB_BOARD' }
  | { type: 'TOGGLE_NPC_MANAGEMENT' }
  | { type: 'TOGGLE_FORTRESS_UPGRADE' }
  | { type: 'CLOSE_CHARACTER_CREATION' }
  | { type: 'CLOSE_ALL_MENUS' };

type ControlsAction =
  | { type: 'SET_MOVEMENT_CONTROL'; payload: ControlsState['movement'] }
  | { type: 'SET_ATTACK_CONTROL'; payload: ControlsState['attack'] }
  | { type: 'CLEAR_MOVEMENT_CONTROL' }
  | { type: 'CLEAR_ATTACK_CONTROL' };

// Reducers
function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'INITIALIZE_GAME':
      return {
        ...state,
        isInitialized: true,
        player: action.payload.player,
      };

    case 'UPDATE_PLAYER_POSITION':
      if (!state.player) return state;
      return {
        ...state,
        player: {
          ...state.player,
          position: action.payload,
        },
      };

    case 'UPDATE_PLAYER_ROTATION':
      if (!state.player) return state;
      return {
        ...state,
        player: {
          ...state.player,
          rotation: action.payload,
        },
      };

    case 'UPDATE_PLAYER_STATS':
      if (!state.player) return state;
      return {
        ...state,
        player: {
          ...state.player,
          ...action.payload,
        },
      };

    case 'ADD_EXPERIENCE':
      if (!state.player) return state;
      const newExp = state.player.experience + action.payload;
      const shouldLevelUp = newExp >= state.player.experienceToNextLevel;

      if (shouldLevelUp) {
        const newLevel = state.player.level + 1;
        const remainingExp = newExp - state.player.experienceToNextLevel;
        return {
          ...state,
          player: {
            ...state.player,
            level: newLevel,
            experience: remainingExp,
            experienceToNextLevel: Math.floor(state.player.experienceToNextLevel * 1.5),
            stats: {
              ...state.player.stats,
              maxHealth: state.player.stats.maxHealth + 20,
              health: state.player.stats.maxHealth + 20,
              maxStamina: state.player.stats.maxStamina + 10,
              stamina: state.player.stats.maxStamina + 10,
              attack: state.player.stats.attack + 5,
              defense: state.player.stats.defense + 3,
            },
          },
        };
      }

      return {
        ...state,
        player: {
          ...state.player,
          experience: newExp,
        },
      };

    case 'EQUIP_WEAPON':
      if (!state.player) return state;
      return {
        ...state,
        player: {
          ...state.player,
          equippedWeapon: action.payload,
        },
      };

    case 'EQUIP_CLOTHING':
      if (!state.player) return state;
      return {
        ...state,
        player: {
          ...state.player,
          equippedClothing: {
            ...state.player.equippedClothing,
            [action.payload.slot]: action.payload,
          },
        },
      };

    case 'ADD_TO_INVENTORY':
      if (!state.player) return state;
      return {
        ...state,
        player: {
          ...state.player,
          inventory: [...state.player.inventory, action.payload],
        },
      };

    case 'REMOVE_FROM_INVENTORY':
      if (!state.player) return state;
      return {
        ...state,
        player: {
          ...state.player,
          inventory: state.player.inventory.filter(item => item.id !== action.payload),
        },
      };

    case 'RECRUIT_NPC':
      return {
        ...state,
        fortress: {
          ...state.fortress,
          assignedNPCs: {
            ...state.fortress.assignedNPCs,
            none: [...state.fortress.assignedNPCs.none, { ...action.payload, isRecruited: true }],
          },
        },
        world: {
          ...state.world,
          npcs: state.world.npcs.filter(npc => npc.id !== action.payload.id),
        },
      };

    case 'ADD_TO_PARTY':
      if (state.party.length >= 5) return state;
      return {
        ...state,
        party: [...state.party, { ...action.payload, isInParty: true }],
      };

    case 'REMOVE_FROM_PARTY':
      return {
        ...state,
        party: state.party.filter(npc => npc.id !== action.payload),
      };

    case 'UPDATE_ZOMBIES':
      return {
        ...state,
        world: {
          ...state.world,
          zombies: action.payload,
        },
      };

    case 'ADD_ZOMBIE':
      return {
        ...state,
        world: {
          ...state.world,
          zombies: [...state.world.zombies, action.payload],
        },
      };

    case 'REMOVE_ZOMBIE':
      return {
        ...state,
        world: {
          ...state.world,
          zombies: state.world.zombies.filter(z => z.id !== action.payload),
        },
      };

    case 'DAMAGE_ZOMBIE':
      return {
        ...state,
        world: {
          ...state.world,
          zombies: state.world.zombies.map(z =>
            z.id === action.payload.id
              ? { ...z, health: Math.max(0, z.health - action.payload.damage) }
              : z
          ),
        },
      };

    case 'UPDATE_FORTRESS':
      return {
        ...state,
        fortress: {
          ...state.fortress,
          ...action.payload,
        },
      };

    case 'START_EXPEDITION':
      return {
        ...state,
        currentExpedition: action.payload,
      };

    case 'COMPLETE_EXPEDITION':
      return {
        ...state,
        currentExpedition: null,
      };

    case 'UPDATE_GAME_TIME':
      return {
        ...state,
        gameTime: action.payload,
      };

    case 'TOGGLE_PAUSE':
      return {
        ...state,
        isPaused: !state.isPaused,
      };

    case 'UPDATE_WORLD':
      return {
        ...state,
        world: {
          ...state.world,
          ...action.payload,
        },
      };

    default:
      return state;
  }
}

function menuReducer(state: MenuState, action: MenuAction): MenuState {
  switch (action.type) {
    case 'TOGGLE_INVENTORY':
      return { ...state, isInventoryOpen: !state.isInventoryOpen };
    case 'TOGGLE_JOB_BOARD':
      return { ...state, isJobBoardOpen: !state.isJobBoardOpen };
    case 'TOGGLE_NPC_MANAGEMENT':
      return { ...state, isNPCManagementOpen: !state.isNPCManagementOpen };
    case 'TOGGLE_FORTRESS_UPGRADE':
      return { ...state, isFortressUpgradeOpen: !state.isFortressUpgradeOpen };
    case 'CLOSE_CHARACTER_CREATION':
      return { ...state, isCharacterCreationOpen: false };
    case 'CLOSE_ALL_MENUS':
      return {
        isInventoryOpen: false,
        isJobBoardOpen: false,
        isNPCManagementOpen: false,
        isFortressUpgradeOpen: false,
        isCharacterCreationOpen: false,
      };
    default:
      return state;
  }
}

function controlsReducer(state: ControlsState, action: ControlsAction): ControlsState {
  switch (action.type) {
    case 'SET_MOVEMENT_CONTROL':
      return { ...state, movement: action.payload };
    case 'SET_ATTACK_CONTROL':
      return { ...state, attack: action.payload };
    case 'CLEAR_MOVEMENT_CONTROL':
      return { ...state, movement: null };
    case 'CLEAR_ATTACK_CONTROL':
      return { ...state, attack: null };
    default:
      return state;
  }
}

// Context
interface GameContextType {
  gameState: GameState;
  menuState: MenuState;
  controlsState: ControlsState;
  dispatchGame: React.Dispatch<GameAction>;
  dispatchMenu: React.Dispatch<MenuAction>;
  dispatchControls: React.Dispatch<ControlsAction>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

// Provider
export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gameState, dispatchGame] = useReducer(gameReducer, initialGameState);
  const [menuState, dispatchMenu] = useReducer(menuReducer, initialMenuState);
  const [controlsState, dispatchControls] = useReducer(controlsReducer, initialControlsState);

  return (
    <GameContext.Provider
      value={{
        gameState,
        menuState,
        controlsState,
        dispatchGame,
        dispatchMenu,
        dispatchControls,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

// Hook
export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};
