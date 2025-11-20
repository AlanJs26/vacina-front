import type { Person, VaccinationCard } from "./types";

export const mockPeople: Person[] = [
  {
    name: "Alan",
    cpf: "22222222222",
  },
  {
    name: "Marcos",
    cpf: "33333333333",
  },
  {
    name: "Felipe",
    cpf: "44444444444",
  },
  {
    name: "Marcelo",
    cpf: "55555555555",
  },
];

export const mockCards: VaccinationCard[] = [
  {
    name: "Carteira Nacional de Vacinação",
    records: [
      {
        vaccine: {
          name: "Anti-Polio",
          manufacturer: "Sabin",
        },
        records: [
          {
            dose: 1,
            applicationDate: "12/12/2005",
          },
          {
            dose: 3,
            applicationDate: "1/1/2006",
          },
        ],
      },
      {
        vaccine: {
          name: "BCG",
          manufacturer: "Albert Einstein",
        },
        records: [
          {
            dose: 2,
            applicationDate: "12/12/2005",
          },
          {
            dose: 4,
            applicationDate: "1/1/2006",
          },
        ],
      },
    ],
  },
  {
    name: "Carteira 2",
    records: [
      {
        vaccine: {
          name: "Vacina1",
          manufacturer: "Sabin",
        },
        records: [
          {
            dose: 2,
            applicationDate: "12/12/2005",
          },
          {
            dose: 3,
            applicationDate: "1/1/2006",
          },
        ],
      },
      {
        vaccine: {
          name: "Covid",
          manufacturer: "Albert Einstein",
        },
        records: [
          {
            dose: 1,
            applicationDate: "12/12/2005",
          },
          {
            dose: 4,
            applicationDate: "1/1/2006",
          },
        ],
      },
    ],
  },
];
