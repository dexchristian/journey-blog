import DotGrid from './DotGrid.jsx'
import './DotGrid.css'

function SiteBackground() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <DotGrid
        baseColor="#ffffff"
        activeColor="#000000"
        shape="circle"
        dotSize={2}
        gap={18}
        proximity={95}
        strength={1}
        bounce={0.1}
        tension={0.35}
        returnDuration={0.8}
        shockRadius={240}
        shockStrength={2.5}
        swell={0.8}
        stretch={0.25}
        glow={0.6}
        fade={0.5}
        intro
        opacity={0.4}
        mouseInteraction
        clickShock
      />
    </div>
  )
}

export default SiteBackground
