import React from 'react'

const SkeletonCard = () => {
  return (
    <div className="w-64 rounded-xl overflow-hidden bg-zinc-900 animate-pulse">
      
      {/* image skeleton */}
      <div className="h-40 bg-zinc-700"></div>

      {/* text skeleton */}
      <div className="p-3 space-y-2">
        <div className="h-4 bg-zinc-700 rounded w-3/4"></div>
        <div className="h-3 bg-zinc-700 rounded w-1/2"></div>
      </div>

    </div>
  )
}

export default SkeletonCard
