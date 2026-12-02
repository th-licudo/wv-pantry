"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "./data-table-features";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { ItemModel } from "../../../types/db/item.db-model";
import { ArrowUpDown } from "lucide-react";
import EditItemDialog from "./forms/EditItemDialog";
// import { handleDecrement, handleIncrement } from "./server/action";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, ItemModel>();

// Tom Licudo - Created the columns for the DataTable component to be used in the Inventory page. This includes sortable columns for name, category, quantity, and expiration date, as well as a display column for actions that includes an edit button and a delete button. The quantity column also includes buttons to increment and decrement the quantity of the item.

export const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  }),
  columnHelper.accessor("category", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Category
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  }),
  columnHelper.accessor("quantity", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Quantity
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      return (
        <div
          className="flex gap-4 item-center
      "
        >
          <div className="flex items-center justify-center">
            {row.original.quantity}
          </div>
          <div className="flex gap-1">
            <Button variant="outline" size="icon">
              <Plus />
            </Button>

            <Button variant="destructive" size="icon">
              <Minus />
            </Button>
          </div>
        </div>
      );
    },
  }),
  columnHelper.accessor("expiration_date", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Expiration Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  }),
  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <div className="flex gap-2">
        <EditItemDialog data={row.original} />

        <Button variant="destructive">
          <Trash2 />
        </Button>
      </div>
    ),
  }),
]);
