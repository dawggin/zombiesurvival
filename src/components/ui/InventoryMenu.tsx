import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useGame } from '../../contexts/GameContext';
import { InventoryItem, Weapon, ClothingItem } from '../../types/game.types';

export const InventoryMenu: React.FC = () => {
  const { gameState, menuState, dispatchGame, dispatchMenu } = useGame();

  if (!menuState.isInventoryOpen || !gameState.player) {
    return null;
  }

  const handleEquipWeapon = (weapon: Weapon) => {
    dispatchGame({ type: 'EQUIP_WEAPON', payload: weapon });
  };

  const handleEquipClothing = (clothing: ClothingItem) => {
    dispatchGame({ type: 'EQUIP_CLOTHING', payload: clothing });
  };

  const isWeapon = (item: InventoryItem): item is Weapon => {
    return 'type' in item && (item.type === 'melee' || item.type === 'ranged');
  };

  const isClothing = (item: InventoryItem): item is ClothingItem => {
    return 'slot' in item;
  };

  const weapons = gameState.player.inventory.filter(isWeapon);
  const clothing = gameState.player.inventory.filter(isClothing);
  const resources = gameState.player.inventory.filter(
    (item) => 'type' in item && item.type === 'resource'
  );

  return (
    <View style={styles.overlay}>
      <View style={styles.menu}>
        <View style={styles.header}>
          <Text style={styles.title}>Inventory</Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => dispatchMenu({ type: 'TOGGLE_INVENTORY' })}
          >
            <Text style={styles.closeButtonText}>X</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Weapons Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Weapons ({weapons.length})</Text>
            {weapons.map((weapon) => (
              <TouchableOpacity
                key={weapon.id}
                style={[
                  styles.item,
                  gameState.player?.equippedWeapon?.id === weapon.id &&
                    styles.itemEquipped,
                ]}
                onPress={() => handleEquipWeapon(weapon)}
              >
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{weapon.name}</Text>
                  <Text style={styles.itemDetails}>
                    Type: {weapon.type.toUpperCase()} | Damage: {weapon.damage} | Range:{' '}
                    {weapon.range}
                  </Text>
                  <Text style={styles.itemDetails}>
                    Durability: {weapon.durability}/{weapon.maxDurability}
                  </Text>
                </View>
                {gameState.player?.equippedWeapon?.id === weapon.id && (
                  <Text style={styles.equippedBadge}>EQUIPPED</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Clothing Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Armor ({clothing.length})</Text>
            {clothing.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.item,
                  gameState.player?.equippedClothing[item.slot]?.id === item.id &&
                    styles.itemEquipped,
                ]}
                onPress={() => handleEquipClothing(item)}
              >
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDetails}>
                    Slot: {item.slot.toUpperCase()} | Defense: +{item.defenseBonus}
                  </Text>
                  <Text style={styles.itemDetails}>
                    Durability: {item.durability}/{item.maxDurability}
                  </Text>
                </View>
                {gameState.player?.equippedClothing[item.slot]?.id === item.id && (
                  <Text style={styles.equippedBadge}>EQUIPPED</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Resources Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Resources ({resources.length})</Text>
            {resources.map((resource) => (
              <View key={resource.id} style={styles.item}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>
                    {resource.name} x{resource.quantity}
                  </Text>
                  <Text style={styles.itemDetails}>{resource.description}</Text>
                </View>
              </View>
            ))}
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
  item: {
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
  itemEquipped: {
    borderColor: '#4ecdc4',
    backgroundColor: '#1a3a3a',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  itemDetails: {
    fontSize: 12,
    color: '#aaa',
    marginBottom: 2,
  },
  equippedBadge: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4ecdc4',
  },
});
