import Spinner from "../../ui/Spinner";
import ClienteRow from "./ClienteRow";
import { useClientes } from "./useCliente";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import Empty from "../../ui/Empty";
import Pagination from "../../ui/Pagination";
import { useUsuarios } from "../usuarios/useUsuarios";

function ClienteTable() {
  const { clientes, isLoading, count  } = useClientes();
  const { usuarios } = useUsuarios();

  if (isLoading) return <Spinner />;
  if (!clientes.length) return <Empty resourceName="clientes" />;


  return (
    <Menus>
      <Table columns="0.6fr 1.3fr 0.6fr 0.6fr 0.8fr 0.8fr 0.5fr">
        <Table.Header>
          <div></div>
          <div>Nombre</div>
          <div>Ruc</div>
          <div>Telefono</div>
          <div>Fecha Reg.</div>
          <div>Operador</div>
          <div></div>
        </Table.Header>

        <Table.Body
          data={clientes}
          render={(cliente) => (
            <ClienteRow key={cliente.id} cliente={cliente} />
          )}
        />
        <Table.Footer>
        <Pagination count={count} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default ClienteTable;
