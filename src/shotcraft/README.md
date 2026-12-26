# Biblioteca Shotcraft

150 animaciones tomadas de [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft)
(commit `ab34074`, licencia Apache 2.0, ver `LICENSE`).

- `demos/<categoría>/<ficha>/`: las animaciones. Se ven en Studio, carpeta "Shotcraft".
- `demos/_fixtures/`: piezas compartidas. `Look` (paletas, escenario con luces, polvo, brillos,
  texto que aparece), `Polish` (curvas, sombras, grano, viñeta, desenfoque por velocidad),
  `PageCam2D` (cámara sobre capturas), `Brand` (logo y marca de ejemplo).
- `assets/lib/`: subtítulos, números que giran, cortes con flash, tarjetas de video, cámara.
- `Toma.tsx`: mete cualquier animación en un video de otro tamaño o fps.
- `catalogo.ts`: índice generado con `node scripts/generar-catalogo.mjs`.
- `docs/shotcraft/`: planchas con la vista previa de todas, fichas y guías (en chino).

```tsx
<Sequence durationInFrames={240}>
  <Toma componente={BlurSlide} ajuste="contener" fondo="#f4efe6" />
</Sequence>
```

Para usar una animación con textos y marca propios, copiarla a la carpeta del video y editar la copia.

## Cambios respecto del original

- Fuentes de macOS reemplazadas por Inter y JetBrains Mono (`fuentes.ts`).
- Se quitaron variables sin usar y el demo `clipcard-looping`, que necesita un video propio.

## Audio (`public/shotcraft/`)

Música y efectos de Mixkit, con su licencia gratuita, no con la Apache 2.0. Solo se trajeron
los que tienen origen identificado:

| Archivo | Original |
|---|---|
| musica/cat-walk (~129 BPM) | Cat Walk, Arulo |
| musica/g-eazy-nba-type (~86 BPM) | G Eazy NBA type, Arulo |
| musica/house-vibez (~123 BPM) | House Vibez, Lily J |
| musica/tonight-hiphop (~103 BPM) | Tonight, Michael Ramir C. |
| efectos/click-camera | Camera shutter click |
| efectos/transition-soft | Air zoom vacuum |
| efectos/transition-snap | Fast transitions swoosh |
| efectos/swoosh-quick | Fast small sweep transition |
| efectos/whoosh-fast | Fast whoosh transition |
| efectos/impact-cine | Cinematic whoosh deep impact |
