import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert"

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button type="primary" label="บันทึก" />
        <Button type="secondary" label="ยกเลิก" />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}

      <Alert type="info" message="นี่คือข้อมูลทั่วไป ทำแบบไม่มี figma ให้ดู" />
      <Alert type="success" message="เย้! ทำแบบไม่มี figma ให้ดู สำเร็จแล้ว" />
      <Alert type="warning" message="ระวังนะ! ลิงก์ Figma ยังเสียอยู่" />
      <Alert type="error" message="โอ๊ะ! เกิดข้อผิดพลาดบางอย่าง" />
      </div>
    </div>
  );
}

export default App;
