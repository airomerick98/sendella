import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { AppRouter } from './app/router/AppRouter'
import { NavigationProvider } from './app/NavigationProvider'
import { Toaster } from './shared/ui/toaster/Toaster'

import './index.css'

const queryClient = new QueryClient()

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <NavigationProvider />
      <AppRouter />
      <Toaster />
    </BrowserRouter>
  </QueryClientProvider>
)
