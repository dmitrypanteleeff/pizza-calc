import React from 'react';
import { Select, Typography } from 'antd';
import { HUNGRY_INDICATOR_CONFIG } from '../../shared/configs/hungry-indicator.config';

const SelectSizeHungry: React.FC<{
  handleHungryChange: (value: { value: string; label: string }) => void;
}> = ({ handleHungryChange }) => {
  const options = HUNGRY_INDICATOR_CONFIG;

  return (
    <>
      <Typography.Paragraph style={{ marginBottom: 0 }}>
        <Typography.Text strong>Насколько голодные: </Typography.Text>
      </Typography.Paragraph>
      <Select
        labelInValue
        defaultValue={options[0]}
        style={{ width: '100%' }}
        onChange={handleHungryChange}
        options={options}
      />
    </>
  );
};

export default SelectSizeHungry;
