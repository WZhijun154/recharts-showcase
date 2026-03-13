import './App.css'
import { useDarkMode } from './hooks/useDarkMode'
import { HeroHeader } from './components/HeroHeader'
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
  const { isDark, toggle } = useDarkMode()

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100">
      <HeroHeader isDark={isDark} onToggleDark={toggle} />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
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
