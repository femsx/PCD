import React from 'react'
import Image from 'next/image'

export default function PcdLogo({ className = '', height }: { className?: string, height?: number }) {
  // If height is explicitly provided, use inline style to force dimensions.
  // Otherwise, default to responsive Tailwind classes and let className override it.
  const style = height ? { height, width: height * 3 } : undefined;
  const responsiveClasses = height ? '' : 'h-9 w-[108px] md:h-[52px] md:w-[156px]';

  return (
    <div className={`relative ${responsiveClasses} ${className}`} style={style}>
      <Image
        src="/logo.svg" 
        alt="PCD Logo"
        fill
        priority
        className="object-contain"
      />
    </div>
  )
}
