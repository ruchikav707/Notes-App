import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import { AuthSessionInitializer } from "./session";

import { SignIn } from "./SignIn";
import { SignUp } from "./SignUp";

const Home = lazy(() => import("./Home"));
const Students = lazy(() => import("./Students"));

import { Protected } from "./Protected";
import { App } from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Router>
            <AuthSessionInitializer />

            <ToastContainer
                position="top-left"
                theme="coloured"
                hideProgressBar={true}
                autoClose={2500}
            />

            <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signup" element={<SignUp />} />

                    <Route element={<Protected />}>
                        <Route path="/dashboard" element={<App />} />
                    </Route>

                    <Route path="/Logout" element={<Home />} />
                </Routes>
            </Suspense>
        </Router>
    </StrictMode>,
);