import ReactDOM from "react-dom/client";
import { ErrorBoundary, getErrorMessage } from "react-error-boundary";
import "./index.css";
import App from "./App";
// import * as dotenv from "dotenv"
import { AuthContextProvider } from "./store/auth-context";
import { BrowserRouter } from "react-router-dom";
import "dotenv/config";
import { RequestContextProvider } from "./store/request-context";

// dotenv.config()

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <BrowserRouter>
    <RequestContextProvider>
      <AuthContextProvider>
        <ErrorBoundary
          fallbackRender={({ error, resetErrorBoundary }) => (
            <div role="alert">
              <p>Something went wrong:</p>
              <pre>{getErrorMessage(error)}</pre>
              <button onClick={resetErrorBoundary}>Try again</button>
            </div>
          )}
          onError={(error, info) => {
            console.error(error, info)
          }}
          onReset={() => {
            // Reset any state that may have caused the error
          }}
        >
          <App />
        </ErrorBoundary>
      </AuthContextProvider>
    </RequestContextProvider>
  </BrowserRouter>
);
