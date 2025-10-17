import React from 'react';
import { Button, Result } from 'antd';
import { Link } from 'react-router';

const App: React.FC = () => (
  <Result
    status="404"
    title="404"
    subTitle="Такой страницы не было и нет"
    extra={
      <Link to="/">
        <Button type="primary">Гордо уйти</Button>
      </Link>
    }
  />
);

export default App;
