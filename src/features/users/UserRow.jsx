import styled from "styled-components";

import CreateUserForm from "./CreateUserForm";
import { useDeleteUser } from "./useDeleteUser";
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

function UserRow({ user }) {
  const { isDeleting, deleteUser } = useDeleteUser();
  const {
    id: userId,
    name,
    email,
    phone,
     rol,
    created_at, avatar, status
  } = user;

  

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
      <div>{status}</div>
    
      <div>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={userId} />

            <Menus.List id={userId}>

              <Modal.Open opens="edit">
                <Menus.Button icon={<HiPencil />}>Edit</Menus.Button>
              </Modal.Open>

              <Modal.Open opens="delete">
                <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
              </Modal.Open>
            </Menus.List>

            <Modal.Window name="edit">
              <CreateUserForm userToEdit={user} />
            </Modal.Window>

            <Modal.Window name="delete">
              <ConfirmDelete
                resourceName="ursers"
                disabled={isDeleting}
                onConfirm={() => deleteUser(userId)}
              />
            </Modal.Window>
          </Menus.Menu>
        </Modal>
      </div>
    </Table.Row>
  );
}

export default UserRow;
