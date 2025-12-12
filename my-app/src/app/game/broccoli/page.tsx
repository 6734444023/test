'use client';
import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function BroccoliGame() {
    const router = useRouter();
    const [playerPos, setPlayerPos] = useState({ x: 500, y: 300 });
    const [knifePos, setKnifePos] = useState({ x: 100, y: 100 });
    
    const playerPosRef = useRef(playerPos);
    const knifePosRef = useRef(knifePos);
    const keysPressed = useRef<{[key: string]: boolean}>({});
    const containerRef = useRef<HTMLDivElement>(null);
    const animationFrameId = useRef<number>(0);
    const isDead = useRef(false);

    useEffect(() => {
        // Reset refs on mount
        playerPosRef.current = { x: 500, y: 300 };
        knifePosRef.current = { x: 100, y: 100 };
        isDead.current = false;

        const handleKeyDown = (e: KeyboardEvent) => {
            keysPressed.current[e.key.toLowerCase()] = true;
        };
        const handleKeyUp = (e: KeyboardEvent) => {
            keysPressed.current[e.key.toLowerCase()] = false;
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        const updateGame = () => {
            if (isDead.current) return;

            const speed = 5;
            const knifeSpeed = 3.5; 
            const killDistance = 50;
            
            let { x: px, y: py } = playerPosRef.current;
            let { x: kx, y: ky } = knifePosRef.current;
            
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

            // Move Knife (Chase)
            const dx = px - kx;
            const dy = py - ky;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < killDistance) {
                isDead.current = true;
                router.push('/dead');
                return;
            }

            if (dist > 0) {
                const nx = dx / dist;
                const ny = dy / dist;
                kx += nx * knifeSpeed;
                ky += ny * knifeSpeed;
            }

            // Update State
            setPlayerPos({ x: px, y: py });
            setKnifePos({ x: kx, y: ky });
            
            playerPosRef.current = { x: px, y: py };
            knifePosRef.current = { x: kx, y: ky };

            animationFrameId.current = requestAnimationFrame(updateGame);
        };

        animationFrameId.current = requestAnimationFrame(updateGame);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            cancelAnimationFrame(animationFrameId.current);
        };
    }, [router]);

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-gray-100 overflow-hidden">
            <Link href="/" className="absolute top-4 right-4 z-10 text-4xl p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 no-underline">
                🏠
            </Link>
            
            {/* Player Broccoli */}
            <div 
                className="absolute text-6xl transition-transform"
                style={{ left: playerPos.x, top: playerPos.y }}
            >
                🥦
            </div>

            {/* Enemy Knife */}
            <div 
                className="absolute text-6xl transition-transform"
                style={{ left: knifePos.x, top: knifePos.y }}
            >
                🔪
            </div>
            
            <div className="absolute bottom-4 left-4 text-gray-500">
                Use WASD or Arrows to escape the knife!
            </div>
        </div>
    );
}
