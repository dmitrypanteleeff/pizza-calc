import { Flex } from 'antd';
import Footer from './layout/Footer';
import Header from './layout/Header';
import './AppLayout.scss';
import CalcPage from './pages/CalcPage';
import { BrowserRouter, Route, Routes } from 'react-router';
import NotFoundPage from './pages/NotFoundPage';
import ChoosePage from './pages/ChoosePage';
import OrderPage from './pages/OrderPage';

function AppLayout() {
  return (
    <>
      <BrowserRouter basename="/">
        <Flex gap="middle" vertical className="app-layout">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<CalcPage />} />
              <Route path="/choose" element={<ChoosePage />} />
              <Route path="/order" element={<OrderPage />} />
              {/* <Route path='/about' element={<About />} />
            <Route path='/contacts' element={<Contact />} />
            <Route path='/category/:name' element={<Category />} />
            <Route path='/meal/:id' element={<Dish />} /> */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          <Footer />
        </Flex>
      </BrowserRouter>
    </>
  );
}

export default AppLayout;
