import type { Meta, StoryObj } from '@storybook/react'
import React from 'react'
import { DataTable, Column } from './DataTable'

type User = { id: number; name: string; email: string; age: number }
const data: User[] = [
  { id: 1, name: 'Asha', email: 'asha@example.com', age: 22 },
  { id: 2, name: 'Bharat', email: 'bharat@example.com', age: 28 },
  { id: 3, name: 'Chandra', email: 'chandra@example.com', age: 25 },
  { id: 4, name: 'Deepa', email: 'deepa@example.com', age: 31 },
]

const columns: Column<User>[] = [
  { key: 'name', header: 'Name', accessor: 'name', sortable: true },
  { key: 'email', header: 'Email', accessor: 'email', sortable: true },
  { key: 'age', header: 'Age', accessor: 'age', sortable: true },
]

const meta: Meta<typeof DataTable<User>> = {
  title: 'Components/DataTable',
  component: DataTable<User>,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A generic data table with sorting, row selection, loading, and empty states. Pass typed data and column definitions.',
      },
    },
  },
  args: {
    data,
    columns,
    selectable: true,
  },
}
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Loading: Story = {
  args: { loading: true },
}

export const Empty: Story = {
  args: { data: [] },
}

export const CustomCell: Story = {
  args: {
    columns: [
      { key: 'name', header: 'Name', accessor: 'name', sortable: true },
      { key: 'email', header: 'Email', accessor: 'email', sortable: true },
      {
        key: 'age',
        header: 'Age (badge)',
        accessor: 'age',
        sortable: true,
        cell: (value: any) => <span className="inline-block rounded-full px-2 py-0.5 text-sm bg-gray-200 dark:bg-gray-800">{value}</span>,
      },
    ],
  },
}
