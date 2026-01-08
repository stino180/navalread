import { useState } from 'react'
import BirthChartForm from './components/BirthChartForm'
import ChartDisplay from './components/ChartDisplay'
import ChartReading from './components/ChartReading'
import SkyBackground from './components/SkyBackground'
import './App.css'

function App() {
  const [chartData, setChartData] = useState(null)
  const [birthData, setBirthData] = useState(null)

  const handleChartCalculated = (data, birthInfo) => {
    setChartData(data)
    setBirthData(birthInfo)
  }

  return (
    <div className="app">
      <SkyBackground />
      <header className="app-header">
        <h1>✨ Natal Birth Chart Reading</h1>
        <p>Discover your cosmic blueprint</p>
      </header>

      <main className="app-main">
        <div className="app-container">
          <BirthChartForm onChartCalculated={handleChartCalculated} />
          
          {chartData && (
            <>
              <ChartDisplay chartData={chartData} birthData={birthData} />
              <ChartReading chartData={chartData} birthData={birthData} />
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default App

