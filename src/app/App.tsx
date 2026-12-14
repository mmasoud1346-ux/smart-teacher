import { RouterProvider, createBrowserRouter } from 'react-router'
import { routes } from './routes'

/**
 * Real paths, not hash routes: every public page is prerendered to its own
 * HTML file at build time, so `/about` answers 200 with readable content
 * before any JavaScript runs — which is what search and answer engines read.
 *
 * The instance is created here, in the client entry, so importing the route
 * table in tests never touches `document`.
 */
const basename = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '') || '/'

const router = createBrowserRouter(routes, { basename })

export default function App() {
  return <RouterProvider router={router} />
}
