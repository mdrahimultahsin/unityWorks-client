import React from "react";
import {AuthContext} from "./Contexts";

const AuthProvider = ({children}) => {
  const user = "tahsin";
  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
