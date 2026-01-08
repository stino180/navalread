import { useEffect, useState } from 'react'
import './SkyBackground.css'

function SkyBackground() {
  const [timeOfDay, setTimeOfDay] = useState('night')
  const [sunPosition, setSunPosition] = useState(0)
  const [moonPosition, setMoonPosition] = useState(0)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = now.getHours()
      const minutes = now.getMinutes()
      
      // Calculate position based on time (0-24 hours)
      // Sun: visible 6 AM - 6 PM (6:00 - 18:00)
      // Moon: visible 6 PM - 6 AM (18:00 - 6:00)
      
      const totalMinutes = hours * 60 + minutes
      const dayMinutes = 12 * 60 // 12 hours of daylight
      const nightMinutes = 12 * 60 // 12 hours of night
      
      // Determine if it's day or night
      const isDay = hours >= 6 && hours < 18
      setTimeOfDay(isDay ? 'day' : 'night')
      
      // Update body class for stars visibility
      document.body.classList.toggle('night', !isDay)
      document.body.classList.toggle('day', isDay)
      
      if (isDay) {
        // Sun moves from left (6 AM) to right (6 PM)
        // Position: 0% at 6 AM, 100% at 6 PM
        const dayProgress = ((hours - 6) * 60 + minutes) / dayMinutes
        setSunPosition(Math.min(100, Math.max(0, dayProgress * 100)))
        setMoonPosition(-50) // Moon off-screen during day
      } else {
        // Moon moves across the sky at night
        let nightProgress
        if (hours >= 18) {
          // Evening to midnight: 18:00 - 24:00
          nightProgress = ((hours - 18) * 60 + minutes) / (6 * 60)
        } else {
          // Midnight to morning: 0:00 - 6:00
          nightProgress = (hours * 60 + minutes) / (6 * 60) + 1
        }
        // Moon moves from left to right over 12 hours
        setMoonPosition(Math.min(100, Math.max(0, (nightProgress / 2) * 100)))
        setSunPosition(-50) // Sun off-screen during night
      }
    }

    updateTime()
    const interval = setInterval(updateTime, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`sky-background ${timeOfDay}`}>
      <div 
        className="sun" 
        style={{ 
          left: `${sunPosition}%`,
          opacity: timeOfDay === 'day' ? 1 : 0
        }}
      >
        <div className="sun-core"></div>
        <div className="sun-rays"></div>
      </div>
      
      <div 
        className="moon" 
        style={{ 
          left: `${moonPosition}%`,
          opacity: timeOfDay === 'night' ? 1 : 0
        }}
      >
        <div className="moon-surface"></div>
        <div className="moon-craters">
          <div className="crater crater-1"></div>
          <div className="crater crater-2"></div>
          <div className="crater crater-3"></div>
        </div>
      </div>
      
      {/* Clouds for day time */}
      {timeOfDay === 'day' && (
        <>
          <div className="cloud cloud-1"></div>
          <div className="cloud cloud-2"></div>
          <div className="cloud cloud-3"></div>
        </>
      )}
    </div>
  )
}

export default SkyBackground

