import HomePage from "../pages/homePage/HomePage";
import WorkPage from "../pages/workPage/WorkPage";
import ResourcesPage from "../pages/resourcesPage/ResourcesPage";
import SubmitReview from "../pages/submitreviewPage/SubmitReview";
import DesignBrewPage from "../pages/designbrewPage/DesignBrewPage";
import BookShelfPage from "../pages/bookshelfPage/BookShelfPage";

const appRoutes = [
  {
    id: "home",
    path: "/",
    exact: true,
    component: HomePage,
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
    id: "thedesignbrew",
    path: "/thedesignbrew",
    exact: true,
    component: DesignBrewPage,
  },

  {
    id: "submitreview",
    path: "/submitreview",
    exact: true,
    component: SubmitReview,
  },

  {
    id: "books",
    path: "/books",
    exact: true,
    component: BookShelfPage,
  },
];

export default appRoutes;
