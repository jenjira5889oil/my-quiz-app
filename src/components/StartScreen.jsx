import { Button } from "primereact/button";

export default function StartScreen({ onStart }) {
  return (
    <div className="start-screen">
      <div className="start-card">
        <div className="start-emoji">🟢🟡🔴</div>
        <h1 className="start-title">
          เป็น Flag
          <br />
          สีอะไรกันนะ?
        </h1>
        <p className="start-subtitle">Green / Yellow / Red Flag</p>
        <p className="start-desc">
          ตอบ 15 คำถาม แล้วมาดูกันว่า
          <br />
          เป็น Flag สีอะไรในสายตาคนอื่น 👀
        </p>
        <Button
          label="เริ่มเลย! 🚀"
          className="start-btn"
          onClick={onStart}
          rounded
          raised
        />
        <p className="start-footer">⏱️ ใช้เวลาไม่ถึง 1 นาที</p>
      </div>
    </div>
  );
}
