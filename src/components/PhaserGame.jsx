import React, { useEffect, useRef, useState } from 'react'
import Phaser from 'phaser'
import BootScene from '../phaser/BootScene'
import StartScene from '../phaser/StartScene'
import OverworldScene from '../phaser/OverworldScene'
import ProposalScene from '../phaser/ProposalScene'

export default function PhaserGame(){
  const containerRef = useRef(null)
  const gameRef = useRef(null)
  const [showProposalUI, setShowProposalUI] = useState(false)
  const [proposalText, setProposalText] = useState('Will you marry me?')
  const [finalMessage, setFinalMessage] = useState('')

  useEffect(()=>{
    function onShow(e){ setProposalText(e.detail?.text || 'Will you marry me?'); setShowProposalUI(true) }
    function onFinal(e){ setFinalMessage(e.detail?.text || ''); setTimeout(()=>setFinalMessage(''), 6000) }
    window.addEventListener('showProposalUI', onShow)
    window.addEventListener('showFinalMessage', onFinal)
    return ()=>{ window.removeEventListener('showProposalUI', onShow); window.removeEventListener('showFinalMessage', onFinal) }
  }, [])

  useEffect(()=>{
    if (gameRef.current) return
    const config = {
      type: Phaser.AUTO,
      width: 960,
      height: 540,
      parent: containerRef.current,
      backgroundColor: '#000000',
      physics: { default: 'arcade', arcade: { debug: false } },
      scene: [BootScene, StartScene, OverworldScene, ProposalScene]
    }
    gameRef.current = new Phaser.Game(config)
    return ()=>{ try{ gameRef.current.destroy(true); gameRef.current = null }catch(e){} }
  }, [])

  function onYes(){
    window.dispatchEvent(new CustomEvent('proposalAccepted'))
    setShowProposalUI(false)
    setTimeout(()=>{ window.dispatchEvent(new CustomEvent('showFinalMessage', { detail: { text: 'Taylor & You — Forever ❤️' } })); setFinalMessage('Taylor & You — Forever ❤️') }, 300)
  }

  return (
    <div className="relative rounded-2xl shadow-2xl overflow-hidden">
      <div ref={containerRef} id="phaser-container" />
      {showProposalUI && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl p-6 shadow-lg max-w-sm text-center">
            <h2 className="text-xl font-semibold">He speaks...</h2>
            <p className="mt-2 text-sm text-slate-700">{proposalText}</p>
            <div className="mt-4">
              <button onClick={onYes} className="px-6 py-2 bg-rose-500 text-white rounded-lg shadow-lg text-lg">YES</button>
            </div>
          </div>
        </div>
      )}
      {finalMessage && (
        <div className="absolute inset-0 flex items-start justify-center pointer-events-none">
          <div className="mt-8 bg-white/90 rounded-xl p-4 shadow-lg text-center pointer-events-auto">
            <h3 className="font-bold text-lg">{finalMessage}</h3>
            <p className="text-sm text-slate-700">Replay anytime from the game controls.</p>
          </div>
        </div>
      )}
    </div>
  )
}
