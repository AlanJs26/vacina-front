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
  id: number;
  vaccine: VaccineSchema;
  dose: number;
  date: string;
}

export interface VaccineCardSchema {
  id: number;
  name: string;
  records: VaccineRecordSchema[];
}
