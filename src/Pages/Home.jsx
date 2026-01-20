import React from "react";
import { Form, Input, Button, Typography } from "antd";

const { Title } = Typography;

const Home = () => {
  const onSubmit = (values) => {
    console.log("Form values:", values);
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", padding: 20 }}>
      <Title level={2} style={{ textAlign: "center" }}>
        Добро пожаловать
      </Title>

      <Form layout="vertical" onFinish={onSubmit}>
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Email обязателен" },
            { type: "email", message: "Введите корректный email" },
          ]}
        >
          <Input placeholder="Введите ваш email" />
        </Form.Item>
        <Form.Item
          name="password"
          label="Пароль"
          rules={[
            { required: true, message: "Пароль обязателен" },
            { min: 6, message: "Пароль должен быть минимум 6 символов" },
          ]}
        >
          <Input.Password placeholder="Введите ваш пароль" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" style={{ width: "100%" }}>
            Зарегистрироваться
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Home;
