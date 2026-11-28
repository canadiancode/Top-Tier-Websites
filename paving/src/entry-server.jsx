import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { FAQS, SERVICES, CITIES, PLANS, SECTIONS } from './content'
export { BUSINESS, SITE_URL } from './config'

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
