"use client";
import React, { useId } from "react";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";

export default function FormFieldInput({
  id,
  label,
  errors,
  icon,
  required,
  ...props
}) {
  const generatedId = useId();
  const idToUse = id || props.name || generatedId;
  return (
    <Field>
      <FieldLabel htmlFor={idToUse}>
        {label}
        {required && <span className="text-red-500 -ml-1">*</span>}
      </FieldLabel>
      <Input id={idToUse} icon={icon} {...props} />
      <FieldError errors={errors} />
    </Field>
  );
}
