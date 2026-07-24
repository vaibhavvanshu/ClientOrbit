import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getLead, deleteLead } from "../services/leadService";
import type { LeadResponse } from "../types/lead";

function LeadDetailsPage() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [lead, setLead] = useState<LeadResponse | null>(null);

    useEffect(() => {

        async function loadLead() {

            try {

                const response = await getLead(Number(id));

                setLead(response);

            } catch (error) {

                console.error(error);

            }

        }

        loadLead();

    }, [id]);

    async function handleDelete() {

        if (!window.confirm("Delete this lead?")) {
            return;
        }

        try {

            await deleteLead(Number(id));

            alert("Lead deleted successfully.");

            navigate("/leads");

        } catch (error) {

            console.error(error);

            alert("Failed to delete lead.");

        }

    }

    if (!lead) {

        return <h2>Loading...</h2>;

    }

    return (

        <div>

            <h1>Lead Details</h1>

            <table border={1} cellPadding={10}>

                <tbody>

                <tr>
                    <td>Company</td>
                    <td>{lead.companyName}</td>
                </tr>

                <tr>
                    <td>Contact</td>
                    <td>{lead.contactName}</td>
                </tr>

                <tr>
                    <td>Email</td>
                    <td>{lead.email}</td>
                </tr>

                <tr>
                    <td>Phone</td>
                    <td>{lead.phone}</td>
                </tr>

                <tr>
                    <td>Industry</td>
                    <td>{lead.industry}</td>
                </tr>

                <tr>
                    <td>Lead Source</td>
                    <td>{lead.leadSource}</td>
                </tr>

                <tr>
                    <td>Priority</td>
                    <td>{lead.priority}</td>
                </tr>

                <tr>
                    <td>Stage</td>
                    <td>{lead.stage}</td>
                </tr>

                <tr>
                    <td>Estimated Value</td>
                    <td>{lead.estimatedValue}</td>
                </tr>

                <tr>
                    <td>Assigned To</td>
                    <td>{lead.assignedToName ?? "Not Assigned"}</td>
                </tr>

                <tr>
                    <td>Notes</td>
                    <td>{lead.notes}</td>
                </tr>

                <tr>
                    <td>Created By</td>
                    <td>{lead.createdBy}</td>
                </tr>

                <tr>
                    <td>Updated By</td>
                    <td>{lead.updatedBy ?? "-"}</td>
                </tr>

                <tr>
                    <td>Created At</td>
                    <td>{lead.createdAt}</td>
                </tr>

                <tr>
                    <td>Updated At</td>
                    <td>{lead.updatedAt ?? "-"}</td>
                </tr>

                </tbody>

            </table>

            <br />

            <button
                onClick={() => navigate(`/leads/edit/${lead.id}`)}
            >
                Edit
            </button>

            {" "}

            <button
                onClick={handleDelete}
            >
                Delete
            </button>

            {" "}

            <button
                onClick={() => navigate("/leads")}
            >
                Back
            </button>

        </div>

    );

}

export default LeadDetailsPage;