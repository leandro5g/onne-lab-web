"use client";

import { contact } from "@/features/home/config/content";

import type { LeadField } from "../model";
import { useLeadForm } from "../use-lead-form";

const { form } = contact;

/** Formulário curto para quem não sabe o que escrever: monta a mensagem e abre o WhatsApp. */
export function LeadForm() {
  const { errors, onSubmit, onFieldInput } = useLeadForm();

  const field = (name: LeadField) => {
    const invalid = errors.includes(name);
    return {
      id: `lead-${name}`,
      name,
      required: true,
      "aria-invalid": invalid,
      "aria-describedby": invalid ? `lead-${name}-error` : undefined,
      onInput: (event: React.InputEvent<HTMLInputElement>) => onFieldInput(name, event.currentTarget.value),
    };
  };
  const error = (name: LeadField) =>
    errors.includes(name) && <small id={`lead-${name}-error`} className="field-error">{form[name].error}</small>;

  return (
    <form noValidate onSubmit={onSubmit} data-reveal={2} aria-labelledby="lead-title" className="lead-form">
      <h3 id="lead-title">{form.title}</h3>
      <div className="field">
        <label htmlFor="lead-name">{form.name.label}</label>
        <input autoComplete="name" {...field("name")} />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="lead-phone">{form.phone.label}</label>
        <input type="tel" inputMode="tel" autoComplete="tel-national" {...field("phone")} />
        {error("phone")}
      </div>
      <div className="field">
        <label htmlFor="lead-need">{form.need.label}</label>
        <select id="lead-need" name="need" defaultValue="">
          <option value="">{form.need.placeholder}</option>
          {form.need.options.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <button type="submit">{form.submit}</button>
      <p className="text-sm text-balance text-muted-foreground">{form.hint}</p>
    </form>
  );
}
