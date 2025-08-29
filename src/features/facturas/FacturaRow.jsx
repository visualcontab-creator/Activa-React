import styled from "styled-components";

import CreatefacturaForm from "./CreateFacturaForm";
import { useDeleteFactura } from "./useDeleteFactura";
import { HiPencil, HiTrash } from "react-icons/hi2";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { format } from "date-fns";
import Tag from "../../ui/Tag";
import { formatCurrency } from "../../utils/helpers";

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
const Amount = styled.div`
  font-family: "Sono";
  font-weight: 500;
`;

function FacturaRow({ factura }) {
  const { isDeleting, deleteFactura } = useDeleteFactura();
  const {
    id: facturaId,
    nombre_cliente,
    email_cliente,
    image_url,
    date_bill,
    importe,
    status,
    nombre_categoria,
    type,
  } = factura;

  const statusToTagName = {
    Procesado: "blue",
    Pendiente: "green",
    Rechazado: "silver",
  };

  return (
    <Table.Row>
      <Img src={image_url} />
      <Stacked>
        <span>{nombre_cliente}</span>
        <span>{email_cliente}</span>
      </Stacked>

      <Stacked>
        <span>{format(new Date(date_bill), "dd-MM-yyyy")}</span>
      </Stacked>
      <Amount>{formatCurrency(importe)}</Amount>
      <Stacked>
        <span>{nombre_categoria}</span>
        <span>{type}</span>
      </Stacked>
      <Tag type={statusToTagName[status]}>{status.replace("-", " ")}</Tag>
      <div>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={facturaId} />

            <Menus.List id={facturaId}>
              <Modal.Open opens="edit">
                <Menus.Button icon={<HiPencil />}>Edit</Menus.Button>
              </Modal.Open>

              <Modal.Open opens="delete">
                <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
              </Modal.Open>
            </Menus.List>

            <Modal.Window name="edit">
              <CreatefacturaForm facturaToEdit={factura} />
            </Modal.Window>

            <Modal.Window name="delete">
              <ConfirmDelete
                resourceName="Factura"
                disabled={isDeleting}
                onConfirm={() => deleteFactura(facturaId)}
              />
            </Modal.Window>
          </Menus.Menu>
        </Modal>
      </div>
    </Table.Row>
  );
}

export default FacturaRow;
