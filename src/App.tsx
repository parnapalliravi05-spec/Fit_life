import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");

  const calculateBMI = () => {
    const h = Number(height) / 100;
    const w = Number(weight);
    if (h && w) {
      const result = (w / (h * h)).toFixed(2);
      setBmi(result);
    }
  };

  // Scroll Animation
  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll(".reveal");
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const top = el.getBoundingClientRect().top;
        if (top < windowHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <nav className="navbar">
        <h2>FitLife 💪</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#workout">Workout</a>
          <a href="#diet">Diet</a>
          <a href="#bmi">BMI</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="home">
        <div className="overlay">
          <h1>Transform Your Body 💪</h1>
          <p>Push your limits. Stay consistent. Get results.</p>
          <button className="btn">Start Now</button>
        </div>
      </section>

      <section id="workout" className="section reveal">
        <h2>Workout Plans</h2>
        <div className="cards">
          <div className="card"><h3>Chest</h3><p>Bench Press, Pushups</p></div>
          <div className="card"><h3>Back</h3><p>Pull-ups, Deadlift</p></div>
          <div className="card"><h3>Legs</h3><p>Squats, Lunges</p></div>
        </div>
      </section>

      <section id="diet" className="section dark reveal">
        <h2>Diet Plan</h2>
        <div className="cards">
          <div className="card"><h3>Breakfast</h3><p>Oats, Milk</p></div>
          <div className="card"><h3>Lunch</h3><p>Rice, Dal</p></div>
          <div className="card"><h3>Dinner</h3><p>Chapati, Veggies</p></div>
        </div>
      </section>

      <section id="bmi" className="section reveal">
        <h2>BMI Calculator</h2>
        <div className="bmi-box">
          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
          <button className="btn" onClick={calculateBMI}>
            Calculate
          </button>
          {bmi && <h3>Your BMI: {bmi}</h3>}
        </div>
      </section>

      <section id="contact" className="section reveal">
        <h2>Contact</h2>
        <div className="contact-box">
          <input placeholder="Name" />
          <input placeholder="Email" />
          <textarea placeholder="Message"></textarea>
          <button className="btn">Submit</button>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 FitLife | Final Level Project 💯</p>
      </footer>
    </div>
  );
}