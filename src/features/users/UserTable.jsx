import UserRow from "./UserRow";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import Empty from "../../ui/Empty";

import { useUsers } from "./useUsers";
import Spinner from "../../ui/Spinner";
import Pagination from "../../ui/Pagination";

function UserTable() {
  const { users, isLoading, count } = useUsers();

  if (isLoading) return <Spinner />;

  if (!users.length) return <Empty resourceName="users" />;

  return (
    <Menus>
      <Table columns="0.6fr 1.9fr 1fr 1fr 1fr 1fr 1fr">
        <Table.Header>
          <div></div>
          <div>Nombre</div>
          <div>telefono</div>
          <div>Fecha Reg</div>
          <div>Rol</div>
          <div>Estado</div>
          <div></div>
        </Table.Header>


        <Table.Body
          data={users}
          render={(user) => (
            <UserRow key={user.id} user={user} />
          )}
        />

        <Table.Footer>
          <Pagination count={count} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default UserTable;
