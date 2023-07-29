import HomePage from "../pages/homePage/HomePage";
import AboutMePage from "../pages/aboutMePage/AboutMePage";
import ApproachPage from "../pages/approachPage/ApproachPage";
import WorkPage from "../pages/workPage/WorkPage";
import TechStackPage from "../pages/techstackPage/TechStackPage";
import BlogPage from "../pages/blogPage/BlogPage";
import ContactPage from "../pages/contactPage/ContactPage";
import ResourcesPage from "../pages/resourcesPage/ResourcesPage";
import NowPage from "../pages/nowPage/NowPage";
import ResumePage from "../pages/aboutMePage/resumePage/ResumePage";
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
    id: "approach",
    path: "/approach",
    exact: true,
    component: ApproachPage,
  },

  {
    id: "techstack",
    path: "/techstack",
    exact: true,
    component: TechStackPage,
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
    component: CaseStudyDetails,
  },

  {
    id: "resume",
    path: "/resume",
    exact: true,
    component: ResumePage,
  },
];

export default appRoutes;
