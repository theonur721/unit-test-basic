import { fireEvent, render, screen } from "@testing-library/react";
import Counter from "./Counter";

describe("Sayaç Özellikleri", () => {
  test("Başlangıç değeri 0 mı ?", () => {
    render(<Counter />);

    // sayaç değerini seçme
    // const count = screen.getByText("0");
    const count = screen.getByTestId("sayi");

    // sayacın başlangıç değeri 0 mı?
    expect(count).toHaveTextContent("0");
  });

  test("Arttır butonuna tıklandığında sayaç değeri artıyor mu?", () => {
    render(<Counter />);

    // test elemanını çağırma
    const count = screen.getByTestId("sayi");

    // + butonunu çağırma
    const btn = screen.getByRole("button", { name: "Arttır" });

    // butona tıkla
    fireEvent.click(btn);

    // sayaç değeri 1 mi oldu?
    expect(count).toHaveTextContent("1");

    // butona bir daha tıkla
    fireEvent.click(btn);

    // sayaç değeri 2 mi oldu?
    expect(count).toHaveTextContent("2");
  });
});

test("Azalt butonuna tıklandığında sayaç değeri azalıyor mu?", () => {
  render(<Counter />);

  // test elemanını çağırma
  const count = screen.getByTestId("sayi");

  // butonu çağırma
  const btn = screen.getByRole("button", { name: "Azalt" });

  // butona tıkla
  fireEvent.click(btn);

  // sayaç değeri -1 mi oldu?
  expect(count).toHaveTextContent("-1");
});
