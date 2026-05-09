interface ButtonPropsObj {
  buttonText: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'dark'
  fullWidth?: boolean
  disabled?: boolean
}

const Button = ({
  buttonText,
  onClick,
  type = 'button',
  variant = 'primary',
  fullWidth = false,
  disabled = false,
}: ButtonPropsObj) => {
  const base =
    'inline-flex items-center justify-center font-sans text-sm font-medium tracking-wide cursor-pointer transition-all duration-200 rounded-lg px-5 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-gem text-white hover:bg-gem-dark',
    secondary: 'bg-gem-light text-gem hover:bg-gem hover:text-white border border-gem/20',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200',
    ghost: 'bg-transparent text-ink-light hover:text-ink hover:bg-canvas border border-divider',
    dark: 'bg-ink text-white hover:bg-gem',
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {buttonText}
    </button>
  )
}

export default Button
