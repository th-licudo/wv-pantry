import { columns, Payment } from "@/features/inventory/columns"
import { DataTable } from "@/features/inventory/data-table"

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      quantity: 100,
      category: "pending",
      name: "John Doe",
      expiration_date: "2023-12-31",
    },
    {
      id: "728ed52f",
      quantity: 100,
      category: "pending",
      name: "John Doe",
      expiration_date: "2023-12-31",
    },
    {
      id: "728ed52f",
      quantity: 100,
      category: "pending",
      name: "John Doe",
      expiration_date: "2023-12-31",
    },
    {
      id: "728ed52f",
      quantity: 100,
      category: "pending",
      name: "John Doe",
      expiration_date: "2023-12-31",
    },
    // ...
  ]
}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}