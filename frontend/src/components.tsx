export const BasicFormInput = ({children, ...props}: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input className="
        border
        border-gray-500
        p-2
        rounded
        w-full
    "
    {...props}>
    {children}
  </input>
);

export const BasicButton = ({children, ...props}: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button className="
      
    "
    {...props}>
    {children}
  </button>
);