// Definição completa do tipo dos dados do funcionário


export interface IUsersProps {
  id: string;
  username: string;
  password: string;
  status: string;
  roles: string;
  occupation?: string;
  createdAt: string;
  actions: string;
}

interface IUsersData {
  users: IUsersProps[];
  total: number;
  currentPage: number;
  nextPage: number | null;
  prevPage: number | null;
  lastPage: number;
}

export const initialStateData: IUsersData = {
  users: [],
  total: 0,
  currentPage: 1,
  nextPage: null,
  prevPage: null,
  lastPage: 0,
};

export interface IFormCreateUsers {
  username: string;
  password: string;
  status: string;
  roles: string;
}

export interface IFormUpdateUsers {
  id: string;
  username: string;
  password: string;
  status: string;
  roles: string;
}

export const initialUsersUpdate: IFormUpdateUsers = {
  id: "",
  username: "",
  password: "",
  status: "",
  roles: "",
};

export interface IEditModalProps {
  user: IFormUpdateUsers;
  open: boolean;
  setOpen: (open: boolean) => void;
  setAlert: (data: {
    open: boolean;
    message: string;
    type: "error" | "success";
  }) => void;
  setDataRefresh: (refresh: boolean) => void;
  dataRefresh: boolean;
}

export interface IDeleteModalProps {
  user: IFormUpdateUsers;
  open: boolean;
  setOpen: (open: boolean) => void;
  setAlert: (data: {
    open: boolean;
    message: string;
    type: "error" | "success";
  }) => void;
  setDataRefresh: (refresh: boolean) => void;
  dataRefresh: boolean;
}

export interface UserExport {
  username: string;
  password: string;
  status: string;
  roles: string;
  createdAt: string;
}

export interface IFormUpdateUsersPassword {
  id: string;
  password: string;
}

export const initialUsersUpdatePassWord: IFormUpdateUsersPassword = {
  id: "",
  password: "",
};

export interface IEditModalPasswordProps {
  userPass: IFormUpdateUsersPassword;
  open: boolean;
  setOpen: (open: boolean) => void;
  setAlert: (data: {
    open: boolean;
    message: string;
    type: "error" | "success";
  }) => void;
  setDataRefresh: (refresh: boolean) => void;
  dataRefresh: boolean;
}

