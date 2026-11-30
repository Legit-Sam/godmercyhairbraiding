import { renderToString } from 'react-dom/server'
import App from './App.tsx'

export { business } from './business.ts'

export function renderHomepage() {
  return renderToString(<App />)
}
