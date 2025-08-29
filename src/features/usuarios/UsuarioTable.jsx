import Spinner from "../../ui/Spinner";
import UsuarioRow from "./UsuarioRow";
import { useUsuarios } from "./useUsuarios";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { useSearchParams } from "react-router-dom";
import Empty from "../../ui/Empty";

function UsuarioTable() {
  const { isLoading, usuarios } = useUsuarios();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spinner />;
  if (!usuarios.length) return <Empty resourceName="usuarios" />;

  // 1) FILTER
  const filterValue = searchParams.get("rol") || "all";

  let filteredUsuarios;
  if (filterValue === "all") filteredUsuarios = usuarios;
  if (filterValue === "operador")
    filteredUsuarios = usuarios.filter((usuario) => usuario.rol === 'operador');
  if (filterValue === "administrador")
    filteredUsuarios = usuarios.filter((usuario) => usuario.rol === 'administrador');

  // 2) SORT
  const sortBy = searchParams.get("sortBy") || "startDate-asc";
  const [field, direction] = sortBy.split("-");
  const modifier = direction === "asc" ? 1 : -1;
  const sortedUsuarios = filteredUsuarios.sort(
    (a, b) => (a[field] - b[field]) * modifier
  );

  return (
    <Menus>
      <Table columns="0.6fr 1.9fr 1fr 1fr 1fr 1fr">
        <Table.Header>
          <div></div>
          <div>Nombre</div>
          <div>telefono</div>
          <div>Fecha Reg</div>
          <div>Rol</div>
          <div></div>
        </Table.Header>

        <Table.Body
          // data={usuarios}
          // data={filteredUsuarios}
          data={sortedUsuarios}
          render={(usuario) => <UsuarioRow usuario={usuario} key={usuario.id} />}
        />
      </Table>
    </Menus>
  );
}

export default UsuarioTable;
