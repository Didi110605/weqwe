export default function DateInput({
  value,
  onChange,
  className = '',
  id,
  placeholder = 'ДД.ММ.ГГГГ',
  required,
}) {
  const handleInput = (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 8);
    if (v.length > 4) v = `${v.slice(0, 2)}.${v.slice(2, 4)}.${v.slice(4)}`;
    else if (v.length > 2) v = `${v.slice(0, 2)}.${v.slice(2)}`;
    onChange(v);
  };

  return (
    <input
      type="text"
      id={id}
      className={className}
      value={value}
      onChange={handleInput}
      placeholder={placeholder}
      required={required}
      inputMode="numeric"
    />
  );
}
