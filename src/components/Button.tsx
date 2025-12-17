interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = ''
}: ButtonProps) {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-300 transform hover:scale-105';

  const variantStyles = {
    primary: 'bg-[#DDA01D] text-[#071321] hover:bg-[#DDA01D]/90 shadow-lg hover:shadow-xl',
    secondary: 'bg-[#071321] text-white hover:bg-[#071321]/90 shadow-lg hover:shadow-xl',
    outline: 'border-2 border-[#DDA01D] text-[#DDA01D] hover:bg-[#DDA01D] hover:text-[#071321]',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </button>
  );
}
