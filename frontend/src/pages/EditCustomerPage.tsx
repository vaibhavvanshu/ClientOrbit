import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getCustomer,
    updateCustomer,
} from "../services/customerService";

function EditCustomerPage() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [companyName, setCompanyName] = useState("");
    const [industry, setIndustry] = useState("");
    const [website, setWebsite] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [country, setCountry] = useState("");

    const [status, setStatus] = useState<
        "ACTIVE" | "INACTIVE" | "PROSPECT"
    >("ACTIVE");

    useEffect(() => {

        const loadCustomer = async () => {

            try {

                const customer = await getCustomer(Number(id));

                setCompanyName(customer.companyName);
                setIndustry(customer.industry);
                setWebsite(customer.website);
                setEmail(customer.email);
                setPhone(customer.phone);
                setAddress(customer.address);
                setCity(customer.city);
                setState(customer.state);
                setCountry(customer.country);
                setStatus(customer.status);

            } catch (error) {

                console.error(error);

            }

        };

        loadCustomer();

    }, [id]);

    const handleSubmit = async (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        try {

            await updateCustomer(Number(id), {
                companyName,
                industry,
                website,
                email,
                phone,
                address,
                city,
                state,
                country,
                status,
            });

            alert("Customer updated successfully");

            navigate("/customers");

        } catch (error) {

            console.error(error);

            alert("Failed to update customer");

        }

    };

    return (

        <div>

            <h1>Edit Customer</h1>

            <form onSubmit={handleSubmit}>

                <input
                    placeholder="Company Name"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="State"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                />

                <br /><br />

                <select
                    value={status}
                    onChange={(e) =>
                        setStatus(
                            e.target.value as
                                | "ACTIVE"
                                | "INACTIVE"
                                | "PROSPECT"
                        )
                    }
                >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
                    <option value="PROSPECT">PROSPECT</option>
                </select>

                <br /><br />

                <button type="submit">
                    Update Customer
                </button>

            </form>

        </div>

    );
}

export default EditCustomerPage;