import { ZascalSuiteUIProvider } from "zascal-suite-ui";
import HomePage from "./pages/home/home";
import CreatePage from "./pages/create/create";
import ErrorPage from "./pages/error";

import {
  createBrowserRouter,
  isRouteErrorResponse,
  Outlet,
  ScrollRestoration,
  useRouteError,
} from "react-router";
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
      ErrorBoundary: RootErrorBoundary,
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

function RootErrorBoundary() {
  let error = useRouteError();
  if (isRouteErrorResponse(error)) {
    return (
      <>
        <h1>
          {error.status} {error.statusText}
        </h1>
        <p>{error.data}</p>
      </>
    );
  } else if (error instanceof Error) {
    return (
      <div>
        <h1>Error</h1>
        <p>{error.message}</p>
        <p>The stack trace is:</p>
        <pre>{error.stack}</pre>
      </div>
    );
  } else {
    return <h1>Unknown Error</h1>;
  }
}
