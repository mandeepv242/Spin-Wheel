import React, { useEffect, useRef } from 'react';
import { pie as d3Pie, arc as d3Arc } from 'd3-shape';
import { Game, WheelProps } from '../types';
import { audioManager } from '../utils/sound';
import { Gamepad2, Car, Rocket, Puzzle, Ghost, Gem, Sword, Dice1 } from 'lucide-react';

const ICON_MAP: Record<string, any> = {
  Car, Rocket, Puzzle, Ghost, Gem, Sword, Dice1
};

const Wheel: React.FC<WheelProps> = ({ games, onSpinComplete, isSpinning, soundEnabled }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0); // Stores the current rotation in degrees
  const animationFrameRef = useRef<number>(0);
  const winnerRef = useRef<Game | null>(null);
  
  const radius = 250; // SVG size radius
  const width = radius * 2;
  const height = radius * 2;

  // D3 Pie generator
  const pie = d3Pie<Game>()
    .sort(null)
    .value(() => 1); // Equal slices

  const arcs = pie(games);

  // D3 Arc generator
  // Using <any> here prevents the need to import PieArcDatum type which can crash in some CDN environments
  const arcGenerator = d3Arc<any>()
    .innerRadius(30)
    .outerRadius(radius - 10);

  useEffect(() => {
    if (isSpinning) {
      // Play start click
      if (soundEnabled) {
        audioManager.play('click');
      }

      // 1. Pick a random winner index
      const winnerIndex = Math.floor(Math.random() * games.length);
      winnerRef.current = games[winnerIndex];

      // 2. Calculate the angle to center this slice under the pointer (at 0deg/12 o'clock)
      // D3 arcs start at 12 o'clock (0 rad) and go clockwise.
      const sliceAngle = 360 / games.length;
      // The center of the slice in the wheel's coordinate system
      const sliceCenterAngle = (winnerIndex * sliceAngle) + (sliceAngle / 2);
      
      // 3. Calculate required rotation
      // We want: (rotation + sliceCenterAngle) % 360 = 0 (so it aligns with top pointer)
      // So targetRotation % 360 = 360 - sliceCenterAngle
      const targetRemainder = 360 - sliceCenterAngle;

      const startRotation = rotationRef.current;
      const currentRemainder = startRotation % 360;
      
      // Calculate delta to reach target remainder moving clockwise
      let delta = targetRemainder - currentRemainder;
      if (delta <= 0) delta += 360; // Ensure positive movement

      // Add extra spins (5 full spins = 1800 deg)
      const extraSpins = 1800;
      const totalSpinAmount = extraSpins + delta;
      
      // If total spin is too short (e.g. was already close), add another full spin
      // This ensures decent animation time
      const finalSpinAmount = totalSpinAmount < 1000 ? totalSpinAmount + 360 : totalSpinAmount;

      const targetRotation = startRotation + finalSpinAmount;
      
      const duration = 5000; // 5 seconds spin
      const startTime = performance.now();
      
      // For sound calculation
      let lastSoundAngle = startRotation;

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function: EaseOutQuart (starts fast, slows down gently)
        const ease = 1 - Math.pow(1 - progress, 4);
        
        const currentRotation = startRotation + (finalSpinAmount * ease);
        rotationRef.current = currentRotation;

        // Update DOM directly for performance
        if (containerRef.current) {
          containerRef.current.style.transform = `rotate(${currentRotation}deg)`;
        }

        // Ticking Sound Logic
        const currentTickIndex = Math.floor(currentRotation / sliceAngle);
        const lastTickIndex = Math.floor(lastSoundAngle / sliceAngle);

        if (currentTickIndex > lastTickIndex) {
          if (soundEnabled && progress < 0.98) { // Stop clicking just before end
             audioManager.play('spin');
          }
          lastSoundAngle = currentRotation;
        }

        if (progress < 1) {
          animationFrameRef.current = requestAnimationFrame(animate);
        } else {
          // Animation Complete
          if (winnerRef.current) {
            onSpinComplete(winnerRef.current);
          }
        }
      };

      animationFrameRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isSpinning, games, soundEnabled, onSpinComplete]);

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Pointer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 z-20 text-white filter drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
        <svg width="60" height="60" viewBox="0 0 40 40" fill="none" className="fill-neon-pink rotate-180">
          <path d="M20 0L40 40H0L20 0Z" />
        </svg>
      </div>

      {/* Wheel Container */}
      <div 
        ref={containerRef}
        className="rounded-full border-8 border-slate-800 shadow-[0_0_50px_rgba(0,243,255,0.3)] relative overflow-hidden"
        style={{
          width: width,
          height: height,
          transform: `rotate(${rotationRef.current}deg)`,
          willChange: 'transform'
        }}
      >
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
          <g transform={`translate(${width / 2},${height / 2})`}>
            {arcs.map((arc, i) => {
              const Icon = ICON_MAP[arc.data.icon || 'Dice1'] || Gamepad2;
              
              // Calculate centroid for text/icon placement
              const [x, y] = arcGenerator.centroid(arc);
              // Rotate text to be readable/perpendicular to center
              const rotateAngle = ((arc.startAngle + arc.endAngle) / 2 * 180 / Math.PI);

              return (
                <g key={arc.data.id}>
                  <path 
                    d={arcGenerator(arc) || undefined} 
                    fill={arc.data.color} 
                    stroke="#0f172a" 
                    strokeWidth="2"
                    className="transition-all duration-300"
                  />
                  <g transform={`translate(${x}, ${y}) rotate(${rotateAngle - 90})`}>
                    <text 
                      textAnchor="middle" 
                      fill="white" 
                      fontSize={arc.data.name.length > 12 ? "11" : "14"} 
                      fontWeight="bold"
                      fontFamily="Orbitron"
                      dy="-10"
                      style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
                    >
                      {arc.data.name}
                    </text>
                    {/* Icon centered below text */}
                    <foreignObject x="-12" y="0" width="24" height="24">
                      <div className="text-white flex justify-center items-center h-full drop-shadow-md">
                        <Icon size={20} strokeWidth={3} />
                      </div>
                    </foreignObject>
                  </g>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Center Hub (Static visual on top of rotating wheel) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-slate-900 rounded-full border-4 border-neon-blue z-10 flex items-center justify-center shadow-[0_0_20px_#00f3ff]">
        <div className="w-8 h-8 bg-neon-pink rounded-full animate-pulse shadow-[0_0_15px_#bc13fe]"></div>
      </div>
    </div>
  );
};

export default Wheel;