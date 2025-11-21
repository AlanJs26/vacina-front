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
import type { VaccineSchema } from "@/lib/schema-types";
import { fetcher } from "@/lib/api";
import { deleteVaccine } from "@/lib/api";
import { createVaccine } from "@/lib/api";

export default function VaccineManager() {
  const { data: vaccines, error } = useSWR<VaccineSchema[]>(
    "/vacinas",
    fetcher,
  );
  const { mutate } = useSWRConfig();
  const nameRef = useRef<HTMLInputElement>(null);
  const manufacturerRef = useRef<HTMLInputElement>(null);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!nameRef.current || !manufacturerRef.current) return;
    
    const name = nameRef.current?.value;
    const manufacturer = manufacturerRef.current?.value;
    
    await createVaccine({ name, manufacturer });
    mutate("/vacinas");
    
    nameRef.current.value = "";
    manufacturerRef.current.value = "";
  };

  const handleDelete = async (id: number) => {
    await deleteVaccine(id);
    mutate("/vacinas");
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Adicionar Vacina</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate}>
            <FieldGroup>
              <Field>
                <FieldLabel>Nome</FieldLabel>
                <Input ref={nameRef} required />
              </Field>
              <Field>
                <FieldLabel>Fabricante</FieldLabel>
                <Input ref={manufacturerRef} required />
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
          <CardTitle>Vacinas</CardTitle>
        </CardHeader>
        <CardContent>
          {error && <p>Erro ao carregar vacinas.</p>}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Fabricante</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vaccines?.map((vaccine) => (
                <TableRow key={vaccine.id}>
                  <TableCell>{vaccine.name}</TableCell>
                  <TableCell>{vaccine.manufacturer}</TableCell>
                  <TableCell>
                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(vaccine.id)}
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
