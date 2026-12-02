import { ZascalSuiteUIProvider } from "zascal-suite-ui";
import HomePage from "./pages/home/home";
import CreatePage from "./pages/create/create";

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter(
  [
    { path: "/", Component: HomePage },
    {
      path: "/create",
      Component: CreatePage,
    },
  ],
  {
    basename: "/zascal-suite/countdown",
  },
);

function App() {
  return (
    <ZascalSuiteUIProvider>
      <RouterProvider router={router} />
    </ZascalSuiteUIProvider>
  );
}

export default App;
