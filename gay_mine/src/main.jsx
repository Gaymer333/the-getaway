import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GameProvider } from './GameContext.jsx'
import { StageRenderer } from './StageRenderer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GameProvider>
      <StageRenderer />
    </GameProvider>
  </StrictMode>
)
