import { Button, DatePicker, Form, Input, InputNumber } from 'antd';

const formItemLayout = {
  labelCol: {
    xs: { span: 24 },
    sm: { span: 6 },
  },
  //   wrapperCol: {
  //     xs: { span: 24 },
  //     sm: { span: 20 },
  //   },
};

const OrderPage: React.FC = () => {
  const [form] = Form.useForm();
  return (
    <div className="container">
      <h2>Страница заказа</h2>

      <div className="d-flex justify-content-center mt-5">
        <Form
          style={{ maxWidth: 600, width: '100%' }}
          {...formItemLayout}
          form={form}
          variant={'outlined'}
          initialValues={{ variant: 'outlined' }}
        >
          <Form.Item
            label="ФИО"
            name="owner"
            rules={[{ required: true, message: 'Обязательное поле' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Телефон"
            name="phone"
            rules={[{ required: true, message: 'Обязательное поле' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Почта"
            name="email"
            rules={[{ required: true, message: 'Обязательное поле' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Адрес"
            name="address"
            rules={[{ required: true, message: 'Обязательное поле' }]}
          >
            <Input />
          </Form.Item>

          {/* <Form.Item
          label="InputNumber"
          name="InputNumber"
          rules={[{ required: true, message: 'Please input!' }]}
        >
          <InputNumber style={{ width: '100%' }} />
        </Form.Item> */}

          <Form.Item label="Подробности" name="TextArea">
            <Input.TextArea />
          </Form.Item>

          <div className="w-100 d-flex justify-content-end">
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Заказать
              </Button>
            </Form.Item>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default OrderPage;
