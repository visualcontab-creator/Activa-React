import ClienteTable from "../features/clientes/ClienteTable";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import ClienteTableOperations from "../features/clientes/ClienteTableOperations";

function Clientes() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Clientes</Heading>
        <ClienteTableOperations />
      </Row>

      <Row>
        <ClienteTable />
      </Row>
    </>
  );
}

export default Clientes;
