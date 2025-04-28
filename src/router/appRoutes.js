import HomePage from "../pages/homePage/HomePage";
import AboutMePage from "../pages/aboutMePage/AboutMePage";
import WorkPage from "../pages/workPage/WorkPage";
// import BlogPage from "../pages/blogPage/BlogPage";
import ResourcesPage from "../pages/resourcesPage/ResourcesPage";
import BookShelfPage from "../pages/bookshelfPage/BookShelfPage";
import SubmitReview from "../pages/submitreviewPage/SubmitReview";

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
    id: "bookshelf",
    path: "/bookshelf",
    exact: true,
    component: BookShelfPage,
  },

  {
    id: "submitreview",
    path: "/submitreview",
    exact: true,
    component: SubmitReview,
  },
];

export default appRoutes;
