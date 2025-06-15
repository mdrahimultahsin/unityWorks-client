import {createBrowserRouter} from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import UpcomingEvents from "../pages/UpcomingEvents/UpcomingEvents";
import Register from "../pages/Register/Register";
import CreateEvent from "../pages/CreateEvent/CreateEvent";
import PrivateRoute from "./PrivateRoute";
import Spinner from "../components/Spinner";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "upcoming-events",
        Component: UpcomingEvents,
        loader:()=>fetch(`${import.meta.env.VITE_apiURL}/events`),
        hydrateFallbackElement:<Spinner/>
      },
      {
        path: "create-event",
        element: (
          <PrivateRoute>
            <CreateEvent />
          </PrivateRoute>
        ),
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "login",
        Component: Login,
      },
    ],
  },
]);
