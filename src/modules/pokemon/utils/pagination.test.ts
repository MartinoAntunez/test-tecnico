import { describe, expect, it } from "vitest";
import {
  clampPage,
  getPageCount,
  getPaginationItems,
  paginate,
} from "./pagination";

describe("getPageCount", () => {
  it("devuelve al menos una página aunque no haya resultados", () => {
    expect(getPageCount(0, 10)).toBe(1);
  });

  it("calcula la cantidad de páginas redondeando hacia arriba", () => {
    expect(getPageCount(25, 10)).toBe(3);
    expect(getPageCount(1025, 10)).toBe(103);
  });

  it("no agrega una página extra cuando el total es múltiplo del tamaño", () => {
    expect(getPageCount(10, 10)).toBe(1);
    expect(getPageCount(100, 10)).toBe(10);
  });

  it("rechaza un tamaño de página inválido", () => {
    expect(() => getPageCount(10, 0)).toThrow();
    expect(() => getPageCount(10, -5)).toThrow();
  });
});

describe("clampPage", () => {
  it("deja pasar una página válida", () => {
    expect(clampPage(3, 103)).toBe(3);
  });

  it("corrige páginas fuera de rango", () => {
    expect(clampPage(0, 103)).toBe(1);
    expect(clampPage(-4, 103)).toBe(1);
    expect(clampPage(999, 103)).toBe(103);
  });

  it("usa la página 1 cuando el valor no es un número finito", () => {
    expect(clampPage(Number.NaN, 103)).toBe(1);
    expect(clampPage(Number.POSITIVE_INFINITY, 103)).toBe(1);
    expect(clampPage(Number.NEGATIVE_INFINITY, 103)).toBe(1);
  });

  it("trunca decimales", () => {
    expect(clampPage(2.9, 103)).toBe(2);
  });
});

describe("paginate", () => {
  const items = Array.from({ length: 25 }, (_, index) => index + 1);

  it("devuelve como máximo el tamaño de página pedido", () => {
    expect(paginate(items, 1, 10)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("devuelve el resto en la última página", () => {
    expect(paginate(items, 3, 10)).toEqual([21, 22, 23, 24, 25]);
  });

  it("devuelve una lista vacía si la página no tiene elementos", () => {
    expect(paginate(items, 4, 10)).toEqual([]);
  });
});

describe("getPaginationItems", () => {
  it("muestra todas las páginas cuando son pocas", () => {
    expect(getPaginationItems(3, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it("devuelve una lista vacía si no hay páginas", () => {
    expect(getPaginationItems(1, 0)).toEqual([]);
  });

  it("incluye extremos, página actual y vecinas con puntos suspensivos", () => {
    expect(getPaginationItems(50, 103)).toEqual([
      1,
      "start-ellipsis",
      49,
      50,
      51,
      "end-ellipsis",
      103,
    ]);
  });

  it("completa el inicio cuando la página actual está cerca de la primera", () => {
    expect(getPaginationItems(1, 103)).toEqual([
      1,
      2,
      3,
      4,
      "end-ellipsis",
      103,
    ]);
    expect(getPaginationItems(2, 103)).toEqual([
      1,
      2,
      3,
      4,
      "end-ellipsis",
      103,
    ]);
  });

  it("completa el final cuando la página actual está cerca de la última", () => {
    expect(getPaginationItems(103, 103)).toEqual([
      1,
      "start-ellipsis",
      100,
      101,
      102,
      103,
    ]);
  });

  it("ajusta páginas fuera de rango antes de calcular los números", () => {
    expect(getPaginationItems(999, 103)).toEqual(getPaginationItems(103, 103));
    expect(getPaginationItems(0, 103)).toEqual(getPaginationItems(1, 103));
  });
});
