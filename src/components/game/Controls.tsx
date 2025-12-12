import React, { useCallback } from 'react';
import { View, StyleSheet, PanResponder, GestureResponderEvent, PanResponderGestureState } from 'react-native';
import { useGame } from '../../contexts/GameContext';
import { Position } from '../../types/game.types';

interface JoystickProps {
  onMove: (position: Position) => void;
  onRelease: () => void;
  side: 'left' | 'right';
}

const Joystick: React.FC<JoystickProps> = ({ onMove, onRelease, side }) => {
  const maxDistance = 60;

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt: GestureResponderEvent) => {
      const { locationX, locationY } = evt.nativeEvent;
      onMove({ x: locationX, y: locationY });
    },
    onPanResponderMove: (evt: GestureResponderEvent, gestureState: PanResponderGestureState) => {
      const { moveX, moveY } = gestureState;
      onMove({ x: moveX, y: moveY });
    },
    onPanResponderRelease: () => {
      onRelease();
    },
    onPanResponderTerminate: () => {
      onRelease();
    },
  });

  return (
    <View
      style={[
        styles.joystickContainer,
        side === 'left' ? styles.leftJoystick : styles.rightJoystick,
      ]}
      {...panResponder.panHandlers}
    >
      <View style={styles.joystickOuter}>
        <View style={styles.joystickInner} />
      </View>
    </View>
  );
};

export const Controls: React.FC = () => {
  const { dispatchControls } = useGame();

  const handleMovementStart = useCallback(
    (position: Position) => {
      dispatchControls({
        type: 'SET_MOVEMENT_CONTROL',
        payload: {
          identifier: 0,
          startPosition: position,
          currentPosition: position,
          isActive: true,
        },
      });
    },
    [dispatchControls]
  );

  const handleMovementMove = useCallback(
    (position: Position) => {
      dispatchControls({
        type: 'SET_MOVEMENT_CONTROL',
        payload: {
          identifier: 0,
          startPosition: position,
          currentPosition: position,
          isActive: true,
        },
      });
    },
    [dispatchControls]
  );

  const handleMovementRelease = useCallback(() => {
    dispatchControls({ type: 'CLEAR_MOVEMENT_CONTROL' });
  }, [dispatchControls]);

  const handleAttackStart = useCallback(
    (position: Position) => {
      dispatchControls({
        type: 'SET_ATTACK_CONTROL',
        payload: {
          identifier: 1,
          startPosition: position,
          currentPosition: position,
          isActive: true,
        },
      });
    },
    [dispatchControls]
  );

  const handleAttackMove = useCallback(
    (position: Position) => {
      dispatchControls({
        type: 'SET_ATTACK_CONTROL',
        payload: {
          identifier: 1,
          startPosition: position,
          currentPosition: position,
          isActive: true,
        },
      });
    },
    [dispatchControls]
  );

  const handleAttackRelease = useCallback(() => {
    dispatchControls({ type: 'CLEAR_ATTACK_CONTROL' });
  }, [dispatchControls]);

  return (
    <View style={styles.container} pointerEvents="box-none">
      <Joystick
        side="left"
        onMove={handleMovementMove}
        onRelease={handleMovementRelease}
      />
      <Joystick
        side="right"
        onMove={handleAttackMove}
        onRelease={handleAttackRelease}
      />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: 20,
  },
  joystickContainer: {
    width: 150,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  leftJoystick: {
    marginLeft: 20,
  },
  rightJoystick: {
    marginRight: 20,
  },
  joystickOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  joystickInner: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
});
