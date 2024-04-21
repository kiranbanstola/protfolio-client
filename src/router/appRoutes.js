import HomePage from "../pages/homePage/HomePage";
import AboutMePage from "../pages/aboutMePage/AboutMePage";
import WorkPage from "../pages/workPage/WorkPage";
import BlogPage from "../pages/blogPage/BlogPage";
import ContactPage from "../pages/contactPage/ContactPage";
import ResourcesPage from "../pages/resourcesPage/ResourcesPage";
import BookSelfPage from "../pages/bookselfPage/BookSelfPage";
import CaseStudyDetails from "../pages/workPage/CaseStudyDetails";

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
    component: BookSelfPage,
  },

  {
    id: "blogs",
    path: "/blogs",
    exact: true,
    component: BlogPage,
  },

  {
    id: "contact",
    path: "/contact",
    exact: true,
    component: ContactPage,
  },

  {
    id: "casestudy",
    path: "/works/:slug",
    exact: true,
    component: CaseStudyDetails,
  },
];

export default appRoutes;
