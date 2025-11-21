import { useState } from 'react'
import './App.css'
import './exercises/Exercise_1/exercise_1.css'
import './exercises/Exercise_2/exercise_2.css'
import './exercises/Exercise_3/exercise_3.css'
import './exercises/Exercise_4/exercise_4.css'
import './exercises/Exercise_5/exercise_5.css'

import Exercise_1 from './exercises/Exercise_1/Exercise_1'
import Exercise_2 from './exercises/Exercise_2/Exercise_2'
import Exercise_3 from './exercises/Exercise_3/Exercise_3'
import Exercise_4 from './exercises/Exercise_4/Exercise_4'
import Exercise_5 from './exercises/Exercise_5/Exercise_5'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Exercise_1 />
      <Exercise_2 />
      <Exercise_3 />
      <Exercise_4 />
      <Exercise_5 />
    </>
  )
}

export default App
