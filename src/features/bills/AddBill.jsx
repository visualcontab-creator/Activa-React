import Button from "../../ui/Button";
import CreateBillForm from "./CreateBillForm";
import Modal from "../../ui/Modal";

function AddBill() {
  
  return (
    <div>
      <Modal>
        <Modal.Open opens="user-form">
          <Button>Agregar Nueva Factura</Button>
        </Modal.Open>
        <Modal.Window name="user-form">
            <CreateBillForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}

// function AddUsuario() {
//   const [isOpenModal, setIsOpenModal] = useState(false);

//   return (
//     <div>
//       <Button onClick={() => setIsOpenModal((show) => !show)}>
//         Add new usuario
//       </Button>
//       {isOpenModal && (
//         <Modal onClose={() => setIsOpenModal(false)}>
//           <CreateUsuarioForm onCloseModal={() => setIsOpenModal(false)} />
//         </Modal>
//       )}
//     </div>
//   );
// }

export default AddBill;
