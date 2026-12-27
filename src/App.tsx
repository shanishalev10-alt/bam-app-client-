import { useContext, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import AuthContext from "./store/auth-context";
import RequestsPage from "./pages/RequestsPage";
import MainNavigation from "./components/Layout/MainNavigation";
import AuthPage from "./pages/AuthPage";
import UserProfile from "./components/Profile/UserProfile";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";


function App() {
  const authCtx = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!authCtx.isLoggedIn && !["/changePassword", "/resetPassword"].includes(location.pathname)) {
      navigate("/auth");
    }
  }, [navigate, authCtx, location.pathname]);
  console.log(process.env["REACT_APP_SERVER_PATH"], "process")

  return (
    <>
      {authCtx.isLoggedIn && <MainNavigation />}
      <Routes>
        {!authCtx.isLoggedIn ? (
          <>
            <Route path="/auth" element={<AuthPage />}></Route>
            <Route path="/resetPassword" element={<ResetPasswordPage />} />
            <Route path="/changePassword" element={<ChangePasswordPage />} />
            <Route path="*" element={<Navigate to="/auth" replace />}></Route>
          </>
        ) : (
          <>
            <Route
              path="/profile"
              element={
                <>
                  {authCtx.isLoggedIn && <UserProfile />}
                  {!authCtx.isLoggedIn && <Navigate to="/auth" replace />}
                </>
              }
            ></Route>
            <Route path="/myRequests" element={<RequestsPage />} />
            {authCtx.userInfo?.isAdmin && <Route path="/allRequests" element={<RequestsPage />} />}
            <Route path="*" element={<Navigate to="/myRequests" replace />}></Route>
          </>
        )}
      </Routes>
    </>
  );
}

export default App;
