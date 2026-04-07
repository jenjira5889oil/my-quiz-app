import { Button } from "primereact/button";

export default function ResultScreen({ result, score, onRestart }) {
  function handleShare() {
    const text = `ฉันได้ "${result.title}" จากควิซ "มึงเป็น Flag สีอะไร?" ${result.emoji}\nคะแนน: ${score}/30\n\nลองเล่นดูสิ!`;
    if (navigator.share) {
      navigator.share({ title: "Friend Flag Quiz", text });
    } else {
      navigator.clipboard.writeText(text);
      alert("คัดลอกผลลัพธ์แล้ว! 📋");
    }
  }

  return (
    <div className="result-screen">
      <div className="result-card" style={{ background: result.bg }}>
        <div className="result-emoji-burst">{result.emoji}</div>

        <div
          className="result-badge"
          style={{ background: result.gradient }}
        >
          <span className="result-title">{result.title}</span>
        </div>

        <p className="result-subtitle">{result.subtitle}</p>
        <p className="result-desc">{result.description}</p>

        <div className="result-score">
          <span className="score-number">{score}</span>
          <span className="score-total">/ 30 คะแนน</span>
        </div>

        <div className="result-actions">
          <Button
            label="เล่นใหม่ 🔄"
            className="btn-restart"
            onClick={onRestart}
            rounded
            raised
          />
          <Button
            label="แชร์ผล 📤"
            className="btn-share"
            onClick={handleShare}
            rounded
            outlined
            raised
          />
        </div>
      </div>
    </div>
  );
}
