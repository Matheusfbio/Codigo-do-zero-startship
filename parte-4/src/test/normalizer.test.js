import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { normalizeEmail, normalizeProduct, normalizeValue } from "../modules/normalizer.js";

describe("normalizeEmail", () => {
  it("converte para minúsculas", () => {
    assert.equal(normalizeEmail("Matheusfabiors@gmail.com"), "matheusfabiors@gmail.com");
  });

  it("mantém e-mail já em minúsculas", () => {
    assert.equal(normalizeEmail("user@example.com"), "user@example.com");
  });
});

describe("normalizeProduct", () => {
  it("remove acentos", () => {
    assert.equal(normalizeProduct("CURSO AVANÇADO"), "curso avancado");
  });

  it("remove espaços nas bordas e converte para minúsculas", () => {
    assert.equal(normalizeProduct(" curso avançado"), "curso avancado");
  });

  it("normaliza string sem acento", () => {
    assert.equal(normalizeProduct("  Produto  "), "produto");
  });
});

describe("normalizeValue", () => {
  it("converte R$ 499,00", () => {
    assert.equal(normalizeValue("R$ 499,00"), 499);
  });

  it("converte R$ 1.497,00", () => {
    assert.equal(normalizeValue("R$ 1.497,00"), 1497);
  });

  it("converte sem prefixo R$", () => {
    assert.equal(normalizeValue("144,39"), 144.39);
  });

  it("converte R$ 0,00", () => {
    assert.equal(normalizeValue("R$ 0,00"), 0);
  });

  it("retorna null para string vazia", () => {
    assert.equal(normalizeValue(""), null);
  });

  it("retorna null para valor inválido", () => {
    assert.equal(normalizeValue("valor inválido"), null);
  });

  it("converte com espaços nas bordas", () => {
    assert.equal(normalizeValue("  R$ 232,33  "), 232.33);
  });
});
