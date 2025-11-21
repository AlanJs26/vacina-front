import { useState, type FormEvent } from "react";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  PersonSchema,
  VaccineCardSchema,
  VaccineSchema,
} from "@/lib/schema-types";
import { fetcher } from "@/lib/api";
import { createVaccineRecord } from "@/lib/api";

export default function VaccineRecordManager() {
  const { data: people } = useSWR<PersonSchema[]>("/pessoas", fetcher);
  const { data: vaccines } = useSWR<VaccineSchema[]>("/vacinas", fetcher);
  const { data: cards } = useSWR<VaccineCardSchema[]>("/cartoes", fetcher);

  const [personId, setPersonId] = useState<string>();
  const [vaccineId, setVaccineId] = useState<string>();
  const [vaccineCardId, setVaccineCardId] = useState<string>();
  const [dose, setDose] = useState("1");
  const [applicationDate, setApplicationDate] = useState("");
  const [message, setMessage] = useState("");

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (personId && vaccineId && vaccineCardId && dose && applicationDate) {
      try {
        await createVaccineRecord({
          personId: Number(personId),
          vaccineId: Number(vaccineId),
          vaccineCardId: Number(vaccineCardId),
          dose: Number(dose),
          applicationDate,
        });
        setMessage("Registro de vacina criado com sucesso!");
        // Reset form
        setPersonId(undefined);
        setVaccineId(undefined);
        setVaccineCardId(undefined);
        setDose("");
        setApplicationDate("");
      } catch (error: unknown) {
        setMessage(`Erro ao criar registro de vacina: ${(error as Error).message}`);
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Registrar Vacina</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleCreate} className="space-y-4">
          <FieldGroup>
            <Field>
              <FieldLabel>Pessoa</FieldLabel>
              <Select onValueChange={setPersonId} value={personId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma pessoa" />
                </SelectTrigger>
                <SelectContent>
                  {people?.map((person) => (
                    <SelectItem key={person.id} value={String(person.id)}>
                      {person.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Vacina</FieldLabel>
              <Select onValueChange={setVaccineId} value={vaccineId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma vacina" />
                </SelectTrigger>
                <SelectContent>
                  {vaccines?.map((vaccine) => (
                    <SelectItem key={vaccine.id} value={String(vaccine.id)}>
                      {vaccine.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Cartão de Vacina</FieldLabel>
              <Select onValueChange={setVaccineCardId} value={vaccineCardId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um cartão" />
                </SelectTrigger>
                <SelectContent>
                  {cards?.map((card) => (
                    <SelectItem
                      key={card.id}
                      value={String(card.id)}
                    >
                      {card.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Dose</FieldLabel>
              <Input
                type="number"
                value={dose}
                onChange={(e) => setDose(e.target.value)}
                min={1}
                max={5}
                required
              />
            </Field>
            <Field>
              <FieldLabel>Data de Aplicação</FieldLabel>
              <Input
                type="date"
                value={applicationDate}
                onChange={(e) => setApplicationDate(e.target.value)}
                required
              />
            </Field>
            <Field>
              <Button type="submit">Registrar</Button>
            </Field>
          </FieldGroup>
        </form>
        {message && <p className="mt-4">{message}</p>}
      </CardContent>
    </Card>
  );
}
