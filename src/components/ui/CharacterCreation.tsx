import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useGame } from '../../contexts/GameContext';
import { Gender, PlayerCharacter } from '../../types/game.types';
import { generateId } from '../../utils/gameHelpers';
import { WeaponSystem } from '../../systems/WeaponSystem';

export const CharacterCreation: React.FC = () => {
  const { dispatchGame, dispatchMenu } = useGame();
  const [name, setName] = useState('');
  const [selectedGender, setSelectedGender] = useState<Gender>('male');

  const handleCreateCharacter = () => {
    if (!name.trim()) {
      return;
    }

    const startingWeapon = WeaponSystem.getStartingWeapons()[0];

    const player: PlayerCharacter = {
      id: generateId(),
      name: name.trim(),
      gender: selectedGender,
      position: { x: 0, y: 0 }, // Start at fortress
      velocity: { x: 0, y: 0 },
      rotation: 0,
      stats: {
        health: 100,
        maxHealth: 100,
        stamina: 100,
        maxStamina: 100,
        attack: 10,
        defense: 5,
        speed: 100,
      },
      level: 1,
      experience: 0,
      experienceToNextLevel: 100,
      inventory: [startingWeapon],
      equippedWeapon: startingWeapon,
      equippedClothing: {},
    };

    dispatchGame({ type: 'INITIALIZE_GAME', payload: { player } });
    dispatchMenu({ type: 'CLOSE_CHARACTER_CREATION' });
  };

  return (
    <View style={styles.container}>
      <View style={styles.modal}>
        <Text style={styles.title}>Create Your Survivor</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Name:</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter character name"
            placeholderTextColor="#666"
            maxLength={20}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Gender:</Text>
          <View style={styles.genderContainer}>
            <TouchableOpacity
              style={[
                styles.genderButton,
                selectedGender === 'male' && styles.genderButtonSelected,
              ]}
              onPress={() => setSelectedGender('male')}
            >
              <Text
                style={[
                  styles.genderText,
                  selectedGender === 'male' && styles.genderTextSelected,
                ]}
              >
                Male
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.genderButton,
                selectedGender === 'female' && styles.genderButtonSelected,
              ]}
              onPress={() => setSelectedGender('female')}
            >
              <Text
                style={[
                  styles.genderText,
                  selectedGender === 'female' && styles.genderTextSelected,
                ]}
              >
                Female
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Starting Stats:</Text>
          <View style={styles.statsContainer}>
            <Text style={styles.statText}>Health: 100</Text>
            <Text style={styles.statText}>Stamina: 100</Text>
            <Text style={styles.statText}>Attack: 10</Text>
            <Text style={styles.statText}>Defense: 5</Text>
            <Text style={styles.statText}>Speed: 100</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.createButton, !name.trim() && styles.createButtonDisabled]}
          onPress={handleCreateCharacter}
          disabled={!name.trim()}
        >
          <Text style={styles.createButtonText}>Start Survival</Text>
        </TouchableOpacity>
      </View>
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
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ff6b6b',
    padding: 30,
    width: '80%',
    maxWidth: 500,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ff6b6b',
    textAlign: 'center',
    marginBottom: 30,
  },
  section: {
    marginBottom: 25,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#2a2a2a',
    borderWidth: 2,
    borderColor: '#444',
    borderRadius: 5,
    padding: 12,
    fontSize: 16,
    color: '#fff',
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  genderButton: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    borderWidth: 2,
    borderColor: '#444',
    borderRadius: 5,
    padding: 15,
    alignItems: 'center',
  },
  genderButtonSelected: {
    borderColor: '#ff6b6b',
    backgroundColor: '#3a1a1a',
  },
  genderText: {
    fontSize: 16,
    color: '#888',
    fontWeight: 'bold',
  },
  genderTextSelected: {
    color: '#ff6b6b',
  },
  statsContainer: {
    backgroundColor: '#2a2a2a',
    borderRadius: 5,
    padding: 15,
  },
  statText: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
  },
  createButton: {
    backgroundColor: '#ff6b6b',
    borderRadius: 5,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  createButtonDisabled: {
    backgroundColor: '#555',
  },
  createButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});
