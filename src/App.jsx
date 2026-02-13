import React, { useState } from 'react'

const App = () => {
 const [count, setCount ] = useState(1000)

  return (
    <>
    <h1>Conter: {count}</h1>
    <button onClick={() => setCount(count + 1)}>Add</button>
     <button onClick={() => setCount(count - 1)}>delede</button>
    </>
  )
}

export default App