import { useEffect, useRef, useState, type FormEvent } from "react";
import useSWR from "swr";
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
import { fetcher } from "@/lib/api";

interface PersonSearchProps {
  onPersonSelect: (person: PersonSchema | null) => void;
}

export default function PersonSearch({ onPersonSelect }: PersonSearchProps) {
  const [nameSearchValue, setNameSearchValue] = useState("");
  const [cpfSearchValue, setCpfSearchValue] = useState("");
  const nameSearchRef = useRef<HTMLInputElement>(null);
  const cpfSearchRef = useRef<HTMLInputElement>(null);

  const { data: persons, error: personsError } = useSWR<PersonSchema[]>(
    `/pessoas?nome=${nameSearchValue}&cpf=${cpfSearchValue}`,
    fetcher,
  );

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setNameSearchValue(nameSearchRef.current?.value ?? "");
    setCpfSearchValue(cpfSearchRef.current?.value ?? "");
  };

  useEffect(() => {
    if (!personsError) return;

    onPersonSelect(null);
  }, [personsError, onPersonSelect]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Buscar Pessoa</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSearch}>
          <FieldGroup>
            <div className="flex gap-5">
              <Field>
                <FieldLabel>Nome</FieldLabel>
                <Input ref={nameSearchRef} />
              </Field>
              <Field>
                <FieldLabel>CPF</FieldLabel>
                <Input ref={cpfSearchRef} />
              </Field>
            </div>
            <Field>
              <Button type="submit">Buscar</Button>
            </Field>
          </FieldGroup>
        </form>
        {personsError && <p>Não encontrado.</p>}
        {persons && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>CPF</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {persons.map((person) => (
                <TableRow key={person.id}>
                  <TableCell>{person.name}</TableCell>
                  <TableCell>{person.cpf}</TableCell>
                  <TableCell>
                    <Button onClick={() => onPersonSelect(person)}>
                      Selecionar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
