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
  applicationDate: string;
}

export interface FullVaccineRecordSchema extends VaccineRecordSchema {
  person: PersonSchema
  vaccineCard: Exclude<VaccineCardSchema, "records">
}


export interface VaccineCardSchema {
  id: number;
  name: string;
  records: VaccineRecordSchema[];
}
