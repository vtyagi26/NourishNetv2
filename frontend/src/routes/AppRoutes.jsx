import {
    Routes,
    Route
} from "react-router-dom";

import Landing from "../pages/Landing";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import RestaurantDashboard from "../pages/restaurant/RestaurantDashboard";
import CreateDonation from "../pages/restaurant/CreateDonation";
import MyDonations from "../pages/restaurant/MyDonations";

import NGODashboard from "../pages/ngo/NGODashboard";
import Claims from "../pages/ngo/Claims";
import MyClaims from "../pages/ngo/MyClaims";
import LiveTracking from "../pages/ngo/LiveTracking";

import VolunteerDashboard from "../pages/volunteer/VolunteerDashboard";
import Deliveries from "../pages/volunteer/Deliveries";

import AdminDashboard from "../pages/admin/AdminDashboard";

import ProtectedRoute from "../components/common/ProtectedRoute";
import DashboardLayout from "../components/layout/DashboardLayout"; // <-- Layout wrapper with navbar & sidebar

export default function AppRoutes() {

    return (

        <Routes>

            {/* ---------------- Public ---------------- */}

            <Route
                path="/"
                element={<Landing />}
            />

            <Route
                path="/auth/login"
                element={<Login />}
            />

            <Route
                path="/auth/register"
                element={<Register />}
            />


            {/* ---------------- Protected Dashboards with Navbar & Sidebar Layout ---------------- */}

            <Route element={<DashboardLayout />}>

                {/* Restaurant Routes */}
                <Route
                    path="/restaurant"
                    element={
                        <ProtectedRoute allowedRoles={["RESTAURANT"]}>
                            <RestaurantDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/restaurant/create-donation"
                    element={
                        <ProtectedRoute allowedRoles={["RESTAURANT"]}>
                            <CreateDonation />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/restaurant/my-donations"
                    element={
                        <ProtectedRoute allowedRoles={["RESTAURANT"]}>
                            <MyDonations />
                        </ProtectedRoute>
                    }
                />


                {/* NGO Routes */}
                <Route
                    path="/ngo"
                    element={
                        <ProtectedRoute allowedRoles={["NGO"]}>
                            <NGODashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/ngo/claims"
                    element={
                        <ProtectedRoute allowedRoles={["NGO"]}>
                            <Claims />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/ngo/my-claims"
                    element={
                        <ProtectedRoute allowedRoles={["NGO"]}>
                            <MyClaims />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/ngo/tracking/:deliveryId"
                    element={
                        <ProtectedRoute allowedRoles={["NGO"]}>
                            <LiveTracking />
                        </ProtectedRoute>
                    }
                />


                {/* Volunteer Routes */}
                <Route
                    path="/volunteer"
                    element={
                        <ProtectedRoute allowedRoles={["VOLUNTEER"]}>
                            <VolunteerDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/volunteer/deliveries"
                    element={
                        <ProtectedRoute allowedRoles={["VOLUNTEER"]}>
                            <Deliveries />
                        </ProtectedRoute>
                    }
                />


                {/* Admin Routes */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

            </Route>

        </Routes>

    );

}