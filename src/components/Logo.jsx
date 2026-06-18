const variants = {
  dark: "brightness-0",
  navy: "logo-navy",
  light: "",
};

export default function Logo({
  variant = "dark",
  className = "",
  size = "default",
  protect = false,
}) {
  const sizes = {
    default: "h-8 w-auto sm:h-9",
    sm: "h-7 w-auto",
    lg: "h-9 w-auto sm:h-10",
    hero: "w-[140px] h-auto sm:w-[160px]",
    custom: "",
  };

  return (
    <img
      src="/White_logo.webp"
      alt="Loup"
      draggable={false}
      onContextMenu={protect ? (e) => e.preventDefault() : undefined}
      onDragStart={protect ? (e) => e.preventDefault() : undefined}
      className={`block object-contain ${sizes[size] ?? ""} ${variants[variant]} ${protect ? "hero-protected-media" : ""} ${className}`}
    />
  );
}
