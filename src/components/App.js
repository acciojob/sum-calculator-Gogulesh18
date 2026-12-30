
import React from "react";
import './../styles/App.css';
import SumCalculator from './SumCalculator'

const App = () => {
  const [sum, setSum] = useState(0);

  function handleChange(number){
    setSum(prev=> prev+number);
  }
  return (
    <div>
        {/* Do not remove the main div */}
      <SumCalculator sum={sum} handleChange={handleChange}/>
    </div>
  )
}

export default App
