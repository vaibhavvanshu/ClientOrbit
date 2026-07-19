import api from "./api";
import type {
    CustomerRequest,
    CustomerResponse
} from "../types/customer";

export const getCustomers = async () => {

    const response = await api.get(
        "/api/customers"
    );

    return response.data;
};

export const getCustomer = async (
    id: number
): Promise<CustomerResponse> => {

    const response =
        await api.get<CustomerResponse>(
            `/api/customers/${id}`
        );

    return response.data;
};

export const createCustomer = async (
    data: CustomerRequest
) => {

    const response = await api.post<CustomerResponse>(
        "/api/customers",
        data
    );

    return response.data;
};

export const updateCustomer = async (
    id: number,
    data: CustomerRequest
): Promise<CustomerResponse> => {

    const response =
        await api.put<CustomerResponse>(
            `/api/customers/${id}`,
            data
        );

    return response.data;
};

export const deleteCustomer = async (id: number): Promise<void> => {

    await api.delete(`/api/customers/${id}`);

};