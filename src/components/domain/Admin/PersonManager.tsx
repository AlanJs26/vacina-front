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
import { Plus, Trash, User, Users } from "lucide-react";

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
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus /> Adicionar Pessoa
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
                  <FieldLabel>CPF</FieldLabel>
                  <Input ref={cpfRef} required />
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
              <Users /> Pessoas
            </CardTitle>
          </CardHeader>
          <CardContent>
            {error && <p>Erro ao carregar pessoas</p>}
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>CPF</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {people?.map((person) => (
                  <TableRow key={person.id}>
                    <TableCell className="flex items-center gap-3">
                      <div className="p-2 bg-slate-200 rounded-full">
                        <User className="w-5 h-5 text-slate-500" />
                      </div>
                      {person.name}
                    </TableCell>
                    <TableCell>{person.cpf}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={() => handleDelete(person.id)}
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
