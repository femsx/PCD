import React from 'react'
import Image from 'next/image'

export default function PcdLogo({ className = '', height = 40 }: { className?: string, height?: number }) {
  const width = height * 3; // Maintains the 1:3 aspect ratio
  return (
    <div className={`relative ${className}`} style={{ height, width }}>
      <Image
        src="/logo.png.png" 
        alt="PCD Logo"
        fill
        priority
        className="object-contain"
      />
    </div>
  )
}
