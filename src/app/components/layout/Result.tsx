import { Typography } from 'antd';
import { getCountPizza, printCountPizza } from '../../shared/utils';

const Result: React.FC<{
  countPeople: number;
  hungry: { value: string; label: string };
  sizePizza: { value: string; label: string };
  hours: number;
}> = ({ countPeople, hungry, sizePizza, hours }) => {
  const countPizza = getCountPizza(countPeople, hungry, sizePizza, hours);
  return (
    <>
      <Typography.Paragraph style={{ marginBottom: 0 }}>
        <Typography.Text strong>
          Количество пиццы по {sizePizza.label}
          {': '}
        </Typography.Text>
        <Typography.Text>{countPizza}</Typography.Text>
      </Typography.Paragraph>
      <Typography.Paragraph style={{ marginBottom: 0 }}>
        <Typography.Text>{printCountPizza(countPizza)}</Typography.Text>
      </Typography.Paragraph>
    </>
  );
};

export default Result;
