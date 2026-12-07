'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

type SpriteCoord = [number, number];

const SPRITE_SETS: Record<string, SpriteCoord[]> = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  scratchSelf: [
    [-5, 0],
    [-6, 0],
    [-7, 0],
  ],
  tired: [[-3, -2]],
  sleeping: [
    [-2, 0],
    [-2, -1],
  ],
  N: [
    [-1, -2],
    [-1, -3],
  ],
  NE: [
    [0, -2],
    [0, -3],
  ],
  E: [
    [-3, 0],
    [-3, -1],
  ],
  SE: [
    [-5, -1],
    [-5, -2],
  ],
  S: [
    [-6, -3],
    [-7, -2],
  ],
  SW: [
    [-5, -3],
    [-6, -1],
  ],
  W: [
    [-4, -2],
    [-4, -3],
  ],
  NW: [
    [-1, 0],
    [-1, -1],
  ],
};

function getDirectionName(dx: number, dy: number, dist: number): string {
  const dirY = dy / dist;
  const dirX = dx / dist;
  let direction = '';
  if (dirY < -0.5) direction += 'N';
  else if (dirY > 0.5) direction += 'S';
  if (dirX > 0.5) direction += 'E';
  else if (dirX < -0.5) direction += 'W';
  return direction || 'E';
}

export function OnekoKitty() {
  const shouldReduceMotion = useReducedMotion();
  const nekoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const el = nekoRef.current;
    if (!el) return;

    const startX = Math.min(window.innerWidth - 96, Math.round(window.innerWidth * 0.8));
    const startY = 84;

    let nekoPosX = startX;
    let nekoPosY = startY;
    let mousePosX = startX;
    let mousePosY = startY;
    let hasMouseMoved = false;
    let isSleepLocked = false;

    let frameCount = 0;
    let idleTime = 12;
    let idleAnimation: string | null = 'sleeping';
    let idleAnimationFrame = 0;

    const nekoSpeed = 10;

    function setSprite(name: string, frame: number) {
      if (!el) return;
      const set = SPRITE_SETS[name] ?? SPRITE_SETS.idle;
      const sprite = set[frame % set.length];
      el.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
    }

    function placeKitty() {
      if (!el) return;
      el.style.transform = `translate3d(${Math.round(nekoPosX - 16)}px, ${Math.round(
        nekoPosY - 16
      )}px, 0) scale(1.6875)`;
    }

    el.style.opacity = '1';
    placeKitty();
    setSprite('sleeping', 0);

    function onMouseMove(e: MouseEvent) {
      mousePosX = e.clientX;
      mousePosY = e.clientY;
      hasMouseMoved = true;
    }

    function onDoubleClick(e: MouseEvent) {
      const hitDist = Math.hypot(e.clientX - nekoPosX, e.clientY - nekoPosY);
      if (hitDist <= 44) {
        isSleepLocked = !isSleepLocked;
        if (isSleepLocked) {
          idleAnimation = 'sleeping';
          idleAnimationFrame = 4;
          setSprite('sleeping', 0);
        } else {
          idleAnimation = null;
          idleAnimationFrame = 0;
          idleTime = 2;
          setSprite('alert', 0);
        }
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('dblclick', onDoubleClick);

    let lastTimestamp = 0;
    let rafId = 0;

    function frame(timestamp: number) {
      if (!lastTimestamp) lastTimestamp = timestamp;
      if (timestamp - lastTimestamp > 95) {
        lastTimestamp = timestamp;
        frameCount += 1;

        if (isSleepLocked) {
          setSprite('sleeping', Math.floor(frameCount / 4));
          rafId = window.requestAnimationFrame(frame);
          return;
        }

        const diffX = nekoPosX - mousePosX;
        const diffY = nekoPosY - mousePosY;
        const distance = Math.hypot(diffX, diffY);

        if (!hasMouseMoved || distance < 40) {
          idleTime += 1;

          if (idleTime === 8 && idleAnimation == null) {
            idleAnimation = 'tired';
            idleAnimationFrame = 0;
          } else if (idleTime > 12 && idleAnimation !== 'sleeping') {
            idleAnimation = 'sleeping';
            idleAnimationFrame = 0;
          } else if (idleTime > 4 && idleTime < 12 && Math.random() < 0.08 && idleAnimation == null) {
            idleAnimation = 'scratchSelf';
            idleAnimationFrame = 0;
          }

          switch (idleAnimation) {
            case 'sleeping': {
              if (idleAnimationFrame < 4) {
                setSprite('tired', 0);
              } else {
                setSprite('sleeping', Math.floor(idleAnimationFrame / 4));
              }
              idleAnimationFrame += 1;
              break;
            }
            case 'scratchSelf': {
              setSprite('scratchSelf', idleAnimationFrame);
              idleAnimationFrame += 1;
              if (idleAnimationFrame > 9) {
                idleAnimation = null;
                idleAnimationFrame = 0;
              }
              break;
            }
            case 'tired': {
              setSprite('tired', 0);
              idleAnimationFrame += 1;
              if (idleAnimationFrame > 5) {
                idleAnimation = 'sleeping';
                idleAnimationFrame = 0;
              }
              break;
            }
            default: {
              setSprite('idle', 0);
              break;
            }
          }
        } else {
          const wasSleeping = idleAnimation === 'sleeping';
          idleAnimation = null;
          idleAnimationFrame = 0;

          if (wasSleeping || idleTime > 1) {
            setSprite('alert', 0);
            idleTime = Math.min(idleTime, 2) - 1;
          } else {
            idleTime = 0;
            const dir = getDirectionName(-diffX, -diffY, distance);
            setSprite(dir, frameCount);

            nekoPosX -= (diffX / distance) * nekoSpeed;
            nekoPosY -= (diffY / distance) * nekoSpeed;

            nekoPosX = Math.min(Math.max(24, nekoPosX), window.innerWidth - 24);
            nekoPosY = Math.min(Math.max(24, nekoPosY), window.innerHeight - 24);
            placeKitty();
          }
        }
      }

      rafId = window.requestAnimationFrame(frame);
    }

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('dblclick', onDoubleClick);
      window.cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      ref={nekoRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 h-8 w-8 select-none opacity-0"
      style={{
        backgroundImage: "url('/oneko.gif')",
        backgroundRepeat: 'no-repeat',
        imageRendering: 'pixelated',
        transformOrigin: 'center center',
        willChange: 'transform, background-position',
      }}
    />
  );
}
