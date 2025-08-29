import { useForm } from "react-hook-form";
import Select from 'react-select'
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";

import FormRow from "../../ui/FormRow";

import { useCreateUsuario } from "./useCreateUsuario";
import { useEditUsuario } from "./useEditUsuario";


function CreateUsuarioForm({ usuarioToEdit = {}, onCloseModal }) {
  const { isCreating, createUsuario } = useCreateUsuario();
  const { isEditing, editUsuario } = useEditUsuario();
  const isWorking = isCreating || isEditing;

  const { id: editId, ...editValues } = usuarioToEdit;
 
  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });

  const options = [
    {value: "administrador", label: "Administrador"},
    {value: "operador", label: "Operador"},
  ]

  const imageUrl = editValues.image;
  const { errors } = formState;

  function onSubmit(data) {
    const image = typeof data.image === "string" ? data.image : data.image[0];
   
    if (isEditSession)
      editUsuario(
        { newUsuarioData: { ...data, image }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createUsuario(
        { ...data, image: image },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
  }

  function onError(errors) {
    // console.log(errors);
  }

  return (

    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
   
        <img src={imageUrl} alt="snow-boy" width={300} height={300} />
 
        
      <FormRow label="Correo Electronico" error={errors?.email?.message}>
    
        <Input
          type="text"
          id="email"
          disabled
          {...register("email", {
            required: "Este campo es obligatorio",
          })}
        />
      </FormRow>  

      <FormRow label="Nombre" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          disabled={isWorking}
          {...register("name", {
            required: "Este campo es obligatorio",
          })}
        />
      </FormRow>

          
      <FormRow label="Telefono" error={errors?.regularPrice?.message}>
        <Input
          type="text"
          id="phone"
          disabled={isWorking}
          {...register("phone", {
            required: "Este campo es obligatorio",
            min: {
              value: 1,
              message: "Capacity should be at least 1",
            },
          })}
        />
      </FormRow>
      <FormRow label="rol" error={errors?.rol?.message}>
          <Select
          id="rol"
          options={options} 
          disabled={isWorking}  
          onChange={(selectedOption)=>{
            console.log(selectedOption);
             
          }}
          
        />
      </FormRow>
          
      <FormRow label="rol" error={errors?.rol?.message}>
        <Input
          type="text"
          id="rol"
          disabled={isWorking}
         // defaultValue={0}
          {...register("rol", {
            required: "This field is required",

          })}
        />
      </FormRow>
      

      <FormRow label="Foto usuario">
        <FileInput
          id="image"  
          accept="image/*"
          {...register("image", {
            required: isEditSession ? false : "This field is required",
          })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button
          variation="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
        >
          Cancel
        </Button>
        <Button disabled={isWorking}>
          {isEditSession ? "Editar" : "Grabar"}
        </Button>
      </FormRow>

    </Form>
  );
}



export default CreateUsuarioForm;

