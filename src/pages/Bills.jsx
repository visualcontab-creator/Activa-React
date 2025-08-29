import Heading from "../ui/Heading";
import Row from "../ui/Row";
import BillTable from "../features/bills/BillTable";
import BillTableOperations from "../features/bills/BillTableOperations";
import AddBill from "../features/bills/AddBill";

function Bills() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Facturas Pendientes</Heading>
        <AddBill />
        <BillTableOperations />
      </Row>

      <BillTable />
    </>
  );
}

export default Bills;
