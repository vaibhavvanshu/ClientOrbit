import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getLead,
    updateLead,
    assignLead
} from "../services/leadService";


import { getAssignableUsers } from "../services/userService";
import type {
    LeadPriority,
    LeadRequest,
    LeadSource,
    LeadStage
} from "../types/lead";
import type {UserResponse} from "../types/user.ts";

function EditLeadPage() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [companyName, setCompanyName] = useState("");
    const [contactName, setContactName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [users, setUsers] = useState<UserResponse[]>([]);

    const [assignedTo, setAssignedTo] = useState<number>(0);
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

    useEffect(() => {

        async function loadLead() {

            try {

                const lead = await getLead(Number(id));

                const assignableUsers = await getAssignableUsers();
                setUsers(assignableUsers);
                setCompanyName(lead.companyName);
                setContactName(lead.contactName);
                setEmail(lead.email);
                setPhone(lead.phone);
                setIndustry(lead.industry);
                setLeadSource(lead.leadSource);
                setPriority(lead.priority);
                setStage(lead.stage);
                setEstimatedValue(lead.estimatedValue);
                setNotes(lead.notes);

            } catch (error) {

                console.error(error);

            }

        }

        loadLead();

    }, [id]);

    async function handleSubmit(
        e: React.FormEvent
    ) {
        if (assignedTo !== 0) {

            await assignLead(
                Number(id),
                {
                    assignedTo
                }
            );

        }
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

            await updateLead(
                Number(id),
                lead
            );

            alert("Lead updated successfully");

            navigate("/leads");

        } catch (error) {

            console.error(error);

            alert("Failed to update lead");

        }

    }

    return (

        <div>

            <h1>Edit Lead</h1>

            <form onSubmit={handleSubmit}>

                <input
                    value={companyName}
                    onChange={(e) =>
                        setCompanyName(e.target.value)}
                    placeholder="Company Name"
                />

                <br /><br />

                <input
                    value={contactName}
                    onChange={(e) =>
                        setContactName(e.target.value)}
                    placeholder="Contact Name"
                />

                <br /><br />

                <input
                    type="email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)}
                    placeholder="Email"
                />

                <br /><br />

                <input
                    value={phone}
                    onChange={(e) =>
                        setPhone(e.target.value)}
                    placeholder="Phone"
                />

                <br /><br />

                <input
                    value={industry}
                    onChange={(e) =>
                        setIndustry(e.target.value)}
                    placeholder="Industry"
                />

                <br /><br />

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

                <label>Assigned To</label>

                <br />

                <select
                    value={assignedTo}
                    onChange={(e) =>
                        setAssignedTo(Number(e.target.value))
                    }
                >

                    <option value={0}>
                        Select User
                    </option>

                    {users.map((user) => (

                        <option
                            key={user.id}
                            value={user.id}
                        >
                            {user.firstName} {user.lastName} ({user.role})
                        </option>

                    ))}

                </select>

                <br /><br />
                <input
                    type="number"
                    value={estimatedValue}
                    onChange={(e) =>
                        setEstimatedValue(Number(e.target.value))}
                    placeholder="Estimated Value"
                />

                <br /><br />

                <textarea
                    value={notes}
                    onChange={(e) =>
                        setNotes(e.target.value)}
                    placeholder="Notes"
                />

                <br /><br />

                <button type="submit">
                    Update Lead
                </button>

            </form>

        </div>

    );

}

export default EditLeadPage;