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
import type { PersonSchema } from "@/lib/schema-types";
import { fetcher, deletePerson, createPerson } from "@/lib/api";

export default function PersonManager() {
  const { data: people, error } = useSWR<PersonSchema[]>("/pessoas", fetcher);
  const { mutate } = useSWRConfig();
  const nameRef = useRef<HTMLInputElement>(null);
  const cpfRef = useRef<HTMLInputElement>(null);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!nameRef.current || !cpfRef.current) return;

    const name = nameRef.current?.value;
    const cpf = cpfRef.current?.value;
    await createPerson({ name, cpf });
    mutate("/pessoas");
    nameRef.current.value = "";
    cpfRef.current.value = "";
  };

  const handleDelete = async (id: number) => {
    await deletePerson(id);
    mutate("/pessoas");
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Adicionar Pessoa</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate}>
            <FieldGroup>
              <Field>
                <FieldLabel>Nome</FieldLabel>
                <Input ref={nameRef} required />
              </Field>
              <Field>
                <FieldLabel>CPF</FieldLabel>
                <Input ref={cpfRef} required />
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
          <CardTitle>Pessoas</CardTitle>
        </CardHeader>
        <CardContent>
          {error && <p>Erro ao carregar pessoas</p>}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>CPF</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {people?.map((person) => (
                <TableRow key={person.id}>
                  <TableCell>{person.name}</TableCell>
                  <TableCell>{person.cpf}</TableCell>
                  <TableCell>
                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(person.id)}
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
