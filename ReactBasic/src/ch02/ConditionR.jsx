import "../styles.css";
import { useState } from "react";

function ConditionR() {
    const [login, setLogin] = useState(true);
    return (
        <>
            <div className="wrapp">
                {login && <p className="greeting"> 환영합니다!~~~~ </p>}
                <button className="btn" onClick={()=>setLogin(!login)}>{login ? "로그아웃" : "로그인"}</button>
                <hr></hr>
                <br></br>
                
            </div>
            <p>모두 함께 리액트 공부</p>
        </>
    );
}

export default ConditionR;