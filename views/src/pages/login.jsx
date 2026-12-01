import "../styles/login.css";
import { useState } from "react";
import loginLogo from "../assets/logoApp.png";

export default function Login({ onLogin }) {
  const [data, setData] = useState({
    user: "",
    pass: "",
  });

  const [fail, setFail] = useState(false)

  const loginValidation = async () => {
    const response = await window.api.login(data.user, data.pass);

    if (response) {
      onLogin()
    } else {
      setFail(true)
    }
  };
  return (
    <div className="login__container">
      <div className="login__top"></div>
      <form className="login__card" action={loginValidation}>
        <img className="login__logo" src={loginLogo} alt="" />
        {fail && (<p className="login__error">Datos incorrectos</p>)}
        <input
          className="login__input"
          type="text"
          onChange={(e) => setData({ ...data, user: e.target.value })}
          placeholder="usuario"
        />
        <input
          className="login__input"
          type="password"
          onChange={(e) => setData({ ...data, pass: e.target.value })}
          placeholder="contraseña"
        />
        <input className="login__submit" type="submit" value="Iniciar sesion" />
      </form>
    </div>
  );
}
