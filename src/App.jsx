import { Route, Routes } from "react-router-dom";
// import Login from "./components/Login";
// import { routes, Socialroutes } from "./Routes";
import { routes } from "./Routes";

import Login from "./components/Login";
import Layout from "./Layout";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route element={<Layout />}>
          {routes.map((route) => {
            return (
              <Route
                key={route.id}
                path={route.path}
                element={route.component}
              />
            );
          })}
        </Route>
      </Routes>
    </>
  );
}

export default App;
