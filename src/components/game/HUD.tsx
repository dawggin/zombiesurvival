import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useGame } from '../../contexts/GameContext';

export const HUD: React.FC = () => {
  const { gameState, menuState, dispatchMenu } = useGame();
  const player = gameState.player;

  if (!player) return null;

  const healthPercent = (player.stats.health / player.stats.maxHealth) * 100;
  const staminaPercent = (player.stats.stamina / player.stats.maxStamina) * 100;
  const expPercent = (player.experience / player.experienceToNextLevel) * 100;

  return (
    <View style={styles.container} pointerEvents="box-none">
      {/* Top Left - Player Info */}
      <View style={styles.topLeft}>
        <Text style={styles.playerName}>{player.name}</Text>
        <Text style={styles.playerLevel}>Level {player.level}</Text>

        {/* Health Bar */}
        <View style={styles.barContainer}>
          <View style={[styles.bar, styles.healthBar, { width: `${healthPercent}%` }]} />
          <Text style={styles.barText}>
            {Math.floor(player.stats.health)}/{player.stats.maxHealth}
          </Text>
        </View>

        {/* Stamina Bar */}
        <View style={styles.barContainer}>
          <View style={[styles.bar, styles.staminaBar, { width: `${staminaPercent}%` }]} />
          <Text style={styles.barText}>
            {Math.floor(player.stats.stamina)}/{player.stats.maxStamina}
          </Text>
        </View>

        {/* Experience Bar */}
        <View style={styles.barContainer}>
          <View style={[styles.bar, styles.expBar, { width: `${expPercent}%` }]} />
          <Text style={styles.barText}>
            {Math.floor(player.experience)}/{player.experienceToNextLevel} XP
          </Text>
        </View>
      </View>

      {/* Top Right - Weapon Info */}
      <View style={styles.topRight}>
        {player.equippedWeapon && (
          <View style={styles.weaponInfo}>
            <Text style={styles.weaponName}>{player.equippedWeapon.name}</Text>
            <Text style={styles.weaponType}>
              {player.equippedWeapon.type.toUpperCase()}
            </Text>
            <View style={styles.durabilityContainer}>
              <View
                style={[
                  styles.durabilityBar,
                  {
                    width: `${
                      (player.equippedWeapon.durability /
                        player.equippedWeapon.maxDurability) *
                      100
                    }%`,
                  },
                ]}
              />
              <Text style={styles.durabilityText}>
                {player.equippedWeapon.durability}/{player.equippedWeapon.maxDurability}
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Top Center - Menu Buttons */}
      <View style={styles.topCenter}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => dispatchMenu({ type: 'TOGGLE_INVENTORY' })}
        >
          <Text style={styles.menuButtonText}>Inventory</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => dispatchMenu({ type: 'TOGGLE_JOB_BOARD' })}
        >
          <Text style={styles.menuButtonText}>Expeditions</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => dispatchMenu({ type: 'TOGGLE_NPC_MANAGEMENT' })}
        >
          <Text style={styles.menuButtonText}>NPCs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => dispatchMenu({ type: 'TOGGLE_FORTRESS_UPGRADE' })}
        >
          <Text style={styles.menuButtonText}>Fortress</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Right - Party Info */}
      {gameState.party.length > 0 && (
        <View style={styles.bottomRight}>
          <Text style={styles.partyTitle}>Party ({gameState.party.length}/5)</Text>
          {gameState.party.map((npc) => (
            <View key={npc.id} style={styles.partyMember}>
              <Text style={styles.partyMemberName}>{npc.name}</Text>
              <View style={styles.partyHealthContainer}>
                <View
                  style={[
                    styles.partyHealthBar,
                    { width: `${(npc.stats.health / npc.stats.maxHealth) * 100}%` },
                  ]}
                />
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topLeft: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 8,
    padding: 15,
    minWidth: 250,
  },
  topRight: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  topCenter: {
    position: 'absolute',
    top: 20,
    left: '50%',
    transform: [{ translateX: -200 }],
    flexDirection: 'row',
    gap: 10,
  },
  bottomRight: {
    position: 'absolute',
    bottom: 180,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 8,
    padding: 15,
    minWidth: 200,
  },
  playerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  playerLevel: {
    fontSize: 14,
    color: '#ffd700',
    marginBottom: 10,
  },
  barContainer: {
    height: 25,
    backgroundColor: '#2a2a2a',
    borderRadius: 5,
    marginBottom: 8,
    position: 'relative',
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 5,
  },
  healthBar: {
    backgroundColor: '#ff6b6b',
  },
  staminaBar: {
    backgroundColor: '#4ecdc4',
  },
  expBar: {
    backgroundColor: '#ffd700',
  },
  barText: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    textAlign: 'center',
    lineHeight: 25,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  weaponInfo: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 8,
    padding: 15,
    minWidth: 200,
  },
  weaponName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  weaponType: {
    fontSize: 12,
    color: '#aaa',
    marginBottom: 10,
  },
  durabilityContainer: {
    height: 20,
    backgroundColor: '#2a2a2a',
    borderRadius: 5,
    position: 'relative',
    overflow: 'hidden',
  },
  durabilityBar: {
    height: '100%',
    backgroundColor: '#95e1d3',
    borderRadius: 5,
  },
  durabilityText: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    textAlign: 'center',
    lineHeight: 20,
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  menuButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: '#ff6b6b',
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  partyTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  partyMember: {
    marginBottom: 8,
  },
  partyMemberName: {
    fontSize: 12,
    color: '#fff',
    marginBottom: 3,
  },
  partyHealthContainer: {
    height: 15,
    backgroundColor: '#2a2a2a',
    borderRadius: 3,
    overflow: 'hidden',
  },
  partyHealthBar: {
    height: '100%',
    backgroundColor: '#ff6b6b',
    borderRadius: 3,
  },
});
