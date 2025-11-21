import { useState, useRef } from "react";
import axios from "axios";
import { Button } from "./components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardDescription, CardHeader } from "./components/ui/card";
import { Field, FieldGroup, FieldLabel } from "./components/ui/field";
import { Input } from "./components/ui/input";
import useSWR from "swr";
import type {
  VaccineCardSchema,
  PersonSchema,
  VaccineSchema,
} from "./lib/schema-types";

const API_URL = "http://localhost:5139/api";

const doseLabels = [
  "1ª Dose",
  "2ª Dose",
  "3ª Dose",
  "1º Reforço",
  "2º Reforço",
];

const fetcher = (url: string) =>
  axios.get(url).then((res) => {
    console.log(res.data);
    return res.data;
  });

function App() {
  // const [cards, setCards] = useState<VaccinationCard[]>([...mockCards]);
  const [selectedPerson, setSelectedPerson] = useState<PersonSchema>();
  const [nameSearchValue, setNameSearchValue] = useState("");
  const [cpfSearchValue, setCpfSearchValue] = useState("");
  const nameSearchRef = useRef<HTMLInputElement>(null);
  const cpfSearchRef = useRef<HTMLInputElement>(null);
  const { data: persons, error: personsError } = useSWR<PersonSchema[]>(
    `${API_URL}/pessoas?nome=${nameSearchValue}&cpf=${cpfSearchValue}`,
    fetcher,
  );
  const { data: cards } = useSWR<VaccineCardSchema[]>(
    selectedPerson ? `${API_URL}/pessoas/${selectedPerson.id}/cartoes` : null,
    fetcher,
  );

  const groupedCards = cards?.reduce((acc, card) => {
    const vaccines = new Map<number, VaccineSchema>();

    for (const record of card.records) {
      if (!vaccines.has(record.vaccine.id)) {
        vaccines.set(record.vaccine.id, record.vaccine);
      }

      acc.set(vaccines.get(record.vaccine.id)!, card);
    }

    return acc;
  }, new Map<VaccineSchema, VaccineCardSchema>());

  return (
    <div className="flex flex-col">
      <Card>
        <CardHeader>Informações do Usuário</CardHeader>

        <FieldGroup className="px-5">
          <div className="flex gap-5">
            <Field>
              <FieldLabel>Nome</FieldLabel>
              <Input disabled value={selectedPerson?.name ?? ""} />
            </Field>
            <Field>
              <FieldLabel>CPF</FieldLabel>
              <Input disabled value={selectedPerson?.cpf ?? ""} />
            </Field>
          </div>
        </FieldGroup>
      </Card>

      {cards && groupedCards ? (
        <Tabs defaultValue={cards?.[0]?.name} className="w-full">
          <TabsList>
            {cards.map((card) => (
              <TabsTrigger key={card.vaccineCardId} value={card.name}>
                {card.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {cards.map((card) => (
            <TabsContent key={card.vaccineCardId} value={card.name}>
              <div className="flex justify-center w-full">
                <Table containerClass="w-fit" className="w-fit">
                  <TableHeader>
                    <TableRow>
                      <TableHead></TableHead>
                      {card.records.map((cardRecord, i) => (
                        <TableHead key={i}>
                          {cardRecord.vaccine.name} <br /> (
                          {cardRecord.vaccine.manufacturer})
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {doseLabels.map((doseLabel) => (
                      <TableRow key={doseLabel}>
                        <TableCell>{doseLabel}</TableCell>
                        {Array.from(groupedCards.entries()).map(
                          ([vaccine, vaccineCard], key) => {
                            const recordMatch = vaccineCard.records.find(
                              (r) =>
                                r.dose == doseLabels.indexOf(doseLabel) + 1 &&
                                vaccineCard.vaccineCardId ==
                                  card.vaccineCardId &&
                                r.vaccine.id == vaccine.id,
                            );

                            if (recordMatch) {
                              return (
                                <TableCell className="font-medium" key={key}>
                                  {doseLabels[recordMatch.dose - 1]} <br /> [
                                  {recordMatch.date}]
                                </TableCell>
                              );
                            }
                            if (
                              vaccineCard.vaccineCardId == card.vaccineCardId
                            ) {
                              return <TableCell key={key}> </TableCell>;
                            }
                          },
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <div className="flex h-40 flex-col items-center justify-center">
          <h2 className="font-bold">Nenhum usuário selecionado</h2>

          <p className="text-">
            Pesquise e selecione um usuário abaixo para ver a carteira de
            vacinação
          </p>
        </div>
      )}

      <Card>
        <CardHeader>Pesquisa de usuário</CardHeader>

        <CardDescription>
          Pesquise usuários no sistema. Quando completa, selecione o usuário da
          lista para ver a carteira de vacinação.
        </CardDescription>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (nameSearchRef.current != null) {
              setNameSearchValue(nameSearchRef.current.value);
            }
            if (cpfSearchRef.current != null) {
              setCpfSearchValue(cpfSearchRef.current.value);
            }
          }}
        >
          <FieldGroup className="px-5">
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

            <div className="flex w-full justify-center">
              <Field>
                <Button type="submit">Pesquisar</Button>
              </Field>
            </div>
          </FieldGroup>
        </form>
      </Card>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>CPF</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {personsError ? (
            <TableRow>
              <TableCell colSpan={2}>Nenhuma pessoa encontrada</TableCell>
            </TableRow>
          ) : persons ? (
            persons.map((person) => (
              <TableRow
                key={person.cpf}
                className="cursor-pointer"
                onClick={() => {
                  setSelectedPerson(person);
                }}
              >
                <TableCell>{person.name}</TableCell>
                <TableCell>{person.cpf}</TableCell>
              </TableRow>
            ))
          ) : null}
        </TableBody>
      </Table>
    </div>
  );
}

export default App;
