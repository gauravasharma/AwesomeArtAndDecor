import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-inner">
                <div>
                    <div className="footer-brand">Awesome Art &amp; Decor</div>
                    <p className="footer-tag">Handcrafted art and decor, made with love.</p>
                </div>
                <nav aria-label="Footer" className="footer-links">
                    <Link to="/gallery">Gallery</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
            </div>
            <div className="footer-copy">&copy; {new Date().getFullYear()} Awesome Art &amp; Decor. All rights reserved.</div>
        </footer>
    );
}
