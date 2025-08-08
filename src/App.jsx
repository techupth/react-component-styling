import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button text="Large" borderRadius="0px" bgColor="#074EE8"/>
        <Button text="Large" borderRadius="10px" bgColor="#07A4E8"/>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert text="This is error alert box" bgColor="#F9C8C8" borderRadius="10px" iconImg="./src/assets/frown.svg"/>
        <Alert text="This is warning alert box" bgColor="#F9D9C8" borderRadius="10px" iconImg="./src/assets/alert-triangle.svg"/>
        <Alert text="This is info alert box" bgColor="#F9EBC8" borderRadius="10px" iconImg="./src/assets/alert-circle.svg"/>
        <Alert text="This is success alert box" bgColor="#CEF7CD" borderRadius="10px" iconImg="./src/assets/check-circle.svg"/>
      </div>
    </div>
  );
}

export default App;
