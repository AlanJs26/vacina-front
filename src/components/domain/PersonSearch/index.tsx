import { useEffect, useRef, useState, type FormEvent } from "react";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { PersonSchema } from "@/lib/schema-types";
import { fetcher } from "@/lib/api";
import { Check, User, Users } from "lucide-react";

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
        <CardTitle className="flex items-center gap-2">
          <Users /> Buscar Pessoa
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSearch}>
          <FieldGroup>
            <div className="grid grid-cols-2 gap-5">
              <Field>
                <FieldLabel>Nome</FieldLabel>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input ref={nameSearchRef} className="pl-9" />
                </div>
              </Field>
              <Field>
                <FieldLabel>CPF</FieldLabel>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input ref={cpfSearchRef} className="pl-9" />
                </div>
              </Field>
            </div>
            <Field>
              <Button type="submit" className="w-full">
                Buscar
              </Button>
            </Field>
          </FieldGroup>
        </form>
        {personsError && <p>Não encontrado.</p>}
        {persons && (
          <div className="space-y-2">
            {persons.map((person) => (
              <div
                key={person.id}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-200 rounded-full">
                    <User className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="font-medium">{person.name}</p>
                    <p className="text-sm text-slate-500">{person.cpf}</p>
                  </div>
                </div>
                <Button onClick={() => onPersonSelect(person)}>
                  <Check className="w-4 h-4 mr-2" />
                  Selecionar
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
