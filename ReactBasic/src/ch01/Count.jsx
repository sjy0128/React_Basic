import { useState } from "react"

export default function Count() {
    const [count, setCount] = useState(0);
    let a = 0;
    return (
        <>
            <h1>카운터 만들기</h1>
            <h2>{count}</h2>
            <button onClick={()=>setCount(count - 1)}>-</button>
            <button onClick={()=>setCount(count + 1)}>+</button>
            <br/>
            <button onClick={()=>console.log(a--)}>-</button>
            <button onClick={()=>console.log(a++)}>+</button>
        </>
    );
}