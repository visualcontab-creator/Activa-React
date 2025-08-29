import Spinner from "../../ui/Spinner";
import CategoryRow from "./CategoryRow";
import { useCategories } from "./useCategories";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { useSearchParams } from "react-router-dom";
import Empty from "../../ui/Empty";


function CategoryTable() {
  const { isLoading, categories } = useCategories();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spinner />;
  if (!categories.length) return <Empty resourceName="categories" />;

   // 1) FILTER
   const filterValue = searchParams.get("type") ||  "all";

   let filteredCategories;
   if (filterValue === "all") filteredCategories = categories;
   if (filterValue === "Ingresos")
     filteredCategories = categories.filter((category) => category.type === 'ingresos');
   if (filterValue === "Egresos")
     filteredCategories = categories.filter((category) => category.type === 'egresos');
     

  // 2) SORT
  const sortBy = searchParams.get("sortBy") || "name-asc";
  const [field, direction] = sortBy.split("-");

  const modifier = direction === "asc" ? 1 : -1;
 
  const sortedCategories = filteredCategories.sort(
    (a, b) => (a[field] - b[field]) * modifier);

   return (
    <Menus>
    <Table columns="2.8fr 1fr 1.2fr 1fr 0.6fr">
      <Table.Header>
        <div>Nombre</div>
        <div>Color</div>
        <div>icono</div>
        <div>type</div>
        <div>Operacion</div>
        </Table.Header>
        <Table.Body
          // data={cabins}
          // data={filteredCabins}
          data={sortedCategories}         
          render={(category) => <CategoryRow category={category} key={category.id} />}
        />
       
    </Table>
    </Menus>
  );
}

export default CategoryTable;
