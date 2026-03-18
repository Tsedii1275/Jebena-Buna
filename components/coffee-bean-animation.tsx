"use client"

import { useEffect, useState } from "react"

interface Bean {
  id: number
  x: number
  y: number
  rotation: number
  scale: number
  delay: number
  duration: number
}

function CoffeeBean({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 0C5.373 0 0 6.268 0 14c0 7.732 5.373 14 12 14s12-6.268 12-14C24 6.268 18.627 0 12 0zm0 26c-5.514 0-10-5.383-10-12S6.486 2 12 2s10 5.383 10 12-4.486 12-10 12z"
        opacity="0.8"
      />
      <path
        d="M12 4c-4.411 0-8 4.486-8 10s3.589 10 8 10c.552 0 1-.448 1-1s-.448-1-1-1c-3.309 0-6-3.589-6-8s2.691-8 6-8c.552 0 1-.448 1-1s-.448-1-1-1z"
        opacity="0.4"
      />
      <path
        d="M12 8c0 .552.448 1 1 1 1.654 0 3 1.794 3 4s-1.346 4-3 4c-.552 0-1 .448-1 1s.448 1 1 1c2.757 0 5-2.691 5-6s-2.243-6-5-6c-.552 0-1 .448-1 1z"
        opacity="0.6"
      />
    </svg>
  )
}

export function CoffeeBeanAnimation() {
  const [beans, setBeans] = useState<Bean[]>([])

  useEffect(() => {
    const generatedBeans: Bean[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 0.5,
      delay: Math.random() * 5,
      duration: 15 + Math.random() * 10,
    }))
    setBeans(generatedBeans)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {beans.map((bean) => (
        <div
          key={bean.id}
          className="absolute text-primary/20"
          style={{
            left: `${bean.x}%`,
            top: `${bean.y}%`,
            transform: `rotate(${bean.rotation}deg) scale(${bean.scale})`,
            animation: `float ${bean.duration}s ease-in-out ${bean.delay}s infinite`,
          }}
        >
          <CoffeeBean className="w-12 h-16" />
        </div>
      ))}
      
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-20px) rotate(5deg);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-10px) rotate(-5deg);
            opacity: 0.3;
          }
          75% {
            transform: translateY(-25px) rotate(3deg);
            opacity: 0.35;
          }
        }
      `}</style>
    </div>
  )
}
