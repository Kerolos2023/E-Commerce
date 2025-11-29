    import React, { useEffect, useState } from 'react';
    import { IoIosMenu } from "react-icons/io";
    import { PiSignInBold } from "react-icons/pi";
    import { FaUserPlus } from "react-icons/fa6";
    import { Link } from 'react-router-dom';
    import { useLocation } from 'react-router-dom';
import Logo from "../../img/logo.png";
    function BtmHeader() {
    const [Catigorys, setCatigorys] = useState([]);

    const location = useLocation()
    useEffect(() => {
        fetch('https://dummyjson.com/products/categories')
        .then(res => res.json())
        .then((data) => setCatigorys(data));
    }, []);

    useEffect(() => {
        const navbar = document.getElementById("navbarSupportedContent");
        if (navbar && navbar.classList.contains("show")) {
            navbar.classList.remove("show");
        }
}, [location]);

    const NaveLinks = [
        { title: "Home", path: "/" },
        { title: "About", path: "/About" },
        { title: "Accessories", path: "/Accessories" },
        { title: "Blog", path: "/Blog" },
        { title: "Contact", path: "/Contact" },
    ];

    return (
        <div className="btm_header">
        <nav className="navbar navbar-expand-lg navbar-light ">
            <div className="container">
            <Link className="navbar-brand logoo" to="/">
                <img src={Logo} alt="Logo" />
            </Link>
            <button className="navbar-toggler" type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#navbarSupportedContent" 
                aria-controls="navbarSupportedContent" 
                aria-expanded="false" 
                aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="ul navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item dropdown me-3">
                    <a className="nav-link dropdown-toggle " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <IoIosMenu className='me-2 fs-4' /> Browse Category
                    </a>
                    <ul className="dropdown-menu ">
                    {Catigorys.map((cat, idx) => (
                        <li key={idx}>
                        <Link  className={"dropdown-item"} to={`/products/category/${cat.slug}`}>{cat.name}</Link>
                        <hr />
                        </li>
                    ))}
                    </ul>
                </li>

                {
                NaveLinks.map((link) => (
                    <li className={`nav-item ${location.pathname === link.path ? "active" : ""}`} key={link.title}>
                    <Link className="nav-link" to={`${link.path}`}>{link.title}</Link>
                    </li>
                    
                ))}

                </ul>

                <div className="icons d-flex gap-4">
                <Link className="nav-linkicon"><PiSignInBold size={20} /></Link>
                <Link className="nav-linkicon"><FaUserPlus size={20} /></Link>
                </div>

            </div>
            </div>
        </nav>
        </div>
    );
    }

    export default BtmHeader;
