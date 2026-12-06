
import React from "react";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ReviewList from "./pages/ReviewList";
import ReviewDetail from "./pages/ReviewDetail";
import ReviewWrite from "./pages/ReviewWrite";
import ReviewEdit from "./pages/ReviewEdit";

function App() {

    return (

        <BrowserRouter>

            <Header />

            <Routes>

                <Route
                    path="/"
                    element={<ReviewList />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/signup"
                    element={<Signup />}
                />

                <Route
                    path="/reviews/:id"
                    element={<ReviewDetail />}
                />

                <Route
                    path="/write"
                    element={
                        <ProtectedRoute>
                            <ReviewWrite />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/edit/:id"
                    element={
                        <ProtectedRoute>
                            <ReviewEdit />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;
