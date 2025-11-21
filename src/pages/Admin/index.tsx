import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import PersonManager from "@/components/domain/Admin/PersonManager";
import VaccineManager from "@/components/domain/Admin/VaccineManager";
import VaccineCardManager from "@/components/domain/Admin/VaccineCardManager";
import VaccineRecordManager from "@/components/domain/Admin/VaccineRecordManager";
import { Contact, Syringe, User, Users } from "lucide-react";

export default function Admin() {
  return (
    <>
      <h1 className="text-4xl font-semibold tracking-tight pt-5">Painel de Admin</h1>
      <p className="pb-5 text-muted-foreground">Gerenciador de Cartões de Vacinação</p>

    <Tabs defaultValue="people">
      <TabsList>
        <TabsTrigger value="people" className="flex items-center gap-2">
          <Users className="w-4 h-4" /> Pessoas
        </TabsTrigger>
        <TabsTrigger value="vaccines" className="flex items-center gap-2">
          <Syringe className="w-4 h-4" /> Vacinas
        </TabsTrigger>
        <TabsTrigger value="cards" className="flex items-center gap-2">
          <Contact className="w-4 h-4" /> Cartões
        </TabsTrigger>
        <TabsTrigger value="records" className="flex items-center gap-2">
          <User className="w-4 h-4" /> Registrar Vacina
        </TabsTrigger>
      </TabsList>
      <TabsContent value="people">
        <PersonManager />
      </TabsContent>
      <TabsContent value="vaccines">
        <VaccineManager />
      </TabsContent>
      <TabsContent value="cards">
        <VaccineCardManager />
      </TabsContent>
      <TabsContent value="records">
        <VaccineRecordManager />
      </TabsContent>
    </Tabs>
    </>
  );
}
