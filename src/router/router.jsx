import {
  createBrowserRouter,
} from "react-router";
import RootLayout from "../Layout/RootLayout";
import Home from "../Pages/Home/Home";
import ProjectDetail from "../Pages/Project/ProjectDetail";
import EducationTimeline from "../Pages/Education/EducationTimeline";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/projects/:slug",
        Component: ProjectDetail,
      },
    ]
  },
  {
    path: "/projects/education-timeline",
    Component: EducationTimeline,
  },
]);