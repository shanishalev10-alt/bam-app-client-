import { useContext, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import AuthContext from "./store/auth-context";
import HomePage from "./pages/HomePage";
import MainNavigation from "./components/Layout/MainNavigation";
import AuthPage from "./pages/AuthPage";
import UserProfile from "./components/Profile/UserProfile";

// const router = [
//   {path: "/",
//     element:
//   }
// ]

function App() {
  const authCtx = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authCtx.isLoggedIn) {
      navigate("/auth");
    }
  }, [navigate]);

  return (
    <>
      {authCtx.isLoggedIn && <MainNavigation />}
      <Routes>
        {!authCtx.isLoggedIn ? (
          <Route path="/auth" element={<AuthPage />}></Route>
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

            <Route path="/" element={<HomePage />}></Route>
          </>
        )}
        <Route path="*" element={<Navigate to="/auth" replace />}></Route>
      </Routes>
    </>
  );
}

export default App;
