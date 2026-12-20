import clsx from "clsx";

type TextInputType = {
    id: string;
    type?: string;
    required?: boolean;
    placeholder: string;
    classname?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;

}
export const TextInput = ({id, type, required, placeholder, classname, onChange} : TextInputType) => {
    return(
        <div className="flex flex-col gap-2 w-full">
            <input type={type == null ? "text" : type} id={id} placeholder={placeholder} required={required == null ? false : required} size={20} className={clsx("bg-[#f3f3f4] text-[#0d0c22] placeholder:text-[#9e9ea7] py-2 lg:py-4 px-4 lg:px-8 border-0 shadow-2xl rounded-lg text-lg lg:text-xl focus:outline-none focus:ring-2 focus:ring-[#66a6d1]" , classname == null ? "" : ` ${classname}`) } onChange={onChange} />
        </div>
    )
}