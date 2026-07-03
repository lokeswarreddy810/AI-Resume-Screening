import {
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "../modules/auth/pages/Login";
import Register from "../modules/auth/pages/Register";

import ProtectedRoute from "./ProtectedRoute";

import MainLayout from "../layouts/MainLayout";

import Dashboard from "../modules/analytics/pages/Dashboard";
import Candidates from "../modules/candidate/pages/Candidates";
import Jobs from "../modules/job/pages/Jobs";
import AIScreening from "../modules/ai/pages/AIScreening";
import EvaluationHistoryPage from "../modules/ai/pages/EvaluationHistoryPage";
import Settings from "../modules/settings/pages/Settings";
import Analytics from "../modules/analytics/pages/Analytics";
export default function AppRoutes() {

    return (

        <Routes>

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                element={
                    <ProtectedRoute>
                        <MainLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    index
                    element={<Dashboard />}
                />

                <Route
                    path="/"
                    element={<Dashboard />}
                />

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="/candidates"
                    element={<Candidates />}
                />

                <Route
                    path="/jobs"
                    element={<Jobs />}
                />

                <Route
                    path="/ai-screening"
                    element={<AIScreening />}
                />

                <Route
                    path="/evaluations"
                    element={<EvaluationHistoryPage />}
                />

                <Route
                    path="/settings"
                    element={<Settings />}
                />

                <Route
                    path="/analytics"
                    element={<Analytics />}
                />

            </Route>

            <Route
                path="*"
                element={
                    <Navigate
                        to="/"
                        replace
                    />
                }
            />

        </Routes>

    );

}