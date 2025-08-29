import styled from "styled-components";

import CreateClienteForm from "./CreateClienteForm";

import { HiPencil } from "react-icons/hi2";

import Modal from "../../ui/Modal";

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
  display: flex;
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

function ClienteRow({ cliente }) {


  const {
    id: clienteId,
    name,
    email,
    ruc,
    phone,
    image,
    created_at,
    nameusuario,
    } = cliente;  

 
  return (
    <Table.Row>
      <Img src={image} />
      <Stacked>
        <span>{name}</span>
        <span>{email}</span>
      </Stacked>
      <div> {ruc} </div>
      <div> {phone} </div>
      <Stacked>
        <span>
          {format(new Date(created_at), "dd-MM-yyyy")} 
        </span>
      </Stacked>
     
      {nameusuario ? (
         <Stacked>
            <span>{nameusuario}</span>
           
       </Stacked>
      ) : (
        <span>&mdash;</span>
      )}
      <div>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={clienteId} />

            <Menus.List id={clienteId}>

              <Modal.Open opens="edit">
                <Menus.Button icon={<HiPencil />}>Editar</Menus.Button>
              </Modal.Open>

             
            </Menus.List>

            <Modal.Window name="edit">
              <CreateClienteForm clienteToEdit={cliente} />
            </Modal.Window>

            
          </Menus.Menu>
        </Modal>
      </div>
    </Table.Row>
  );
}

export default ClienteRow;
