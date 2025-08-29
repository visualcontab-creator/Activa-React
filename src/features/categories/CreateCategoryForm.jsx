import { useState } from "react";
import { useForm } from "react-hook-form";
import { CirclePicker } from "react-color";
import Emojipicker from "emoji-picker-react";

import { v } from "../../ui/variables";
import styled from "styled-components";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FormRow from "../../ui/FormRow";
import Select from "react-select";

import { useCreateCategory } from "./useCreateCategory";
import { useEditCategory } from "./useEditCategory";

const options = [
  { value: "ingresos", label: "Ingresos" },
  { value: "egresos", label: "Egresos" },
];

function CreateCategoryForm({ categoryToEdit = {}, onCloseModal }) {
  const { isCreating, createCategory } = useCreateCategory();
  const { isEditing, editCategory } = useEditCategory();

  const { id: editId, ...editValues } = categoryToEdit;
  const isEditSession = Boolean(editId);

  const isWorking = isCreating || isEditing;

  const [showPicker, setShowPicker] = useState(false);
  const [emojiselect, setEmojiselect] = useState(categoryToEdit.icon);
  const [currentColor, setColor] = useState(categoryToEdit.color);
  const [selectedOption, setSelectedOption] = useState("");

  // const tipo=categoryToEdit.type;

  function onEmojiClick(emojiObject) {
    setEmojiselect(() => emojiObject.emoji);
    setShowPicker(false);
  }
  function elegirColor(color) {
    setColor(color.hex);
  }

  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });
  const { errors } = formState;

  function onSubmit(data) {
    let type = selectedOption.value;
    let name = data.name;
    if (isEditSession)
      editCategory(
        {
          newCategoryData: {
            color: currentColor,
            icon: emojiselect,
            type: type,
            name: name,
          },
          id: editId,
        },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createCategory(
        { color: currentColor, icon: emojiselect, type: type, name: name },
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
      <FormRow label="Nombre Categoria" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          disabled={isWorking}
          {...register("name", {
            required: "This field is required",
          })}
        />
      </FormRow>
      <FormRow label="tipo" error={errors?.name?.message}>
        <Select
          styles={{
            control: (baseStyles, state) => ({
              ...baseStyles,
              borderColor: state.isFocused ? "#cbe2ee" : "rgb(203, 226, 238)",
              backgroundColor: "rgb(203, 226, 238)",
              color: "rgb(203, 226, 238)",
            }),
            option: (baseStyles, state) => ({
              ...baseStyles,
              borderColor: state.isFocused ? "black" : "red",
              backgroundColor: "black",
              color: "red",
            }),
          }}
          id="type"
          defaultValue={{
            label: categoryToEdit.type,
            value: categoryToEdit.type,
          }}
          Value={selectedOption}
          onChange={setSelectedOption}
          options={options}
        />
      </FormRow>
      <FormRow className="color">
        <ContentTitle>
          {<v.paletacolores />}
          <span>Color</span>
        </ContentTitle>
        <div className="colorPickerContent">
          <CirclePicker onChange={elegirColor} color={currentColor} />
        </div>
      </FormRow>

      <FormRow>
        <ContentTitle>
          <input
            readOnly={true}
            value={emojiselect}
            type="text"
            id="icono"
            onClick={() => setShowPicker(!showPicker)}
          ></input>
          <span>icono</span>
        </ContentTitle>
        {showPicker && (
          <ContainerEmojiPicker>
            <Emojipicker onEmojiClick={onEmojiClick} />
          </ContainerEmojiPicker>
        )}
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button
          variation="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
        >
          Cancelar
        </Button>
        <Button disabled={isWorking}>
          {isEditSession ? "Editar" : "Grabar"}
        </Button>
      </FormRow>
    </Form>
  );
}

const ContentTitle = styled.div`
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 20px;
  svg {
    font-size: 25px;
  }
  input {
    border: none;
    outline: none;
    background: transparent;
    padding: 2px;
    width: 40px;
    font-size: 28px;
  }
`;
const ContainerEmojiPicker = styled.div`
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
`;

export default CreateCategoryForm;
