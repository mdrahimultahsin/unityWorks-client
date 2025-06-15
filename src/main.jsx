import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "./index.css";

import {router} from "./Routes/Router";

import { ToastContainer } from "react-toastify";
import AuthProvider from "./provider/AuthProvider";
import { RouterProvider } from "react-router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      <ToastContainer />
    </AuthProvider>
  </StrictMode>
);
