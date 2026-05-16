import { useState, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import './App.css';

type Slot = 'head' | 'face' | 'neck';

interface Accessory {
  id: string;
  name: string;
  emoji: string;
  requiredLevel: number;
  slot: Slot;
}

const ACCESSORIES: Accessory[] = [
  { id: 'bowtie', name: 'Bowtie', emoji: '🎀', requiredLevel: 2, slot: 'neck' },
  { id: 'sunglasses', name: 'Shades', emoji: '🕶️', requiredLevel: 3, slot: 'face' },
  { id: 'tophat', name: 'Top Hat', emoji: '🎩', requiredLevel: 4, slot: 'head' },
  { id: 'scarf', name: 'Scarf', emoji: '🧣', requiredLevel: 5, slot: 'neck' },
  { id: 'crown', name: 'Crown', emoji: '👑', requiredLevel: 6, slot: 'head' },
  { id: 'wand', name: 'Wand', emoji: '🪄', requiredLevel: 7, slot: 'neck' },
  { id: 'cap', name: 'Cap', emoji: '🧢', requiredLevel: 8, slot: 'head' },
  { id: 'nerd', name: 'Glasses', emoji: '🤓', requiredLevel: 9, slot: 'face' },
  { id: 'headphones', name: 'Phones', emoji: '🎧', requiredLevel: 10, slot: 'head' },
  { id: 'santa', name: 'Santa', emoji: '🎅', requiredLevel: 11, slot: 'head' },
  { id: 'flower', name: 'Flower', emoji: '🌸', requiredLevel: 12, slot: 'head' },
  { id: 'star', name: 'Star', emoji: '🌟', requiredLevel: 13, slot: 'neck' },
  { id: 'ribbon', name: 'Ribbon', emoji: '🎗️', requiredLevel: 14, slot: 'neck' },
  { id: 'medal', name: 'Medal', emoji: '🏅', requiredLevel: 15, slot: 'neck' },
  { id: 'heart', name: 'Heart', emoji: '💖', requiredLevel: 16, slot: 'neck' },
  { id: 'diamond', name: 'Diamond', emoji: '💎', requiredLevel: 17, slot: 'neck' },
  { id: 'mask', name: 'Mask', emoji: '🎭', requiredLevel: 18, slot: 'face' },
  { id: 'helmet', name: 'Helmet', emoji: '🪖', requiredLevel: 19, slot: 'head' },
  { id: 'halo', name: 'Halo', emoji: '😇', requiredLevel: 20, slot: 'head' },
  { id: 'party', name: 'Party', emoji: '🥳', requiredLevel: 21, slot: 'head' },
];

const ReindeerSVG = ({ isEating, equipped, onUnequip }: { isEating: boolean, equipped: Record<Slot, string | null>, onUnequip: (slot: Slot) => void }) => {
  const getEmoji = (id: string | null) => ACCESSORIES.find(a => a.id === id)?.emoji;

  const ACC_POS: Record<string, { x: number; y: number; fontSize: number; rotate?: number }> = {
    /* head items */
    tophat: { x: 60, y: 18, fontSize: 48 },
    crown: { x: 60, y: 16, fontSize: 48 },
    cap: { x: 60, y: 20, fontSize: 46, rotate: -6 },
    headphones: { x: 60, y: 34, fontSize: 46 },
    santa: { x: 60, y: 16, fontSize: 48 },
    halo: { x: 60, y: 10, fontSize: 48 },
    helmet: { x: 60, y: 18, fontSize: 48 },
    flower: { x: 72, y: 28, fontSize: 36 },
    party: { x: 60, y: 18, fontSize: 48 },

    /* face items */
    sunglasses: { x: 60, y: 60, fontSize: 36 },
    nerd: { x: 60, y: 60, fontSize: 34 },
    mask: { x: 60, y: 68, fontSize: 38 },

    /* neck items */
    bowtie: { x: 60, y: 98, fontSize: 36 },
    scarf: { x: 60, y: 100, fontSize: 40 },
    wand: { x: 78, y: 90, fontSize: 28 },
    star: { x: 60, y: 96, fontSize: 34 },
    ribbon: { x: 60, y: 96, fontSize: 34 },
    medal: { x: 60, y: 100, fontSize: 34 },
    heart: { x: 60, y: 98, fontSize: 34 },
    diamond: { x: 60, y: 98, fontSize: 34 },
  };

  const renderAccessory = (id: string | null, slot: Slot) => {
    if (!id) return null;
    const emoji = getEmoji(id);
    if (!emoji) return null;

    const pos = ACC_POS[id] ?? (slot === 'head' ? { x: 60, y: 24, fontSize: 46 } : slot === 'face' ? { x: 60, y: 60, fontSize: 36 } : { x: 60, y: 98, fontSize: 40 });

    const transform = pos.rotate ? `rotate(${pos.rotate} ${pos.x} ${pos.y})` : undefined;

    return (
      <text onClick={() => onUnequip(slot)} x={pos.x} y={pos.y} textAnchor="middle" dominantBaseline="central" fontSize={pos.fontSize} style={{ cursor: 'pointer', filter: 'drop-shadow(0px 2px 2px rgba(0,0,0,0.3))' }} transform={transform}>
        {emoji}
      </text>
    );
  };

  return (
    <svg width="200" height="240" viewBox="0 0 120 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="60" cy="110" rx="35" ry="30" fill="#8D6E63" />
      <rect x="35" y="110" width="10" height="30" fill="#5D4037" />
      <rect x="75" y="110" width="10" height="30" fill="#5D4037" />
      
      {/* Head */}
      <circle cx="60" cy="65" r="25" fill="#8D6E63" />
      
      {/* Antlers */}
      <path d="M40 50 Q20 20 10 30" stroke="#5D4037" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M25 35 L15 20" stroke="#5D4037" strokeWidth="6" strokeLinecap="round" fill="none" />
      
      <path d="M80 50 Q100 20 110 30" stroke="#5D4037" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M95 35 L105 20" stroke="#5D4037" strokeWidth="6" strokeLinecap="round" fill="none" />
      
      {/* Eyes */}
      <circle cx="50" cy="60" r="4" fill="#000" />
      <circle cx="70" cy="60" r="4" fill="#000" />
      
      {/* Nose / Snout */}
      <ellipse cx="60" cy="75" rx="12" ry="8" fill="#D7CCC8" />
      <circle cx="60" cy="73" r="4" fill="#E53935" /> {/* Red nose */}
      
      {/* Mouth */}
      {isEating ? (
        <path d="M55 80 Q60 85 65 80" stroke="#000" strokeWidth="2" fill="none" />
      ) : (
        <path d="M55 78 Q60 82 65 78" stroke="#000" strokeWidth="2" fill="none" />
      )}

      {/* Wearable Overlays - positioned per-item for better fit */}
      {renderAccessory(equipped.head, 'head')}
      {renderAccessory(equipped.face, 'face')}
      {renderAccessory(equipped.neck, 'neck')}
    </svg>
  );
};

const CarrotSVG = () => (
  <svg width="60" height="60" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 15 C20 10 35 5 35 5 C35 5 30 20 25 25 C20 30 10 30 10 30 C10 30 10 20 15 15 Z" fill="#FF9800" />
    <path d="M15 15 L25 25" stroke="#F57C00" strokeWidth="2" strokeLinecap="round" />
    <path d="M20 12 L28 20" stroke="#F57C00" strokeWidth="2" strokeLinecap="round" />
    
    {/* Leaves */}
    <path d="M15 15 Q5 10 5 5" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" fill="none" />
    <path d="M12 12 Q5 20 5 25" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" fill="none" />
    <path d="M15 15 Q10 5 15 2" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);

function App() {
  const [carrotsCount, setCarrotsCount] = useState(100);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [isEating, setIsEating] = useState(false);
  
  const [showAccessories, setShowAccessories] = useState(false);
  const [equipped, setEquipped] = useState<Record<Slot, string | null>>({ head: null, face: null, neck: null });

  const reindeerRef = useRef<HTMLDivElement>(null);
  const carrotControls = useAnimation();

  const feedReindeer = () => {
    if (carrotsCount > 0) {
      setCarrotsCount(prev => prev - 1);
      setXp(prevXp => {
        const nextXp = prevXp + 20;
        if (nextXp >= 100) {
          setLevel(prevLvl => prevLvl + 1);
          return nextXp - 100;
        }
        return nextXp;
      });
      setIsEating(true);
      setTimeout(() => setIsEating(false), 800);
    }
  };

  const handleCarrotDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (reindeerRef.current) {
      const rect = reindeerRef.current.getBoundingClientRect();
      const clientX = info.point.x;
      const clientY = info.point.y;
      const padding = 30;
      
      if (
        clientX >= (rect.left - padding) &&
        clientX <= (rect.right + padding) &&
        clientY >= (rect.top - padding) &&
        clientY <= (rect.bottom + padding)
      ) {
        feedReindeer();
      }
    }
  };

  const handleAccessoryDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo, acc: Accessory) => {
    if (reindeerRef.current) {
      const rect = reindeerRef.current.getBoundingClientRect();
      const clientX = info.point.x;
      const clientY = info.point.y;
      const padding = 50; // generous padding for dropping accessories
      
      if (
        clientX >= (rect.left - padding) &&
        clientX <= (rect.right + padding) &&
        clientY >= (rect.top - padding) &&
        clientY <= (rect.bottom + padding)
      ) {
        setEquipped(prev => ({
          ...prev,
          [acc.slot]: acc.id
        }));
      }
    }
  };

  const handleUnequip = (slot: Slot) => {
    setEquipped(prev => ({ ...prev, [slot]: null }));
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo-container">
          <img src="/logo.svg" alt="UniCredit" />
        </div>
        <div className="stats-container">
          <button className={`backpack-btn ${showAccessories ? 'active' : ''}`} onClick={() => setShowAccessories(!showAccessories)}>
            🎒
          </button>
          <div className="stat-item">
            <span style={{ fontSize: '1.5rem' }}>🥕</span>
            <span style={{ fontSize: '1.2rem' }}>{carrotsCount}</span>
          </div>
        </div>
      </header>

      <main className="play-area">
        <div className="reindeer-wrapper" ref={reindeerRef}>
          <motion.div
            animate={{ 
              y: isEating ? [0, -10, 0] : [0, 5, 0],
              scale: isEating ? [1, 1.1, 1] : 1
            }}
            transition={{ 
              duration: isEating ? 0.3 : 2, 
              repeat: isEating ? 2 : Infinity, 
              ease: "easeInOut" 
            }}
          >
            <ReindeerSVG isEating={isEating} equipped={equipped} onUnequip={handleUnequip} />
          </motion.div>
          <div style={{ color: '#333', fontWeight: 700, fontSize: '1.2rem', marginBottom: 4 }}>
            Level {level}
          </div>
          <div className="xp-bar-container">
            <div className="xp-bar-fill" style={{ width: `${xp}%`, backgroundColor: '#4caf50' }} />
          </div>
          <div style={{ color: '#555', fontWeight: 600, marginTop: 8 }}>
            XP: {xp} / 100
          </div>
        </div>
        
        {/* Helper instruction */}
        {equipped.head || equipped.face || equipped.neck ? (
           <div className="unequip-hint">Tap an accessory to unequip</div>
        ) : null}
      </main>

      {/* If drawer is closed, show normal feeding footer */}
      {!showAccessories ? (
        <footer className="footer">
          {carrotsCount > 0 ? (
            <div className="draggable-carrot-container">
              <motion.div
                drag
                dragSnapToOrigin={true}
                onDragEnd={handleCarrotDragEnd}
                animate={carrotControls}
                whileTap={{ scale: 1.2, cursor: "grabbing" }}
                style={{ touchAction: "none", zIndex: 10 }}
              >
                <CarrotSVG />
              </motion.div>
              <div className="instructions">Drag to feed</div>
            </div>
          ) : (
            <div className="no-carrots-message">No carrots left!</div>
          )}
        </footer>
      ) : (
        /* If drawer is open, show the accessories panel */
        <div className="accessories-drawer">
          <div className="accessories-drawer-header">
            <h3>Drag items to reindeer!</h3>
            <button className="close-btn" onClick={() => setShowAccessories(false)}>✕</button>
          </div>
          <div className="accessories-grid">
              {ACCESSORIES.map(acc => {
              const isUnlocked = level >= acc.requiredLevel;
              const isEquipped = equipped[acc.slot] === acc.id;
              
              return (
                <div key={acc.id} className={`accessory-item ${isUnlocked ? 'unlocked' : 'locked'} ${isEquipped ? 'equipped' : ''}`}>
                  {isUnlocked ? (
                    <motion.div
                      drag
                      dragSnapToOrigin
                      onDragEnd={(e, info) => handleAccessoryDragEnd(e, info, acc)}
                      onClick={() => setEquipped(prev => ({ ...prev, [acc.slot]: prev[acc.slot] === acc.id ? null : acc.id }))}
                      whileTap={{ scale: 1.3, cursor: 'grabbing' }}
                      style={{ zIndex: 100, position: 'relative', touchAction: 'none', cursor: 'pointer' }}
                    >
                      <div className="acc-emoji">{acc.emoji}</div>
                    </motion.div>
                  ) : (
                    <div className="acc-emoji" style={{ cursor: 'not-allowed' }}>🔒</div>
                  )}
                  <div className="acc-name">{acc.name}</div>
                  {!isUnlocked && <div className="acc-level">Lvl {acc.requiredLevel}</div>}
                  {isEquipped && <div className="acc-equipped-badge">✓</div>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
