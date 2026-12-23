import { useState } from "react";
import { Input } from "../Input/Input";
import { Button } from "../Button/Button";
import "./Form.css";

export function Form({ fields, onSubmit, submitText = "Отправить" }) {
  const [values, setValues] = useState(() => {
    const o = {};
    fields.forEach((f) => (o[f.name] = ""));
    return o;
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    fields.forEach((f) => {
      if (f.required && !values[f.name].trim()) e[f.name] = "Обязательно";
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (validate()) onSubmit(values);
  }

  return (
    <form className="ui-form" onSubmit={handleSubmit}>
      {fields.map((f) => (
        <Input
          key={f.name}
          label={f.label}
          type={f.type || "text"}
          value={values[f.name]}
          onChange={(v) => setValues({ ...values, [f.name]: v })}
          placeholder={f.placeholder}
          error={errors[f.name]}
        />
      ))}
      <Button type="submit">{submitText}</Button>
    </form>
  );
}