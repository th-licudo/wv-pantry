"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "./data-table-features";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Trash2 } from "lucide-react";
import { ItemModel } from "../../../types/db/item.db-model";
import { ArrowUpDown } from "lucide-react";
import EditItemDialog from "./forms/EditItemDialog";
// import { handleDecrement, handleIncrement } from "./server/action";
import { handleDelete } from "../../../service/ItemService";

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
    cell: ({ row }) => {
      return (
        <span>
          {row.original.category_name
            ?.map((cat) => (cat ? cat : "No Category"))
            .join(", ")}
        </span>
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
      const quantity = row.original.quantity;
      const threshold = row.original.threshold;

      const lowStock = quantity <= threshold;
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

          <div className="flex items-center justify-center">
            {lowStock && (
              <Badge
                variant="default"
                className="bg-warning
            "
              >
                Low Stock
              </Badge>
            )}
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
        <Button
          variant="destructive"
          onClick={() => handleDelete(row.original._id)}
        >
          {" "}
          {/*Jeorgie: Apply the delete functionality on the button */}
          <Trash2 />
        </Button>
      </div>
    ),
  }),
]);
