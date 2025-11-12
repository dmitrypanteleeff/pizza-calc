import { useState } from 'react';
import { Flex, Row, Col, type InputNumberProps } from 'antd';
import SliderCountPeople from '../components/SliderCountPeople';
import SelectCountHours from '../components/SelectCountHours';
import SelectSizePizza from '../components/SelectSizePizza';
import SelectSizeHungry from '../components/SelectHungry';
import { HUNGRY_INDICATOR_CONFIG } from '../shared/configs/hungry-indicator.config';
import { SIZE_PIZZA_CONFIG } from '../shared/configs/size-pizza.config';
import { COUNT_HOURS_CONFIG } from '../shared/configs';
import './OrderPage.scss';
import Result from '../components/Result';
import { transformTimeToNumber } from '../shared/utils/transform-time-to-number.function';
import Card from '../components/Card';
import ImageRenderer from '../components/ImageRenderer';

function OrderPage() {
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
    <div className="container">
      <h2>Страница заказа</h2>
      <div className="order__content">
        <Card />
        <Card />
        <Card />
        <Card />
      </div>

      <ImageRenderer
        fill={true}
        // thumb={
        //   'https://i.pinimg.com/236x/ab/22/b2/ab22b27ab8d6f9efc765feb700c3d6a2.jpg'
        // }
        url={
          'https://static.tildacdn.com/tild3166-3432-4962-b863-313363613430/photo.jpg'
        }
      />
    </div>
  );
}

export default OrderPage;
