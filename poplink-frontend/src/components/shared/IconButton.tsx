import type { FC } from 'react'
import 'remixicon/fonts/remixicon.css'

const IconButtonModel = {
    primary: "bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white rounded font-medium h-9 w-9 flex justify-center items-center",
    secondary: "bg-indigo-50 text-indigo-500 hover:bg-indigo-500 hover:text-white rounded font-medium h-9 w-9 flex justify-center items-center",
    danger: "bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white rounded font-medium h-9 w-9 flex justify-center items-center",
    warning: "bg-amber-50 text-amber-500 hover:bg-amber-500 hover:text-white rounded font-medium h-9 w-9 flex justify-center items-center",
    dark: "bg-zinc-50 text-zinc-500 hover:bg-zinc-500 hover:text-white rounded font-medium h-9 w-9 flex justify-center items-center",
    success: "bg-green-50 text-green-500 hover:bg-green-500 hover:text-white rounded font-medium h-9 w-9 flex justify-center items-center",
    info: "bg-cyan-50 text-cyan-500 hover:bg-cyan-500 hover:text-white rounded font-medium h-9 w-9 flex justify-center items-center"
}

interface IconButonInterface {
    type?: "primary" | "secondary" | "danger" | "warning" | "dark" | "success" | "info"
    onClick?: ()=>void
    icon: string
    key?: string | number
}

const IconButon: FC<IconButonInterface> = ({key=0, type="primary", onClick, icon})=>{
    return (
        <button key={key} className={IconButtonModel[type]} onClick={onClick}>
            <i className={`ri-${icon} text-base`}></i>
        </button>
    )
}

export default IconButon