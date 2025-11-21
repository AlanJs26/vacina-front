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

export default function VaccineCardManager() {
  const { data: cards, error } = useSWR<VaccineCardSchema[]>(
    "/cartoes",
    fetcher,
  );
  console.log(cards)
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
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Adicionar Cartão</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate}>
            <FieldGroup>
              <Field>
                <FieldLabel>Nome</FieldLabel>
                <Input ref={nameRef} required />
              </Field>
              <Field>
                <Button type="submit">Adicionar</Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Cartões</CardTitle>
        </CardHeader>
        <CardContent>
          {error && <p>Erro ao carregar cartões.</p>}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cards?.map((card) => (
                <TableRow key={card.id}>
                  <TableCell>{card.name}</TableCell>
                  <TableCell>
                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(card.id)}
                    >
                      Deletar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
