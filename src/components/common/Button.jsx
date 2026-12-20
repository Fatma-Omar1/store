function Button({
  children,
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <button
      disabled={disabled}
      className={`
        rounded-xl
        py-3
        font-semibold
        transition
        ${
          disabled
            ? "cursor-not-allowed bg-gray-400 text-white"
            : "bg-[var(--main-color)] text-white hover:opacity-90"
        }
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;