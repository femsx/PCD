import React from 'react'

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string
  size?: number
}

export function InfoIcon({ className = '', size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={`inline-block select-none ${className}`}
      {...props}
    >
      {/* Sleek outer square/geometric capsule container */}
      <rect x="3" y="3" width="18" height="18" rx="0" />
      {/* Asymmetric offset indicator line */}
      <path d="M12 11v6" />
      {/* Distinctive offset square dot */}
      <rect x="11.25" y="7.25" width="1.5" height="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}
