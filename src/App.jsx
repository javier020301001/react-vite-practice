import { useState } from 'react';
import './App.css';

function App() {
  const [number1, setNumber1] = useState("");
  const [number2, setNumber2] = useState("");
  const [result, setResult] = useState("");

  function get_and_sum_number() {
    const sum = Number(number1) + Number(number2);
    setResult(sum);
  }

  return (
    <>
      <h1>SUM OF TWO NUMBERS</h1>

      <label htmlFor="number1">NUMBER 1: </label>
      <input value={number1} type="number" id="number1" placeholder="0" onChange={(e) => setNumber1(e.target.value)}/>
      <br/>

      <label htmlFor="number2">NUMBER 2: </label>
      <input value={number2} type="number" id="number2" placeholder="0" onChange={(e) => setNumber2(e.target.value)}/>
      <br/>

      <button id="buttonsum" onClick={get_and_sum_number}>SUM</button>
      <br/><br/>

      <label id="result">RESULT: {result}</label>
    </>
  )
}
export default App;
