# Zombie Fortress - Survival Game

A mobile zombie survival game built with React Native and Expo. Build your fortress, recruit NPCs, venture out on expeditions, and survive the zombie apocalypse!

## Features

### Core Gameplay
- **Character Creation**: Choose your survivor (male/female) with customizable names
- **Third-Person Free-Roam**: Explore a vast open world with 360-degree movement
- **Touch Controls**: Intuitive two-finger control system
  - Left joystick: Movement
  - Right joystick: Attack
- **Fortress Building**: Upgrade and defend your base
- **Looting System**: Find weapons, armor, and resources scattered throughout the world
- **NPC System**: Recruit survivors and assign them roles or bring them on expeditions
- **Party System**: Take up to 5 NPCs on expeditions
- **Combat System**: Fight zombies with melee and ranged weapons
- **Leveling System**: Gain experience by completing expeditions and defeating zombies
- **Expeditions**: Accept jobs from the fortress job board with varying difficulties

### Weapons
- **Melee Weapons**: Knives, bats, machetes, crowbars, axes, katanas
- **Ranged Weapons**: Pistols, shotguns, rifles, crossbows, bows
- **Durability System**: All weapons degrade with use
- Weapons have different stats: damage, range, attack speed

### Armor & Defense
- **Clothing System**: Head, chest, legs, feet, and hands slots
- Defense bonuses increase survivability
- Durability system for armor pieces

### NPCs & Fortress
- **NPC Roles**: Builder, Scavenger, Guard, Medic
- **Fortress Upgrades**: Improve defenses and unlock new features
- **Shared Storage**: All recruited NPCs can access fortress storage
- **Resource Management**: Collect and manage wood, metal, cloth, food, medicine, and electronics

### Progression
- **Experience System**: Level up by killing zombies and completing expeditions
- **Stat Increases**: Each level grants health, stamina, attack, defense, and speed bonuses
- **Difficulty Scaling**: Zombies and expeditions scale with player level

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Setup
1. Clone the repository
```bash
git clone <repository-url>
cd zombiesurvival
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

### Running on Different Platforms

#### iOS
```bash
npm run ios
```
Requires macOS and Xcode installed

#### Android
```bash
npm run android
```
Requires Android Studio and Android SDK

#### Web
```bash
npm run web
```
Runs in your browser at http://localhost:19006

## Game Controls

### Movement
- **Left Joystick**: Control character movement in 360 degrees
- Drag your finger on the left side of the screen to move

### Combat
- **Right Joystick**: Attack nearby zombies
- Tap or drag on the right side to attack
- Your equipped weapon must be in range and have durability

### Menus
- **Inventory**: View and equip weapons, armor, and manage resources
- **Expeditions**: Accept missions from the job board
- **NPCs**: Manage party members and view recruited NPCs
- **Fortress**: View fortress stats and NPC assignments

## Gameplay Tips

1. **Start Smart**: Equip the best weapon you have before venturing out
2. **Manage Durability**: Keep an eye on weapon durability - broken weapons are useless
3. **Level Up**: Complete easier expeditions first to gain experience safely
4. **Recruit NPCs**: More party members mean better chances of survival
5. **Loot Everything**: Resources are essential for fortress upgrades
6. **Know Your Range**: Melee weapons require close combat, ranged weapons let you fight from safety
7. **Party Management**: Bring NPCs on expeditions for backup in tough fights
8. **Fortress Defense**: Assign guards to protect your base from zombie attacks

## Project Structure

```
zombiesurvival/
├── App.tsx                 # Main app entry point
├── src/
│   ├── components/
│   │   ├── game/          # Game-related components
│   │   │   ├── GameWorld.tsx    # Main game world renderer
│   │   │   ├── HUD.tsx          # Heads-up display
│   │   │   └── Controls.tsx     # Touch controls
│   │   └── ui/            # UI overlay components
│   │       ├── CharacterCreation.tsx
│   │       ├── InventoryMenu.tsx
│   │       ├── JobBoard.tsx
│   │       ├── NPCManagement.tsx
│   │       └── FortressUpgrade.tsx
│   ├── contexts/
│   │   └── GameContext.tsx      # Global game state management
│   ├── systems/
│   │   ├── CombatSystem.ts      # Combat mechanics
│   │   ├── LevelingSystem.ts    # XP and leveling
│   │   ├── WeaponSystem.ts      # Weapon generation
│   │   ├── LootingSystem.ts     # Loot generation
│   │   └── WorldGenerator.ts    # World/enemy generation
│   ├── types/
│   │   └── game.types.ts        # TypeScript type definitions
│   └── utils/
│       └── gameHelpers.ts       # Utility functions
├── package.json
├── tsconfig.json
├── app.json
└── babel.config.js
```

## Technical Details

### State Management
- Uses React Context API for global game state
- Separate reducers for game state, menu state, and controls
- Optimized re-renders with selective context consumption

### Game Loop
- 60 FPS game loop using requestAnimationFrame
- Delta time-based movement for consistent speed across devices
- Camera follows player with smooth scrolling

### Cross-Platform Support
- Built with Expo for easy deployment to iOS, Android, and Web
- Responsive touch controls optimized for mobile
- Landscape orientation for better gameplay experience

### Performance
- Efficient rendering using React Native's native components
- Optimized collision detection
- Throttled game state updates

## Future Enhancements

Potential features to add:
- Persistent save system
- More weapon types and special abilities
- Boss zombies with unique mechanics
- Crafting system for weapons and armor
- Multiple fortress locations
- Multiplayer co-op mode
- Day/night cycle with different zombie behaviors
- Weather effects
- Achievement system
- Sound effects and music
- Better graphics with sprite animations

## Development

### Adding New Weapons
Edit `src/systems/WeaponSystem.ts` and add your weapon to the appropriate tier.

### Adding New Expeditions
Edit `src/components/ui/JobBoard.tsx` to customize expedition generation.

### Modifying Game Balance
Adjust constants in:
- `src/systems/LevelingSystem.ts` - XP and level progression
- `src/systems/CombatSystem.ts` - Damage calculations
- `src/systems/WorldGenerator.ts` - Zombie spawning

## License

This project is licensed under the MIT License.

## Credits

Built with React Native, Expo, and TypeScript.
Game design and development by the Zombie Fortress team.

---

**Survive. Build. Defend.**
