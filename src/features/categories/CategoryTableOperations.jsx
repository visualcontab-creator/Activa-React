import TableOperations from "../../ui/TableOperations";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";

function CategoryTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="type"
        options={[
          { value: "all", label: "Todas" },
          { value: "Ingresos", label: "Ingresos" },
          { value: "Egresos", label: "Egresos" },
        ]}
      />

      <SortBy
        options={[
          { value: "name-asc", label: "Ordenado por nombre (A-Z)" },
          { value: "name-desc", label: "Ordenado por nombre  (Z-A)" },
        ]}
      />
    </TableOperations>
  );
}

export default CategoryTableOperations;
