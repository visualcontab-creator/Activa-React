import Heading from "../ui/Heading";
import Row from "../ui/Row";
import UserTable from "../features/users/UserTable";
import UserTableOperations from "../features/users/UserTableOperations";
import AddUsuario from "../features/users/AddUser";

function Users() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Usuarios</Heading>
        <AddUsuario />
        <UserTableOperations />
      </Row>

      <UserTable />
    </>
  );
}

export default Users;
