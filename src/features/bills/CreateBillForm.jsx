import { useForm } from "react-hook-form";
import styled from "styled-components";
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import FormRow from "../../ui/FormRow";
import { useCreateBill } from "./useCreateBill";
import { useEditBill } from "./useEditBill";
import { useUser } from "../authentication/useUser";

import React, { useState } from 'react';
import Select from 'react-select';
import { useCategoriesCb } from "./useCategories";
import { useClientesCb } from "../clientes/useClientesCb";
import ReactPanZoom from 'react-image-pan-zoom-rotate';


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


function CreateBillForm({ billToEdit = {}, onCloseModal }) {
  const { isCreating, createBill } = useCreateBill();
  const { isEditing, editBill } = useEditBill();

  const { clientes } = useClientesCb();
  const {  categories } = useCategoriesCb();
  const { user } = useUser();

 
  const [selectedOption, setSelectedOption] = useState(""); 
  const isWorking = isCreating || isEditing;
  const { id: editId, ...editValues } = billToEdit;


  const [selectedCliente, setSelectedCliente] = useState("");

  const [selectValue, setSelectValue] = useState("editValues.category_id");

  const handleChange = selectValue => {
    setSelectValue(selectValue);
  };
  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });


  const imageUrl = editValues.image_url;
  
  const handleSelectChange = selectedCliente => {
    setSelectedCliente(selectedCliente);
  }

  const { errors } = formState;

  function onSubmit(data) {
    const id_cliente = selectedCliente.value;

    const name =  selectedCliente.name;
    
    const category_id = selectValue.value;
    const operator_id = user.id;

    const comment = data.comment;

    let fecha= data.date_bill;
   
    const year_ =fecha.substr(0, 4 );
    const month_ = fecha.substr(5, 2 );
    const day_ = fecha.substr(8, 2 );
    

    const date_factura = data.date_bill;

    const status = selectedOption.value;
    const importe_ = data.importe;
    const type = selectValue.type;
    const image_url = typeof data.image_url === "string" ? data.image_url : data.image_url[0];
    if (isEditSession)
      editBill(
        { newBillData: { category_id:category_id, 
                         operator_id:operator_id, 
                         comment: comment, 
                         day: day_, 
                         month: month_, 
                         year: year_, 
                         date_bill: date_factura, 
                         status: status, 
                         importe: importe_, 
                         type: type }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.(); 
          },
        }
      );
    else
      createBill(
        { user_id:id_cliente, 
          category_id:category_id, 
          operator_id:operator_id, 
          comment: comment, 
          day: day_, 
          month: month_, 
          year: year_, 
          date_bill: date_factura, 
          status: status, 
          importe: importe_, 
          type: type,
          name: name,  
          image_url: image_url },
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

   <Stacked >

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
      { !isEditSession ?  
      (<FormRow label="Imagen Factura">
            <FileInput
            id="image_url"
            accept="image/*"
            {...register("image_url", {
            required: isEditSession ? false : "This field is required",
            })}
          />
        </FormRow>):(
          <div>

          </div>
        )}
    </Stacked>



    
      <Stacked2>
        { isEditSession ?  
        (<FormRow label="Contribuyente:" error={errors?.name?.message}>   
          <Input
            type="text"
            id="name"
            disabled
            {...register("name", {
              required: "Este campo es obligatorio",
            })}            
        />
       </FormRow>
       
      ) : (
          <FormRow label="Cliente:"> 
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
                id="cliente"
                Value={selectedOption}
                  options={ clientes.map(clie => ({ label: clie.name + "  " + clie.ruc, value: clie.id, name: clie.name, ruc: clie.ruc}))}
                  onChange= { handleSelectChange }
              />  
          </FormRow>  ) 
          }
          <FormRow label="Estado:" error={errors?.estado?.message}>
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
              defaultValue="Procesado"
              Value={selectedOption}
              onChange={setSelectedOption}
              options={opciones}
            />

          </FormRow>
          <FormRow label="Categoria:" error={errors?.categories?.message}>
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
                  options={ categories.map(sup => ({ label: sup.name +"  ---->   "+ sup.type, value: sup.id, type: sup.type }))}
                  onChange={handleChange}
              />  

          </FormRow> 
          <FormRow label="fecha:" error={errors?.date_bill?.message}>
            <Input
              type="date"
              id="date_bill"
              
              disabled={isWorking}
              {...register("date_bill", {
                
              })}
            />
          </FormRow>
          
        
          <FormRow label="Importe:" error={errors?.Importe?.message}>
            <Input
              type="number"
              id="importe"
              disabled={isCreating}
              {...register("importe", {
                min: {
                  value: 1,
                  message: "El importe no puede ser menor a 1",
                },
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



export default CreateBillForm;

