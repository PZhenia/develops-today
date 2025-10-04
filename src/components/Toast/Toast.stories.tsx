import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from '.';
import { useState } from 'react';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['success', 'error'],
    },
    position: {
      control: { type: 'select' },
      options: ['bottom-right'],
    },
    duration: {
      control: { type: 'number', min: 0, max: 10000, step: 500 },
    },
    closable: {
      control: { type: 'boolean' },
    },
    title: {
      control: { type: 'text' },
    },
    message: {
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ToastWrapper = ({ children, ...props }: any) => {
  const [isVisible, setIsVisible] = useState(true);
  
  return isVisible ? (
    <Toast {...props} onClose={() => setIsVisible(false)}>
      {children}
    </Toast>
  ) : null;
};

export const Success: Story = {
  render: (args) => (
    <ToastWrapper
      {...args}
      type="success"
      title="Success!"
      message="Operation completed successfully"
    />
  ),
};

export const Error: Story = {
  render: (args) => (
    <ToastWrapper
      {...args}
      type="error"
      title="Error"
      message="Something went wrong. Please try again."
    />
  ),
};

export const WithoutTitle: Story = {
  render: (args) => (
    <ToastWrapper
      {...args}
      type="success"
      message="Simple message without title"
    />
  ),
};

export const WithoutCloseButton: Story = {
  render: (args) => (
    <ToastWrapper
      {...args}
      type="success"
      title="Without Close Button"
      message="This message will close automatically"
      closable={false}
      duration={3000}
    />
  ),
};
