import "./styles.css";
import { useState } from "react";
export default function Toggle() {
    const [isToggled, setIsToggled] = useState(false);

    const toggle = () => {
      setIsToggled(!isToggled);
    };

    return (
      <div className="toggle-container">
        <h1 className="toggle-header">
          The toggle is {isToggled ? "ON" : "OFF"}
        </h1>
        <button className="toggle-button" onClick={toggle}>
          Toggle
        </button>
      </div>
    );
}