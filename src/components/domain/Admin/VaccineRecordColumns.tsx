import type { ColumnDef } from "@tanstack/react-table";
import type {
  FullVaccineRecordSchema,
} from "@/lib/schema-types";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { doseLabels } from "@/lib/utils";
import VaccineRecordDeleteButton from "./VaccineRecordDeleteButton";

export const columns: ColumnDef<FullVaccineRecordSchema>[] = [
  {
    accessorKey: "person.name",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Pessoa
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "vaccineCard.name",
    header: "Cartão de Vacinação",
  },
  {
    accessorKey: "vaccine.name",
    header: "Vacina",
  },
  {
    accessorKey: "dose",
    header: "Dose",
    cell: ({ row }) => {
      return doseLabels.at(row.original.dose - 1);
    },
  },
  {
    accessorKey: "date",
    header: "Data de Aplicação",
    cell: ({ row }) => {
      const date = new Date(row.original.applicationDate);
      return date.toLocaleDateString();
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const record = row.original;

      return <VaccineRecordDeleteButton id={record.id} />;
    },
  },
];
