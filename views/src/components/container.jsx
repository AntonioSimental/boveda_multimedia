import { Children } from "react";
import "../styles/container.css";

export default function Container({ align, theme, children }) {
  return (
    <div style={{ "--align": align, "--theme": theme }} className="container">
      {children}
    </div>
  );
}
