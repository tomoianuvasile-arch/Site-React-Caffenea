
import { render, screen } from "@testing-library/react";
import Contacte from "./Contacte";

test("pagina Contacte afișează titlul și telefonul", () => {
  render(<Contacte />);

  const titlu = screen.getByRole("heading", {
    name: "Contacte"
  });

  expect(titlu).toBeInTheDocument();

  const telefon = screen.getByText(/069123456/);

  expect(telefon).toBeInTheDocument();
});

test("pagina Contacte nu afișează un buton de comandă", () => {
  render(<Contacte />);

  const buton = screen.queryByRole("button", {
    name: "Comandă acum"
  });

  expect(buton).not.toBeInTheDocument();
});
