import Button from "../../ui/Button";
import SignupForm from "./SignupForm";
import Modal from "../../ui/Modal";

function AddUser() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="user-form">
          <Button>Agregar Nuevo Operador</Button>
        </Modal.Open>
        <Modal.Window name="user-form">
          <SignupForm />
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

export default AddUser;
