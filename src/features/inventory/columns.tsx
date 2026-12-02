"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "./data-table-features";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { ItemModel } from "../../../types/db/item.db-model";

import EditItemDialog from "./forms/EditItemDialog";
import { handleDelete } from "../../../service/ItemService";

const columnHelper = createColumnHelper<DataTableFeatures, ItemModel>();

export const columns = columnHelper.columns([

  columnHelper.accessor("name", {
    header: "Name",
  }),
  columnHelper.accessor("category", {
    header: "Category",
  }),
  columnHelper.accessor("quantity", {
    header: "Quantity",
  }),
  columnHelper.accessor("expiration_date", {
    header: "Expiration Date",
  }),
  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (

  
      <div className="flex gap-2">
        <EditItemDialog data={row.original} />
        <Button variant="destructive" onClick={()=>handleDelete(row.original._id)}> {/*Jeorgie: Apply the delete functionality on the button */}
          <Trash2 />
        </Button>
      </div>
    ),
  }),
]);
