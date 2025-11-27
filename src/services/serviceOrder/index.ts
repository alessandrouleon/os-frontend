import api from "../api";
import type { ICreateUsersProps } from "../users/interfaces";


export const createServiceOrderChecklist = async (data: ICreateUsersProps) => {
    return await api.post(`/so/`, data);
};

export const getServiceOrderChecklist = async () => {
    return await api.get(`/so/`);
};
