import React, { Children, use } from "react";
import { AuthContext } from "../../firebaseAuth/AuthContext";
import { Navigate, useLocation } from "react-router";

const PrivateRoutes = ({children}) => {
  const { user, loading } = use(AuthContext);
  const location = useLocation();
  console.log(location)
  if (loading) {
    return (
      <span className="loading size-10 min-h-screen mx-auto flex loading-spinner text-accent"></span>
    );
  }
  if (!user) {
    return <Navigate state={location?.pathname} to={"/login"} />;
  }

  return children;
};

export default PrivateRoutes;
