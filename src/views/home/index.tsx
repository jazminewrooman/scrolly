// Next, React
import { FC, useState, useEffect } from 'react';
import pkg from '../../../package.json';

// ❌ DO NOT EDIT ANYTHING ABOVE THIS LINE

export const HomeView: FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      {/* HEADER – fake Scrolly feed tabs */}
      <header className="flex items-center justify-center border-b border-white/10 py-3">
        <div className="flex items-center gap-2 rounded-full bg-white/5 px-2 py-1 text-[11px]">
          <button className="rounded-full bg-slate-900 px-3 py-1 font-semibold text-white">
            Feed
          </button>
          <button className="rounded-full px-3 py-1 text-slate-400">
            Casino
          </button>
          <button className="rounded-full px-3 py-1 text-slate-400">
            Kids
          </button>
        </div>
      </header>

      {/* MAIN – central game area (phone frame) */}
      <main className="flex flex-1 items-center justify-center px-4 py-3">
        <div className="relative aspect-[9/16] w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 shadow-[0_0_40px_rgba(56,189,248,0.35)]">
          {/* Fake “feed card” top bar inside the phone */}
          <div className="flex items-center justify-between px-3 py-2 text-[10px] text-slate-400">
            <span className="rounded-full bg-white/5 px-2 py-1 text-[9px] uppercase tracking-wide">
              Scrolly Game
            </span>
            <span className="text-[9px] opacity-70">#NoCodeJam</span>
          </div>

          {/* The game lives INSIDE this phone frame */}
          <div className="flex h-[calc(100%-26px)] flex-col items-center justify-start px-3 pb-3 pt-1">
            <GameSandbox />
          </div>
        </div>
      </main>

      {/* FOOTER – tiny version text */}
      <footer className="flex h-5 items-center justify-center border-t border-white/10 px-2 text-[9px] text-slate-500">
        <span>Scrolly · v{pkg.version}</span>
      </footer>
    </div>
  );
};

// ✅ THIS IS THE ONLY PART YOU EDIT FOR THE JAM
// Replace this entire GameSandbox component with the one AI generates.
// Keep the name `GameSandbox` and the `FC` type.

const GameSandbox: FC = () => {
  // Level system
  const [currentLevel, setCurrentLevel] = useState(1);
  const [levelComplete, setLevelComplete] = useState(false);
  
  // Game state
  const [growth, setGrowth] = useState(0);
  const [water, setWater] = useState(100);
  const [gameOver, setGameOver] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [lastTapTime, setLastTapTime] = useState(0);
  
  // Visual effects
  const [plantBounce, setPlantBounce] = useState(false);
  const [stageEvolution, setStageEvolution] = useState(false);
  const [showFloatingText, setShowFloatingText] = useState(false);
  const [floatingTextValue, setFloatingTextValue] = useState('');
  const [floatingTextKey, setFloatingTextKey] = useState(0);

  // Power-ups
  const [powerUpActive, setPowerUpActive] = useState(false);
  const [powerUpPosition, setPowerUpPosition] = useState({ x: 50, y: 50 });

  // Pests
  const [pests, setPests] = useState<Array<{ id: number; x: number; y: number; timeout: number }>>([]);

  // 10 Levels with progressive stages
  const levelConfigs = [
    {
      level: 1,
      name: "Garden Start",
      stages: [
        { emoji: '🌱', name: 'Seed', growth: 0 },
        { emoji: '🌿', name: 'Sprout', growth: 50 },
        { emoji: '🌳', name: 'Tree', growth: 100 }
      ],
      maxGrowth: 100,
      waterDrain: 1.5,
      pestInterval: 4000,
      maxPests: 1
    },
    {
      level: 2,
      name: "Forest Path",
      stages: [
        { emoji: '🌱', name: 'Seed', growth: 0 },
        { emoji: '🌿', name: 'Leaf', growth: 25 },
        { emoji: '🍃', name: 'Branch', growth: 50 },
        { emoji: '🌳', name: 'Tree', growth: 75 },
        { emoji: '🌲', name: 'Pine', growth: 120 }
      ],
      maxGrowth: 120,
      waterDrain: 2.5,
      pestInterval: 3500,
      maxPests: 2
    },
    {
      level: 3,
      name: "Fruit Garden",
      stages: [
        { emoji: '🌱', name: 'Seed', growth: 0 },
        { emoji: '🌿', name: 'Sprout', growth: 20 },
        { emoji: '🍃', name: 'Leaf', growth: 40 },
        { emoji: '🌳', name: 'Tree', growth: 70 },
        { emoji: '🍎', name: 'Apple', growth: 100 },
        { emoji: '🍊', name: 'Orange', growth: 140 }
      ],
      maxGrowth: 140,
      waterDrain: 3.5,
      pestInterval: 3000,
      maxPests: 2
    },
    {
      level: 4,
      name: "Flower Field",
      stages: [
        { emoji: '🌱', name: 'Seed', growth: 0 },
        { emoji: '🌿', name: 'Sprout', growth: 20 },
        { emoji: '🌾', name: 'Stem', growth: 40 },
        { emoji: '🌺', name: 'Bud', growth: 70 },
        { emoji: '🌸', name: 'Bloom', growth: 100 },
        { emoji: '🌹', name: 'Rose', growth: 130 },
        { emoji: '🌻', name: 'Sunflower', growth: 160 }
      ],
      maxGrowth: 160,
      waterDrain: 4.5,
      pestInterval: 2800,
      maxPests: 2
    },
    {
      level: 5,
      name: "Wildlife Haven",
      stages: [
        { emoji: '🌱', name: 'Seed', growth: 0 },
        { emoji: '🌿', name: 'Plant', growth: 20 },
        { emoji: '🌳', name: 'Tree', growth: 50 },
        { emoji: '🐛', name: 'Caterpillar', growth: 80 },
        { emoji: '🦋', name: 'Butterfly', growth: 110 },
        { emoji: '🐝', name: 'Bee', growth: 140 },
        { emoji: '🐦', name: 'Bird', growth: 170 },
        { emoji: '🦅', name: 'Eagle', growth: 200 }
      ],
      maxGrowth: 200,
      waterDrain: 5.5,
      pestInterval: 2500,
      maxPests: 3
    },
    {
      level: 6,
      name: "Animal Kingdom",
      stages: [
        { emoji: '🌱', name: 'Seed', growth: 0 },
        { emoji: '🌿', name: 'Grass', growth: 20 },
        { emoji: '🐛', name: 'Bug', growth: 45 },
        { emoji: '🐭', name: 'Mouse', growth: 75 },
        { emoji: '🐇', name: 'Rabbit', growth: 105 },
        { emoji: '🦊', name: 'Fox', growth: 140 },
        { emoji: '🐺', name: 'Wolf', growth: 180 },
        { emoji: '🐻', name: 'Bear', growth: 220 },
        { emoji: '🦁', name: 'Lion', growth: 250 }
      ],
      maxGrowth: 250,
      waterDrain: 6.5,
      pestInterval: 2300,
      maxPests: 3
    },
    {
      level: 7,
      name: "Ocean Life",
      stages: [
        { emoji: '💧', name: 'Drop', growth: 0 },
        { emoji: '�', name: 'Wave', growth: 25 },
        { emoji: '🦐', name: 'Shrimp', growth: 50 },
        { emoji: '🐟', name: 'Fish', growth: 80 },
        { emoji: '🐠', name: 'Tropical', growth: 115 },
        { emoji: '🐡', name: 'Puffer', growth: 150 },
        { emoji: '🦈', name: 'Shark', growth: 190 },
        { emoji: '🐋', name: 'Whale', growth: 235 },
        { emoji: '🦑', name: 'Squid', growth: 280 },
        { emoji: '🐙', name: 'Octopus', growth: 320 }
      ],
      maxGrowth: 320,
      waterDrain: 7.5,
      pestInterval: 2000,
      maxPests: 3
    },
    {
      level: 8,
      name: "Sky Journey",
      stages: [
        { emoji: '🌱', name: 'Seed', growth: 0 },
        { emoji: '🌿', name: 'Sprout', growth: 30 },
        { emoji: '🌳', name: 'Tree', growth: 65 },
        { emoji: '🐛', name: 'Caterpillar', growth: 105 },
        { emoji: '🦋', name: 'Butterfly', growth: 150 },
        { emoji: '🐦', name: 'Bird', growth: 200 },
        { emoji: '🦅', name: 'Eagle', growth: 255 },
        { emoji: '🦆', name: 'Duck', growth: 310 },
        { emoji: '🦢', name: 'Swan', growth: 370 },
        { emoji: '🦚', name: 'Peacock', growth: 430 },
        { emoji: '🦜', name: 'Parrot', growth: 500 }
      ],
      maxGrowth: 500,
      waterDrain: 9,
      pestInterval: 1800,
      maxPests: 4
    },
    {
      level: 9,
      name: "Mythical Realm",
      stages: [
        { emoji: '✨', name: 'Spark', growth: 0 },
        { emoji: '🌟', name: 'Star', growth: 40 },
        { emoji: '💫', name: 'Comet', growth: 85 },
        { emoji: '🌈', name: 'Rainbow', growth: 135 },
        { emoji: '🦄', name: 'Unicorn', growth: 190 },
        { emoji: '🐉', name: 'Dragon', growth: 250 },
        { emoji: '🔮', name: 'Crystal', growth: 315 },
        { emoji: '👑', name: 'Crown', growth: 385 },
        { emoji: '💎', name: 'Diamond', growth: 460 },
        { emoji: '�', name: 'Trophy', growth: 540 },
        { emoji: '👸', name: 'Queen', growth: 625 },
        { emoji: '🤴', name: 'King', growth: 700 }
      ],
      maxGrowth: 700,
      waterDrain: 11,
      pestInterval: 1500,
      maxPests: 4
    },
    {
      level: 10,
      name: "Ultimate Evolution",
      stages: [
        { emoji: '�', name: 'Seed', growth: 0 },
        { emoji: '🌿', name: 'Sprout', growth: 50 },
        { emoji: '🌳', name: 'Sapling', growth: 105 },
        { emoji: '🍃', name: 'Leaves', growth: 165 },
        { emoji: '�', name: 'Flower', growth: 230 },
        { emoji: '🍎', name: 'Fruit', growth: 300 },
        { emoji: '🐛', name: 'Larva', growth: 375 },
        { emoji: '🦋', name: 'Butterfly', growth: 455 },
        { emoji: '🐦', name: 'Bird', growth: 540 },
        { emoji: '🦅', name: 'Eagle', growth: 630 },
        { emoji: '🐱', name: 'Cat', growth: 725 },
        { emoji: '🐕', name: 'Dog', growth: 825 },
        { emoji: '🐺', name: 'Wolf', growth: 930 },
        { emoji: '🦁', name: 'Lion', growth: 1040 },
        { emoji: '🐉', name: 'Dragon', growth: 1155 },
        { emoji: '🦄', name: 'Unicorn', growth: 1275 },
        { emoji: '👑', name: 'Royalty', growth: 1400 },
        { emoji: '💎', name: 'Legendary', growth: 1530 },
        { emoji: '🌟', name: 'Celestial', growth: 1665 },
        { emoji: '🏆', name: 'Champion', growth: 1800 }
      ],
      maxGrowth: 1800,
      waterDrain: 15,
      pestInterval: 1200,
      maxPests: 5
    }
  ];

  const currentLevelConfig = levelConfigs[currentLevel - 1];
  const currentStage = currentLevelConfig.stages.reduce((closest, stage) => {
    return growth >= stage.growth ? stage : closest;
  }, currentLevelConfig.stages[0]);

  // Water depletion timer - uses level config + pest penalty
  useEffect(() => {
    if (gameOver || levelComplete) return;

    const interval = setInterval(() => {
      setWater(prev => {
        // Base drain + extra drain per active pest (2% per pest)
        const pestPenalty = pests.length * 2;
        const totalDrain = currentLevelConfig.waterDrain + pestPenalty;
        const newWater = Math.max(0, prev - totalDrain);
        if (newWater === 0) {
          setGameOver(true);
        }
        return newWater;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameOver, levelComplete, currentLevelConfig.waterDrain, pests.length]);

  // Level complete check
  useEffect(() => {
    if (growth >= currentLevelConfig.maxGrowth && !levelComplete) {
      setLevelComplete(true);
    }
  }, [growth, levelComplete, currentLevelConfig.maxGrowth]);

  // Pest spawner - uses level config
  useEffect(() => {
    if (gameOver || levelComplete) return;

    const pestInterval = setInterval(() => {
      if (gameOver || levelComplete) return;
      
      setPests(currentPests => {
        // Max pests based on level
        if (currentPests.length >= currentLevelConfig.maxPests) return currentPests;
        
        // 80% chance to spawn
        if (Math.random() < 0.8) {
          const x = Math.random() * 70 + 15;
          const y = Math.random() * 60 + 20;
          
          const newPestId = Date.now() + Math.random(); // Unique ID
          const newPest = {
            id: newPestId,
            x,
            y,
            timeout: Date.now() + 4000
          };
          
          // Auto-remove pest after 4 seconds if not killed
          setTimeout(() => {
            setPests(prev => {
              const pestStillExists = prev.find(p => p.id === newPestId);
              if (pestStillExists) {
                setGrowth(g => Math.max(0, g - 2));
                setWater(w => Math.max(0, w - 5));
                showFloating('-2!', newPest.x, newPest.y, 'text-red-600');
              }
              return prev.filter(p => p.id !== newPestId);
            });
          }, 4000);
          
          return [...currentPests, newPest];
        }
        
        return currentPests;
      });
    }, currentLevelConfig.pestInterval);

    return () => clearInterval(pestInterval);
  }, [gameOver, levelComplete, currentLevelConfig.pestInterval, currentLevelConfig.maxPests]);

  // Power-up spawner
  useEffect(() => {
    if (gameOver || levelComplete || powerUpActive) return;

    if (tapCount > 0 && tapCount % 8 === 0) { // BALANCED: every 8 taps
      if (Math.random() < 0.5) { // BALANCED: 50% spawn chance
        const x = Math.random() * 60 + 20;
        const y = Math.random() * 40 + 30;
        setPowerUpPosition({ x, y });
        setPowerUpActive(true);

        const timeout = setTimeout(() => {
          setPowerUpActive(false);
        }, 3500);

        return () => clearTimeout(timeout);
      }
    }
  }, [tapCount, gameOver, levelComplete, powerUpActive]);

  const showFloating = (text: string, x: number, y: number, color: string = 'text-emerald-600') => {
    setFloatingTextValue(text);
    setFloatingTextKey(Date.now());
    setShowFloatingText(true);
    setTimeout(() => setShowFloatingText(false), 800);
  };

  const handlePlantTap = () => {
    if (gameOver || levelComplete) return;

    const now = Date.now();
    if (now - lastTapTime < 100) return;
    setLastTapTime(now);

    setGrowth(prev => Math.min(prev + 1, currentLevelConfig.maxGrowth));
    // NO water increase - only growth!
    setTapCount(prev => prev + 1);

    setPlantBounce(true);
    setTimeout(() => setPlantBounce(false), 200);

    showFloating('+1 🌱', 50, 40);
  };

  const handlePowerUpCatch = () => {
    if (!powerUpActive) return;

    setGrowth(prev => Math.min(prev + 5, currentLevelConfig.maxGrowth));
    setWater(prev => Math.min(100, prev + 25));
    setPowerUpActive(false);

    setPlantBounce(true);
    setTimeout(() => setPlantBounce(false), 200);

    showFloating('+5 Growth! +25💧', powerUpPosition.x, powerUpPosition.y);
  };

  const handlePestKill = (pestId: number, x: number, y: number) => {
    setPests(prev => prev.filter(p => p.id !== pestId));
    setWater(prev => Math.min(100, prev + 10)); // Reward: +10 water for killing pest
    showFloating('Killed! +10�', x, y, 'text-amber-600');
  };

  const handleRestart = () => {
    setGrowth(0);
    setWater(100);
    setGameOver(false);
    setLevelComplete(false);
    setTapCount(0);
    setPests([]);
    setPowerUpActive(false);
    setCurrentLevel(1);
  };

  const handleNextLevel = () => {
    if (currentLevel < 10) {
      setCurrentLevel(prev => prev + 1);
      setGrowth(0);
      setWater(100);
      setLevelComplete(false);
      setTapCount(0);
      setPests([]);
      setPowerUpActive(false);
    }
  };

  // Water bar color
  const getWaterColor = () => {
    if (water > 60) return 'bg-blue-500';
    if (water > 30) return 'bg-yellow-500';
    return 'bg-red-500 animate-pulse';
  };

  // Level Complete screen
  if (levelComplete) {
    const isLastLevel = currentLevel === 10;
    
    if (isLastLevel) {
      // Final Victory
      const confetti = ['🌸', '✨', '🎊', '🌟', '💫', '🏆', '👑', '💎'];
      return (
        <div className="relative w-full h-full min-h-[600px] bg-gradient-to-b from-purple-900 via-pink-900 to-orange-900 rounded-3xl p-6 flex flex-col items-center justify-center overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute text-4xl animate-bounce"
              style={{
                left: `${Math.random() * 80 + 10}%`,
                top: `${Math.random() * 80 + 10}%`,
                animationDelay: `${i * 0.1}s`
              }}
            >
              {confetti[i % confetti.length]}
            </div>
          ))}
          <div className="text-center z-10">
            <h1 className="text-5xl font-bold text-yellow-300 mb-6">
              🏆 ULTIMATE CHAMPION! 🏆
            </h1>
            <div className="text-9xl mb-6">👑</div>
            <p className="text-2xl text-white font-bold mb-2">
              You completed ALL 10 LEVELS!
            </p>
            <p className="text-xl text-yellow-200 mb-8">
              Master of Evolution 🌱→🏆
            </p>
            <button
              onClick={handleRestart}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-full px-8 py-4 transition-all shadow-lg active:scale-95 text-lg"
            >
              Play Again 🔄
            </button>
          </div>
        </div>
      );
    }
    
    // Level transition
    return (
      <div className="relative w-full h-full min-h-[600px] bg-gradient-to-b from-emerald-900 via-teal-900 to-cyan-900 rounded-3xl p-6 flex flex-col items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-green-300 mb-4">
            ✅ LEVEL {currentLevel} COMPLETE!
          </h1>
          <div className="text-8xl mb-4">{currentStage.emoji}</div>
          <p className="text-2xl text-teal-200 font-semibold mb-2">
            {currentLevelConfig.name}
          </p>
          <p className="text-lg text-cyan-300 mb-8">
            Final Stage: {currentStage.name}
          </p>
          <div className="bg-white/10 rounded-xl p-4 mb-6">
            <p className="text-yellow-300 text-xl font-bold mb-2">
              Next: Level {currentLevel + 1}
            </p>
            <p className="text-white text-sm">
              {levelConfigs[currentLevel].name}
            </p>
          </div>
          <button
            onClick={handleNextLevel}
            className="bg-green-500 hover:bg-green-600 text-white font-bold rounded-full px-8 py-4 transition-all shadow-lg active:scale-95 text-lg"
          >
            Next Level → {levelConfigs[currentLevel].stages[0].emoji}
          </button>
        </div>
      </div>
    );
  }

  // Game Over screen
  if (gameOver) {
    return (
      <div className="relative w-full h-full min-h-[600px] bg-gradient-to-b from-gray-800 via-gray-900 to-black rounded-3xl p-6 flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🥀</div>
          <h1 className="text-3xl font-bold text-red-500 mb-4">
            PLANT DIED!
          </h1>
          <p className="text-xl text-gray-400 mb-2">
            Level {currentLevel}: {currentLevelConfig.name}
          </p>
          <p className="text-lg text-gray-500 mb-6">
            Growth: {growth}/{currentLevelConfig.maxGrowth}
          </p>
          <button
            onClick={handleRestart}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full px-6 py-3 transition-all shadow-lg active:scale-95"
          >
            Restart from Level 1 🌱
          </button>
        </div>
      </div>
    );
  }


  // Playing screen
  return (
    <div className="relative w-full h-full min-h-[600px] bg-gradient-to-b from-green-50 via-emerald-50 to-teal-50 rounded-3xl p-6 flex flex-col overflow-hidden">
      {/* Stats */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-xs font-bold text-purple-700 mb-1">
          <span>🎮 Level {currentLevel}/10</span>
          <span>{currentLevelConfig.name}</span>
        </div>
        <div className="flex justify-between text-sm font-semibold text-emerald-700">
          <span>Growth: {growth}/{currentLevelConfig.maxGrowth}</span>
          <span>{currentStage.emoji} {currentStage.name}</span>
        </div>
        
        {/* Water bar */}
        <div className="relative">
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${getWaterColor()}`}
              style={{ width: `${water}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>💧 Water: {water}%</span>
            <span className="text-red-500">{water < 30 ? '⚠️ LOW!' : ''}</span>
          </div>
        </div>
      </div>

      {/* Game area */}
      <div className="flex-1 flex items-center justify-center relative">
        {/* Plant */}
        <div
          onClick={handlePlantTap}
          className={`cursor-pointer select-none transition-all duration-200 ${
            plantBounce ? 'scale-110' : 'scale-100'
          } ${stageEvolution ? 'animate-pulse' : ''} active:scale-95`}
        >
          <div className="text-9xl">{currentStage.emoji}</div>
        </div>

        {/* Floating text */}
        {showFloatingText && (
          <div
            key={floatingTextKey}
            className="absolute text-2xl font-bold text-emerald-600 pointer-events-none animate-[float_0.8s_ease-out]"
            style={{ left: '50%', top: '40%', transform: 'translate(-50%, -50%)' }}
          >
            {floatingTextValue}
          </div>
        )}

        {/* Power-up */}
        {powerUpActive && (
          <div
            onClick={handlePowerUpCatch}
            className="absolute bg-gradient-to-br from-yellow-300 to-amber-400 rounded-full shadow-lg cursor-pointer animate-bounce p-2"
            style={{
              left: `${powerUpPosition.x}%`,
              top: `${powerUpPosition.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <span className="text-3xl">💧✨</span>
          </div>
        )}

        {/* Pests */}
        {pests.map(pest => (
          <div
            key={pest.id}
            onClick={() => handlePestKill(pest.id, pest.x, pest.y)}
            className="absolute bg-red-500/20 border-2 border-red-500 rounded-full cursor-pointer animate-pulse p-2 hover:scale-110 transition-all"
            style={{
              left: `${pest.x}%`,
              top: `${pest.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <span className="text-3xl">🐛</span>
          </div>
        ))}
      </div>

      {/* Instructions */}
      <div className="text-center mb-3">
        <p className="text-emerald-700 font-semibold text-sm mb-1">
          🌱 Tap plant: +1 growth (no water!)
        </p>
        <p className="text-purple-600 text-xs font-medium mb-1">
          💧✨ Catch power-ups: +25 water, +5 growth
        </p>
        <p className="text-amber-600 text-xs font-medium">
          🐛 Kill pests: +10 water (each pest drains -2%/s water!)
        </p>
      </div>

      {/* Restart */}
      <button
        onClick={handleRestart}
        className="bg-gray-600 hover:bg-gray-700 text-white text-sm font-semibold rounded-full px-4 py-2 transition-all self-center"
      >
        🔄 Restart
      </button>

      <style jsx>{`
        @keyframes float {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) translateY(0);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) translateY(-30px);
          }
        }
      `}</style>
    </div>
  );
};