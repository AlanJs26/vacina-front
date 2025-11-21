import { useCallback } from "react";
import { useSWRConfig } from "swr";
import { Button } from "@/components/ui/button";
import { deleteVaccineRecord } from "@/lib/api";

interface VaccineRecordDeleteButtonProps {
  id: number;
  className?: string;
  onSuccess?: () => void;
}

export default function VaccineRecordDeleteButton({
  id,
  onSuccess,
}: VaccineRecordDeleteButtonProps) {
  const { mutate } = useSWRConfig();

  const handleDelete = useCallback(async () => {
    try {
      await deleteVaccineRecord(id);
      await mutate("/vacinacao");
      onSuccess?.();
    } catch (error) {
      console.error("Failed to delete vaccine record:", error);
    }
  }, [id, mutate, onSuccess]);

  return (
    <Button onClick={handleDelete} variant="destructive">
      Deletar
    </Button>
  );
}
