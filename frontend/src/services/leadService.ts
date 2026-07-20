import api from "./api";
import type { LeadRequest, LeadResponse } from "../types/lead";
import type {AssignLeadRequest, UpdateLeadStageRequest} from "../types/lead";

export const getLeads = async () => {

    const response = await api.get("/api/leads");

    return response.data;
};

export const getLead = async (id: number): Promise<LeadResponse> => {

    const response = await api.get<LeadResponse>(`/api/leads/${id}`);

    return response.data;
};

export const createLead = async (
    data: LeadRequest
): Promise<LeadResponse> => {

    const response = await api.post<LeadResponse>(
        "/api/leads",
        data
    );

    return response.data;
};

export const updateLead = async (
    id: number,
    data: LeadRequest
) => {

    const response = await api.put(
        `/api/leads/${id}`,
        data
    );

    return response.data;
};

export const assignLead = async (
    id: number,
    data: AssignLeadRequest
) => {

    const response = await api.put(
        `/api/leads/${id}/assign`,
        data
    );

    return response.data;
};

export const updateLeadStage = async (
    id: number,
    data: UpdateLeadStageRequest
) => {

    const response = await api.patch(
        `/api/leads/${id}/stage`,
        data
    );

    return response.data;
};

export const deleteLead = async (
    id: number
) => {

    await api.delete(`/api/leads/${id}`);
};


