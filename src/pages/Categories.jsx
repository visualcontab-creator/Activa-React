import CategoryTable from "../features/categories/CategoryTable";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import AddCategory from "../features/categories/AddCategory";
import CategoryTableOperations from "../features/categories/CategoryTableOperations";

function Categories() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Categorias</Heading>
        <AddCategory />
        <CategoryTableOperations />
      </Row>

      <Row>
        
        <CategoryTable />
      </Row>
    </>
  );
}

export default Categories;
