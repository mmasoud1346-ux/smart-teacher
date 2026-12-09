import type { RouteObject } from "react-router"
import Workspace from "./Workspace"
import ArticlePage from "../pages/ArticlePage"
import AuthPage from "../pages/AuthPage"
import BlogPage from "../pages/BlogPage"
import CoursePage from "../pages/CoursePage"
import CoursesPage from "../pages/CoursesPage"
import DashboardPage from "../pages/DashboardPage"
import HelpPage from "../pages/HelpPage"
import HistoryPage from "../pages/HistoryPage"
import LibraryPage from "../pages/LibraryPage"
import NotFoundPage from "../pages/NotFoundPage"
import PricingPage from "../pages/PricingPage"
import SettingsPage from "../pages/SettingsPage"
import ToolPage from "../pages/ToolPage"
import ToolsPage from "../pages/ToolsPage"
import WelcomePage from "../pages/WelcomePage"

/**
 * Every route points at its own page component. A single section switch used
 * to serve nine routes, which is what made that file grow past a thousand
 * lines and made each page's state impossible to reason about separately.
 */
export const routes: RouteObject[] = [
  { path: "/welcome", Component: WelcomePage },
  { path: "/login", Component: AuthPage },
  { path: "/signup", Component: AuthPage },
  { path: "/forgot-password", Component: AuthPage },
  {
    path: "/",
    Component: Workspace,
    children: [
      { index: true, Component: DashboardPage },
      { path: "tools", Component: ToolsPage },
      { path: "tools/:toolId", Component: ToolPage },
      { path: "courses", Component: CoursesPage },
      { path: "courses/:courseId", Component: CoursePage },
      { path: "resources", Component: LibraryPage },
      { path: "history", Component: HistoryPage },
      { path: "blog", Component: BlogPage },
      { path: "blog/:slug", Component: ArticlePage },
      { path: "settings", Component: SettingsPage },
      { path: "pricing", Component: PricingPage },
      { path: "help", Component: HelpPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]

/**
 * The route table is exported without a router instance: `createHashRouter`
 * touches `document`, so keeping it in the client entry lets tests render the
 * same table with a memory router in Node.
 */
