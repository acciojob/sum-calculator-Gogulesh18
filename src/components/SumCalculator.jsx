import React from 'react'

const SumCalculator = ({sum, handleChange}) => {
  return (
    <div>
      <h1>Sum Calculator</h1>
      <input type="number" onChange={(e)=>handleChange(Number(e.target.value))} />
      <p>Sum: {sum}</p>
    </div>
  )
}

export default SumCalculator
