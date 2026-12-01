import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './app/App.tsx'
import { clienteConsultas } from './app/clienteConsultas.ts'

// O BrowserRouter fica em volta de tudo: ele lê o endereço do navegador e avisa o React quando muda
// O QueryClientProvider entrega o cache das consultas para qualquer tela, como um Context
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={clienteConsultas}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
      {/* O painel do cache, no canto da tela. Só aparece em desenvolvimento. */}
      <ReactQueryDevtools />
    </QueryClientProvider>
  </StrictMode>,
)
