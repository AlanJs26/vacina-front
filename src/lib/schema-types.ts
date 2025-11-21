export interface PersonSchema {
  id: number;
  name: string;
  cpf: string;
}

export interface VaccineSchema {
  id: number;
  name: string;
  manufacturer: string;
}

export interface VaccineRecordSchema {
  vaccineRecordId: number;
  vaccine: VaccineSchema;
  dose: number;
  date: string;
}

export interface VaccineCardSchema {
  vaccineCardId: number;
  name: string;
  records: VaccineRecordSchema[];
}
