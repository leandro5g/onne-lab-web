/** Regras puras da tela inicial: validação do formulário e mensagem que chega ao WhatsApp. */
export interface Lead {
  name: string;
  phone: string;
  need: string;
}

export type LeadField = "name" | "phone";

const onlyDigits = (value: string) => value.replace(/\D/g, "");

const validators: Record<LeadField, (value: string) => boolean> = {
  name: (value) => value.trim().length > 1,
  // DDD e número, com ou sem o 55 na frente
  phone: (value) => /^(55)?[1-9]\d{9,10}$/.test(onlyDigits(value)),
};

export const isFieldValid = (field: LeadField, value: string) => validators[field](value);

/** Campos com erro, na ordem em que aparecem no formulário. */
export function invalidFields(lead: Lead): LeadField[] {
  return (["name", "phone"] as const).filter((field) => !isFieldValid(field, lead[field]));
}

export function leadMessage({ name, phone, need }: Lead): string {
  return [
    `Olá! Vim pelo site da ONNE LAB. Meu nome é ${name.trim()} e quero receber um contato.`,
    need && `Preciso de: ${need}.`,
    `Meu WhatsApp: ${phone.trim()}.`,
  ]
    .filter(Boolean)
    .join("\n");
}
