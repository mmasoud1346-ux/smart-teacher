import { Navigate, type RouteObject } from "react-router"
import { RequireSession } from "./guards"
import { readSession } from "../lib/session"
import Workspace from "./Workspace"
import MagazineLayout from "./MagazineLayout"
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
export function HomeEntry() {
  // The root is the landing page itself, not a redirect to an alias: two URLs
  // with the same content compete in search results, and the redirect made the
  // canonical address differ from the one the visitor sees.
  return readSession() ? <DashboardPage /> : <WelcomePage />
}

export const routes: RouteObject[] = [
  {
    errorElement: <RouteErrorPage />,
    children: [
      { path: "/welcome", Component: WelcomePage },
      { path: "/about", Component: AboutPage },
      { path: "/contact", Component: ContactPage },
      { path: "/privacy", element: <LegalPage kind="privacy" /> },
      { path: "/terms", element: <LegalPage kind="terms" /> },
      { path: "/login", Component: AuthPage },
      { path: "/signup", Component: AuthPage },
      { path: "/forgot-password", Component: AuthPage },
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
        path: "/",
        element: (
          <RequireSession>
            <Workspace />
          </RequireSession>
        ),
        errorElement: <RouteErrorPage />,
        children: [
          { index: true, Component: HomeEntry },
          { path: "dashboard", Component: DashboardPage },
          { path: "tools", Component: ToolsPage },
          { path: "tools/:toolId", Component: ToolPage },
          { path: "courses", Component: CoursesPage },
          { path: "courses/:courseId", Component: CoursePage },
          { path: "resources", Component: LibraryPage },
          { path: "resources/:collection", Component: LibraryPage },
          { path: "history", Component: HistoryPage },
          { path: "settings", Component: SettingsPage },
          { path: "pricing", Component: PricingPage },
          { path: "subscription", element: <Navigate to="/pricing" replace /> },
          { path: "billing", element: <Navigate to="/pricing" replace /> },
          { path: "help", Component: HelpPage },
          { path: "*", Component: NotFoundPage },
        ],
      },
    ],
  },
]
