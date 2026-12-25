import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Solutions from "../pages/solutions/page";
import AcademicIntegration from "../pages/academic-integration/page";
import Testimonials from "../pages/testimonials/page";
import CompositeSkillLab from "../pages/composite-skill-lab/page";
import BlogList from "../pages/blog/BlogList";
import BlogRoute from "../pages/blog/BlogRoute";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/solutions",
    element: <Solutions />,
  },
  {
    path: "/academic-integration",
    element: <AcademicIntegration />,
  },
  {
    path: "/testimonials",
    element: <Testimonials />,
  },
  {
    path: "/composite-skill-lab",
    element: <CompositeSkillLab />,
  },
  {
    path: "/blog",
    element: <BlogList />,
  },
  {
    path: "/blog/page/:page",
    element: <BlogList />,
  },
  {
    path: "/blog/:slug",
    element: <BlogRoute />,
  },
  {
    path: "/blog/:slug/page/:page",
    element: <BlogList />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;