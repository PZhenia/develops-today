import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '.';
import { useForm } from 'react-hook-form';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'number', 'tel', 'url'],
    },
    inputSize: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'outlined', 'filled'],
    },
    clearable: {
      control: { type: 'boolean' },
    },
    showPasswordToggle: {
      control: { type: 'boolean' },
    },
    error: {
      control: { type: 'boolean' },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    placeholder: {
      control: { type: 'text' },
    },
    label: {
      control: { type: 'text' },
    },
    errorMessage: {
      control: { type: 'text' },
    },
    hint: {
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your name',
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    label: 'Password',
    placeholder: 'Enter password',
    showPasswordToggle: true,
  },
};

export const Clearable: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    clearable: true,
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'example@email.com',
    error: true,
    errorMessage: 'Please enter a valid email address',
  },
};

export const WithHint: Story = {
  args: {
    label: 'Phone',
    type: 'tel',
    placeholder: '+380 XX XXX-XXXX',
    hint: 'Enter phone number in international format',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <Input inputSize="small" placeholder="Small size" />
      <Input inputSize="medium" placeholder="Medium size" />
      <Input inputSize="large" placeholder="Large size" />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <Input variant="default" placeholder="Default style" />
      <Input variant="outlined" placeholder="Outlined style" />
      <Input variant="filled" placeholder="Filled style" />
    </div>
  ),
};

export const FormExample: Story = {
  render: () => {
    const { register, handleSubmit, formState: { errors }, watch } = useForm({
      defaultValues: {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: ''
      }
    });

    const password = watch('password');

    const onSubmit = (data: any) => {
      console.log('Form submitted:', data);
      alert('Registration successful! Check console for data.');
    };

    const validatePasswordMatch = (value: string) => {
      return value === password || 'Passwords do not match';
    };

    return (
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '400px' }}>
        <h3>User Registration with React Hook Form</h3>
        
        <Input
          label="Name"
          placeholder="Enter your name"
          error={!!errors.name}
          errorMessage={errors.name?.message}
          {...register('name', { 
            required: 'Name is required',
            minLength: { value: 2, message: 'Name must be at least 2 characters' }
          })}
        />
        
        <Input
          label="Email"
          type="email"
          placeholder="example@email.com"
          error={!!errors.email}
          errorMessage={errors.email?.message}
          {...register('email', { 
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address'
            }
          })}
        />
        
        <Input
          label="Password"
          type="password"
          placeholder="Enter password"
          showPasswordToggle
          error={!!errors.password}
          errorMessage={errors.password?.message}
          {...register('password', { 
            required: 'Password is required',
            minLength: { value: 6, message: 'Password must be at least 6 characters' }
          })}
        />
        
        <Input
          label="Confirm Password"
          type="password"
          placeholder="Repeat password"
          showPasswordToggle
          error={!!errors.confirmPassword}
          errorMessage={errors.confirmPassword?.message}
          {...register('confirmPassword', { 
            required: 'Please confirm your password',
            validate: validatePasswordMatch
          })}
        />
        
        <Input
          label="Phone"
          type="tel"
          placeholder="+380 XX XXX-XXXX"
          hint="Optional"
          error={!!errors.phone}
          errorMessage={errors.phone?.message}
          {...register('phone', {
            pattern: {
              value: /^\+380\d{9}$/,
              message: 'Please enter valid Ukrainian phone number (+380XXXXXXXXX)'
            }
          })}
        />
        
        <button type="submit" style={{ padding: '12px', background: '#0e9a62', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
          Register
        </button>
        
      </form>
    );
  },
};
