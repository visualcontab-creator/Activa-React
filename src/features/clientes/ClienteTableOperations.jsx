import TableOperations from "../../ui/TableOperations";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";

function ClienteTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="id_usuario"
        options={[
          { value: "all", label: "Todos " },
          { value: "no-asignado", label: "No asignado " },
          { value: "asignado", label: "Asignado " },
        ]}
      />
      <SortBy
        options={[
          { value: "name-asc", label: "Sort by name (A-Z)" },
          { value: "name-desc", label: "Sort by name (Z-A)" },
        ]}
      />
    </TableOperations>
  );
}

export default ClienteTableOperations;