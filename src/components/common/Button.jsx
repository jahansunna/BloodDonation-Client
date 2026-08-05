const variants = {
  primary: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-300",
  secondary: "bg-slate-100 text-slate-700 hover:bg-slate-200 focus:ring-slate-300",
  danger: "bg-rose-100 text-rose-700 hover:bg-rose-200 focus:ring-rose-300",
};

export default function Button({ children, variant = "primary", className = "", type = "button", ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}