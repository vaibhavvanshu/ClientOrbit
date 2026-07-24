export type LeadStage =
    | "NEW"
    | "CONTACTED"
    | "QUALIFIED"
    | "PROPOSAL"
    | "NEGOTIATION"
    | "CONVERTED"
    | "LOST";

export type LeadPriority =
    | "LOW"
    | "MEDIUM"
    | "HIGH"
    | "URGENT";

export type LeadSource =
    | "WEBSITE"
    | "REFERRAL"
    | "LINKEDIN"
    | "EMAIL"
    | "PHONE"
    | "MANUAL";

export interface LeadRequest {

    companyName: string;
    contactName: string;
    email: string;
    phone: string;
    industry: string;
    leadSource: LeadSource;
    priority: LeadPriority;
    stage: LeadStage;
    estimatedValue: number;
    notes: string;

}

export interface LeadResponse {

    id: number;

    companyName: string;

    contactName: string;

    email: string;

    phone: string;

    industry: string;

    leadSource: LeadSource;

    priority: LeadPriority;

    stage: LeadStage;

    estimatedValue: number;

    assignedTo?: number;

    assignedToName?: string;

    customerId?: number;

    notes: string;

    createdBy: string;

    updatedBy?: string;

    createdAt: string;

    updatedAt?: string;
}

export interface AssignLeadRequest {

    assignedTo: number;
}

export interface UpdateLeadStageRequest {

    stage: LeadStage;

}