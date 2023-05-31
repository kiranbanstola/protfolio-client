import HomePage from "../pages/homePage/HomePage";
import AboutMePage from "../pages/aboutMePage/AboutMePage";
import ProcessPage from "../pages/processPage/ProcessPage";
import WorkPage from "../pages/workPage/WorkPage";
import BlogPage from "../pages/blogPage/BlogPage";
import ContactPage from "../pages/contactPage/ContactPage";
import ResourcesPage from "../pages/resourcesPage/ResourcesPage";
import NowPage from "../pages/nowPage/NowPage";
import PostDetails from "../pages/workPage/PostDetails";
import ResumePage from "../pages/aboutMePage/resumePage/ResumePage";

const appRoutes = [
  {
    id: "home",
    path: "/",
    exact: true,
    component: HomePage,
  },

  {
    id: "about",
    path: "/about",
    exact: true,
    component: AboutMePage,
  },

  {
    id: "process",
    path: "/process",
    exact: true,
    component: ProcessPage,
  },

  {
    id: "works",
    path: "/works",
    exact: true,
    component: WorkPage,
  },

  {
    id: "resources",
    path: "/resources",
    exact: true,
    component: ResourcesPage,
  },

  {
    id: "blogs",
    path: "/blogs",
    exact: true,
    component: BlogPage,
  },
  {
    id: "now",
    path: "/now",
    exact: true,
    component: NowPage,
  },

  {
    id: "contact",
    path: "/contact",
    exact: true,
    component: ContactPage,
  },

  {
    id: "casestudy",
    path: "/:slug",
    exact: true,
    component: PostDetails,
  },

  {
    id: "resume",
    path: "/resume",
    exact: true,
    component: ResumePage,
  },
];

export default appRoutes;
