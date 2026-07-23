import { toast } from "react-toastify";

export function ToastAlerta(mensagem: string, tipo: string){
    switch(tipo){
        case "sucesso": 
            toast.success(mensagem, {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: false,
                theme: "dark",
                progress: undefined,
            });
            break;
        case "erro": 
            toast.success(mensagem, {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: false,
                theme: "dark",
                progress: undefined,
            });
            break;  
        case "info": 
        default:
            toast.success(mensagem, {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: false,
                theme: "dark",
                progress: undefined,
            });
            break;      
    }
}