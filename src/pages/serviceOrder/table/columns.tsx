import BuildIcon from "@mui/icons-material/Build";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import InventoryIcon from "@mui/icons-material/Inventory";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PendingIcon from "@mui/icons-material/Pending";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import { Chip } from "@mui/material";
import type { JSX } from "react";
import { COLORS } from "../../../themes/colors";
import { formatTime } from "../../../utils/date";
import type { IServiceOrderProps } from "../interfaces";

interface Column {
  id:
    | "id"
    | "name"
    | "image_url"
    | "description"
    | "status"
    | "occupation"
    | "createdAt"
    | "actions";
  label: string;
  minWidth?: number;
  align?: "center";
  format?: (value: number) => string;
  renderCell?: (params: { row: IServiceOrderProps }) => React.ReactNode;
}

// Mapeamento de status com cores e ícones
const statusConfig: Record<string, { label: string; color: string; icon: JSX.Element }> = {
  "aguardando_diagnostico": {
    label: "Aguardando diagnóstico",
    color: "#FFA726",
    icon: <HourglassEmptyIcon fontSize="small" />
  },
  "diagnostico_concluido": {
    label: "Diagnóstico concluído",
    color: "#29B6F6",
    icon: <CheckCircleIcon fontSize="small" />
  },
  "aguardando_aprovacao": {
    label: "Aguardando aprovação",
    color: "#FFA726",
    icon: <PendingIcon fontSize="small" />
  },
  "aprovado": {
    label: "Aprovado",
    color: COLORS.SUCCESS_A700 || "#66BB6A",
    icon: <ThumbUpIcon fontSize="small" />
  },
  "em_reparo": {
    label: "Em reparo",
    color: COLORS.PRIMARY_100 || "#42A5F5",
    icon: <BuildIcon fontSize="small" />
  },
  "aguardando_pecas": {
    label: "Aguardando peças",
    color: "#FFA726",
    icon: <InventoryIcon fontSize="small" />
  },
  "reparo_concluido": {
    label: "Reparo concluído",
    color: COLORS.SUCCESS_A700 || "#66BB6A",
    icon: <TaskAltIcon fontSize="small" />
  },
  "pronto_para_retirada": {
    label: "Pronto para retirada",
    color: COLORS.SUCCESS_A700 || "#66BB6A",
    icon: <LocalShippingIcon fontSize="small" />
  },
  "entregue": {
    label: "Entregue",
    color: COLORS.SUCCESS_A700 || "#66BB6A",
    icon: <DoneAllIcon fontSize="small" />
  }
};

export const columns: Column[] = [
  {
    id: "image_url",
    label: "Imagem",
    minWidth: 50,
    align: "center",
    renderCell: (params) => {
      return params.row.image_url ? (
        <img
          src={`http://localhost:4000${params.row.image_url}`}
          alt={params.row.name}
          style={{ width: 50, height: 50, borderRadius: 4, objectFit: "cover" }}
        />
      ) : (
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: 4,
            backgroundColor: COLORS.NEUTRAL_400 || "#E0E0E0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            color: "#666"
          }}
        >
          Sem imagem
        </div>
      );
    },
  },
  {
    id: "name",
    label: "Nome da OS",
    minWidth: 150,
    align: "center",
  },
  {
    id: "description",
    label: "Descrição",
    minWidth: 200,
    align: "center",
  },
  {
    id: "status",
    label: "Status",
    minWidth: 200,
    align: "center",
    renderCell: (params) => {
      const statusKey = params.row.status;
      const config = statusConfig[statusKey] || {
        label: statusKey,
        color: COLORS.NEUTRAL_400 || "#9E9E9E",
        icon: <PendingIcon fontSize="small" />
      };

      return (
        <Chip
          icon={config.icon}
          label={config.label}
          size="small"
          style={{
            backgroundColor: config.color,
            color: "#FFF",
            fontWeight: 500,
          }}
        />
      );
    },
  },
  {
    id: "createdAt",
    label: "Data de criação",
    minWidth: 180,
    align: "center",
    renderCell: (params) => formatTime(params.row.createdAt),
  },
  {
    id: "actions",
    label: "Ações",
    minWidth: 100,
    align: "center",
  },
];