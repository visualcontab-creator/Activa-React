import Heading from "../ui/Heading";
import Row from "../ui/Row";
import FacturaTable from "../features/facturas/FacturaTable";
import FacturaTableOperations from "../features/facturas/FacturaTableOperations";

function Facturas() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Facturas</Heading>
        <FacturaTableOperations />
      </Row>

      <FacturaTable />
    </>
  );
}

export default Facturas;
