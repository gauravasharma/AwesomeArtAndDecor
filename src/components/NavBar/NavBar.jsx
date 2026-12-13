import React, { useState } from "react";
import { NavLink, Link } from 'react-router-dom';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Container from 'react-bootstrap/Container';
import logo from '../../Images/logo.jpg';
import { useAuth } from '../../context/AuthContext';
import "./NavBar.css";

export default function NavBar() {
    const [expanded, setExpanded] = useState(false);
    const { user, signOut } = useAuth();
    const close = () => setExpanded(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const name = user?.displayName || 'Account';
    const initial = name.charAt(0).toUpperCase();
    const hoverCapable = () => window.matchMedia('(hover: hover) and (min-width: 768px)').matches;

    const avatar = user?.photoURL
        ? <img src={user.photoURL} alt={name} referrerPolicy="no-referrer" className="nav-avatar" />
        : <span className="nav-avatar nav-avatar-initial" aria-label={name}>{initial}</span>;

    return (
        <Navbar expand="md" expanded={expanded} onToggle={setExpanded} sticky="top" variant="dark" className="site-nav">
            <Container fluid className="px-3 px-md-4">
                <Navbar.Brand as={Link} to="/" onClick={close} className="brand">
                    <img src={logo} alt="" className="nav-logo" width="40" height="40" />
                    <span className="brand-text">
                        <span className="heading">AWESOME</span>
                        <span className="subHeading">ART &amp; DECOR</span>
                    </span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="main-nav" aria-label="Toggle navigation" />
                <Navbar.Collapse id="main-nav">
                    <Nav className="ms-auto align-items-md-center">
                        <Nav.Link as={NavLink} to="/gallery" onClick={close}>Gallery</Nav.Link>
                        <Nav.Link as={NavLink} to="/about" onClick={close}>About</Nav.Link>
                        <Nav.Link as={NavLink} to="/contact" onClick={close}>Contact</Nav.Link>
                        {user ? (
                            <NavDropdown
                                align="end"
                                title={avatar}
                                id="user-menu"
                                className="user-menu"
                                show={menuOpen}
                                onToggle={(next) => setMenuOpen(next)}
                                onMouseEnter={() => hoverCapable() && setMenuOpen(true)}
                                onMouseLeave={() => hoverCapable() && setMenuOpen(false)}
                            >
                                <div className="user-menu-row user-menu-name">{name}</div>
                                <div className="user-menu-row user-menu-email">{user.email}</div>
                                <NavDropdown.Divider />
                                <NavDropdown.Item as="button" onClick={() => { signOut(); setMenuOpen(false); close(); }}>
                                    Sign out
                                </NavDropdown.Item>
                            </NavDropdown>
                        ) : (
                            <Nav.Link as={NavLink} to="/login" onClick={close}>Login</Nav.Link>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
