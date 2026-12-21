import clsx from "clsx";

type TextInputProps = {
  id: string;
  type?: string;
  required?: boolean;
  placeholder: string;
  classname?: string;
  value?: string;
  readOnly?: boolean;
  autoComplete?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export const TextInput = ({
  id,
  type = "text",
  required = false,
  placeholder,
  classname,
  value,
  readOnly = false,
  autoComplete,
  onChange,
}: TextInputProps) => (
  <div className="flex w-full flex-col gap-2">
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      required={required}
      size={20}
      value={value}
      readOnly={readOnly}
      autoComplete={autoComplete}
      className={clsx(
        "rounded-lg border-0 bg-[#f3f3f4] px-4 py-2 text-lg text-[#0d0c22] shadow-2xl placeholder:text-[#9e9ea7] focus:outline-none focus:ring-2 focus:ring-[#66a6d1] lg:px-8 lg:py-4 lg:text-xl",
        classname,
      )}
      onChange={onChange}
    />
  </div>
);