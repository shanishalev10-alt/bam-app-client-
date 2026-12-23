import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { AuthContextProvider } from "./store/auth-context";
import { BrowserRouter } from "react-router-dom";
import "dotenv/config";
import { RequestContextProvider } from "./store/request-context";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <BrowserRouter>
    <RequestContextProvider>
      <AuthContextProvider>
        <App />
      </AuthContextProvider>
    </RequestContextProvider>
  </BrowserRouter>
);
