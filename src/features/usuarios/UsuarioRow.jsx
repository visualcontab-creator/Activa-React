import styled from "styled-components";

import CreateUsuarioForm from "./CreateUsuarioForm";
import { useDeleteUsuario } from "./useDeleteUsuario";
import { HiPencil, HiTrash } from "react-icons/hi2";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { format } from "date-fns";
// const TableRow = styled.div`
//   display: grid;
//   grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr;
//   column-gap: 2.4rem;
//   align-items: center;
//   padding: 1.4rem 2.4rem;

//   &:not(:last-child) {
//     border-bottom: 1px solid var(--color-grey-100);
//   }
// `;

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  transform: scale(1.5) translateX(-7px);
`;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

function UsuarioRow({ usuario }) {
  const { isDeleting, deleteUsuario } = useDeleteUsuario();

  const {
    id: usuarioId,
    name,
    email,
    phone,
     rol,
    avatar,created_at,
  } = usuario;

  

  return (
    <Table.Row>
      <Img src={avatar} />
      <Stacked>
        <span>{name}</span>
        <span>{email}</span>
      </Stacked>
      
      <div>{phone}</div>
      <Stacked>
        <span>
          {format(new Date(created_at), "dd-MM-yyyy")} 
        </span>
      </Stacked>
     
      <div>{rol}</div>
    
      <div>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={usuarioId} />

            <Menus.List id={usuarioId}>

              <Modal.Open opens="edit">
                <Menus.Button icon={<HiPencil />}>Edit</Menus.Button>
              </Modal.Open>

              <Modal.Open opens="delete">
                <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
              </Modal.Open>
            </Menus.List>

            <Modal.Window name="edit">
              <CreateUsuarioForm usuarioToEdit={usuario} />
            </Modal.Window>

            <Modal.Window name="delete">
              <ConfirmDelete
                resourceName="usuarios"
                disabled={isDeleting}
                onConfirm={() => deleteUsuario(usuarioId)}
              />
            </Modal.Window>
          </Menus.Menu>
        </Modal>
      </div>
    </Table.Row>
  );
}

export default UsuarioRow;
