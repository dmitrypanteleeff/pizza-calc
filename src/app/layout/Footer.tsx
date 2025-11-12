import './Footer.scss';
function Footer() {
  return (
    <footer style={{ width: '100%' }}>
      <div className="footer-copyright py-3">
        <div className="container">
          <div className="w-100 d-flex justify-content-between">
            <span className="text-light">
              © {new Date().getFullYear()} Copyright Text
            </span>
            <a
              style={{ textDecoration: 'none' }}
              href="https://github.com/dmitrypanteleeff/pizza-calc"
              target="_blank"
              rel="noreferrer"
            >
              <span className="text-secondary">Repo</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
