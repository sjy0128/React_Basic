import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  
  function printMe() {
    alert("Hello World!");
  }
  useEffect(() => {
    setTimeout(printMe, 0);
    alert("대기중....");
  }, [count]);
  return (
    <>
      asyncTest
      <button onClick={()=>setCount(count + 1)}>{count}</button>
    </>
  )
}

export default App
