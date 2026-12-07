
import cosReducer from "./cosReducer";

describe("Reducerul coșului", () => {
  test("adaugă în coșul gol un produs cu cantitatea 1", () => {
    const cos = [];

    const rezultat = cosReducer(cos, { type: "adauga", id: 3 });

    expect(rezultat).toEqual([{ id: 3, cantitate: 1 }]);
  });

  test("crește cantitatea unui produs existent", () => {
    const cos = [{ id: 3, cantitate: 1 }];

    const rezultat = cosReducer(cos, { type: "adauga", id: 3 });

    expect(rezultat).toEqual([{ id: 3, cantitate: 2 }]);
  });

  test("scade cantitatea unui produs", () => {
    const cos = [{ id: 3, cantitate: 3 }];

    const rezultat = cosReducer(cos, { type: "scade", id: 3 });

    expect(rezultat).toEqual([{ id: 3, cantitate: 2 }]);
  });

  test("elimină produsul când cantitatea scade de la 1", () => {
    const cos = [{ id: 3, cantitate: 1 }];

    const rezultat = cosReducer(cos, { type: "scade", id: 3 });

    expect(rezultat).toEqual([]);
  });

  test("elimină un produs din coș", () => {
    const cos = [
      { id: 1, cantitate: 2 },
      { id: 3, cantitate: 1 }
    ];

    const rezultat = cosReducer(cos, { type: "elimina", id: 1 });

    expect(rezultat).toEqual([{ id: 3, cantitate: 1 }]);
  });

  test("golește coșul", () => {
    const cos = [{ id: 3, cantitate: 2 }];

    const rezultat = cosReducer(cos, { type: "goleste" });

    expect(rezultat).toEqual([]);
  });

  test("nu modifică array-ul original", () => {
    const cos = [{ id: 3, cantitate: 1 }];

    const rezultat = cosReducer(cos, { type: "adauga", id: 3 });

    expect(cos).toEqual([{ id: 3, cantitate: 1 }]);
    expect(rezultat).not.toBe(cos);
  });

  test("aruncă eroare pentru o acțiune necunoscută", () => {
    expect(() => {
      cosReducer([], { type: "necunoscuta" });
    }).toThrow("Acțiune necunoscută");
  });
});
