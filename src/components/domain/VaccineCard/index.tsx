import useSWR from "swr";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { doseLabels } from "@/lib/utils";
import { Contact, Syringe } from "lucide-react";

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

  console.log(groupedCards)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Contact /> Cartões de Vacinação de {person.name}
        </CardTitle>
        <CardDescription>
          Informações de vacinação para {person.name} (CPF: {person.cpf}).
        </CardDescription>
      </CardHeader>
      <CardContent>
        {cards && groupedCards ? (
          <Tabs defaultValue={cards?.[0]?.name} className="w-full mt-4">
            <TabsList>
              {cards.map((card) => (
                <TabsTrigger key={card.id} value={card.name}>
                  {card.name}
                </TabsTrigger>
              ))}
            </TabsList>
            {groupedCards.map((card) => (
              <TabsContent key={card.id} value={card.name}>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Dose</TableHead>
                        {Array.from(card.records).map(([vaccine]) => (
                          <TableHead key={vaccine.id}>
                            <div className="flex items-center justify-center gap-2">
                              <Syringe className="w-4 h-4" />
                              <div>
                                <p>{vaccine.name}</p>
                                <p className="font-normal text-xs">
                                  ({vaccine.manufacturer})
                                </p>
                              </div>
                            </div>
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {doseLabels.map((dose, index) => (
                        <TableRow key={dose}>
                          <TableCell className="font-medium">{dose}</TableCell>
                          {Array.from(card.records).map(
                            ([vaccine, records], i) => {
                              const record = records.find(
                                (r) =>
                                  r.vaccine.id === vaccine.id &&
                                  r.dose === index + 1,
                              );

                              return (
                                <TableCell key={i}>
                                  {record
                                    ? record.applicationDate
                                    : "-"}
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
