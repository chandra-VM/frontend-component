import type { Meta, StoryObj } from '@storybook/react'
import React from 'react'
import { InputField, InputFieldProps } from './InputField'

const meta: Meta<InputFieldProps> = {
  title: 'Components/InputField',
  component: InputField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A flexible input component with validation, variants, sizes, loading, and optional clear/password toggle. Supports light/dark themes.',
      },
    },
    a11y: { disable: false },
  },
  argTypes: {
    variant: { control: 'select', options: ['filled', 'outlined', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    invalid: { control: 'boolean' },
    loading: { control: 'boolean' },
    allowClear: { control: 'boolean' },
    allowPasswordToggle: { control: 'boolean' },
  },
  args: {
    label: 'Email',
    placeholder: 'name@example.com',
    variant: 'outlined',
    size: 'md',
    helperText: 'We will never share your email.',
    value: '',
  },
}
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Invalid: Story = {
  args: {
    invalid: true,
    errorMessage: 'This field is required',
  },
}

export const Loading: Story = {
  args: {
    loading: true,
    value: 'Loading...',
  },
}

export const FilledVariant: Story = {
  args: {
    variant: 'filled',
  },
}

export const GhostVariant: Story = {
  args: {
    variant: 'ghost',
  },
}

export const Sizes: Story = {
  render: (args) => (
    <div className="space-y-4">
      <InputField {...args} size="sm" label="Small" />
      <InputField {...args} size="md" label="Medium" />
      <InputField {...args} size="lg" label="Large" />
    </div>
  ),
}

export const Clearable: Story = {
  args: {
    allowClear: true,
    value: 'Clear me',
  },
}

export const PasswordToggle: Story = {
  args: {
    label: 'Password',
    type: 'password',
    allowPasswordToggle: true,
    value: 'secret',
  },
}
