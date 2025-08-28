import React from 'react'
import PhaserGame from './components/PhaserGame'

export default function App(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-sky-800 to-black flex items-center justify-center p-6">
      <div className="w-full max-w-6xl">
        <header className="mb-4 text-center text-white">
          <h1 className="text-3xl font-bold">Taylor Engagement Arcade</h1>
          <p className="text-sm text-slate-200 mt-1">Arcade-cartoon, Pokémon-style interactive recreation — Walk Taylor to the proposal spot.</p>
        </header>
        <PhaserGame />
      </div>
    </div>
  )
}
