import { describe, expect, it } from "vitest";

import { invalidFields, isFieldValid, leadMessage } from "./model";

describe("validação do formulário", () => {
  it.each(["11 91234-5678", "(16) 3322-1100", "+55 11 91234-5678", "11912345678"])("aceita o telefone %s", (phone) => {
    expect(isFieldValid("phone", phone)).toBe(true);
  });

  it.each(["", "91234-5678", "abc", "00000000000", "123456789012345"])("recusa o telefone %j", (phone) => {
    expect(isFieldValid("phone", phone)).toBe(false);
  });

  it("aponta os campos com erro na ordem da tela", () => {
    expect(invalidFields({ name: " ", phone: "", need: "" })).toEqual(["name", "phone"]);
    expect(invalidFields({ name: "Ana", phone: "11 91234-5678", need: "" })).toEqual([]);
  });
});

describe("mensagem do WhatsApp", () => {
  it("leva nome, necessidade e telefone", () => {
    expect(leadMessage({ name: " Ana ", phone: "11 91234-5678", need: "Aplicativo" })).toBe(
      "Olá! Vim pelo site da ONNE LAB. Meu nome é Ana e quero receber um contato.\nPreciso de: Aplicativo.\nMeu WhatsApp: 11 91234-5678.",
    );
  });

  it("omite a necessidade quando nada foi escolhido", () => {
    expect(leadMessage({ name: "Ana", phone: "11 91234-5678", need: "" })).not.toContain("Preciso de");
  });
});
