import { Navigate, type RouteObject } from "react-router"
import { RequireSession } from "./guards"
import { readSession } from "../lib/session"
import Workspace from "./Workspace"
import MagazineLayout from "./MagazineLayout"
import ProductLayout from "./ProductLayout"
import AboutPage from "../pages/AboutPage"
import ArticlePage from "../pages/ArticlePage"
import AuthPage from "../pages/AuthPage"
import BlogPage from "../pages/BlogPage"
import CoursePage from "../pages/CoursePage"
import ContactPage from "../pages/ContactPage"
import CoursesPage from "../pages/CoursesPage"
import DashboardPage from "../pages/DashboardPage"
import HelpPage from "../pages/HelpPage"
import HistoryPage from "../pages/HistoryPage"
import LegalPage from "../pages/LegalPage"
import LibraryPage from "../pages/LibraryPage"
import NotFoundPage from "../pages/NotFoundPage"
import PricingPage from "../pages/PricingPage"
import RouteErrorPage from "../pages/RouteErrorPage"
import SettingsPage from "../pages/SettingsPage"
import ToolPage from "../pages/ToolPage"
import ToolsPage from "../pages/ToolsPage"
import WelcomePage from "../pages/WelcomePage"

/**
 * One central route table.
 *
 * Every route points at its own page component, public routes sit outside the
 * workspace shell, the workspace is wrapped in the session guard, and the two
 * documented aliases (/register, /subscription, /billing, /dashboard) redirect
 * instead of returning 404.
 *
 * Exported without a router instance: `createHashRouter` touches `document`,
 * so tests can render this same table with a memory router in Node.
 */
/**
 * The site root is the public home, not the workspace. A visitor without a
 * session lands on the product page; someone already signed in goes straight
 * to the dashboard. The workspace keeps its own address at /dashboard so the
 * sidebar, breadcrumb and shared links never point back at the marketing page.
 */
export function RootEntry() {
  // The root is the landing page itself, not a redirect to an alias: two URLs
  // with the same content compete in search results. It is declared outside
  // the workspace layout, so a visitor never sees a dashboard sidebar wrapped
  // around a marketing page. A signed-in visitor continues to the dashboard.
  return readSession() ? <Navigate to="/dashboard" replace /> : <WelcomePage />
}

export const routes: RouteObject[] = [
  {
    errorElement: <RouteErrorPage />,
    children: [
      { path: "/", Component: RootEntry },
      { path: "/welcome", Component: WelcomePage },
      { path: "/about", Component: AboutPage },
      { path: "/contact", Component: ContactPage },
      { path: "/privacy", element: <LegalPage kind="privacy" /> },
      { path: "/terms", element: <LegalPage kind="terms" /> },
      { path: "/login", Component: AuthPage },
      { path: "/signup", Component: AuthPage },
      { path: "/forgot-password", Component: AuthPage },
      { path: "*", Component: NotFoundPage },
      { path: "/register", element: <Navigate to="/signup" replace /> },
      {
        // The magazine is a public publication, not a signed-in screen: it
        // lives outside the workspace shell so a visitor never lands in a
        // dashboard they cannot open.
        path: "/blog",
        element: <MagazineLayout />,
        errorElement: <RouteErrorPage />,
        children: [
          { index: true, Component: BlogPage },
          { path: "category/:category", Component: BlogPage },
          { path: ":slug", Component: ArticlePage },
        ],
      },
      {
        // Public product pages: indexable, linked from the landing header and
        // footer, so they use the public header/footer instead of the
        // signed-in workspace sidebar.
        element: <ProductLayout />,
        errorElement: <RouteErrorPage />,
        children: [
          { path: "/tools", Component: ToolsPage },
          { path: "/tools/:toolId", Component: ToolPage },
          { path: "/courses", Component: CoursesPage },
          { path: "/courses/:courseId", Component: CoursePage },
          { path: "/resources", Component: LibraryPage },
          { path: "/resources/:collection", Component: LibraryPage },
          { path: "/pricing", Component: PricingPage },
          { path: "/help", Component: HelpPage },
        ],
      },
      {
        // Pathless on purpose: the workspace owns the signed-in screens but
        // not the site root, which is the public landing page above.
        element: (
          <RequireSession>
            <Workspace />
          </RequireSession>
        ),
        errorElement: <RouteErrorPage />,
        children: [
          { path: "/dashboard", Component: DashboardPage },
          { path: "/history", Component: HistoryPage },
          { path: "/settings", Component: SettingsPage },
          { path: "/subscription", element: <Navigate to="/pricing" replace /> },
          { path: "/billing", element: <Navigate to="/pricing" replace /> },
        ],
      },
    ],
  },
]
