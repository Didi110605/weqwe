export default function FieldHint({ message }) {
  if (!message) return null;
  return <div className="field-hint">{message}</div>;
}
