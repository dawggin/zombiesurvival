import { Position, Velocity } from '../types/game.types';

// Math Utilities
export const distance = (pos1: Position, pos2: Position): number => {
  const dx = pos2.x - pos1.x;
  const dy = pos2.y - pos1.y;
  return Math.sqrt(dx * dx + dy * dy);
};

export const angleBetween = (pos1: Position, pos2: Position): number => {
  return Math.atan2(pos2.y - pos1.y, pos2.x - pos1.x);
};

export const normalizeAngle = (angle: number): number => {
  while (angle > Math.PI) angle -= 2 * Math.PI;
  while (angle < -Math.PI) angle += 2 * Math.PI;
  return angle;
};

export const rotateTowards = (currentAngle: number, targetAngle: number, maxRotation: number): number => {
  const diff = normalizeAngle(targetAngle - currentAngle);
  if (Math.abs(diff) <= maxRotation) {
    return targetAngle;
  }
  return currentAngle + Math.sign(diff) * maxRotation;
};

// Movement
export const moveTowards = (
  currentPos: Position,
  targetPos: Position,
  speed: number,
  deltaTime: number
): Position => {
  const angle = angleBetween(currentPos, targetPos);
  const dist = distance(currentPos, targetPos);
  const maxMove = speed * deltaTime;

  if (dist <= maxMove) {
    return targetPos;
  }

  return {
    x: currentPos.x + Math.cos(angle) * maxMove,
    y: currentPos.y + Math.sin(angle) * maxMove,
  };
};

export const applyVelocity = (pos: Position, velocity: Velocity, deltaTime: number): Position => {
  return {
    x: pos.x + velocity.x * deltaTime,
    y: pos.y + velocity.y * deltaTime,
  };
};

export const limitVelocity = (velocity: Velocity, maxSpeed: number): Velocity => {
  const speed = Math.sqrt(velocity.x * velocity.x + velocity.y * velocity.y);
  if (speed > maxSpeed) {
    const scale = maxSpeed / speed;
    return {
      x: velocity.x * scale,
      y: velocity.y * scale,
    };
  }
  return velocity;
};

// Collision Detection
export const circleCollision = (
  pos1: Position,
  radius1: number,
  pos2: Position,
  radius2: number
): boolean => {
  return distance(pos1, pos2) < radius1 + radius2;
};

export const rectCollision = (
  pos1: Position,
  width1: number,
  height1: number,
  pos2: Position,
  width2: number,
  height2: number
): boolean => {
  return (
    pos1.x < pos2.x + width2 &&
    pos1.x + width1 > pos2.x &&
    pos1.y < pos2.y + height2 &&
    pos1.y + height1 > pos2.y
  );
};

// Random Utilities
export const randomInRange = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
};

export const randomInt = (min: number, max: number): number => {
  return Math.floor(randomInRange(min, max + 1));
};

export const randomPosition = (width: number, height: number): Position => {
  return {
    x: randomInRange(0, width),
    y: randomInRange(0, height),
  };
};

export const randomChoice = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

// ID Generation
export const generateId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Clamping
export const clamp = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value));
};

// Map boundaries
export const keepInBounds = (pos: Position, worldWidth: number, worldHeight: number): Position => {
  return {
    x: clamp(pos.x, 0, worldWidth),
    y: clamp(pos.y, 0, worldHeight),
  };
};

// Joystick calculations
export const joystickToVelocity = (
  startPos: Position,
  currentPos: Position,
  maxDistance: number,
  maxSpeed: number
): Velocity => {
  const dx = currentPos.x - startPos.x;
  const dy = currentPos.y - startPos.y;
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist === 0) {
    return { x: 0, y: 0 };
  }

  const normalizedDist = Math.min(dist / maxDistance, 1);
  const angle = Math.atan2(dy, dx);

  return {
    x: Math.cos(angle) * normalizedDist * maxSpeed,
    y: Math.sin(angle) * normalizedDist * maxSpeed,
  };
};
