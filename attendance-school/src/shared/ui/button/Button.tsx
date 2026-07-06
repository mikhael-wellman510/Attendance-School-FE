interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export function Button({ loading, children, ...props }: Props) {
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className="w-full rounded-lg bg-blue-600 py-3 text-white disabled:opacity-50"
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
