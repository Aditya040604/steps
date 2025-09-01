import { useState } from "react";
import "./App.css";

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

function App() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  function handlePrevious() {
    setStep((prev) => (prev > 1 ? prev - 1 : prev));
  }
  function handleNext() {
    setStep((prev) => (prev < 3 ? prev + 1 : prev));
  }
  return (
    <>
      <button className="close" onClick={() => setIsOpen((is) => !is)}>
        &times;
        {
          //these are html entities, which allows to include symbols using these text
        }
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={step >= 1 ? "active" : ""}>1</div>
            <div className={step >= 2 ? "active" : ""}>2</div>
            <div className={step >= 3 ? "active" : ""}>3</div>
          </div>
          <StepMessage step={step}>{messages[step - 1]}</StepMessage>

          <div className="buttons">
            <Button
              bgColor="#7950f2"
              textColor="#fff"
              handleClick={handlePrevious}
            >
              <span>🔙</span> Previous
            </Button>
            <Button bgColor="#7950f2" textColor="#fff" handleClick={handleNext}>
              Next <span>⏭️</span>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

function StepMessage({ step, children }) {
  return (
    <div className="message">
      <h3> Step {step}: </h3> {children}
    </div>
  );
}

function Button({ bgColor, textColor, handleClick, children }) {
  return (
    <button
      style={{ backgroundColor: bgColor, color: textColor }}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}

export default App;
