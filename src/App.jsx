import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <button color="primary" text="Primary Button" />
        <button color="secondary" text="Secondary Button" />
        {/* Render ตัว Button 2 แบบ */}
      </div>
      <hr />
      <div className="alert-components-section">
        <alert severity="error" message="This is an error alert" />
        <alert severity="warning" message="This is a warning alert" />
        <alert severity="success" message="This is a success alert" /> 
        <alert severity="info" message="This is an info alert" />
        {/* Render ตัว Alert 4 แบบ */}
      </div>
    </div>
  );
}

export default App;
