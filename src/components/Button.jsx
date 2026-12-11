
function Button({
  children,
  href,
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = {
    primary:
      "bg-[#F47732] text-[#211936] hover:bg-[#FF9A45]",
    secondary:
      "bg-[#D5F36B] text-[#211936] hover:bg-[#E5FF8A]",
    outline:
      "border-2 border-[#FFF2D9] text-[#FFF2D9] hover:bg-[#FFF2D9] hover:text-[#211936]",
  };

  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-6 py-3 font-bold transition-all duration-300 hover:-translate-y-1";

  const combinedStyles =
    `${baseStyles} ${styles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedStyles} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {children}
    </button>
  );
}

export default Button;
