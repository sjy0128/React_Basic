import { createRoot } from "react-dom/client";

function Picture() {
    return (
        <img
        src="https://i.imgur.com/yOGo3fzb.jpg"
        alt="귀여운 강아지" />
    );
}

function Gallery() {
    return (
        <>
            <h1>리엑트로 첫 컴포넌트 구현하기</h1>
            <Picture />
            <Picture />
            <Picture />
        </>
    );
}

const root = createRoot(document.getElementById("root"));
root.render(<Gallery />);