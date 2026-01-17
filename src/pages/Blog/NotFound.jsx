import React from 'react'

const NotFound = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-black">
  <div className="flex items-center gap-6">
    <h1 className="text-xl font-semibold text-white">404</h1>

    <div className="h-10 w-px bg-white opacity-50"></div>

    <p className="text-white text-sm">
      This page could not be found.
    </p>
  </div>
</div>

  )
}

export default NotFound