export default function Button({
  label,
  children,
  type = 'button',
  onClick,
  disabled = false,
  fullWidth = false,
  className = '',
  ...rest
}) {
  const content = label ?? children;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-300 disabled:shadow-none sm:text-base ${
        fullWidth ? 'w-full' : ''
      } ${className}`.trim()}
      {...rest}
    >
      {content}
    </button>
  );
}
