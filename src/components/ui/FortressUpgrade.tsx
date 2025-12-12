import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useGame } from '../../contexts/GameContext';

export const FortressUpgrade: React.FC = () => {
  const { gameState, menuState, dispatchMenu } = useGame();

  if (!menuState.isFortressUpgradeOpen) {
    return null;
  }

  const handleUpgrade = (upgradeId: string) => {
    // TODO: Implement upgrade logic
    console.log('Upgrading:', upgradeId);
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.menu}>
        <View style={styles.header}>
          <Text style={styles.title}>Fortress Upgrades</Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => dispatchMenu({ type: 'TOGGLE_FORTRESS_UPGRADE' })}
          >
            <Text style={styles.closeButtonText}>X</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Fortress Info */}
          <View style={styles.fortressInfo}>
            <Text style={styles.fortressLevel}>
              Fortress Level: {gameState.fortress.level}
            </Text>
            <Text style={styles.fortressHealth}>
              Health: {gameState.fortress.health}/{gameState.fortress.maxHealth}
            </Text>
            <Text style={styles.npcCount}>
              Total NPCs: {Object.values(gameState.fortress.assignedNPCs).flat().length}
            </Text>
          </View>

          {/* NPC Assignments */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>NPC Assignments</Text>

            <View style={styles.assignmentCard}>
              <Text style={styles.assignmentName}>Builders</Text>
              <Text style={styles.assignmentCount}>
                {gameState.fortress.assignedNPCs.builder.length} assigned
              </Text>
              <Text style={styles.assignmentDescription}>
                Increase building and repair speed
              </Text>
            </View>

            <View style={styles.assignmentCard}>
              <Text style={styles.assignmentName}>Scavengers</Text>
              <Text style={styles.assignmentCount}>
                {gameState.fortress.assignedNPCs.scavenger.length} assigned
              </Text>
              <Text style={styles.assignmentDescription}>
                Automatically gather resources over time
              </Text>
            </View>

            <View style={styles.assignmentCard}>
              <Text style={styles.assignmentName}>Guards</Text>
              <Text style={styles.assignmentCount}>
                {gameState.fortress.assignedNPCs.guard.length} assigned
              </Text>
              <Text style={styles.assignmentDescription}>
                Defend fortress from zombie attacks
              </Text>
            </View>

            <View style={styles.assignmentCard}>
              <Text style={styles.assignmentName}>Medics</Text>
              <Text style={styles.assignmentCount}>
                {gameState.fortress.assignedNPCs.medic.length} assigned
              </Text>
              <Text style={styles.assignmentDescription}>
                Heal injured NPCs and players faster
              </Text>
            </View>
          </View>

          {/* Storage */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Fortress Storage ({gameState.fortress.storage.length} items)
            </Text>
            <Text style={styles.storageDescription}>
              Store items and resources at your fortress. All NPCs can access this storage.
            </Text>
          </View>

          {/* Info */}
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Fortress Guide</Text>
            <Text style={styles.infoText}>
              • Upgrade your fortress to increase its defense and unlock new features
            </Text>
            <Text style={styles.infoText}>
              • Assign NPCs to different roles to maximize efficiency
            </Text>
            <Text style={styles.infoText}>
              • Higher fortress level = more upgrade options
            </Text>
            <Text style={styles.infoText}>
              • Fortress storage is shared with all recruited NPCs
            </Text>
          </View>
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
  fortressInfo: {
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#8B4513',
  },
  fortressLevel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 5,
  },
  fortressHealth: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
  },
  npcCount: {
    fontSize: 14,
    color: '#4ecdc4',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  assignmentCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#444',
  },
  assignmentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  assignmentCount: {
    fontSize: 14,
    color: '#4ecdc4',
    marginBottom: 5,
  },
  assignmentDescription: {
    fontSize: 12,
    color: '#aaa',
  },
  storageDescription: {
    fontSize: 13,
    color: '#aaa',
  },
  infoBox: {
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 15,
    borderWidth: 2,
    borderColor: '#4ecdc4',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4ecdc4',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 12,
    color: '#ccc',
    marginBottom: 5,
  },
});
