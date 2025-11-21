import { useState, type FormEvent } from "react";
import useSWR, { useSWRConfig } from "swr";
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
  FullVaccineRecordSchema,
  PersonSchema,
  VaccineCardSchema,
  VaccineSchema,
} from "@/lib/schema-types";
import { fetcher } from "@/lib/api";
import { createVaccineRecord } from "@/lib/api";
import { DataTable } from "./DataTable";
import { columns } from "./VaccineRecordColumns";
import { doseLabels } from "@/lib/utils";
import { Plus, Syringe } from "lucide-react";

export default function VaccineRecordManager() {
  const { data: people } = useSWR<PersonSchema[]>("/pessoas", fetcher);
  const { data: vaccines } = useSWR<VaccineSchema[]>("/vacinas", fetcher);
  const { data: cards } = useSWR<VaccineCardSchema[]>("/cartoes", fetcher);
  const { data: records, error: recordsError } = useSWR<
    FullVaccineRecordSchema[]
  >("/vacinacao", fetcher);

  const [personId, setPersonId] = useState<string>("");
  const [vaccineId, setVaccineId] = useState<string>("");
  const [vaccineCardId, setVaccineCardId] = useState<string>("");
  const [dose, setDose] = useState("1");
  const [applicationDate, setApplicationDate] = useState("");
  const [message, setMessage] = useState("");
  const { mutate } = useSWRConfig();

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (personId && vaccineId && vaccineCardId && dose && applicationDate) {
      try {
        await createVaccineRecord({
          personId: Number(personId),
          vaccineId: Number(vaccineId),
          vaccineCardId: Number(vaccineCardId),
          dose: Number(dose),
          applicationDate: new Date(applicationDate).toISOString(),
        });
        setMessage("Registro de vacina criado com sucesso!");
        // Reset form
        setPersonId("");
        setVaccineId("");
        setVaccineCardId("");
        setDose("");
        setApplicationDate("");

        mutate("/vacinacao");
      } catch (error: unknown) {
        setMessage(
          `Erro ao criar registro de vacina: ${(error as Error).message}`,
        );
      }
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus /> Registrar Vacina
            </CardTitle>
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
                  <Select
                    onValueChange={setVaccineCardId}
                    value={vaccineCardId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um cartão" />
                    </SelectTrigger>
                    <SelectContent>
                      {cards?.map((card) => (
                        <SelectItem key={card.id} value={String(card.id)}>
                          {card.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel>Dose</FieldLabel>

                  <Select onValueChange={setDose} value={dose}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma dose" />
                    </SelectTrigger>
                    <SelectContent>
                      {doseLabels.map((dose, index) => (
                        <SelectItem key={index} value={String(index + 1)}>
                          {dose}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel>Data de Aplicação</FieldLabel>
                  <Input
                    type="date"
                    value={applicationDate}
                    onChange={(e) => {
                      setApplicationDate(e.target.value);
                    }}
                    required
                  />
                </Field>
                <Field>
                  <Button type="submit" className="w-full">
                    Registrar
                  </Button>
                </Field>
              </FieldGroup>
            </form>
            {message && <p className="mt-4">{message}</p>}
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Syringe /> Registros de Vacinação
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recordsError && <p>Erro ao carregar registros.</p>}
            {records && <DataTable columns={columns} data={records} />}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
