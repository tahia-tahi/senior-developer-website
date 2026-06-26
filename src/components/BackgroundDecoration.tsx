import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface BackgroundDecorationProps {
  className?: string;
  size?: number;
  color?: string;
  delay?: number;
}

export default function BackgroundDecoration({ 
  className, 
  size = 400, 
  color = "rgba(168, 85, 247, 0.15)", 
  delay = 0 
}: BackgroundDecorationProps) {
  return (
    <div className={cn("absolute pointer-events-none -z-10", className)}>
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.6, 0.9, 0.6],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
          delay: delay,
        }}
        style={{
          width: 'var(--dec-size)',
          height: 'var(--dec-size)',
          borderColor: color.replace('0.15', '0.6'),
        }}
        className={cn(
          "rounded-full border-[1.5px] border-dashed flex items-center justify-center shadow-[0_0_20px_rgba(168, 85, 247, 0.2)]",
          "[--dec-size:calc(var(--base-size)*0.6)] md:[--dec-size:var(--base-size)]"
        )}
        // @ts-ignore
        style={{ '--base-size': `${size}px`, borderColor: color.replace('0.15', '0.6'), width: 'var(--dec-size)', height: 'var(--dec-size)' }}
      >
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delay + 1,
          }}
          style={{
            width: 'calc(var(--dec-size) * 0.7)',
            height: 'calc(var(--dec-size) * 0.7)',
            backgroundColor: color.replace('0.15', '0.4'),
          }}
          className="rounded-full blur-[50px]"
        />
        
        {/* Orbiting dot */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0"
        >
          <div 
            style={{ backgroundColor: color.replace('0.15', '0.9') }}
            className="w-5 h-5 rounded-full absolute -top-2.5 left-1/2 -translate-x-1/2 shadow-[0_0_35px_rgba(168, 85, 247, 1)]" 
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
