import React from 'react'
import { InputField } from './components/InputField/InputField'
import { DataTable, Column } from './components/DataTable/DataTable'

type User = { id: number; name: string; email: string; age: number }
const sample: User[] = [
  { id: 1, name: 'Asha', email: 'asha@example.com', age: 22 },
  { id: 2, name: 'Bharat', email: 'bharat@example.com', age: 28 },
  { id: 3, name: 'Chandra', email: 'chandra@example.com', age: 25 },
]

const columns: Column<User>[] = [
  { key: 'name', header: 'Name', accessor: 'name', sortable: true },
  { key: 'email', header: 'Email', accessor: 'email', sortable: true },
  { key: 'age', header: 'Age', accessor: 'age', sortable: true },
]

export default function App() {
  const [value, setValue] = React.useState('')
  return (
    <div className="max-w-5xl mx-auto p-8 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Frontend Components Starter</h1>
        <p className="text-gray-600">InputField and DataTable demo (also documented in Storybook)</p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">InputField</h2>
        <InputField
          label="Your name"
          placeholder="Type here..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          helperText="This is a helper text"
          variant="outlined"
          size="md"
          allowClear
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">DataTable</h2>
        <DataTable
          data={sample}
          columns={columns}
          selectable
          onRowSelect={(rows) => console.log('Selected rows:', rows)}
        />
      </section>
    </div>
  )
}
