import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import SearchBar from './components/searchBar.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <SearchBar/>
  </StrictMode>,
)
