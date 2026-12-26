import React from "react";
import { Composition, Folder } from "remotion";
import { catalogo } from "./catalogo";
import "./fuentes";

const categorias = [...new Set(catalogo.map((t) => t.categoria))];

// Todas las animaciones de la biblioteca, una carpeta por categoría en Studio.
export const Biblioteca: React.FC = () => (
  <Folder name="Shotcraft">
    {categorias.map((categoria) => (
      <Folder key={categoria} name={categoria}>
        {catalogo
          .filter((t) => t.categoria === categoria)
          .map((t) => (
            <Composition
              key={t.id}
              id={t.id}
              component={t.componente}
              durationInFrames={t.duracion}
              fps={30}
              width={1920}
              height={1080}
            />
          ))}
      </Folder>
    ))}
  </Folder>
);
