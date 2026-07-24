import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLeads, deleteLead } from "../services/leadService";
import type { LeadResponse } from "../types/lead";

function LeadsPage() {

    const navigate = useNavigate();

    const [leads, setLeads] = useState<LeadResponse[]>([]);

    async function loadLeads() {

        try {

            const response = await getLeads();

            setLeads(response.content);

        } catch (error) {

            console.error(error);

        }

    }

    useEffect(() => {

        loadLeads().catch(console.error);

    }, []);

    async function handleDelete(id: number) {

        if (!window.confirm("Delete this lead?")) {
            return;
        }

        try {

            await deleteLead(id);

            await loadLeads();

        } catch (error) {

            console.error(error);

        }

    }

    return (

        <div>

            <h1>Leads</h1>

            <button
                onClick={() => navigate("/leads/new")}
            >
                Add Lead
            </button>

            <br /><br />

            <table border={1} cellPadding={10}>

                <thead>

                <tr>

                    <th>ID</th>
                    <th>Company</th>
                    <th>Contact</th>
                    <th>Email</th>
                    <th>Stage</th>
                    <th>Priority</th>
                    <th>Actions</th>

                </tr>

                </thead>

                <tbody>

                {leads.map((lead) => (

                    <tr key={lead.id}>

                        <td>{lead.id}</td>
                        <td>{lead.companyName}</td>
                        <td>{lead.contactName}</td>
                        <td>{lead.email}</td>
                        <td>{lead.stage}</td>
                        <td>{lead.priority}</td>

                        <td>

                            <button
                                onClick={() => navigate(`/leads/${lead.id}`)}
                            >
                                View
                            </button>

                            {" "}

                            <button
                                onClick={() =>
                                    navigate(`/leads/edit/${lead.id}`)
                                }
                            >
                                Edit
                            </button>

                            {" "}

                            <button
                                onClick={() =>
                                    handleDelete(lead.id)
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

export default LeadsPage;