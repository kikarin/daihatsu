import { createBrowserRouter } from 'react-router';
import Root from './components/Root';
import Home from './pages/Home';
import CarListing from './pages/CarListing';
import CarDetail from './pages/CarDetail';
import CarCompare from './pages/CarCompare';
import SalesProfile from './pages/SalesProfile';
import SalesGallery from './pages/SalesGallery';
import SalesCertificates from './pages/SalesCertificates';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'cars', Component: CarListing },
      { path: 'cars/:id', Component: CarDetail },
      { path: 'cars/compare', Component: CarCompare },
      { path: 'sales', Component: SalesProfile },
      { path: 'sales/gallery', Component: SalesGallery },
      { path: 'sales/certificates', Component: SalesCertificates },
      { path: 'contact', Component: Contact },
      { path: '*', Component: NotFound }
    ]
  }
]);
