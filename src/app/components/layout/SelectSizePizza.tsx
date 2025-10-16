import React from 'react';
import { Select, Typography } from 'antd';
import { SIZE_PIZZA_CONFIG } from '../../shared/configs/size-pizza.config';

const SelectSizePizza: React.FC<{
  handleSizePizzaChange: (value: { value: string; label: string }) => void;
}> = ({ handleSizePizzaChange }) => {
  const options = SIZE_PIZZA_CONFIG;

  return (
    <>
      <Typography.Paragraph style={{ marginBottom: 0 }}>
        <Typography.Text strong>Размер пиццы: </Typography.Text>
      </Typography.Paragraph>
      <Select
        labelInValue
        defaultValue={options[2]}
        style={{ width: '100%' }}
        onChange={handleSizePizzaChange}
        options={options}
      />
    </>
  );
};

export default SelectSizePizza;
