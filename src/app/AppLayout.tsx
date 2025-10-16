import { Flex } from 'antd';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import './AppLayout.css';
import AppContent from './components/layout/AppContent';

function AppLayout() {
  return (
    <>
      <Flex gap="middle" vertical className="app-layout">
        <Header />
        <AppContent />
        <Footer />
      </Flex>
    </>
  );
}

export default AppLayout;
