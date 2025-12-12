import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { useGame } from '../../contexts/GameContext';
import { joystickToVelocity, applyVelocity, keepInBounds, distance, angleBetween } from '../../utils/gameHelpers';
import { CombatSystem } from '../../systems/CombatSystem';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const JOYSTICK_MAX_DISTANCE = 60;

export const GameWorld: React.FC = () => {
  const { gameState, controlsState, dispatchGame } = useGame();
  const animationFrameId = useRef<number>();
  const lastUpdateTime = useRef<number>(Date.now());

  useEffect(() => {
    if (!gameState.isInitialized || gameState.isPaused) {
      return;
    }

    const gameLoop = () => {
      const currentTime = Date.now();
      const deltaTime = (currentTime - lastUpdateTime.current) / 1000; // Convert to seconds
      lastUpdateTime.current = currentTime;

      updateGame(deltaTime, currentTime);

      animationFrameId.current = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [gameState.isInitialized, gameState.isPaused, controlsState]);

  const updateGame = (deltaTime: number, currentTime: number) => {
    if (!gameState.player) return;

    // Update player movement
    if (controlsState.movement?.isActive) {
      const velocity = joystickToVelocity(
        controlsState.movement.startPosition,
        controlsState.movement.currentPosition,
        JOYSTICK_MAX_DISTANCE,
        gameState.player.stats.speed
      );

      const newPosition = applyVelocity(gameState.player.position, velocity, deltaTime);
      const boundedPosition = keepInBounds(
        newPosition,
        gameState.world.width,
        gameState.world.height
      );

      dispatchGame({ type: 'UPDATE_PLAYER_POSITION', payload: boundedPosition });

      // Update rotation based on movement
      if (velocity.x !== 0 || velocity.y !== 0) {
        const rotation = Math.atan2(velocity.y, velocity.x);
        dispatchGame({ type: 'UPDATE_PLAYER_ROTATION', payload: rotation });
      }
    }

    // Handle attack
    if (controlsState.attack?.isActive && gameState.player.equippedWeapon) {
      // Find nearest zombie
      const nearestZombie = findNearestZombie(gameState.player.position);

      if (nearestZombie) {
        const result = CombatSystem.performAttack(
          gameState.player,
          nearestZombie,
          currentTime
        );

        if (result) {
          dispatchGame({
            type: 'DAMAGE_ZOMBIE',
            payload: { id: nearestZombie.id, damage: result.damage },
          });

          // Update weapon in player's equipment
          if (result.weaponDamaged) {
            dispatchGame({
              type: 'EQUIP_WEAPON',
              payload: gameState.player.equippedWeapon,
            });
          }

          // Check if zombie died
          if (nearestZombie.health - result.damage <= 0) {
            dispatchGame({ type: 'REMOVE_ZOMBIE', payload: nearestZombie.id });
            dispatchGame({ type: 'ADD_EXPERIENCE', payload: nearestZombie.experienceReward });
          }
        }
      }
    }

    // Update zombies
    updateZombies(deltaTime, currentTime);

    // Update game time
    dispatchGame({ type: 'UPDATE_GAME_TIME', payload: gameState.gameTime + deltaTime });
  };

  const findNearestZombie = (playerPos: typeof gameState.player.position) => {
    let nearest = null;
    let minDist = Infinity;

    for (const zombie of gameState.world.zombies) {
      const dist = distance(playerPos, zombie.position);
      if (dist < minDist) {
        minDist = dist;
        nearest = zombie;
      }
    }

    return nearest;
  };

  const updateZombies = (deltaTime: number, currentTime: number) => {
    if (!gameState.player) return;

    const updatedZombies = gameState.world.zombies.map((zombie) => {
      // Move zombie towards player
      const dist = distance(zombie.position, gameState.player!.position);

      if (dist < zombie.detectionRange) {
        const angle = angleBetween(zombie.position, gameState.player!.position);
        const velocity = {
          x: Math.cos(angle) * zombie.speed,
          y: Math.sin(angle) * zombie.speed,
        };

        const newPosition = applyVelocity(zombie.position, velocity, deltaTime);

        // Try to attack player
        if (dist < zombie.attackRange) {
          const damage = CombatSystem.zombieAttack(zombie, gameState.player!, currentTime);
          if (damage !== null) {
            const isDead = CombatSystem.applyDamage(gameState.player!, damage);
            dispatchGame({
              type: 'UPDATE_PLAYER_STATS',
              payload: { stats: gameState.player!.stats },
            });

            // TODO: Handle player death
          }
        }

        return {
          ...zombie,
          position: newPosition,
          rotation: angle,
        };
      }

      return zombie;
    });

    dispatchGame({ type: 'UPDATE_ZOMBIES', payload: updatedZombies });
  };

  if (!gameState.isInitialized || !gameState.player) {
    return null;
  }

  // Calculate camera offset to center player
  const cameraX = gameState.player.position.x - SCREEN_WIDTH / 2;
  const cameraY = gameState.player.position.y - SCREEN_HEIGHT / 2;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.world,
          {
            transform: [{ translateX: -cameraX }, { translateY: -cameraY }],
          },
        ]}
      >
        {/* Render Fortress */}
        <View
          style={[
            styles.fortress,
            {
              left: gameState.fortress.position.x - 50,
              top: gameState.fortress.position.y - 50,
            },
          ]}
        />

        {/* Render Loot Containers */}
        {gameState.world.lootContainers.map((container) => (
          <View
            key={container.id}
            style={[
              styles.lootContainer,
              {
                left: container.position.x - 15,
                top: container.position.y - 15,
                opacity: container.isLooted ? 0.3 : 1,
              },
            ]}
          />
        ))}

        {/* Render NPCs */}
        {gameState.world.npcs.map((npc) => (
          <View
            key={npc.id}
            style={[
              styles.npc,
              {
                left: npc.position.x - 15,
                top: npc.position.y - 15,
                transform: [{ rotate: `${npc.rotation}rad` }],
              },
            ]}
          />
        ))}

        {/* Render Party Members */}
        {gameState.party.map((npc) => (
          <View
            key={npc.id}
            style={[
              styles.partyMember,
              {
                left: npc.position.x - 15,
                top: npc.position.y - 15,
                transform: [{ rotate: `${npc.rotation}rad` }],
              },
            ]}
          />
        ))}

        {/* Render Zombies */}
        {gameState.world.zombies.map((zombie) => (
          <View
            key={zombie.id}
            style={[
              styles.zombie,
              {
                left: zombie.position.x - 15,
                top: zombie.position.y - 15,
                transform: [{ rotate: `${zombie.rotation}rad` }],
              },
            ]}
          />
        ))}

        {/* Render Player */}
        <View
          style={[
            styles.player,
            {
              left: gameState.player.position.x - 20,
              top: gameState.player.position.y - 20,
              transform: [{ rotate: `${gameState.player.rotation}rad` }],
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2d5016',
    overflow: 'hidden',
  },
  world: {
    position: 'absolute',
    width: 5000,
    height: 5000,
  },
  player: {
    position: 'absolute',
    width: 40,
    height: 40,
    backgroundColor: '#4a90e2',
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#fff',
  },
  zombie: {
    position: 'absolute',
    width: 30,
    height: 30,
    backgroundColor: '#8b0000',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#660000',
  },
  npc: {
    position: 'absolute',
    width: 30,
    height: 30,
    backgroundColor: '#ffa500',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#fff',
  },
  partyMember: {
    position: 'absolute',
    width: 30,
    height: 30,
    backgroundColor: '#00ff00',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#fff',
  },
  fortress: {
    position: 'absolute',
    width: 100,
    height: 100,
    backgroundColor: '#8B4513',
    borderWidth: 4,
    borderColor: '#654321',
  },
  lootContainer: {
    position: 'absolute',
    width: 30,
    height: 30,
    backgroundColor: '#ffd700',
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#ffaa00',
  },
});
