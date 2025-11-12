import AppLayout from './app/AppLayout';
import { ConfigProvider } from 'antd';
import './App.scss';

const App: React.FC = () => (
  <ConfigProvider
    theme={{
      token: {
        fontFamily: 'Montserrat',
      },
    }}
  >
    <AppLayout />
  </ConfigProvider>
);

export default App;
