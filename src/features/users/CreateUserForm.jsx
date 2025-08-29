import { useForm } from "react-hook-form";
import styled from "styled-components";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FormRow from "../../ui/FormRow";

import { useCreateUser } from "./useCreateUser";
import { useEditUser } from "./useEditUser";
import Select from 'react-select';
import React, { useState } from 'react';
//import Select from 'react-select';

const Stacked = styled.div`
  width:50%;
  display: inline-block;
`;
const Stacked2 = styled.div`
  width:50%;
  display: inline-block;
  vertical-align: top;
`;

const options = [
  { value: 'administrador', label: 'Administrador' },
  { value: 'operador', label: 'Operador' },
];
const options_status = [
  { value: 'Activo', label: 'Activo' },
  { value: 'Inactivo', label: 'Inactivo' },
];
function CreateUserForm({ userToEdit = {}, onCloseModal }) {
  const { isCreating, createUser } = useCreateUser();
  const { isEditing, editUser } = useEditUser();
 

  const isWorking = isCreating || isEditing;
  const { id: editId, ...editValues } = userToEdit;
  const [selectedOption, setSelectedOption] = useState(""); 
  const [selectedOption_status, setSelectedOption_status] = useState(""); 

  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });

  const imageUrl = editValues.avatar;


  //selectedOption = editValues.rol;
  const { errors } = formState;

  function onSubmit(data) {
    const rol =selectedOption.value;
    const name = data.name;
    const phone = data.phone;
    const status = selectedOption_status.value;

    if (isEditSession)
      editUser(
        { newUserData: { name: name, phone: phone, rol: rol, status: status }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.(); 
          },
        }
      );
    else
      createUser(
        { ...data, rol },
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
    <Stacked>
        <img src={imageUrl} alt="snow-boy" width={300} height={300} />

    </Stacked>    
    <Stacked2>
    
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
      <FormRow label="Estado" error={errors?.status?.message}>
    
      
          <Select  styles={{
              control: (baseStyles, state) => ({
                ...baseStyles,
                borderColor: state.isFocused ? '#cbe2ee' : 'rgb(203, 226, 238)',
                backgroundColor: "rgb(203, 226, 238)",
                color: 'rgb(203, 226, 238)', 
              }),
              option: (baseStyles, state) => ({
                ...baseStyles,
                borderColor: state.isFocused ? 'black' : 'red',
                backgroundColor: "black",
                color: "red", 
              }),
            }}
          id="status"
          defaultValue={{label: userToEdit.status, value: userToEdit.status }}
          Value={selectedOption_status}
          onChange={setSelectedOption_status}
          options={options_status}
        />

       </FormRow>
      <FormRow label="rol" error={errors?.rol?.message}>
    
      
          <Select  styles={{
              control: (baseStyles, state) => ({
                ...baseStyles,
                borderColor: state.isFocused ? '#cbe2ee' : 'rgb(203, 226, 238)',
                backgroundColor: "rgb(203, 226, 238)",
                color: 'rgb(203, 226, 238)', 
              }),
              option: (baseStyles, state) => ({
                ...baseStyles,
                borderColor: state.isFocused ? 'black' : 'red',
                backgroundColor: "black",
                color: "red", 
              }),
            }}
          id="rol"
          defaultValue={{label: userToEdit.rol, value: userToEdit.rol }}
          Value={selectedOption}
          onChange={setSelectedOption}
          options={options}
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
      </Stacked2>
    </Form>
  );
}



export default CreateUserForm;

