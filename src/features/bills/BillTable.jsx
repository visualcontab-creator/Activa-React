import BillRow from "./BillRow";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import Empty from "../../ui/Empty";
import { useBills } from "./useBills";
import Spinner from "../../ui/Spinner";
import Pagination from "../../ui/Pagination";
import { useCategoriesCb } from "./useCategories";

function BillTable() {
  const { isLoading2, categories } = useCategoriesCb;
  const { bills, isLoading, count } = useBills();
  if (isLoading) return <Spinner />;
  if (isLoading2) return <Spinner />;

  if (!bills.length) return <Empty resourceName="bills" />;

  return (
    <Menus>
      <Table columns="0.6fr 1.9fr 1fr 1fr 1fr 1fr">
        <Table.Header>
          <div></div>
          <div>Contribuyente</div>
          <div>RUC</div>
          <div>Fecha ingreso</div>
          <div>Operador</div>
          <div></div>
        </Table.Header>


        <Table.Body
          data={bills}
          render={(bill) => (
            <BillRow key={bill.id} bill={bill} />
          )}
        />

        <Table.Footer>
          <Pagination count={count} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default BillTable;
