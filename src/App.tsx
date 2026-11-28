import { useState } from 'react'
import ProspectCard from './composants/ProspectCard.tsx'

function App() {
  const [countCalls, setCountCalls] = useState(0)

  return (
    <>
      <ProspectCard/>
      <button onClick={()=>setCountCalls(countCalls+1)}>+</button>
      {console.log(countCalls)}
    </>
  )
}

export default App
