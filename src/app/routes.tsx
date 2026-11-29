import { createHashRouter } from "react-router"
import Workspace, { Dashboard } from "../App"
import SectionPage from "../pages/SectionPage"
import { CoursePage, ToolPage } from "../pages/SectionPage"
import ArticlePage from "../pages/ArticlePage"
import WelcomePage from "../pages/WelcomePage"
import AuthPage from "../pages/AuthPage"

export const router = createHashRouter([
  { path: "/welcome", Component: WelcomePage },
  { path: "/login", Component: AuthPage },
  { path: "/signup", Component: AuthPage },
  { path: "/forgot-password", Component: AuthPage },
  {
    path: "/",
    Component: Workspace,
    children: [
      { index: true, Component: Dashboard },
      { path: "tools", element: <SectionPage section="tools" /> },
      { path: "tools/:toolId", Component: ToolPage },
      { path: "courses", element: <SectionPage section="courses" /> },
      { path: "courses/:courseId", Component: CoursePage },
      { path: "resources", element: <SectionPage section="resources" /> },
      { path: "history", element: <SectionPage section="history" /> },
      { path: "blog", element: <SectionPage section="blog" /> },
      { path: "blog/:slug", Component: ArticlePage },
      { path: "settings", element: <SectionPage section="settings" /> },
      { path: "pricing", element: <SectionPage section="pricing" /> },
      { path: "help", element: <SectionPage section="help" /> },
      { path: "*", element: <SectionPage section="not-found" /> },
    ],
  },
])
