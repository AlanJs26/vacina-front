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

export default function Admin() {
  return (
    <Tabs defaultValue="people">
      <TabsList>
        <TabsTrigger value="people">Pessoas</TabsTrigger>
        <TabsTrigger value="vaccines">Vacinas</TabsTrigger>
        <TabsTrigger value="cards">Cartões</TabsTrigger>
        <TabsTrigger value="records">Registrar Vacina</TabsTrigger>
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
  );
}
