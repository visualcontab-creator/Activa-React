import styled from "styled-components";

import CreateCategoryForm from "./CreateCategoryForm";
import { useDeleteCategory } from "./useDeleteCategory";
import { HiPencil, HiTrash } from "react-icons/hi2";

import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";


const Colorcontent = styled.div`
  justify-content: center;
  min-height: ${(props) => props.$alto};
  width: ${(props) => props.$ancho};
  display: block;
  background-color: ${(props) => props.color};
  border-radius: 50%;
  text-align: center;
`;


const Categor = styled.div`
  font-size: 1.6rem;
  font-weight: 1200;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

function CategoryRow({ category }) {
  const { isDeleting, deleteCategory } = useDeleteCategory();

  const { id: categoryId, name, color, icon, type } = category;


  return (
   
    <Table.Row>
      <Categor>{name}</Categor>
  
      <div className="ColorContent">
        <Colorcontent color={color} $alto="25px" $ancho="25px" />
      </div>
      <td data-title="Icono">{icon}</td>
      <div>{type}</div>
        
      <div>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={categoryId} />

            <Menus.List id={categoryId}>

              <Modal.Open opens="edit">
                <Menus.Button icon={<HiPencil />}>Editar</Menus.Button>
              </Modal.Open>

              <Modal.Open opens="delete">
                <Menus.Button icon={<HiTrash />}>Borrar</Menus.Button>
              </Modal.Open>
            </Menus.List>

            <Modal.Window name="edit">
              <CreateCategoryForm categoryToEdit={category} />
            </Modal.Window>

            <Modal.Window name="delete">
              <ConfirmDelete
                resourceName="categories"
                disabled={isDeleting}
                onConfirm={() => deleteCategory(categoryId)}
              />
            </Modal.Window>
          </Menus.Menu>
        </Modal>
      </div>
      </Table.Row>
    
  );
}

export default CategoryRow;
