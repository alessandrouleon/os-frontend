import api from "../api";
import type { ICreateUsersProps } from "../users/interfaces";


export const createServiceOrderChecklist = async (data: ICreateUsersProps) => {
    console.log("No service::", data);
    return await api.post(`/service-order/`, data);
};
