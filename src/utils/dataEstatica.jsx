
import {
  AiOutlineHome,
  AiOutlineSetting,
} from "react-icons/ai";
import {
  HiClipboardDocument,
  HiOutlineUsers, HiPuzzlePiece
} from "react-icons/hi2";

import { MdOutlineAnalytics } from "react-icons/md";
import {TbPig} from "react-icons/tb"



//data SIDEBAR

export const LinksArray = 
 [
  {
    label: "Inicio",
    icon: <AiOutlineHome />,
    to: "/dashboard",
    nivel: "privado",

  },
  {
    label: "Fact. Pendientes",
    icon: <MdOutlineAnalytics />,
    to: "/bills",
    nivel: "privado",
  },
  {
    label: "Fact. Procesadas",
    icon: <HiClipboardDocument />,
    to: "/facturas",
    nivel: "privado",
  },
  {
    label: "Clientes",
    icon: <MdOutlineAnalytics />,
    to: "/clientes",
    nivel: "admin",
  }, 
  {
    label: "Usuarios",
    icon: <HiOutlineUsers />,
    to: "/users",
    nivel: "admin",
  },
  {
    label: "Categorias",
    icon: <HiPuzzlePiece />,
    to: "/categories",
    nivel: "admin",
  },
] ;

export const LinksArray2 = 
 [
  {
    label: "Inicio",
    icon: <AiOutlineHome />,
    to: "/dashboard",

  },
  {
    label: "Fact. Pendientes",
    icon: <MdOutlineAnalytics />,
    to: "/bills",

  },
  {
    label: "Fact. Procesadas",
    icon: <HiClipboardDocument />,
    to: "/facturas",

  },
] ;


export const SecondarylinksArray = [
  {
    label: "Configuración",
    icon: <AiOutlineSetting />,
    to: "/configurar",
  },
  {
    label: "Acerca de",
    icon: <TbPig />,
    to: "/acercade",
  },
];
//temas
export const TemasData = [
  {
    icono: "🌞",
    descripcion: "light",
   
  },
  {
    icono: "🌚",
    descripcion: "dark",
    
  },
];
