import { useState } from "react";

import "./DarkMode.css"; // CSS 파일 연결

export default function DarkModeToggle() {
  // 다크 모드 상태 저장 useState (기본값: false → 라이트 모드)
  const [mode, setMode] = useState(false);

  // 다크 모드 토글 함수
  const toggleDarkMode = () => {
   //토글모드 변경 함수 작성
   setMode((mode) => !mode);
  };

  return (
    <div className={`container ${mode ? "dark" : "light"}`}>
      <h1>다크 모드 예제</h1>
      <p>현재 모드는 {mode ? "🌙 다크 모드" : "☀️ 라이트 모드"} 입니다.</p>
      <button className="toggle-btn" onClick={toggleDarkMode}>
        {mode ? "라이트" : "다크"} 모드로 변경
      </button>
    </div>
  );
}