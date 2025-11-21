import { useState } from "react";
import type { PersonSchema } from "@/lib/schema-types";
import PersonSearch from "@/components/domain/PersonSearch";
import VaccineCard from "@/components/domain/VaccineCard";

export default function Home() {
  const [selectedPerson, setSelectedPerson] = useState<PersonSchema>();

  const handlePersonSelect = (person: PersonSchema | null) => {
    setSelectedPerson(person ?? undefined);
  };

  return (
    <div className="space-y-8">
      <div className=" pt-5">
        <h1 className="text-4xl font-semibold tracking-tight">Consulta de Cartão de Vacinação</h1>
        <p className="text-muted-foreground">Gerenciador de Cartões de Vacinação</p>
      </div>

      <PersonSearch onPersonSelect={handlePersonSelect} />
      {selectedPerson && <VaccineCard person={selectedPerson} />}
    </div>
  );
}
