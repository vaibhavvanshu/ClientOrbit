export interface CustomerRequest {

    companyName: string;
    industry: string;
    website: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    country: string;

    status: CustomerStatus;
}

export type CustomerStatus =
    | "ACTIVE"
    | "INACTIVE"
    | "PROSPECT";

export interface CustomerResponse {

    id: number;
    companyName: string;
    industry: string;
    website: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    country: string;

    status: CustomerStatus;

    createdBy: string;
    updatedBy: string;
    createdAt: string;
    updatedAt: string;
}