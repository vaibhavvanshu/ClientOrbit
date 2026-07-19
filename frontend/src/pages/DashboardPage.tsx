import { useNavigate } from "react-router-dom";

function DashboardPage() {

    const navigate = useNavigate();

    return (

        <div>

            <h1>ClientOrbit CRM</h1>

            <br />

            <button
                onClick={() => navigate("/customers")}
            >
                Customers
            </button>

        </div>

    );
}

export default DashboardPage;