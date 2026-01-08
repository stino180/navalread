import { useState } from 'react'
import { calculateBirthChart } from '../utils/chartCalculator'
import './BirthChartForm.css'

function BirthChartForm({ onChartCalculated }) {
  const [formData, setFormData] = useState({
    name: '',
    birthDate: '',
    birthTime: '',
    birthPlace: '',
    latitude: '',
    longitude: ''
  })

  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.birthDate || !formData.birthTime) {
      setError('Please enter both birth date and time')
      return
    }

    if (!formData.latitude || !formData.longitude) {
      setError('Please enter birth location coordinates')
      return
    }

    const lat = parseFloat(formData.latitude)
    const lon = parseFloat(formData.longitude)

    if (isNaN(lat) || lat < -90 || lat > 90) {
      setError('Latitude must be between -90 and 90')
      return
    }

    if (isNaN(lon) || lon < -180 || lon > 180) {
      setError('Longitude must be between -180 and 180')
      return
    }

    try {
      const chartData = calculateBirthChart(
        formData.birthDate,
        formData.birthTime,
        lat,
        lon
      )

      onChartCalculated(chartData, {
        name: formData.name || 'Unknown',
        birthDate: formData.birthDate,
        birthTime: formData.birthTime,
        birthPlace: formData.birthPlace || 'Unknown Location',
        latitude: lat,
        longitude: lon
      })
    } catch (err) {
      setError('Error calculating chart: ' + err.message)
    }
  }

  return (
    <div className="birth-chart-form-container">
      <form className="birth-chart-form" onSubmit={handleSubmit}>
        <h2>Enter Birth Information</h2>
        
        <div className="form-group">
          <label htmlFor="name">Name (Optional)</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter name"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="birthDate">Birth Date *</label>
            <input
              type="date"
              id="birthDate"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="birthTime">Birth Time *</label>
            <input
              type="time"
              id="birthTime"
              name="birthTime"
              value={formData.birthTime}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="birthPlace">Birth Place (Optional)</label>
          <input
            type="text"
            id="birthPlace"
            name="birthPlace"
            value={formData.birthPlace}
            onChange={handleChange}
            placeholder="City, Country"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="latitude">Latitude * (-90 to 90)</label>
            <input
              type="number"
              id="latitude"
              name="latitude"
              value={formData.latitude}
              onChange={handleChange}
              step="0.0001"
              min="-90"
              max="90"
              placeholder="e.g., 40.7128"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="longitude">Longitude * (-180 to 180)</label>
            <input
              type="number"
              id="longitude"
              name="longitude"
              value={formData.longitude}
              onChange={handleChange}
              step="0.0001"
              min="-180"
              max="180"
              placeholder="e.g., -74.0060"
              required
            />
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="submit-button">
          Calculate Birth Chart
        </button>
      </form>
    </div>
  )
}

export default BirthChartForm

