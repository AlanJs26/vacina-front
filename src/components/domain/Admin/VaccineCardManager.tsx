import { useRef, type FormEvent } from "react";
import useSWR, { useSWRConfig } from "swr";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { VaccineCardSchema } from "@/lib/schema-types";
import { fetcher } from "@/lib/api";
import { deleteVaccineCard } from "@/lib/api";
import { createVaccineCard } from "@/lib/api";
import { Plus, Trash, Contact } from "lucide-react";

export default function VaccineCardManager() {
  const { data: cards, error } = useSWR<VaccineCardSchema[]>(
    "/cartoes",
    fetcher,
  );
  const { mutate } = useSWRConfig();
  const nameRef = useRef<HTMLInputElement>(null);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!nameRef.current) return;

    const name = nameRef.current?.value;

    await createVaccineCard({ name });
    mutate("/cartoes");

    nameRef.current.value = "";
  };

  const handleDelete = async (id: number) => {
    await deleteVaccineCard(id);
    mutate("/cartoes");
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus /> Adicionar Cartão
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate}>
              <FieldGroup>
                <Field>
                  <FieldLabel>Nome</FieldLabel>
                  <Input ref={nameRef} required />
                </Field>
                <Field>
                  <Button type="submit" className="w-full">
                    Adicionar
                  </Button>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Contact /> Cartões
            </CardTitle>
          </CardHeader>
          <CardContent>
            {error && <p>Erro ao carregar cartões.</p>}
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cards?.map((card) => (
                  <TableRow key={card.id}>
                    <TableCell>{card.name}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={() => handleDelete(card.id)}
                      >
                        <Trash className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
