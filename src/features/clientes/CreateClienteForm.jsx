
import { useForm } from "react-hook-form";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";

import styled from "styled-components";
import Select from 'react-select';
import FormRow from "../../ui/FormRow";

import { useCreateCliente } from "./useCreateCliente";
import { useEditCliente } from "./useEditCliente";
import { useUsuarios } from "../usuarios/useUsuarios";
import React, { useState } from 'react';

const Stacked = styled.div`
  width:35%;
  display: inline-block;
`;
const Stacked2 = styled.div`
  width:65%;
  display: inline-block;
  vertical-align: top;
`;

function CreateClienteForm({ clienteToEdit = {}, onCloseModal }) {
  const { isCreating, createCliente } = useCreateCliente();
  const { isEditing, editCliente } = useEditCliente();
  const { usuarios } = useUsuarios();


  const isWorking = isCreating || isEditing;

  const { id: editId, ...editValues } = clienteToEdit;
 
  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });

  const imageUrl = editValues.image;
  const { errors } = formState;
  const [selectValue, setSelectValue] = useState("");

  const handleChange = selectValue => {
    setSelectValue(selectValue);
  };

  function onSubmit(data) {

    const name = data.name;
    const email = data.email;
    const ruc = data.ruc;
    const id_usuario = selectValue.value ;
    const phone = data.phone;

    if (isEditSession)
      editCliente(
        { newClienteData: { name, email, ruc, id_usuario, phone }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createCliente(
        { ...data },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
  }

  function onError(errors) {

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

      <FormRow label="Operador" error={errors?.name?.message}>
          <Select styles={{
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
              options={ usuarios.map(sup => ({ label: sup.name+" --->  "+ sup.rol, value: sup.id , rol: sup.rol}))}
              defaultValue={{ label: clienteToEdit.nameusuario, value: clienteToEdit.id_usuario }}
              onChange={handleChange}
          />  

      </FormRow> 
      <FormRow label="RUC" error={errors?.maxCapacity?.message}>
        <Input
          type="text"
          id="ruc"
          disabled={isWorking}
          {...register("ruc", {
            required: "Este campo es obligatorio",
            min: {
              value: 1,
              message: "El RUC debe ser por lo mayor a 1",
            },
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



export default CreateClienteForm;
