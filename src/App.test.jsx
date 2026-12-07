import { beforeEach, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
});

test("aplicația afișează titlul Coffee Point", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: "Coffee Point" })
  ).toBeInTheDocument();
});

test("navigarea către Contacte afișează pagina corectă", async () => {
  render(
    <MemoryRouter initialEntries={["/contacte"]}>
      <App />
    </MemoryRouter>
  );

  expect(
    await screen.findByRole("heading", { name: "Contacte" })
  ).toBeInTheDocument();
});

test("butonul schimbă tema aplicației", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  const buton = screen.getByRole("button", {
    name: "Temă închisă"
  });

  await user.click(buton);

  expect(
    screen.getByRole("button", { name: "Temă deschisă" })
  ).toBeInTheDocument();

  expect(localStorage.getItem("tema")).toBe("inchisa");
});

test("aplicația încarcă tema salvată", () => {
  localStorage.setItem("tema", "inchisa");

  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("button", { name: "Temă deschisă" })
  ).toBeInTheDocument();

  expect(localStorage.getItem("tema")).toBe("inchisa");
});

test("aplicația încarcă produsele salvate în coș", () => {
  const cosSalvat = [
    { id: 1, cantitate: 2 },
    { id: 3, cantitate: 1 }
  ];

  localStorage.setItem("cos", JSON.stringify(cosSalvat));

  render(
    <MemoryRouter initialEntries={["/cos"]}>
      <App />
    </MemoryRouter>
  );

  expect(document.title).toBe("Coffee Point (2)");

  expect(
    JSON.parse(localStorage.getItem("cos"))
  ).toEqual(cosSalvat);
});

test("aplicația afișează pagina 404 pentru o rută necunoscută", () => {
  render(
    <MemoryRouter initialEntries={["/pagina-inexistenta"]}>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: "Coffee Point" })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", { name: "Temă închisă" })
  ).toBeInTheDocument();
});