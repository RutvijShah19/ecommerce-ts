import { Link } from "react-router";
import Header from "../components/Header";
import './PageNotFound.css';

const PageNotFound = () => {
    return (
        <>
            <Header />
            
            <div className="page-not-found-wrapper">
                <p>Page does not found</p>
                <button>
                    <Link to="/">Continue Shopping</Link>
                </button>
            </div>
        </>
    )
}

export default PageNotFound;