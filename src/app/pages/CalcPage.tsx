import { useState } from 'react';
import { Flex, Row, Col, type InputNumberProps } from 'antd';
import SliderCountPeople from '../components/SliderCountPeople';
import SelectCountHours from '../components/SelectCountHours';
import SelectSizePizza from '../components/SelectSizePizza';
import SelectSizeHungry from '../components/SelectHungry';
import { HUNGRY_INDICATOR_CONFIG } from '../shared/configs/hungry-indicator.config';
import { SIZE_PIZZA_CONFIG } from '../shared/configs/size-pizza.config';
import { COUNT_HOURS_CONFIG } from '../shared/configs';
import Result from '../components/Result';
import { transformTimeToNumber } from '../shared/utils/transform-time-to-number.function';

function CalcPage() {
  const hungryList = HUNGRY_INDICATOR_CONFIG;
  const sizePizzaList = SIZE_PIZZA_CONFIG;
  const hoursList = COUNT_HOURS_CONFIG;
  const [countPeople, setCountPeople] = useState(1);
  const [hungry, setHungry] = useState(hungryList[0]);
  const [sizePizza, setSizePizza] = useState(sizePizzaList[2]);
  const [hours, setHours] = useState(hoursList[0]);

  const handleCountPeopleChange: InputNumberProps['onChange'] = (newValue) => {
    setCountPeople(newValue as number);
  };

  const handleHungryChange = (value: {
    value: string;
    label: string;
  }): void => {
    setHungry(value);
  };

  const handleSizePizzaChange = (value: {
    value: string;
    label: string;
  }): void => {
    setSizePizza(value);
  };

  const handleCountHoursChange = (value: {
    value: string;
    label: string;
  }): void => {
    setHours(value);
  };

  return (
    <main>
      <div className="container">
        <Flex justify="center" align="center" vertical>
          <Row
            style={{
              width: '100%',
              maxWidth: '37.5rem',
              marginBottom: '1.25rem',
            }}
          >
            <Col span={24}>
              <SliderCountPeople
                handleCountPeopleChange={handleCountPeopleChange}
                countPeople={countPeople}
              />
            </Col>
          </Row>
          <Row
            style={{
              width: '100%',
              maxWidth: '37.5rem',
              marginBottom: '1.25rem',
            }}
          >
            <Col span={24}>
              <SelectCountHours
                handleCountHoursChange={handleCountHoursChange}
              />
            </Col>
          </Row>
          <Row
            style={{
              width: '100%',
              maxWidth: '37.5rem',
              marginBottom: '1.25rem',
            }}
          >
            <Col span={24}>
              <SelectSizePizza handleSizePizzaChange={handleSizePizzaChange} />
            </Col>
          </Row>
          <Row
            style={{
              width: '100%',
              maxWidth: '37.5rem',
              marginBottom: '1.25rem',
            }}
          >
            <Col span={24}>
              <SelectSizeHungry handleHungryChange={handleHungryChange} />
            </Col>
          </Row>
          <Row
            style={{
              width: '100%',
              maxWidth: '37.5rem',
              marginBottom: '1.25rem',
            }}
          >
            <Col span={24}>
              <Result
                countPeople={countPeople}
                hungry={hungry}
                sizePizza={sizePizza}
                hours={transformTimeToNumber(hours)}
              />
            </Col>
          </Row>
        </Flex>
      </div>
    </main>
  );
}

export default CalcPage;
