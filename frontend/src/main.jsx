
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GoogleOAuthProvider } from "@react-oauth/google";

import "./index.css";
import App from "./App.jsx";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

if (!GOOGLE_CLIENT_ID) {
  console.error(
    "Google Client ID missing! Check frontend/.env file."
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {GOOGLE_CLIENT_ID ? (
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <App />
      </GoogleOAuthProvider>
    ) : (
      <div className="min-h-screen flex items-center justify-center bg-[#071F38] p-5">
        <div className="bg-white rounded-xl p-8 max-w-md text-center">
          <h2 className="text-xl font-bold text-red-600">
            Google Client ID Missing
          </h2>
          <p className="text-gray-600 mt-3">
            Please configure VITE_GOOGLE_CLIENT_ID in frontend/.env
          </p>
        </div>
      </div>
    )}
  </StrictMode>
);
