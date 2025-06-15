import React from "react";
import useAuth from "../hooks/useAuth";
import {Navigate} from "react-router";
import Spinner from "../components/Spinner";

const PrivateRoute = ({children}) => {
  const {user, loading} = useAuth();
  if (loading) {
    return <Spinner />;
  }
  if (user && user.email) {
    return children;
  }
  return <Navigate to="/login"/>;
};

export default PrivateRoute;
