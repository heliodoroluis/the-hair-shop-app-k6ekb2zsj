import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { PillarProvider } from '@/stores/usePillarStore'
import Index from './pages/Index'
import Catalog from './pages/Catalog'
import Quiz from './pages/Quiz'
import Results from './pages/Results'
import NotFound from './pages/NotFound'
import ProductDetail from './pages/ProductDetail'
import Layout from './components/Layout'

const App = () => (
  <PillarProvider>
    <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/results" element={<Results />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </BrowserRouter>
  </PillarProvider>
)

export default App
