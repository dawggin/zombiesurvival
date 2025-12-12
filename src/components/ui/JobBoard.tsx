import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useGame } from '../../contexts/GameContext';
import { Expedition, ExpeditionDifficulty } from '../../types/game.types';
import { generateId } from '../../utils/gameHelpers';
import { LootingSystem } from '../../systems/LootingSystem';

export const JobBoard: React.FC = () => {
  const { gameState, menuState, dispatchGame, dispatchMenu } = useGame();

  useEffect(() => {
    // Generate expeditions if none exist
    if (gameState.availableExpeditions.length === 0 && gameState.player) {
      const expeditions = generateExpeditions(gameState.player.level);
      gameState.availableExpeditions = expeditions;
    }
  }, [gameState.player?.level]);

  const generateExpeditions = (playerLevel: number): Expedition[] => {
    const difficulties: ExpeditionDifficulty[] = ['easy', 'medium', 'hard', 'extreme'];
    const expeditions: Expedition[] = [];

    difficulties.forEach((difficulty, index) => {
      const recommendedLevel = playerLevel + index * 2;
      const zombieCount = (index + 1) * 5;
      const expReward = (index + 1) * 100;

      expeditions.push({
        id: generateId(),
        name: `${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Zone Sweep`,
        description: `Clear out a ${difficulty} difficulty area. Watch out for zombies!`,
        difficulty,
        recommendedLevel,
        duration: (index + 1) * 60,
        rewards: {
          experience: expReward,
          guaranteedLoot: [],
          possibleLoot: LootingSystem.generateLoot(
            difficulty === 'easy' || difficulty === 'medium' ? 'medium' : 'high'
          ),
        },
        zombieCount,
        completed: false,
      });
    });

    return expeditions;
  };

  const handleStartExpedition = (expedition: Expedition) => {
    dispatchGame({ type: 'START_EXPEDITION', payload: expedition });
    dispatchMenu({ type: 'TOGGLE_JOB_BOARD' });
    // TODO: Load expedition area
  };

  if (!menuState.isJobBoardOpen || !gameState.player) {
    return null;
  }

  const difficultyColors: { [key in ExpeditionDifficulty]: string } = {
    easy: '#4ecdc4',
    medium: '#ffd700',
    hard: '#ff6b6b',
    extreme: '#8b0000',
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.menu}>
        <View style={styles.header}>
          <Text style={styles.title}>Expeditions</Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => dispatchMenu({ type: 'TOGGLE_JOB_BOARD' })}
          >
            <Text style={styles.closeButtonText}>X</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {gameState.availableExpeditions.map((expedition) => (
            <View
              key={expedition.id}
              style={[
                styles.expeditionCard,
                { borderColor: difficultyColors[expedition.difficulty] },
              ]}
            >
              <View style={styles.expeditionHeader}>
                <Text style={styles.expeditionName}>{expedition.name}</Text>
                <Text
                  style={[
                    styles.expeditionDifficulty,
                    { color: difficultyColors[expedition.difficulty] },
                  ]}
                >
                  {expedition.difficulty.toUpperCase()}
                </Text>
              </View>

              <Text style={styles.expeditionDescription}>{expedition.description}</Text>

              <View style={styles.expeditionDetails}>
                <Text style={styles.detailText}>
                  Recommended Level: {expedition.recommendedLevel}
                </Text>
                <Text style={styles.detailText}>Zombies: {expedition.zombieCount}</Text>
                <Text style={styles.detailText}>
                  Duration: {Math.floor(expedition.duration / 60)}min
                </Text>
                <Text style={styles.detailText}>
                  Experience: {expedition.rewards.experience} XP
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.startButton,
                  gameState.player.level < expedition.recommendedLevel - 5 &&
                    styles.startButtonDisabled,
                ]}
                onPress={() => handleStartExpedition(expedition)}
                disabled={gameState.player.level < expedition.recommendedLevel - 5}
              >
                <Text style={styles.startButtonText}>
                  {gameState.player.level < expedition.recommendedLevel - 5
                    ? 'Level Too Low'
                    : 'Start Expedition'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menu: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ff6b6b',
    width: '80%',
    maxWidth: 600,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ff6b6b',
  },
  closeButton: {
    width: 40,
    height: 40,
    backgroundColor: '#ff6b6b',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    padding: 20,
  },
  expeditionCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    borderWidth: 2,
  },
  expeditionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  expeditionName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  expeditionDifficulty: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  expeditionDescription: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 15,
  },
  expeditionDetails: {
    marginBottom: 15,
  },
  detailText: {
    fontSize: 12,
    color: '#ccc',
    marginBottom: 3,
  },
  startButton: {
    backgroundColor: '#ff6b6b',
    borderRadius: 5,
    padding: 12,
    alignItems: 'center',
  },
  startButtonDisabled: {
    backgroundColor: '#555',
  },
  startButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
});
