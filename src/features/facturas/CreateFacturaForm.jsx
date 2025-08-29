import { useForm } from "react-hook-form";
import styled from "styled-components";
import ReactPanZoom from 'react-image-pan-zoom-rotate';
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import Textarea from "../../ui/Textarea";
import FormRow from "../../ui/FormRow";
import { useCreateFactura } from "./useCreateFactura";
import { useEditFactura } from "./useEditFactura";
import { useUser } from "../authentication/useUser";
import { format } from "date-fns";
import React, { useState } from 'react';
import Select from 'react-select';
import { useCategories } from "./useCategories";

const Stacked = styled.div`
  width:55%;
  display: inline-block;
`;
const Stacked2 = styled.div`
  width:44%;
  display: inline-block;
  vertical-align: top;
`;

const opciones = [
  { value: 'Procesado', label: 'Procesado' },
  { value: 'Rechazado', label: 'Rechazado' },
];


function CreateFacturaForm({ facturaToEdit = {}, onCloseModal }) {
  const { isCreating, createFactura } = useCreateFactura();
  const { isEditing, editFactura } = useEditFactura();
  const { categories } = useCategories();
  const { user } = useUser();
  
  const isWorking = isCreating || isEditing;
  
  const { id: editId, ...editValues } = facturaToEdit;

  const [selectValue, setSelectValue] = useState("");
  const isEditSession = Boolean(editId);
  
  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });
  const [selectedOption, setSelectedOption] = useState(""); 
  
  const handleChange = selectValue => {
    setSelectValue(selectValue);
  };
  const imageUrl = editValues.image_url;
 
  const { errors } = formState;

  function onSubmit(data) {
    const importe = data.importe;
    const category_id = selectValue.value;
    const operator_id = user.id;
  
    const comment = data.comment;

    let fecha= data.date_bill;

    const year_ =fecha.substr(0, 4 );
    const month_ = fecha.substr(5, 2 );
    const day_ = fecha.substr(8, 2 );

    const date_factura = data.date_bill;
    const status = selectedOption.value;
    
    const type = selectValue.type;

    if (isEditSession)
      editFactura(

        { newFacturaData: { category_id:category_id, operator_id:operator_id, comment:comment, day: day_, month: month_, year: year_, date_bill: date_factura, status: status, importe: importe, type: type }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.(); 
          },
        }
      );
    else
      createFactura(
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
    // console.log(errors);
  }


  return (

    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
   <Stacked>
   <div
        style={{
        width: 500,
        height: 500,
        position: "relative",
        overflow: "hidden"
      }}
      >
      <ReactPanZoom
        alt="cool image"
        image={imageUrl || "main_icon.png"}
      />
            </div>
   </Stacked>
        
 
   <Stacked2>

      <FormRow label="RUC" error={errors?.email?.message}>  
        <Input
          type="text"
          id="ruc"
          disabled
          {...register("ruc", {
            required: "Este campo es obligatorio",
          })}
        />
      </FormRow>  

      <FormRow label="Contribuyente" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          disabled
          {...register("name", {
            required: "Este campo es obligatorio",
          })}
        />
      </FormRow>
      <FormRow label="Estado" error={errors?.estado?.message}>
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
          defaultValue={{ label: editValues.status, value: editValues.status }}
          Value={selectedOption}
          onChange={setSelectedOption}
          options={opciones}
        />

      </FormRow>
      <FormRow label="Categoria" error={errors?.name?.message}>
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
             
              options={ categories.map(sup => ({ label: sup.name +"    ---->   "+ sup.type, value: sup.id, type: sup.type }))}
              defaultValue={{ label: editValues.nombre_categoria, value: editValues.category_id }}
              onChange={handleChange}
          />  

      </FormRow> 
      <FormRow label="fecha" error={errors?.date_bill?.message}>
        <Input
          type="date"
          id="date_bill"
          defaultValue={format(new Date(editValues.date_bill), "dd-MM-yyyy")}
          disabled={isWorking}
          {...register("date_bill", {
            required: "Este campo es obligatorio",
           })}
          
        />
      </FormRow>
      
     
      <FormRow label="Importe" error={errors?.importe?.message}>
        <Input
          type="number"
          id="importe"
          disabled={isWorking}
          {...register("importe", {
            required: "This field is required",
          })}
        />
      </FormRow>
      <FormRow
        label="Comentario "
        disabled={isCreating}
        error={errors?.comment?.message}
      >
        <Textarea
          type="number"
          id="comment"
          defaultValue=""
          disabled={isCreating}
          {...register("comment", {
            //required: "This field is required",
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



export default CreateFacturaForm;


