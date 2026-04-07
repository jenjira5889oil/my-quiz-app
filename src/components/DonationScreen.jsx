import { Button } from "primereact/button";
import catImg from "../assets/mem_cat.jpg";
import qrImg from "../assets/PromptPay.jpg";

export default function DonationScreen({ onContinue }) {
  return (
    <div className="donation-screen">
      <div className="donation-card">
        <img src={catImg} alt="น้องแมว" className="donation-cat" />

        <h2 className="donation-title">สนับสนุนผู้สร้าง 🐱</h2>
        <p className="donation-subtitle">
          ช่วยซื้อเปียกให้น้องแมวหน่อยนะครับ 🥺
        </p>
        <p className="donation-desc">
          ถ้าชอบควิซนี้ สแกนจ่ายค่าเปียกแมวได้เลย
          <br />
          น้องแมวจะได้กินอิ่ม ขอบคุณมากครับ 💚
        </p>

        <div className="donation-qr-wrapper">
          <img src={qrImg} alt="PromptPay QR" className="donation-qr" />
          <p className="donation-qr-label">สแกนจ่ายผ่าน PromptPay</p>
        </div>

        <Button
          label="ดูผลลัพธ์ของคุณ →"
          className="donation-btn"
          onClick={onContinue}
          rounded
          raised
        />
      </div>
    </div>
  );
}
