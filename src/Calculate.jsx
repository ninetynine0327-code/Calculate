import React from 'react'
import { useState } from 'react'

const Calculate = () => {
    const [num1, setNum1] = useState('')
    const [num2, setNum2] = useState('')
    const [result, setResult] = useState(0)

    const addNumber = () => {
        setResult(parseInt(num1) + parseInt(num2))
    }
    const deleleNumber = () => {
        setResult(parseInt(num1) - parseInt(num2))
    }
    const multiplyNumber = () => {
        setResult(parseInt(num1) * parseInt(num2))
    }
    const divideNumber = () => {
        setResult(parseInt(num1) / parseInt(num2))
    }
  return (
    <>
    <h1>Calculate</h1>
    <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)}
    placeholder='Enter Num1' />
    <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} 
    placeholder='Enter Num2'/>
    <button onClick={addNumber}>add</button>
     <button onClick={deleleNumber}>delele</button>
      <button onClick={multiplyNumber}>multiply</button>
       <button onClick={divideNumber}>divide</button>
    <h3>Result: {result}</h3>
    </>
  )
}

export default Calculate