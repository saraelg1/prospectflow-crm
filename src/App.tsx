import { useState } from 'react'
import ProspectCard from './composants/ProspectCard.tsx'

function App() {
  const [countCalls, setCountCalls] = useState(0)

  console.log("Render App:", countCalls)

  return (
    <>
      <ProspectCard />
      <button onClick={() => setCountCalls(countCalls + 1)}>
        +
      </button>
      <p>Calls: {countCalls}</p>
    </>
  )
}

export default App
