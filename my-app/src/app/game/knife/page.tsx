'use client';
import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

export default function KnifeGame() {
  const [playerPos, setPlayerPos] = useState({ x: 500, y: 300 });
  const [veggies, setVeggies] = useState([
    { id: 1, x: 200, y: 200, emoji: '🥦' },
    { id: 2, x: 800, y: 200, emoji: '🥕' },
    { id: 3, x: 200, y: 600, emoji: '🌽' },
    { id: 4, x: 800, y: 600, emoji: '🍅' },
    { id: 5, x: 500, y: 150, emoji: '🍆' },
  ]);

  const keysPressed = useRef<{[key: string]: boolean}>({});
  const animationFrameId = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const gameLoop = () => {
      const speed = 5;
      const veggieSpeed = 3;
      const scareDistance = 200;

      setPlayerPos((prev) => {
        let newX = prev.x;
        let newY = prev.y;

        if (keysPressed.current['w'] || keysPressed.current['arrowup']) newY -= speed;
        if (keysPressed.current['s'] || keysPressed.current['arrowdown']) newY += speed;
        if (keysPressed.current['a'] || keysPressed.current['arrowleft']) newX -= speed;
        if (keysPressed.current['d'] || keysPressed.current['arrowright']) newX += speed;

        // Boundaries
        if (containerRef.current) {
            const { clientWidth, clientHeight } = containerRef.current;
            newX = Math.max(0, Math.min(clientWidth - 50, newX));
            newY = Math.max(0, Math.min(clientHeight - 50, newY));
        }

        return { x: newX, y: newY };
      });

      setVeggies((prevVeggies) => {
        return prevVeggies.map((veggie) => {
          // Calculate distance to player (using current playerPos from state might be slightly lagged, but ok)
          // To be more precise we should use the calculated new player pos, but for simplicity:
          // We need the latest player pos. Since we are inside setPlayerPos updater, we don't have it here easily without refs.
          // Let's use a ref for player pos too for logic.
          return veggie;
        });
      });
      
      animationFrameId.current = requestAnimationFrame(gameLoop);
    };

    animationFrameId.current = requestAnimationFrame(gameLoop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(animationFrameId.current);
    };
  }, []);

  // Separate effect for veggie logic to access latest playerPos if we used state, 
  // but better to do it all in one loop with refs.
  
  // Let's rewrite to use refs for positions to avoid closure staleness and sync issues.
  return <GameCanvas />;
}

function GameCanvas() {
    const [playerPos, setPlayerPos] = useState({ x: 500, y: 300 });
    const [veggies, setVeggies] = useState([
        { id: 1, x: 200, y: 200, emoji: '🥦' },
        { id: 2, x: 800, y: 200, emoji: '🥕' },
        { id: 3, x: 200, y: 600, emoji: '🌽' },
        { id: 4, x: 800, y: 600, emoji: '🍅' },
        { id: 5, x: 500, y: 150, emoji: '🍆' },
    ]);
    
    const playerPosRef = useRef(playerPos);
    const veggiesRef = useRef(veggies);
    const keysPressed = useRef<{[key: string]: boolean}>({});
    const containerRef = useRef<HTMLDivElement>(null);
    const animationFrameId = useRef<number>(0);

    useEffect(() => {
        playerPosRef.current = playerPos;
    }, [playerPos]);

    useEffect(() => {
        veggiesRef.current = veggies;
    }, [veggies]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            keysPressed.current[e.key.toLowerCase()] = true;
        };
        const handleKeyUp = (e: KeyboardEvent) => {
            keysPressed.current[e.key.toLowerCase()] = false;
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        const updateGame = () => {
            const speed = 5;
            const veggieSpeed = 3;
            const scareDistance = 250;
            
            let { x: px, y: py } = playerPosRef.current;
            
            // Move Player
            if (keysPressed.current['w'] || keysPressed.current['arrowup']) py -= speed;
            if (keysPressed.current['s'] || keysPressed.current['arrowdown']) py += speed;
            if (keysPressed.current['a'] || keysPressed.current['arrowleft']) px -= speed;
            if (keysPressed.current['d'] || keysPressed.current['arrowright']) px += speed;

            // Boundaries
            if (containerRef.current) {
                const { clientWidth, clientHeight } = containerRef.current;
                px = Math.max(0, Math.min(clientWidth - 60, px));
                py = Math.max(0, Math.min(clientHeight - 60, py));
            }

            // Move Veggies
            const newVeggies = veggiesRef.current.map(v => {
                let vx = v.x;
                let vy = v.y;
                
                const dx = px - vx;
                const dy = py - vy;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < scareDistance) {
                    // Run away!
                    // Normalize vector
                    const nx = dx / dist;
                    const ny = dy / dist;
                    
                    vx -= nx * veggieSpeed;
                    vy -= ny * veggieSpeed;

                    // Boundaries for veggies
                    if (containerRef.current) {
                        const { clientWidth, clientHeight } = containerRef.current;
                        vx = Math.max(0, Math.min(clientWidth - 50, vx));
                        vy = Math.max(0, Math.min(clientHeight - 50, vy));
                    }
                }
                return { ...v, x: vx, y: vy };
            });

            // Update State
            setPlayerPos({ x: px, y: py });
            setVeggies(newVeggies);
            
            // Update Refs immediately for next frame logic (though state update is async, this helps consistency in loop)
            playerPosRef.current = { x: px, y: py };
            veggiesRef.current = newVeggies;

            animationFrameId.current = requestAnimationFrame(updateGame);
        };

        animationFrameId.current = requestAnimationFrame(updateGame);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            cancelAnimationFrame(animationFrameId.current);
        };
    }, []);

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-gray-100 overflow-hidden">
            <Link href="/" className="absolute top-4 right-4 z-10 text-4xl p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 no-underline">
                🏠
            </Link>
            
            {/* Player Knife */}
            <div 
                className="absolute text-6xl transition-transform"
                style={{ 
                    left: playerPos.x, 
                    top: playerPos.y,
                    transform: `scaleX(${keysPressed.current['a'] || keysPressed.current['arrowleft'] ? -1 : 1})` // Flip if moving left
                }}
            >
                <div className="relative">
                    🔪
                    <div className="absolute top-0 left-0 text-sm">👀</div>
                </div>
            </div>

            {/* Veggies */}
            {veggies.map(v => (
                <div 
                    key={v.id}
                    className="absolute text-5xl transition-all duration-75"
                    style={{ left: v.x, top: v.y }}
                >
                    {v.emoji}
                </div>
            ))}
            
            <div className="absolute bottom-4 left-4 text-gray-500">
                Use WASD or Arrows to scare the veggies!
            </div>
        </div>
    );
}
