import { ZascalSuiteUIProvider } from "zascal-suite-ui";
import HomePage from "./pages/home/home";
import CreatePage from "./pages/create/create";

import { createBrowserRouter, Outlet, ScrollRestoration } from "react-router";
import { RouterProvider } from "react-router/dom";
import { ViewTransition } from "react";
import { SharePage } from "./pages/share/share";

const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: () => (
        <>
          <ScrollRestoration />
          <Outlet />
        </>
      ),
      children: [
        {
          path: "/",
          Component: HomePage,
        },
        {
          path: "/create",
          Component: CreatePage,
        },
        {
          path: "/s/:data",
          Component: SharePage,
        },
        {
          path: "/s",
          Component: SharePage,
        },
      ],
    },
  ],
  {
    basename: "/zascal-suite/countdown",
  },
);

function App() {
  return (
    <ZascalSuiteUIProvider>
      <ViewTransition>
        <RouterProvider router={router} />
      </ViewTransition>
    </ZascalSuiteUIProvider>
  );
}

export default App;
