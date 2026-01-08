import { PLANETS, SIGNS } from '../utils/chartCalculator'
import './ChartDisplay.css'

function ChartDisplay({ chartData, birthData }) {
  if (!chartData) return null

  const getSignEmoji = (sign) => {
    const emojis = {
      'Aries': '♈', 'Taurus': '♉', 'Gemini': '♊', 'Cancer': '♋',
      'Leo': '♌', 'Virgo': '♍', 'Libra': '♎', 'Scorpio': '♏',
      'Sagittarius': '♐', 'Capricorn': '♑', 'Aquarius': '♒', 'Pisces': '♓'
    }
    return emojis[sign] || ''
  }

  const getPlanetEmoji = (planet) => {
    const emojis = {
      'Sun': '☉', 'Moon': '☽', 'Mercury': '☿', 'Venus': '♀',
      'Mars': '♂', 'Jupiter': '♃', 'Saturn': '♄', 'Uranus': '♅',
      'Neptune': '♆', 'Pluto': '♇'
    }
    return emojis[planet] || '•'
  }

  return (
    <div className="chart-display-container">
      <h2>Birth Chart</h2>
      
      {birthData && (
        <div className="birth-info">
          <p><strong>Name:</strong> {birthData.name}</p>
          <p><strong>Born:</strong> {birthData.birthDate} at {birthData.birthTime}</p>
          <p><strong>Location:</strong> {birthData.birthPlace}</p>
        </div>
      )}

      <div className="chart-section">
        <h3>Planetary Positions</h3>
        <div className="planets-grid">
          {Object.entries(chartData.planets).map(([planet, position]) => (
            <div key={planet} className="planet-card">
              <div className="planet-header">
                <span className="planet-emoji">{getPlanetEmoji(planet)}</span>
                <span className="planet-name">{planet}</span>
              </div>
              <div className="planet-position">
                <span className="sign-emoji">{getSignEmoji(position.sign)}</span>
                <span className="sign-name">{position.sign}</span>
                <span className="degree">{position.degree.toFixed(1)}°</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-section">
        <h3>Key Points</h3>
        <div className="key-points">
          <div className="key-point">
            <span className="label">Ascendant:</span>
            <span className="value">
              {getSignEmoji(chartData.ascendant)} {chartData.ascendant}
            </span>
          </div>
          <div className="key-point">
            <span className="label">Midheaven:</span>
            <span className="value">
              {getSignEmoji(chartData.midheaven)} {chartData.midheaven}
            </span>
          </div>
        </div>
      </div>

      {chartData.aspects && chartData.aspects.length > 0 && (
        <div className="chart-section">
          <h3>Major Aspects</h3>
          <div className="aspects-list">
            {chartData.aspects.slice(0, 10).map((aspect, idx) => (
              <div key={idx} className="aspect-item">
                <span className="aspect-planets">
                  {getPlanetEmoji(aspect.planet1)} {aspect.planet1} 
                  {' '}→{' '}
                  {getPlanetEmoji(aspect.planet2)} {aspect.planet2}
                </span>
                <span className="aspect-type">{aspect.aspect}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ChartDisplay

