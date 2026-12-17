"use client";

import { useState, type FormEvent } from "react";

import { whatsappLink } from "@/shared/config/site";

import { invalidFields, isFieldValid, leadMessage, type Lead, type LeadField } from "./model";

function readLead(form: HTMLFormElement): Lead {
  const data = new FormData(form);
  const text = (key: keyof Lead) => String(data.get(key) ?? "");
  return { name: text("name"), phone: text("phone"), need: text("need") };
}

/** Confere os campos e abre o WhatsApp com a mensagem montada. Nada é guardado nem enviado a outro lugar. */
export function useLeadForm() {
  const [errors, setErrors] = useState<LeadField[]>([]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const lead = readLead(form);
    const invalid = invalidFields(lead);
    setErrors(invalid);
    if (invalid.length) {
      form.querySelector<HTMLElement>(`[name="${invalid[0]}"]`)?.focus();
      return;
    }
    window.location.assign(whatsappLink(leadMessage(lead)));
  }

  /** O erro some assim que o campo é corrigido. */
  function onFieldInput(field: LeadField, value: string) {
    if (errors.includes(field) && isFieldValid(field, value)) setErrors(errors.filter((item) => item !== field));
  }

  return { errors, onSubmit, onFieldInput };
}
