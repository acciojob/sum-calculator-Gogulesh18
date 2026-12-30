import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const SumCalculator = () => {
    const [number, setNumber] = useState([]);
    const [sum, setSum] = useState(0);

    function handleChange(input){
        const parsedValue = parseInt(e.target.value, 10);
        if (!isNaN(parsedValue)) {
          setNumbers((prevNumbers) => [...prevNumbers, parsedValue]);
        }
    }

    useEffect(()=>{
        const calculateSum = async () =>{
            const total = number.reduce((acc, num)=> acc+num, 0);
            setSum(total);
        }

        calculateSum()
    },[number])


  return (
    <div>
      <h1>Sum Calculator</h1>
      <input type="number" onChange={handleChange} />
      <p>Sum: {sum}</p>
    </div>
  )
}

export default SumCalculator
