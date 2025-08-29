import FacturaRow from "./FacturaRow";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import Empty from "../../ui/Empty";
import { useFacturas } from "./useFacturas";
import Spinner from "../../ui/Spinner";
import Pagination from "../../ui/Pagination";
import { useCategories } from "./useCategories";

function FacturaTable() {
  const { isLoading2, categories } = useCategories();
  const { facturas, isLoading, count } = useFacturas();
  if (isLoading) return <Spinner />;
  if (isLoading2) return <Spinner />;
  if (!facturas.length) return <Empty resourceName="facturas" />;

  return (
    <Menus>
      <Table columns="0.9fr 2.6fr 1fr 1.9fr 1.8fr 1fr 1fr">
        <Table.Header>
          <div></div>
          <div>Contribuyente</div>
          <div>fecha factura</div>
          <div>Importe</div>
          <div>Categoria</div>
          <div>Estado</div>
          <div></div>
        </Table.Header>


        <Table.Body
          data={facturas}
          render={(factura) => (
            <FacturaRow key={factura.id} factura={factura} />
          )}
        />

        <Table.Footer>
          <Pagination count={count} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default FacturaTable;
