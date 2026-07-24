import { BrowserRouter, Routes, Route } from "react-router-dom";

import LeadDetailsPage from "../pages/LeadDetailsPage";
import LeadsPage from "../pages/LeadsPage";
import AddLeadPage from "../pages/AddLeadPage";
import EditLeadPage from "../pages/EditLeadPage";
import EditCustomerPage from "../pages/EditCustomerPage";
import CustomersPage from "../pages/CustomersPage";
import AddCustomerPage from "../pages/AddCustomerPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import DashboardPage from "../pages/DashboardPage";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/"
                    element={<LoginPage />}
                />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />

                <Route
                    path="/dashboard"
                    element={<DashboardPage />}
                />

                <Route
                    path="/leads/:id"
                    element={<LeadDetailsPage />}
                />

                <Route
                    path="/customers"
                    element={<CustomersPage />}
                />

                <Route
                    path="/customers/new"
                    element={<AddCustomerPage />}
                />

                <Route
                    path="/customers/edit/:id"
                    element={<EditCustomerPage />}
                />
                <Route
                    path="/leads"
                    element={<LeadsPage />}
                />

                <Route
                    path="/leads/new"
                    element={<AddLeadPage />}
                />

                <Route
                    path="/leads/edit/:id"
                    element={<EditLeadPage />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;