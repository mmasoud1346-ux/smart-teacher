import { RouterProvider, createHashRouter } from 'react-router'
import { routes } from './routes'

/**
 * Hash routing keeps GitHub Pages deep links working without server rewrites.
 * The instance is created here, in the client entry, so importing the route
 * table in tests never touches `document`.
 */
const router = createHashRouter(routes)

export default function App() {
  return <RouterProvider router={router} />
}
