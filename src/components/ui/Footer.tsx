import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="footer">
    <p>© {new Date().getFullYear()} Magicleon</p>
    <div className="footer-links">
      <Link to="/terms">Общи условия</Link>
      <Link to="/privacy">Политика за поверителност</Link>
    </div>
  </footer>
);

export default Footer;
