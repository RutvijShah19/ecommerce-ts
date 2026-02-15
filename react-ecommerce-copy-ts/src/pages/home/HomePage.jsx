import Header from '../../components/Header';
import ProductsGrid from './ProductsGrid';
import './HomePage.css';

const HomePage = () => {
    return (
        <>
            <title>Ecommerce Project</title>
            <link rel="icon" type="image/svg+xml" href="home-favicon.png" />

            <Header />
            <div className="home-page">
               <ProductsGrid />
            </div>
        </>
    );
}

export default HomePage;