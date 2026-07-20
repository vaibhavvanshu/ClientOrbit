import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createLead } from "../services/leadService";
import type {
    LeadPriority,
    LeadRequest,
    LeadSource,
    LeadStage
} from "../types/lead";

function AddLeadPage() {

    const navigate = useNavigate();

    const [companyName, setCompanyName] = useState("");
    const [contactName, setContactName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [industry, setIndustry] = useState("");
    const [leadSource, setLeadSource] =
        useState<LeadSource>("MANUAL");
    const [priority, setPriority] =
        useState<LeadPriority>("MEDIUM");
    const [stage, setStage] =
        useState<LeadStage>("NEW");
    const [estimatedValue, setEstimatedValue] =
        useState(0);
    const [notes, setNotes] =
        useState("");

    const handleSubmit = async (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        const lead: LeadRequest = {

            companyName,
            contactName,
            email,
            phone,
            industry,
            leadSource,
            priority,
            stage,
            estimatedValue,
            notes

        };

        try {

            await createLead(lead);

            alert("Lead created successfully!");

            navigate("/leads");

        } catch (error) {

            console.error(error);

            alert("Failed to create lead");

        }

    };

    return (

        <div>

            <h1>Add Lead</h1>

            <form onSubmit={handleSubmit}>

                <input
                    placeholder="Company Name"
                    value={companyName}
                    onChange={(e) =>
                        setCompanyName(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Contact Name"
                    value={contactName}
                    onChange={(e) =>
                        setContactName(e.target.value)}
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) =>
                        setPhone(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Industry"
                    value={industry}
                    onChange={(e) =>
                        setIndustry(e.target.value)}
                />

                <br /><br />

                <label>Lead Source</label>

                <br />

                <select
                    value={leadSource}
                    onChange={(e) =>
                        setLeadSource(
                            e.target.value as LeadSource
                        )}
                >

                    <option value="MANUAL">Manual</option>
                    <option value="WEBSITE">Website</option>
                    <option value="EMAIL">Email</option>
                    <option value="PHONE">Phone</option>
                    <option value="REFERRAL">Referral</option>
                    <option value="LINKEDIN">LinkedIn</option>

                </select>

                <br /><br />

                <label>Priority</label>

                <br />

                <select
                    value={priority}
                    onChange={(e) =>
                        setPriority(
                            e.target.value as LeadPriority
                        )}
                >

                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>

                </select>

                <br /><br />

                <label>Stage</label>

                <br />

                <select
                    value={stage}
                    onChange={(e) =>
                        setStage(
                            e.target.value as LeadStage
                        )}
                >

                    <option value="NEW">New</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="QUALIFIED">Qualified</option>
                    <option value="PROPOSAL">Proposal</option>
                    <option value="NEGOTIATION">Negotiation</option>
                    <option value="CONVERTED">Converted</option>
                    <option value="LOST">Lost</option>

                </select>

                <br /><br />

                <input
                    type="number"
                    placeholder="Estimated Value"
                    value={estimatedValue}
                    onChange={(e) =>
                        setEstimatedValue(Number(e.target.value))}
                />

                <br /><br />

                <textarea
                    placeholder="Notes"
                    value={notes}
                    onChange={(e) =>
                        setNotes(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Save Lead
                </button>

            </form>

        </div>

    );

}

export default AddLeadPage;