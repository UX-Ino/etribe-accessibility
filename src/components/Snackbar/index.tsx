

export type SnackbarProps = { message: string; open: boolean };

export default function Snackbar({ message, open }: SnackbarProps) {
  if (!open) return null;
  return (
    <div className="component-snackbar" role="status" aria-live="polite">
      <div className="snackbar-container">
        <div className="snackbar-content">
          <p className="snackbar-txt">{message}</p>
        </div>
      </div>
    </div>
  );
}
