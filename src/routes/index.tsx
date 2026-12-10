import {createFileRoute, useNavigate} from '@tanstack/react-router';
import {useEffect} from 'react';
import {Dashboard} from '@/components/gestion/dashboard';
import {useSession} from '@/components/gestion/session';
export const Route=createFileRoute('/')({head:()=>({meta:[{title:'Dashboard | Gestión de Entregas e Inventario'},{name:'description',content:'Panel de control de entregas, clientes e inventario.'},{property:'og:title',content:'Gestión de Entregas e Inventario'},{property:'og:description',content:'Control de entregas e inventario.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:Index});
function Index(){const {user,ready}=useSession();const navigate=useNavigate();useEffect(()=>{if(ready&&user)navigate({to:'/dashboard',replace:true});},[user,ready,navigate]);return <Dashboard/>;}
