import { TableBody } from "@mui/material";
import Table from "@mui/material/Table";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";

import { useCallback, useEffect, useState } from "react";
import { Alert } from "../../components/alert";
import { InitialAlertProps } from "../../components/alert/interfaces";
import { Loader } from "../../components/loader";
import { COLORS } from "../../themes/colors";

import { Toolbar } from "../../components/toolbar";
import { getServiceOrderChecklist } from "../../services/serviceOrder";
import { initialStateData } from "./interfaces";
import { CreateServiceOrderModal } from "./modal/createModal";
import { columns } from "./table/columns";

export function ServiceOrder() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(11);
  const [data, setData] = useState(initialStateData);
  const [open, setOpen] = useState(false);
  const [dataRefresh, setDataRefresh] = useState(false);
  const [alert, setAlert] = useState(InitialAlertProps);
  const [loading, setLoading] = useState(false);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleOpen = () => setOpen(!open);
  
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0); // Reseta para primeira página
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getServiceOrderChecklist();
      const serviceOrders = response.data.result;

      setData({
        serviceOrder: serviceOrders,
        total: serviceOrders.length,
        currentPage: 1,
        nextPage: null,
        prevPage: null,
        lastPage: 1,
      });

      setDataRefresh(false);
    } catch (error) {
      console.error("Error fetching service orders:", error);
      setAlert({
        open: true,
        message: "Erro ao carregar ordens de serviço",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  // ADICIONE ESTE useEffect para buscar dados quando o componente montar
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ADICIONE ESTE useEffect para atualizar quando dataRefresh mudar
  useEffect(() => {
    if (dataRefresh) {
      fetchData();
    }
  }, [dataRefresh, fetchData]);

  // Calcula os dados da página atual
  const paginatedData = data.serviceOrder.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <>
      <Alert
        open={alert.open}
        onClose={() => setAlert({ ...alert, open: false })}
        message={alert.message}
        type={alert.type}
      />

      {open && (
        <CreateServiceOrderModal
          open={open}
          setOpen={setOpen}
          setPage={setPage}
          setDataRefresh={setDataRefresh}
          dataRefresh={dataRefresh}
          setAlert={setAlert}
        />
      )}

      {loading ? (
        <div
          style={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Loader />
        </div>
      ) : (
        <>
          <Toolbar titleModule="Ordens de Serviço" handleSave={handleOpen} />
          <TableContainer>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  {columns.map((column) => (
                    <TableCell
                      key={column.id}
                      align={column.align}
                      style={{
                        minWidth: column.minWidth,
                        background: COLORS.PRIMARY_100,
                      }}
                    >
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((os) => (
                    <TableRow key={os.id} hover>
                      {columns.map((column) => (
                        <TableCell key={column.id} align={column.align}>
                          {column.renderCell
                            ? column.renderCell({ row: os })
                            : (os as any)[column.id]}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} align="center">
                      Nenhuma ordem de serviço encontrada
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[11, 25, 50]}
            component="div"
            count={data.total}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Linhas por página:"
          />
        </>
      )}
    </>
  );
}