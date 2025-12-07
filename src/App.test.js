import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import Button from "./components/Button";
import SendForm from "./components/SendForm";

//!-- test metodu iki parametre alır: test açıklaması ve test işlevi
test("unit test başlığı", () => {
  //!-- render metodu ile App bileşenini render ediyoruz (sanal ortamda)
  render(<App />);

  // test etmek istediğimiz elemanı çağırma
  const headingEle = screen.getByText("Unit-Test");

  // çağırılan elemanı test etme
  expect(headingEle).toBeInTheDocument();
});

// - - - - - - - - - - - - - - - - - - - - - -

// button ilk başta kırmızı olacak
// ve içerisinde "Maviye çevir" yazacak
// üzerine tıklandıktan sonra

// mavi olacak ve içerisinde "Kırmızıya çevir" yazacak
test("button doğru renge ve yazıya sahip mi?", () => {
  render(<Button />);

  // test edilecek elemanı seçme
  const colorBtn = screen.getByRole("button", { name: "Maviye çevir" });

  // butonun başlangıç rengi kırmızı mı?
  expect(colorBtn).toHaveStyle({ background: "red" });

  // butonu tıklar
  fireEvent.click(colorBtn);

  // butonun rengi mavi mi?
  expect(colorBtn).toHaveStyle({ background: "blue" });

  // butonun içeriği "Kırmızıya çevir" mi?
  expect(colorBtn).toHaveTextContent("Kırmızıya çevir");
});

// - - - - - - - - - - - - - - - - - - - - - -

// checkbox tiklenmeden önce butonun inaktif
// sonra aktif olmasını test etme
test("checkbox durumuna göre buton aktif mi?", () => {
  render(<SendForm />);

  // test edilecek butonu çağırma
  const btn = screen.getByRole("button", { name: "Gönder" });

  // butonun başlangıç durumu inaktif mi?
  expect(btn).toBeDisabled();

  // checkbox elemanını çağırma
  const checkbox = screen.getByRole("checkbox");

  // checkbox'ı tıklama
  fireEvent.click(checkbox);

  // button aktif mi testi ?
  expect(btn).toBeEnabled();
});

// - - - - - - - - - - - - - - - - - - - - - -
