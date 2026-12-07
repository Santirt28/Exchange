import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ConverterPage from './pages/ConverterPage';
import RatesPage from './pages/RatesPage';
import CurrencyDetailPage from './pages/CurrencyDetailPage';
import HistoryPage from './pages/HistoryPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<ConverterPage />} />
          <Route path="/rates" element={<RatesPage />} />
          <Route path="/currency/:code" element={<CurrencyDetailPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
