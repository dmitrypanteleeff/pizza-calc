import React from 'react';
import { InputNumber, Slider, Typography } from 'antd';

const SliderCountPeople: React.FC<{
  handleCountPeopleChange: (newValue: number | null) => void;
  countPeople: number;
}> = ({ handleCountPeopleChange, countPeople }) => {
  return (
    <>
      <Typography.Paragraph style={{ marginBottom: 0 }}>
        <Typography.Text strong>Количество людей: </Typography.Text>
      </Typography.Paragraph>
      <InputNumber
        min={1}
        max={20}
        style={{ width: '100%' }}
        value={countPeople}
        onChange={handleCountPeopleChange}
      />
      <Slider
        min={1}
        max={20}
        onChange={handleCountPeopleChange}
        style={{
          marginTop: -4,
          marginLeft: 0,
          marginRight: 0,
          marginBottom: 0,
        }}
        value={typeof countPeople === 'number' ? countPeople : 0}
      />
    </>
  );
};

export default SliderCountPeople;
