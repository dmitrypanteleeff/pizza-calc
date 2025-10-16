import React from 'react';
import { Select, Typography } from 'antd';
import { COUNT_HOURS_CONFIG } from '../../shared/configs';

const SelectCountHours: React.FC<{
  handleCountHoursChange: (value: { value: string; label: string }) => void;
}> = ({ handleCountHoursChange }) => {
  const options = COUNT_HOURS_CONFIG;

  return (
    <>
      <Typography.Paragraph style={{ marginBottom: 0 }}>
        <Typography.Text strong>Продолжительность: </Typography.Text>
      </Typography.Paragraph>
      <Select
        labelInValue
        defaultValue={options[0]}
        style={{ width: '100%' }}
        onChange={handleCountHoursChange}
        options={options}
      />
    </>
  );
};

export default SelectCountHours;
