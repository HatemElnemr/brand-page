import Logo from "../images/brand_logo.png"

function Navigation() {
    return(
        <nav className="container">
            <div className="logo">
                <img src={Logo} alt="Logo" />
            </div>
            <ul>
                <li>Menu</li>
                <li>Location</li>
                <li>About</li>
                <li>Contact</li>
            </ul>

            <button>login</button>
        </nav>
    )
}

export default Navigation;