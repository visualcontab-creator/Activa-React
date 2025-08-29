import Button from "../../ui/Button";
import SignupForm from "./SignupForm";
import Modal from "../../ui/Modal";

function AddUsuario() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="usuario-form">
          <Button>Add new usuario</Button>
        </Modal.Open>
        <Modal.Window name="usuario-form">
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

export default AddUsuario;
