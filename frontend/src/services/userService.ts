import api from "./api";
import type { UserResponse } from "../types/user";

export const getAssignableUsers = async (): Promise<UserResponse[]> => {

    const response = await api.get("/api/users/assignable");

    return response.data;

};