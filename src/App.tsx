import { useState, useEffect } from "react";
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
import type { Person, VaccinationCard } from "./lib/types";
import { mockCards, mockPeople } from "./lib/mock-data";

const API_URL = "http://localhost:5000/api";

const doseLabels = [
  "1ª Dose",
  "2ª Dose",
  "3ª Dose",
  "1º Reforço",
  "2º Reforço",
];

function App() {
  const [cards, setCards] = useState<VaccinationCard[]>([...mockCards]);
  const [selectedPerson, setSelectedPerson] = useState<Person>();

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

      {selectedPerson ? (
        <Tabs defaultValue="Carteira 2" className="w-full">
          <TabsList>
            {cards.map((card) => (
              <TabsTrigger key={card.name} value={card.name}>
                {card.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {cards.map((card) => (
            <TabsContent key={card.name} value={card.name}>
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
                        {card.records.map((cardRecord, key) => {
                          const recordMatch = cardRecord.records.find(
                            (r) => r.dose == doseLabels.indexOf(doseLabel) + 1,
                          );

                          if (recordMatch) {
                            return (
                              <TableCell
                                className="font-medium"
                                key={doseLabel}
                              >
                                {doseLabels[recordMatch.dose - 1]} <br /> [
                                {recordMatch.applicationDate}]
                              </TableCell>
                            );
                          }
                          return <TableCell key={key}> </TableCell>;
                        })}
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

        <FieldGroup className="px-5">
          <div className="flex gap-5">
            <Field>
              <FieldLabel>Nome</FieldLabel>
              <Input />
            </Field>
            <Field>
              <FieldLabel>CPF</FieldLabel>
              <Input />
            </Field>
          </div>

          <div className="flex w-full justify-center">
            <Button>Pesquisar</Button>
          </div>
        </FieldGroup>
      </Card>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>CPF</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockPeople.map((person) => (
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
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default App;
