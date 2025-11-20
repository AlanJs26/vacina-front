export interface Person {
  name: string;
  cpf: string;
}

export interface Vaccine {
  name: string;
  manufacturer: string;
}

export type DoseNumber = 1 | 2 | 3 | 4 | 5;

export interface VaccineRecord {
  dose: DoseNumber;
  applicationDate: string;
}

export interface CardRecord {
  vaccine: Vaccine;
  records: VaccineRecord[];
}

export interface VaccinationCard {
  name: string;
  records: CardRecord[];
}
