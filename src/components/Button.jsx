import React, { useState } from "react";

const Button = () => {
  const [btnColor, setBtnColor] = useState("red");
  return (
    <>
      <h2>Button Testi:</h2>
      <div className="btn-container">
        <button
          // rengini belirleme
          onClick={() => {
            setBtnColor(btnColor === "red" ? "blue" : "red");
          }}
          style={{ background: btnColor }}
        >
          {/* içeriği belirleme*/}
          {btnColor === "red" ? "Maviye çevir" : "Kırmızıya çevir"}
        </button>
      </div>
    </>
  );
};

export default Button;
