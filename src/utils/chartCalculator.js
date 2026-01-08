// Simplified birth chart calculator
// For production, you'd want to use a more robust library like swisseph

const PLANETS = {
  SUN: 'Sun',
  MOON: 'Moon',
  MERCURY: 'Mercury',
  VENUS: 'Venus',
  MARS: 'Mars',
  JUPITER: 'Jupiter',
  SATURN: 'Saturn',
  URANUS: 'Uranus',
  NEPTUNE: 'Neptune',
  PLUTO: 'Pluto'
}

const SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
]

const HOUSES = [
  '1st House', '2nd House', '3rd House', '4th House', '5th House', '6th House',
  '7th House', '8th House', '9th House', '10th House', '11th House', '12th House'
]

// Simplified calculation - in production, use proper ephemeris data
export function calculateBirthChart(birthDate, birthTime, latitude, longitude) {
  const date = new Date(`${birthDate}T${birthTime}`)
  const julianDay = toJulianDay(date)
  
  // Simplified planetary positions (for demo - use proper calculations in production)
  const planets = calculatePlanetaryPositions(julianDay, longitude)
  const houses = calculateHouses(julianDay, latitude, longitude)
  const aspects = calculateAspects(planets)
  
  return {
    planets,
    houses,
    aspects,
    ascendant: houses[0]?.sign || 'Aries',
    midheaven: houses[9]?.sign || 'Capricorn'
  }
}

function toJulianDay(date) {
  const time = date.getTime()
  const tzoffset = date.getTimezoneOffset() * 60000
  const utcDate = new Date(time + tzoffset)
  const year = utcDate.getUTCFullYear()
  const month = utcDate.getUTCMonth() + 1
  const day = utcDate.getUTCDate()
  const hour = utcDate.getUTCHours()
  const minute = utcDate.getUTCMinutes()
  
  let a = Math.floor((14 - month) / 12)
  let y = year + 4800 - a
  let m = month + 12 * a - 3
  
  let jdn = day + Math.floor((153 * m + 2) / 5) + 365 * y + 
            Math.floor(y / 4) - Math.floor(y / 100) + 
            Math.floor(y / 400) - 32045
  
  let jd = jdn + (hour - 12) / 24 + minute / 1440
  return jd
}

function calculatePlanetaryPositions(julianDay, longitude) {
  // Simplified calculation - in production, use Swiss Ephemeris or similar
  const T = (julianDay - 2451545.0) / 36525.0
  
  const positions = {}
  
  // Simplified Sun position (mean longitude)
  const sunLong = (280.4665 + 36000.7698 * T) % 360
  positions[PLANETS.SUN] = {
    sign: getSignFromLongitude(sunLong),
    degree: sunLong % 30,
    longitude: sunLong
  }
  
  // Simplified Moon position
  const moonLong = (218.3165 + 481267.8813 * T) % 360
  positions[PLANETS.MOON] = {
    sign: getSignFromLongitude(moonLong),
    degree: moonLong % 30,
    longitude: moonLong
  }
  
  // Simplified positions for other planets
  const planetOffsets = {
    [PLANETS.MERCURY]: 50,
    [PLANETS.VENUS]: 120,
    [PLANETS.MARS]: 200,
    [PLANETS.JUPITER]: 250,
    [PLANETS.SATURN]: 300,
    [PLANETS.URANUS]: 30,
    [PLANETS.NEPTUNE]: 150,
    [PLANETS.PLUTO]: 220
  }
  
  Object.keys(planetOffsets).forEach(planet => {
    const long = (sunLong + planetOffsets[planet] + T * 10) % 360
    positions[planet] = {
      sign: getSignFromLongitude(long),
      degree: long % 30,
      longitude: long
    }
  })
  
  return positions
}

function getSignFromLongitude(longitude) {
  const normalized = ((longitude % 360) + 360) % 360
  return SIGNS[Math.floor(normalized / 30)]
}

function calculateHouses(julianDay, latitude, longitude) {
  // Simplified house calculation
  // In production, use proper house system calculations (Placidus, Equal, etc.)
  const houses = []
  const baseSign = Math.floor((julianDay % 365) / 30.4) % 12
  
  for (let i = 0; i < 12; i++) {
    const signIndex = (baseSign + i) % 12
    houses.push({
      number: i + 1,
      sign: SIGNS[signIndex],
      cusp: (i * 30) % 360
    })
  }
  
  return houses
}

function calculateAspects(planets) {
  const aspects = []
  const planetNames = Object.keys(planets)
  
  for (let i = 0; i < planetNames.length; i++) {
    for (let j = i + 1; j < planetNames.length; j++) {
      const planet1 = planets[planetNames[i]]
      const planet2 = planets[planetNames[j]]
      const angle = Math.abs(planet1.longitude - planet2.longitude)
      const normalizedAngle = Math.min(angle, 360 - angle)
      
      let aspectType = null
      let orb = normalizedAngle % 30
      
      if (Math.abs(orb) < 8 || Math.abs(orb - 30) < 8) {
        aspectType = 'Conjunction'
      } else if (Math.abs(orb - 60) < 8 || Math.abs(orb - 30) < 8) {
        aspectType = 'Sextile'
      } else if (Math.abs(orb - 90) < 8 || Math.abs(orb - 30) < 8) {
        aspectType = 'Square'
      } else if (Math.abs(orb - 120) < 8 || Math.abs(orb - 30) < 8) {
        aspectType = 'Trine'
      } else if (Math.abs(orb - 180) < 8 || Math.abs(orb - 30) < 8) {
        aspectType = 'Opposition'
      }
      
      if (aspectType) {
        aspects.push({
          planet1: planetNames[i],
          planet2: planetNames[j],
          aspect: aspectType,
          orb: orb
        })
      }
    }
  }
  
  return aspects
}

export { PLANETS, SIGNS, HOUSES }

