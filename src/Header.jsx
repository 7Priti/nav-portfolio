import { Link } from "react-router-dom";
import Logo from './Image/Logo.jpg'
import { FaHome, FaProjectDiagram } from "react-icons/fa";
const Header = () => {
    return (
        <>
            <div className="row mx-0">
                <div >
                    <header className="bg-white shadow h-100">
                        <div className="container mx-auto px-4 py-4 flex items-center justify-between text-center">

                            <img src={Logo} height={50} />


                            <nav className="flex items-center gap-4 text-left">
                                <ul className="nav-links">
                                    <li>
                                        <Link to="/" className="text-sm hover:underline"><FaHome className="icon mr-3" />Home</Link>
                                    </li>
                                    <li>
                                        <Link to="/Portfolio" className="text-sm hover:underline"><FaProjectDiagram className="icon mr-3" />Portfolio</Link>

                                    </li>
                                </ul>


                            </nav>
                        </div>
                    </header>
                </div>

            </div>
        </>

    )
}
export default Header