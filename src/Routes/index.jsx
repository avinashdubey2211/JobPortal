// import Creator from "../components/Creator";
// import Dashboard from "../components/Dashboard";
// import PlanFeature from "../components/PlanFeature";

import Analytics from "../components/Analytics";
import Applications from "../components/Applications";
import Candidates from "../components/Candidates";
import Dashboard from "../components/Dashboard";
import ManageJobs from "../components/ManageJobs";
import PlanFeature from "../components/PlanFeature";
import Recruiters from "../components/Recruiters";

export const routes = [
  { id: 1, path: "/dashboard", component: <Dashboard /> },
  { id: 2, path: "/plan_feature", component: <PlanFeature /> },
  { id: 3, path: "/jobs", component: <ManageJobs /> },
  { id: 4, path: "/applications", component: <Applications /> },
  { id: 5, path: "/recruiters", component: <Recruiters /> },
  { id: 6, path: "/candidates", component: <Candidates /> },
  { id: 7, path: "/analytics", component: <Analytics /> },
];
