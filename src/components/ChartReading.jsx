import { PLANETS } from '../utils/chartCalculator'
import './ChartReading.css'

function ChartReading({ chartData, birthData }) {
  if (!chartData) return null

  const generateReading = () => {
    const readings = []

    // Sun sign reading
    const sunSign = chartData.planets[PLANETS.SUN]?.sign
    if (sunSign) {
      readings.push({
        title: `Sun in ${sunSign}`,
        content: getSunSignReading(sunSign)
      })
    }

    // Moon sign reading
    const moonSign = chartData.planets[PLANETS.MOON]?.sign
    if (moonSign) {
      readings.push({
        title: `Moon in ${moonSign}`,
        content: getMoonSignReading(moonSign)
      })
    }

    // Ascendant reading
    if (chartData.ascendant) {
      readings.push({
        title: `Ascendant in ${chartData.ascendant}`,
        content: getAscendantReading(chartData.ascendant)
      })
    }

    // Planetary aspects
    if (chartData.aspects && chartData.aspects.length > 0) {
      const majorAspects = chartData.aspects.slice(0, 3)
      majorAspects.forEach(aspect => {
        readings.push({
          title: `${aspect.planet1} ${aspect.aspect} ${aspect.planet2}`,
          content: getAspectReading(aspect)
        })
      })
    }

    return readings
  }

  const readings = generateReading()

  return (
    <div className="chart-reading-container">
      <h2>Chart Interpretation</h2>
      <p className="reading-intro">
        Your birth chart reveals unique insights about your personality, 
        emotions, and life path. Here's what the stars say about you:
      </p>

      <div className="readings-list">
        {readings.map((reading, idx) => (
          <div key={idx} className="reading-card">
            <h3>{reading.title}</h3>
            <p>{reading.content}</p>
          </div>
        ))}
      </div>

      <div className="reading-footer">
        <p>
          <em>
            This is a simplified reading. For a complete analysis, 
            consult with a professional astrologer.
          </em>
        </p>
      </div>
    </div>
  )
}

function getSunSignReading(sign) {
  const readings = {
    'Aries': 'You are a natural leader with fiery energy and initiative. Your bold approach to life inspires others, and you thrive on challenges and new beginnings.',
    'Taurus': 'You value stability, beauty, and comfort. Your grounded nature and determination help you build lasting foundations in all areas of life.',
    'Gemini': 'Curious and communicative, you have a gift for learning and sharing knowledge. Your adaptable nature allows you to see multiple perspectives.',
    'Cancer': 'Emotionally intuitive and nurturing, you have a deep connection to home and family. Your protective nature creates safe spaces for those you love.',
    'Leo': 'Creative and confident, you shine brightly and inspire others. Your generous heart and dramatic flair make you a natural performer and leader.',
    'Virgo': 'Analytical and detail-oriented, you have a gift for improvement and service. Your practical approach helps you create order from chaos.',
    'Libra': 'Diplomatic and harmony-seeking, you have a natural sense of balance and beauty. Your charm and fairness help you build meaningful relationships.',
    'Scorpio': 'Intense and transformative, you have deep emotional depth and insight. Your ability to see beneath the surface gives you powerful intuition.',
    'Sagittarius': 'Adventurous and philosophical, you seek truth and expansion. Your optimistic nature and love of learning take you on exciting journeys.',
    'Capricorn': 'Ambitious and disciplined, you build lasting structures and achieve long-term goals. Your practical wisdom and patience create enduring success.',
    'Aquarius': 'Innovative and independent, you think outside the box and value freedom. Your humanitarian spirit and unique perspective inspire change.',
    'Pisces': 'Intuitive and compassionate, you have a deep connection to the spiritual and emotional realms. Your creative imagination and empathy touch many lives.'
  }
  return readings[sign] || 'Your Sun sign influences your core identity and life purpose.'
}

function getMoonSignReading(sign) {
  const readings = {
    'Aries': 'Your emotions are passionate and immediate. You feel things intensely and act on your feelings quickly.',
    'Taurus': 'You seek emotional security and comfort. Your feelings are steady and you value stability in relationships.',
    'Gemini': 'Your emotions are changeable and you process feelings through communication and mental activity.',
    'Cancer': 'You are deeply emotional and intuitive. Your feelings are strong and you have a natural nurturing instinct.',
    'Leo': 'You express emotions dramatically and creatively. Your heart is generous and you seek recognition for your feelings.',
    'Virgo': 'You analyze your emotions and seek to improve your emotional responses. Practical service helps you process feelings.',
    'Libra': 'You seek harmony in your emotional life and process feelings through relationships and partnerships.',
    'Scorpio': 'Your emotions are intense and transformative. You feel things deeply and have powerful emotional intuition.',
    'Sagittarius': 'You process emotions through adventure and learning. Your feelings are optimistic and expansive.',
    'Capricorn': 'You manage emotions with discipline and control. You build emotional security through achievement and structure.',
    'Aquarius': 'You process emotions intellectually and value emotional independence. Your feelings are unique and forward-thinking.',
    'Pisces': 'You are deeply empathetic and emotionally intuitive. Your feelings are sensitive and connected to the collective.'
  }
  return readings[sign] || 'Your Moon sign reveals how you process and express your emotions.'
}

function getAscendantReading(sign) {
  return `Your ${sign} Ascendant shapes how others perceive you and how you present yourself to the world. This rising sign influences your outer personality and first impressions.`
}

function getAspectReading(aspect) {
  const aspectMeanings = {
    'Conjunction': 'These energies work together powerfully, creating a focused expression of both planets.',
    'Sextile': 'These energies flow harmoniously, creating opportunities and natural talents.',
    'Square': 'These energies create tension and challenges that drive growth and development.',
    'Trine': 'These energies work in perfect harmony, creating natural ease and flow.',
    'Opposition': 'These energies create polarity and tension, requiring balance and integration.'
  }
  
  return `${aspectMeanings[aspect.aspect] || 'This aspect creates a dynamic relationship between these planetary energies.'} The interaction between ${aspect.planet1} and ${aspect.planet2} influences your personality and life experiences.`
}

export default ChartReading

