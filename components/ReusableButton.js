export default function ReusableButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  onClick,
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-body font-semibold rounded-lg transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-accent hover:bg-accent-hover text-white',
    secondary: 'bg-surface-2 hover:bg-surface text-text-primary border border-white/10 hover:border-white/20',
    ghost: 'bg-transparent hover:bg-white/5 text-text-secondary hover:text-text-primary',
    danger: 'bg-red-900/40 hover:bg-red-800/60 text-red-400 border border-red-800/40',
  };

  const sizes = {
    sm: 'text-sm px-4 py-2',
    md: 'text-base px-6 py-3',
    lg: 'text-lg px-8 py-4',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}
