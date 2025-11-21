import useSWR from "swr";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetcher } from "@/lib/api";
import type {
  PersonSchema,
  VaccineCardSchema,
  VaccineRecordSchema,
  VaccineSchema,
} from "@/lib/schema-types";

const doseLabels = [
  "1ª Dose",
  "2ª Dose",
  "3ª Dose",
  "1º Reforço",
  "2º Reforço",
];

interface VaccineCardProps {
  person: PersonSchema;
}

export default function VaccineCard({ person }: VaccineCardProps) {
  const { data: cards } = useSWR<VaccineCardSchema[]>(
    person ? `/pessoas/${person.id}/cartoes` : null,
    fetcher,
  );

  const groupedCards = cards?.map((card) => {
    const vaccines = new Map<number, VaccineSchema>();

    const groupedRecords = new Map<VaccineSchema, VaccineRecordSchema[]>();
    for (const record of card.records) {
      if (!vaccines.has(record.vaccine.id)) {
        vaccines.set(record.vaccine.id, record.vaccine);
      }
      const vaccine = vaccines.get(record.vaccine.id)!;

      if (!groupedRecords.has(vaccine)) {
        groupedRecords.set(vaccine, [record]);
      } else {
        groupedRecords.get(vaccine)!.push(record);
      }
    }

    return {
      ...card,
      records: groupedRecords,
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cartões de Vacina</CardTitle>
        <CardDescription>
          Informações de vacinação para {person.name}.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <div className="flex gap-5">
            <Field>
              <FieldLabel>Nome</FieldLabel>
              <Input disabled value={person.name} />
            </Field>
            <Field>
              <FieldLabel>CPF</FieldLabel>
              <Input disabled value={person.cpf} />
            </Field>
          </div>
        </FieldGroup>

        {cards && groupedCards ? (
          <Tabs defaultValue={cards?.[0]?.name} className="w-full mt-4">
            <TabsList>
              {cards.map((card) => (
                <TabsTrigger key={card.vaccineCardId} value={card.name}>
                  {card.name}
                </TabsTrigger>
              ))}
            </TabsList>
            {groupedCards.map((card) => (
              <TabsContent key={card.vaccineCardId} value={card.name}>
                <div className="flex justify-center w-full">
                  <Table containerClass="w-fit" className="w-fit">
                    <TableHeader>
                      <TableRow>
                        <TableHead></TableHead>
                        {Array.from(card.records).map(([vaccine, _]) => (
                          <TableHead key={vaccine.id}>
                            {vaccine.name}
                            <br />({vaccine.manufacturer})
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {doseLabels.map((dose, index) => (
                        <TableRow key={dose}>
                          <TableCell>{dose}</TableCell>
                          {Array.from(card.records).map(
                            ([vaccine, records], i) => {
                              const record = records.find(
                                (r) =>
                                  r.vaccine.id === vaccine.id &&
                                  r.dose === index + 1,
                              );

                              return (
                                <TableCell key={i}>
                                  {record ? record.date : "-"}
                                </TableCell>
                              );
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
          <p>Nenhum cartão de vacina encontrado.</p>
        )}
      </CardContent>
    </Card>
  );
}
