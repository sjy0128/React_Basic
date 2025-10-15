import {useState} from "react";
import './carstyle.css';

const cars = ['Ford', 'BMW', 'Audi'];

function GoalAnd(props) {
    return (
        <>
            <h3>
                MISSED!<br />
                &&연산자 사용
            </h3>
        </>
    );
}
//   Ternary Operator(삼항 연산자)
//   조건 ? 참일때 실행할 요소 : 거짓일때 실행할 요소
function GoalTernary(props) {
    return (
        <>
            <h3>
                MISSED!<br />
                삼항연산자 사용
            </h3>
        </>
    );
}
//   Logical && Operator
//   조건이 참(truecy) 이면 && 왼쪽 요소를 실행함.
function Garage(props) {
     
    return (
        <>
            <h2>차고상황</h2>
            <h3>차고에 {cars.length} 대의 차가 있습니다.</h3>
        </>
    );
}

export default function ConditionTest(){
    const [goal,setGoal] = useState(false);
    return (
        <>
            <button onClick={()=>setGoal(!goal)}>골 성공</button>
            <br></br>
            <br></br>
            {goal && <GoalAnd/>}
            <br></br>
            {goal ? <GoalTernary/> : ""}
            <br></br>
            <Garage/>
        </>
    );
}