import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useGame } from '../../contexts/GameContext';
import { NPC } from '../../types/game.types';

export const NPCManagement: React.FC = () => {
  const { gameState, menuState, dispatchGame, dispatchMenu } = useGame();

  if (!menuState.isNPCManagementOpen) {
    return null;
  }

  const handleAddToParty = (npc: NPC) => {
    if (gameState.party.length >= 5) {
      return;
    }
    dispatchGame({ type: 'ADD_TO_PARTY', payload: npc });
  };

  const handleRemoveFromParty = (npcId: string) => {
    dispatchGame({ type: 'REMOVE_FROM_PARTY', payload: npcId });
  };

  const allRecruitedNPCs = [
    ...gameState.fortress.assignedNPCs.builder,
    ...gameState.fortress.assignedNPCs.scavenger,
    ...gameState.fortress.assignedNPCs.guard,
    ...gameState.fortress.assignedNPCs.medic,
    ...gameState.fortress.assignedNPCs.none,
  ];

  const availableNPCs = allRecruitedNPCs.filter(
    (npc) => !gameState.party.some((p) => p.id === npc.id)
  );

  return (
    <View style={styles.overlay}>
      <View style={styles.menu}>
        <View style={styles.header}>
          <Text style={styles.title}>NPC Management</Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => dispatchMenu({ type: 'TOGGLE_NPC_MANAGEMENT' })}
          >
            <Text style={styles.closeButtonText}>X</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Current Party */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Current Party ({gameState.party.length}/5)</Text>
            {gameState.party.length === 0 ? (
              <Text style={styles.emptyText}>No NPCs in party</Text>
            ) : (
              gameState.party.map((npc) => (
                <View key={npc.id} style={styles.npcCard}>
                  <View style={styles.npcInfo}>
                    <Text style={styles.npcName}>
                      {npc.name} ({npc.gender})
                    </Text>
                    <Text style={styles.npcRole}>
                      Role: {npc.role === 'none' ? 'None' : npc.role}
                    </Text>
                    <Text style={styles.npcStats}>
                      Health: {npc.stats.health}/{npc.stats.maxHealth}
                    </Text>
                    <Text style={styles.npcStats}>
                      Attack: {npc.stats.attack} | Defense: {npc.stats.defense}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemoveFromParty(npc.id)}
                  >
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>

          {/* Available NPCs */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Available NPCs ({availableNPCs.length})
            </Text>
            {availableNPCs.length === 0 ? (
              <Text style={styles.emptyText}>
                All recruited NPCs are in your party or you have no recruits
              </Text>
            ) : (
              availableNPCs.map((npc) => (
                <View key={npc.id} style={styles.npcCard}>
                  <View style={styles.npcInfo}>
                    <Text style={styles.npcName}>
                      {npc.name} ({npc.gender})
                    </Text>
                    <Text style={styles.npcRole}>
                      Role: {npc.role === 'none' ? 'None' : npc.role}
                    </Text>
                    <Text style={styles.npcStats}>
                      Health: {npc.stats.health}/{npc.stats.maxHealth}
                    </Text>
                    <Text style={styles.npcStats}>
                      Attack: {npc.stats.attack} | Defense: {npc.stats.defense}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={[
                      styles.addButton,
                      gameState.party.length >= 5 && styles.addButtonDisabled,
                    ]}
                    onPress={() => handleAddToParty(npc)}
                    disabled={gameState.party.length >= 5}
                  >
                    <Text style={styles.addButtonText}>
                      {gameState.party.length >= 5 ? 'Party Full' : 'Add'}
                    </Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>

          {/* Instructions */}
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Party System</Text>
            <Text style={styles.infoText}>
              • Add up to 5 NPCs to your party for expeditions
            </Text>
            <Text style={styles.infoText}>
              • Party members will help you fight zombies
            </Text>
            <Text style={styles.infoText}>
              • Share loot with party members to improve their equipment
            </Text>
            <Text style={styles.infoText}>
              • Find NPCs in the world to recruit them to your fortress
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
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 14,
    color: '#888',
    fontStyle: 'italic',
  },
  npcCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#444',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  npcInfo: {
    flex: 1,
  },
  npcName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  npcRole: {
    fontSize: 13,
    color: '#4ecdc4',
    marginBottom: 5,
  },
  npcStats: {
    fontSize: 12,
    color: '#aaa',
    marginBottom: 2,
  },
  addButton: {
    backgroundColor: '#4ecdc4',
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  addButtonDisabled: {
    backgroundColor: '#555',
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  removeButton: {
    backgroundColor: '#ff6b6b',
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  removeButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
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
