import { ZascalSuiteUIProvider } from "zascal-suite-ui";
import HomePage from "./pages/home/home";
import CreatePage from "./pages/create/create";
import ErrorPage from "./pages/error";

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
          path: "/edit/:id",
          Component: CreatePage,
        },
        {
          path: "/share/:data",
          Component: SharePage,
        },
        {
          path: "/share",
          Component: SharePage,
        },
      ],
      errorElement: <ErrorPage />,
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
