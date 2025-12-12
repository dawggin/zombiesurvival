import React, { useEffect } from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import { GameProvider, useGame } from './src/contexts/GameContext';
import { CharacterCreation } from './src/components/ui/CharacterCreation';
import { GameWorld } from './src/components/game/GameWorld';
import { HUD } from './src/components/game/HUD';
import { Controls } from './src/components/game/Controls';
import { InventoryMenu } from './src/components/ui/InventoryMenu';
import { JobBoard } from './src/components/ui/JobBoard';
import { NPCManagement } from './src/components/ui/NPCManagement';
import { FortressUpgrade } from './src/components/ui/FortressUpgrade';
import { WorldGenerator } from './src/systems/WorldGenerator';

const GameContent: React.FC = () => {
  const { gameState, menuState, dispatchGame } = useGame();

  useEffect(() => {
    // Initialize world when player is created
    if (gameState.isInitialized && gameState.player && gameState.world.zombies.length === 0) {
      const world = WorldGenerator.generateWorld(5000, 5000, gameState.player.level);
      dispatchGame({ type: 'UPDATE_WORLD', payload: world });
    }
  }, [gameState.isInitialized, gameState.player]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* Character Creation Screen */}
      {menuState.isCharacterCreationOpen && <CharacterCreation />}

      {/* Game World */}
      {gameState.isInitialized && !menuState.isCharacterCreationOpen && (
        <>
          <GameWorld />
          <HUD />
          <Controls />

          {/* Overlay Menus */}
          <InventoryMenu />
          <JobBoard />
          <NPCManagement />
          <FortressUpgrade />
        </>
      )}
    </View>
  );
};

export default function App() {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});
