import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css"; // Assuma um CSS básico aqui
import { Button } from "./components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const API_URL = "http://localhost:5000/api"; // Ajuste a porta conforme seu backend

interface Vacina {
  nome: string;
  fabricante: string;
}

type Dose = 1 | 2 | 3 | 4 | 5;

interface RegistroVacina {
  dose: Dose;
  dataAplicacao: string;
}

interface RegistroCarteira {
  vacina: Vacina;
  registros: RegistroVacina[];
}

interface Carteira {
  nome: string;
  registros: RegistroCarteira[];
}

const carteira: Carteira = {
  nome: "Carteira Nacional de Vacinação",
  registros: [
    {
      vacina: {
        nome: "Anti-Polio",
        fabricante: "Sabin",
      },
      registros: [
        {
          dose: 1,
          dataAplicacao: "12/12/2005",
        },
        {
          dose: 3,
          dataAplicacao: "1/1/2006",
        },
      ],
    },
    {
      vacina: {
        nome: "BCG",
        fabricante: "Albert Einstein",
      },
      registros: [
        {
          dose: 2,
          dataAplicacao: "12/12/2005",
        },
        {
          dose: 4,
          dataAplicacao: "1/1/2006",
        },
      ],
    },
  ],
};

const doses = ["1ª Dose", "2ª Dose", "3ª Dose", "1º Reforço", "2º Reforço"];

function App() {
  return (
    <div className="flex flex-col">
      <Table className="w-fit">
        <TableHeader>
          <TableRow>
            <TableHead></TableHead>
            {carteira.registros.map((registro, i) => (
              <TableHead key={i}>
                {registro.vacina.nome} <br /> ({registro.vacina.fabricante})
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {doses.map((dose) => (
            <TableRow key={dose}>
              <TableCell>{dose}</TableCell>
              {carteira.registros.map((registro, key) => {
                const registroVacina = registro.registros.find(
                  (r) => r.dose == doses.indexOf(dose) + 1,
                );

                if (registroVacina) {
                  return (
                    <TableCell className="font-medium" key={dose}>
                      {doses[registroVacina.dose - 1]} <br /> [
                      {registroVacina.dataAplicacao}]
                    </TableCell>
                  );
                }
                return <TableCell key={key}> </TableCell>;
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default App;
