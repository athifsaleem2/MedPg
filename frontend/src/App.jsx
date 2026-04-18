import { useState, useRef, useEffect } from "react";
import axios from "axios";
import BackgroundEffects from "./components/BackgroundEffects";
import "./App.css";

const initialCars = [
  { id: 1, name: "Zenith X-1", type: "SUV", price: 1850000, seats: 5, features: "All-Wheel Drive, Panoramic Sunroof", image: "/images/x1.png" },
  { id: 2, name: "Zenith X-Pro", type: "SUV", price: 2800000, seats: 7, features: "Level 3 Autonomous, Luxury Interior", image: "/images/xpro.png" },
  { id: 3, name: "Zenith GT", type: "Sedan", price: 1400000, seats: 5, features: "Sport Mode, Turbocharged", image: "/images/gt.png" },
  { id: 4, name: "Zenith Volt", type: "Electric", price: 2100000, seats: 5, features: "600km Range, Fast Charging", image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=90&w=1200" },
  { id: 5, name: "Zenith Aura", type: "Convertible", price: 3500000, seats: 2, features: "Carbon Fiber, V12 Energy", image: "/images/aura.png" },
];

function App() {
  const [cars, setCars] = useState(initialCars);
  const [query, setQuery] = useState("");
  const [aiMessage, setAiMessage] = useState("Hello! I'm your Zenith Assistant. How can I help you today?");
  const [currency, setCurrency] = useState("INR");
  const [bookingForm, setBookingForm] = useState({ model: "", city: "", date: "" });
  const [compareList, setCompareList] = useState([]);
  const [highlightedId, setHighlightedId] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAiExpanded, setIsAiExpanded] = useState(false);
  const [isAiThinking, setIsAiThinking] = useState(false);

  const sections = {
    hero: useRef(null),
    models: useRef(null),
    compare: useRef(null),
    booking: useRef(null),
  };

  const scrollTo = (section) => {
    sections[section]?.current?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const handleAiAction = async (e, manualQuery) => {
    if (e) e.preventDefault();
    const activeQuery = manualQuery || query;
    if (!activeQuery) return;

    setIsAiThinking(true);
    setAiMessage("Let me check that for you...");

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "https://localhost:44314";
      const res = await axios.post(`${apiUrl}/api/ai`, { query: activeQuery });
      const { action, message, filters, form, currency: newCurrency } = res.data;

      setAiMessage(message);

      switch (action) {
        case "all":
          setCars(initialCars);
          scrollTo("models");
          break;
        case "filter":
          setCars(initialCars.filter(c =>
            (!filters.type || c.type.toLowerCase() === filters.type.toLowerCase()) &&
            (!filters.maxPrice || c.price <= filters.maxPrice)
          ));
          scrollTo("models");
          break;
        case "compare":
          setCompareList(initialCars.slice(0, 2));
          scrollTo("compare");
          break;
        case "recommend":
          setHighlightedId(initialCars[0].id);
          scrollTo("models");
          break;
        case "currency":
          setCurrency(newCurrency);
          scrollTo("models");
          break;
        case "book":
          setBookingForm(form);
          scrollTo("booking");
          break;
        default:
          break;
      }
    } catch (err) {
      setAiMessage("I'm having trouble connecting to my brain right now. Please check if the backend is running.");
    } finally {
      setIsAiThinking(false);
    }
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setAiMessage("Voice command is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.start();
    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setIsListening(false);
      handleAiAction(null, transcript);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  const formatPrice = (price) => {
    if (currency === "USD") return `$${(price / 84).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
    return `₹${(price / 100000).toFixed(1)}L`;
  };

  return (
    <div className="app-container">
      <BackgroundEffects />
      {/* Navigation Header */}
      <nav className="navbar glass-card">
        <div className="nav-logo">ZENITH</div>
        <button 
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
        <div className={`nav-links ${isMenuOpen ? 'is-open' : ''}`}>
          <button onClick={() => scrollTo("hero")}>Home</button>
          <button onClick={() => scrollTo("models")}>Fleet</button>
          <button onClick={() => scrollTo("compare")}>Compare</button>
          <button onClick={() => scrollTo("booking")}>Book</button>
        </div>
      </nav>

      {/* AI Floating Assistant */}
      <div className={`ai-assistant glass-card ${isAiExpanded ? 'expanded' : 'minimized'}`}>
        <div className="ai-header" onClick={() => setIsAiExpanded(!isAiExpanded)}>
          <span>Zenith Intelligence</span>
          <button className="expand-toggle">{isAiExpanded ? '−' : '+'}</button>
        </div>
        {isAiExpanded && (
          <>
            <div className={`ai-body ${isAiThinking ? 'thinking' : ''}`}>
              <p>{aiMessage}</p>
            </div>
            <form className="ai-footer" onSubmit={handleAiAction}>
              <input
                type="text"
                placeholder="E.g. Show me SUVs..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button 
                type="button" 
                className={`mic-btn ${isListening ? 'listening' : ''}`}
                onClick={startListening}
              >
                {isListening ? '...' : '🎤'}
              </button>
              <button type="submit">Ask</button>
            </form>
          </>
        )}
      </div>

      {/* Hero Section */}
      <section ref={sections.hero} className="hero">
        <h1 className="text-gradient">ZENITH MOTORS</h1>
        <p className="hero-subtitle">The Future of Driving, Navigated by Intelligience.</p>
        <button className="btn-primary" onClick={() => scrollTo("models")}>Explore Models</button>
      </section>

      {/* Models Section */}
      <section ref={sections.models} id="models">
        <div className="section-header">
          <h2 className="section-title">Luxury Fleet</h2>
          {cars.length < initialCars.length && (
            <button className="btn-secondary" onClick={() => setCars(initialCars)}>
              Show All Models
            </button>
          )}
        </div>
        <div className="car-grid">
          {cars.map(car => (
            <div key={car.id} className={`car-card glass-card ${highlightedId === car.id ? 'highlight' : ''}`}>
              <div className="car-image-container">
                <img src={car.image} alt={car.name} />
                <div className="car-badge">{car.type}</div>
              </div>
              <div className="car-info">
                <h3>{car.name}</h3>
                <p className="car-price">{formatPrice(car.price)}</p>
                <p className="car-features">{car.features}</p>
                <div className="car-actions">
                  <button className="btn-outline" onClick={() => {
                    setBookingForm({ ...bookingForm, model: car.name });
                    scrollTo("booking");
                  }}>
                    Book Test Drive
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Section */}
      <section ref={sections.compare} id="compare">
        <h2 className="section-title">Specifications Comparison</h2>
        {compareList.length > 0 ? (
          <div className="comparison-table glass-card">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  {compareList.map(c => <th key={c.id}>{c.name}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr><td>Type</td>{compareList.map(c => <td key={c.id}>{c.type}</td>)}</tr>
                <tr><td>Price</td>{compareList.map(c => <td key={c.id}>{formatPrice(c.price)}</td>)}</tr>
                <tr><td>Features</td>{compareList.map(c => <td key={c.id}>{c.features}</td>)}</tr>
              </tbody>
            </table>
          </div>
        ) : (
          <p className="placeholder-text">Ask the AI to "compare models" to see details here.</p>
        )}
      </section>

      {/* Booking Section */}
      <section ref={sections.booking} id="booking">
        <h2 className="section-title">Schedule a Test Drive</h2>
        <div className="booking-form glass-card">
          <div className="booking-form-grid">
            <div className="form-group">
              <label>Model</label>
              <input 
                type="text" 
                value={bookingForm.model} 
                onChange={(e) => setBookingForm({ ...bookingForm, model: e.target.value })} 
              />
            </div>
            <div className="form-group">
              <label>City</label>
              <input 
                type="text" 
                value={bookingForm.city} 
                onChange={(e) => setBookingForm({ ...bookingForm, city: e.target.value })} 
              />
            </div>
            <div className="form-group">
              <label>Preferred Date</label>
              <input 
                type="text" 
                value={bookingForm.date} 
                onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })} 
              />
            </div>
          </div>
          <button className="btn-primary" style={{ marginTop: '20px', width: '100%' }}>Confirm Booking</button>
        </div>
      </section>


      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>ZENITH MOTORS</h3>
            <p>Redefining luxury through artificial intelligence and sustainable engineering. The journey to the future starts here.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><button className="link-btn" onClick={() => scrollTo("hero")}>Home</button></li>
              <li><button className="link-btn" onClick={() => scrollTo("models")}>Our Fleet</button></li>
              <li><button className="link-btn" onClick={() => scrollTo("booking")}>Book a Drive</button></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Connect</h4>
            <p><strong>Global Headquarters:</strong> Cyber City, Kochi</p>
            <p><strong>Email:</strong> contact@zenithmotors.ai</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Zenith Motors. Built for the DriveAI Challenge.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;