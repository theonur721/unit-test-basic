import React, { useState } from "react";

const SendForm = () => {
  const [ischecked, setIsChecked] = useState(false);

  return (
    <>
      <h2>Onaylama Testi:</h2>
      <div className="send-container">
        <div>
          <input type="checkbox" onChange={() => setIsChecked(!ischecked)} />
          <label htmlFor="">Koşulları okudum onaylıyorum</label>
        </div>
        <button disabled={!ischecked}>Gönder</button>
      </div>
    </>
  );
};

export default SendForm;
