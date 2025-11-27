export interface IServiceOrderProps {
  id?: string;
  service_order_number: string;
  issue_date: number;
  expected_delivery_date: string;
  status: string;
  priority: string;
  name: string;
  common_defects: string[];
  accessories: string[];
  physical_condition: string[];
  tests_performed: string[];
  image_url?: string;
  createdAt: string;
}

interface IServiceOrderData {
  serviceOrder: IServiceOrderProps[];
  total: number;
  currentPage: number;
  nextPage: number | null;
  prevPage: number | null;
  lastPage: number;
}

export const initialStateData: IServiceOrderData = {
  serviceOrder: [],
  total: 0,
  currentPage: 1,
  nextPage: null,
  prevPage: null,
  lastPage: 0,
};

export interface IFormCreateServiceOrder {
  description: string;
  service_order_number: string;
  issue_date: number;
  expected_delivery_date: string;
  status: string;
  priority: string;
  name: string;
  common_defects: string[];
  accessories: string[];
  physical_condition: string[];
  tests_performed: string[];
}

export interface IFormUpdateServiceOrder {
  id: string;
  service_order_number: string;
  issue_date: number;
  expected_delivery_date: string;
  status: string;
  priority: string;
  name: string;
  common_defects: string[];
  accessories: string[];
  physical_condition: string[];
  tests_performed: string[];
}

export const initialUsersUpdate: IFormUpdateServiceOrder = {
  id: "",
  service_order_number: "",
  issue_date: 0,
  expected_delivery_date: "",
  status: "",
  priority: "",
  name: "",
  common_defects: [],
  accessories: [],
  physical_condition: [],
  tests_performed: [],

};

export interface IEditModalProps {
  serviceOrder: IFormUpdateServiceOrder;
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
  user: IFormUpdateServiceOrder;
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

