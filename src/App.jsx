
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [cards, setCards] = useState([])
  const [form, setForm] = useState({
    city: '',
    country: '',
    unit: 'C',
    temperature: '',
    feelsLike: '',
    condition: '',
    humidity: '',
    wind: ''
  })
  const [error, setError] = useState('')

  useEffect(() => {
    const savedCards = localStorage.getItem('weatherCards')
    if (savedCards) {
      setCards(JSON.parse(savedCards))
    }
  }, [])

  const saveCards = (newCards) => {
    setCards(newCards)
    localStorage.setItem('weatherCards', JSON.stringify(newCards))
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const validateForm = () => {
    if (!form.city.trim()) {
      setError('City is required.')
      return false
    }
    if (!form.country.trim()) {
      setError('Country is required.')
      return false
    }
    if (!form.unit) {
      setError('Unit is required.')
      return false
    }
    if (!form.temperature || isNaN(form.temperature)) {
      setError('Temperature is required and must be a number.')
      return false
    }
    if (!form.feelsLike || isNaN(form.feelsLike)) {
      setError('Feels like is required and must be a number.')
      return false
    }
    if (!form.condition) {
      setError('Condition is required.')
      return false
    }
    if (!form.humidity || isNaN(form.humidity) || form.humidity < 0 || form.humidity > 100) {
      setError('Humidity is required and must be a number between 0 and 100.')
      return false
    }
    if (!form.wind || isNaN(form.wind)) {
      setError('Wind is required and must be a number.')
      return false
    }
    setError('')
    return true
  }

  const addCard = () => {
    if (!validateForm()) return
    const newCard = {
      id: Date.now(),
      ...form,
      lastUpdated: Date.now()
    }
    const newCards = [...cards, newCard]
    saveCards(newCards)
    setForm({
      city: '',
      country: '',
      unit: 'C',
      temperature: '',
      feelsLike: '',
      condition: '',
      humidity: '',
      wind: ''
    })
  }

  const removeCard = (id) => {
    const newCards = cards.filter(card => card.id !== id)
    saveCards(newCards)
  }

  const clearAll = () => {
    if (window.confirm('Are you sure you want to clear all cards?')) {
      saveCards([])
    }
  }

  const getConditionIcon = (condition) => {
    const lower = condition.toLowerCase()
    if (lower.includes('rain')) return '🌧️'
    if (lower.includes('snow')) return '❄️'
    if (lower.includes('cloud')) return '☁️'
    if (lower.includes('sun') || lower.includes('clear')) return '☀️'
    if (lower.includes('fog') || lower.includes('haze')) return '🌫️'
    return '☀️' // default
  }

  const getTimeAgo = (timestamp) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    if (minutes < 1) return 'Just now'
    if (minutes === 1) return '1 min ago'
    return `${minutes} min ago`
  }

  return (
    <div className="app">
      <h1>☀️Weather Cards</h1>
      <form className="weather-form" onSubmit={(e) => { e.preventDefault(); addCard(); }}>
        <div className="form-group">
          <label htmlFor="city">City *</label>
          <input
            id="city"
            name="city"
            type="text"
            value={form.city}
            onChange={handleInputChange}
            placeholder="Enter city"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="country">Country *</label>
          <input
            id="country"
            name="country"
            type="text"
            value={form.country}
            onChange={handleInputChange}
            placeholder="Enter country"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="unit">Unit *</label>
          <select id="unit" name="unit" value={form.unit} onChange={handleInputChange} required>
            <option value="C">Celsius</option>
            <option value="F">Fahrenheit</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="temperature">Temperature</label>
          <input
            id="temperature"
            name="temperature"
            type="number"
            value={form.temperature}
            onChange={handleInputChange}
            placeholder="25"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="feelsLike">Feels Like *</label>
          <input
            id="feelsLike"
            name="feelsLike"
            type="number"
            value={form.feelsLike}
            onChange={handleInputChange}
            placeholder="27"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="condition">Condition *</label>
          <select
            id="condition"
            name="condition"
            value={form.condition}
            onChange={handleInputChange}
            required
          >
            <option value="">Select condition</option>
            <option value="Sunny">Sunny</option>
            <option value="Cloudy">Cloudy</option>
            <option value="Rainy">Rainy</option>
            <option value="Snowy">Snowy</option>
            <option value="Foggy">Foggy</option>
            <option value="Windy">Windy</option>
            <option value="Clear">Clear</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="humidity">Humidity (%)</label>
          <input
            id="humidity"
            name="humidity"
            type="number"
            min="0"
            max="100"
            value={form.humidity}
            onChange={handleInputChange}
            placeholder="60"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="wind">Wind (km/h)</label>
          <input
            id="wind"
            name="wind"
            type="number"
            value={form.wind}
            onChange={handleInputChange}
            placeholder="10.5"
            required
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="add-btn">Add Card</button>
      </form>
      {cards.length > 0 && (
        <div className="actions">
          <button onClick={clearAll} className="clear-btn">Clear All</button>
        </div>
      )}
      <div className="cards-grid">
        {cards.length === 0 ? (
          <div className="empty-state">
            <p>No weather cards yet. Add one using the form above!</p>
          </div>
        ) : (
          cards.map(card => (
            <div key={card.id} className="weather-card">
              <button className="remove-btn" onClick={() => removeCard(card.id)}>×</button>
              <div className="card-header">
                <h2>{card.city}{card.country && `, ${card.country}`}</h2>
              </div>
              <div className="card-body">
                <div className="left-items">
                  {card.humidity && (
                    <p className="humidity">Humidity: {card.humidity}%</p>
                  )}
                  {card.wind && (
                    <p className="wind">Wind: {parseFloat(card.wind).toFixed(1)} km/h</p>
                  )}
                </div>
                <div className="center-items">
                  <div className="temp">
                    <span className="temp-value">{card.temperature ? Math.round(card.temperature) : '--'}</span>
                    <span className="temp-unit">°{card.unit}</span>
                  </div>
                  {card.feelsLike && (
                    <p className="feels-like">Feels like {Math.round(card.feelsLike)}°{card.unit}</p>
                  )}
                  {card.condition && (
                    <div className="condition">
                      <span className="condition-icon">{getConditionIcon(card.condition)}</span>
                      <span>{card.condition}</span>
                    </div>
                  )}
                </div>
                <div className="right-items">
                  <span className="time-ago">{getTimeAgo(card.lastUpdated)}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App
