import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getCustomers,
    deleteCustomer
} from "../services/customerService";
import type { CustomerResponse } from "../types/customer";

function CustomersPage() {

    const navigate = useNavigate();

    const [customers, setCustomers] = useState<CustomerResponse[]>([]);

    const loadCustomers = async () => {

        try {

            const response = await getCustomers();

            setCustomers(response.content);

        } catch (error) {

            console.error(error);

        }

    };

    useEffect(() => {
        const fetchData = async () => {
            await loadCustomers();
        };

        void fetchData();
    }, []);

    const handleDelete = async (id: number) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this customer?"
        );

        if (!confirmed) return;

        try {

            await deleteCustomer(id);

            alert("Customer deleted successfully.");

            await loadCustomers();

        } catch (error) {

            console.error(error);

            alert("Failed to delete customer.");

        }

    };

    return (

        <div>

            <button
                onClick={() => navigate("/customers/new")}
            >
                Add Customer
            </button>

            <br /><br />

            <h1>Customers</h1>

            <table border={1} cellPadding={10}>

                <thead>

                <tr>

                    <th>ID</th>
                    <th>Company</th>
                    <th>Industry</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Actions</th>

                </tr>

                </thead>

                <tbody>

                {customers.map((customer) => (

                    <tr key={customer.id}>

                        <td>{customer.id}</td>
                        <td>{customer.companyName}</td>
                        <td>{customer.industry}</td>
                        <td>{customer.email}</td>
                        <td>{customer.phone}</td>
                        <td>{customer.status}</td>

                        <td>

                            <button
                                onClick={() =>
                                    navigate(`/customers/edit/${customer.id}`)
                                }
                            >
                                Edit
                            </button>

                            {" "}

                            <button
                                onClick={() =>
                                    handleDelete(customer.id)
                                }
                            >
                                Delete
                            </button>

                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>

    );
}

export default CustomersPage;