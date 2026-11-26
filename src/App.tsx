import { useRoute } from './router';
import Home from './pages/Home';
import Banners from './pages/Banners';
import ProductImages from './pages/ProductImages';
import ProductPage from './pages/ProductPage';
import Newsletter from './pages/Newsletter';
import DesignSystem from './pages/DesignSystem';
import Artboards from './pages/Artboards';
import FigmaHub from './pages/FigmaHub';

export default function App() {
  const route = useRoute();
  switch (route) {
    case '/banners':
      return <Banners />;
    case '/product-images':
      return <ProductImages />;
    case '/product':
      return <ProductPage />;
    case '/newsletter':
      return <Newsletter />;
    case '/design-system':
      return <DesignSystem />;
    case '/artboards':
      return <Artboards />;
    case '/figma':
      return <FigmaHub />;
    default:
      return <Home />;
  }
}
