import './App.css'
import { LineChartSection } from './components/charts/LineChartSection'
import { AreaChartSection } from './components/charts/AreaChartSection'
import { BarChartSection } from './components/charts/BarChartSection'
import { PieChartSection } from './components/charts/PieChartSection'
import { RadarChartSection } from './components/charts/RadarChartSection'
import { ScatterChartSection } from './components/charts/ScatterChartSection'
import { ComposedChartSection } from './components/charts/ComposedChartSection'
import { TreemapSection } from './components/charts/TreemapSection'
import { RadialBarChartSection } from './components/charts/RadialBarChartSection'
import { FunnelChartSection } from './components/charts/FunnelChartSection'

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <header className="py-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          Recharts Showcase
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          A comprehensive demo of the Recharts charting library
        </p>
      </header>
      <main className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid grid-cols-1 gap-8">
          <LineChartSection />
          <AreaChartSection />
          <BarChartSection />
          <PieChartSection />
          <RadarChartSection />
          <ScatterChartSection />
          <ComposedChartSection />
          <TreemapSection />
          <RadialBarChartSection />
          <FunnelChartSection />
        </div>
      </main>
    </div>
  )
}

export default App
