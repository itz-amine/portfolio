import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="section-inner footer-inner">
        <p>Built and designed by itz_amine</p>
        <p>All rights reserved. © {year}</p>
      </div>
    </footer>
  );
}
