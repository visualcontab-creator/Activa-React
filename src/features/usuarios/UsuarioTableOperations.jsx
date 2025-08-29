import TableOperations from "../../ui/TableOperations";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";

function UsuarioTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="rol"
        options={[
          { value: "all", label: "Todos" },
          { value: "operador", label: "Operador" },
          { value: "administrador", label: "Administrador" },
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

export default UsuarioTableOperations;
