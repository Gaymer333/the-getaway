import { useGame } from './GameContext.jsx'
import { MineStage } from './stages/MineStage.jsx'

const STAGES = {
  mine: MineStage,
}

export function StageRenderer() {
  const { stage } = useGame()
  const Stage = STAGES[stage]

  if (!Stage) return <div style={{ color: '#fff' }}>Unknown stage: {stage}</div>

  return <Stage />
}
