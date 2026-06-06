# Fabric Invaders — Especificación del juego

> **Autores:** Nelson López (especificación) · GitHub Copilot (implementación)

---

## 1. Visión general

**Fabric Invaders** es un juego tipo Space Invaders embebido en la `HomePage` de una aplicación publicada en Microsoft Fabric.  
El juego es 100% cliente: no requiere backend propio y se ejecuta íntegramente en el navegador.

La aplicación base usa el framework **Rayfin** para autenticación con Microsoft Fabric (SSO).  
El juego solo es accesible a usuarios autenticados (el auth guard de Rayfin permanece intacto).

---

## 2. Stack técnico

| Elemento | Tecnología |
|---|---|
| Framework app | React 19 + Vite 7 + TypeScript |
| Auth | Rayfin (`@microsoft/rayfin-auth-provider-fabric`) |
| Motor de juego | **Phaser 3** |
| Estilos | Tailwind CSS 4 |
| Despliegue | Microsoft Fabric (Static Web App) |

---

## 3. Recursos gráficos

Los iconos usados como enemigos provienen del archivo:

```
src/assets/images/microsoft-fabric-architecture-icons.excalidrawlib
```

Este archivo contiene iconos de Microsoft Fabric en formato Excalidraw (`line`, `ellipse`, `rectangle` con coordenadas y colores).  
Los iconos se renderizan al vuelo en `HTMLCanvasElement` con Canvas 2D API al arrancar el juego.

El logotipo de dataxbi usado en la pantalla de inicio:

```
src/assets/images/logo.jpg
```

### 3.1 Iconos usados como enemigos (~20)

Los siguientes iconos del archivo `.excalidrawlib` se usan como enemigos del juego:

| Nombre | Puntos por kill |
|---|---|
| Lakehouse | 30 |
| Warehouse | 30 |
| Eventhouse | 30 |
| KQL Database | 20 |
| SQL Database | 20 |
| Notebook | 20 |
| Pipeline | 20 |
| Power BI | 10 |
| Semantic Model | 10 |
| Report | 10 |
| Dataflows Gen2 | 10 |
| Eventstream | 20 |
| OneLake | 30 |
| Copilot | 30 |
| Real-Time Dashboard | 20 |
| Activator | 20 |
| Data Factory | 20 |
| Data Engineering | 20 |
| Data Science | 20 |
| Spark Job Definition | 20 |

---

## 4. Mecánicas del juego

### 4.1 Jugador
- Nave en la parte inferior de la pantalla.
- **Movimiento:** teclas de flecha izquierda/derecha o A/D.
- **Disparo:** barra espaciadora o flecha arriba. Máximo 2 balas activas simultáneas.
- **Vidas:** 3 vidas. Se pierde una vida al ser impactado por bala enemiga.

### 4.2 Enemigos (iconos Fabric)
- Formación en bloque de **5 columnas × 4 filas** (20 enemigos por oleada).
- El bloque se mueve horizontalmente; al tocar el borde, desciende un escalón y cambia de dirección.
- La velocidad de movimiento aumenta al reducirse el número de enemigos vivos.
- Los enemigos disparan de forma aleatoria hacia abajo.
- Si un enemigo llega al nivel de la nave del jugador, se pierde la partida.

### 4.3 Oleadas
| Oleada | Velocidad base | Cadencia disparos enemigos |
|---|---|---|
| 1 | Lenta | Baja |
| 2 | Media | Media |
| 3 | Rápida | Alta |

- Tras superar las 3 oleadas se muestra la pantalla de victoria.
- Entre oleadas se muestra un breve mensaje de "Oleada X / 3".

### 4.4 Puntuación
- Cada enemigo eliminado suma puntos según la tabla del apartado 3.1.
- El score se muestra en el HUD durante la partida y en la pantalla de fin.

### 4.5 Condición de derrota
- El jugador pierde todas las vidas, **o**
- Un enemigo alcanza la fila de la nave.

### 4.6 Sonido
- El juego incluye **solo efectos de sonido**; no hay música de fondo.
- Se reproducen SFX cortos para:
  - disparo del jugador,
  - impacto sobre enemigo,
  - impacto sobre el jugador,
  - limpieza de oleada,
  - victoria,
  - derrota.
- El audio se activa dentro de Phaser y arranca con la primera interacción del usuario para evitar bloqueos del navegador.

---

## 5. Pantallas

| Pantalla | Descripción |
|---|---|
| **Menú** | Logo dataxbi centrado arriba, título "FABRIC INVADERS", instrucciones de controles, `[ENTER]` para iniciar |
| **Juego** | Canvas con HUD (score arriba izquierda, vidas arriba derecha) |
| **Game Over** | "GAME OVER" o "¡VICTORIA!" + score final, `[ENTER]` para reiniciar |

---

## 6. Arquitectura de código

### 6.1 Archivos nuevos

```
src/
  game/
    iconRenderer.ts          # Convierte elementos excalidraw → HTMLCanvasElement
    audio.ts                 # Carga y reproducción de efectos de sonido
    config.ts                # Phaser.Types.Core.GameConfig
    FabricInvaders.ts        # Instancia Phaser.Game y gestiona su ciclo de vida
    scenes/
      BootScene.ts           # Carga excalidrawlib, pre-renderiza texturas
      MenuScene.ts           # Pantalla de inicio
      GameScene.ts           # Lógica principal del juego
      GameOverScene.ts       # Pantalla de fin
    entities/
      Player.ts              # Sprite nave del jugador
      EnemyGrid.ts           # Gestión de la formación enemiga
      Bullet.ts              # Balas del jugador y enemigas
  components/
    GameCanvas.tsx           # Wrapper React: monta/desmonta Phaser.Game en un div
```

### 6.2 Archivos modificados

| Archivo | Cambio |
|---|---|
| `package.json` | Añadir `phaser` como dependencia de producción |
| `vite.config.ts` | Plugin para importar `.excalidrawlib` como JSON |
| `src/pages/HomePage.tsx` | Reemplazar placeholder por `<GameCanvas />` |
| `src/game/FabricInvaders.ts` | Habilitar audio en Phaser |
| `src/game/scenes/GameScene.ts` | Disparar SFX en eventos de juego |
| `src/game/scenes/MenuScene.ts` | Reproducir sonido de inicio / confirmación |
| `src/game/scenes/GameOverScene.ts` | Reproducir sonido de victoria o derrota |
| `AGENTS.md` | Referencia a este documento + convención de commits |

### 6.3 Archivos que NO se tocan

- Todo lo dentro de `rayfin/`
- `src/hooks/AuthContext.tsx`
- `src/services/`
- `src/components/AuthPage.tsx`
- `src/main.tsx`
- `src/App.tsx`
- `manifest.json`, `.env.local`, `.mcp.json`

---

## 7. Convención de commits

| Tipo de cambio | Autor | Co-autor |
|---|---|---|
| Especificación / docs escritos por el usuario | `Nelson López <nelson.lopez@dataxbi.com>` | `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>` |
| Código generado por Copilot sin edición del usuario | `Copilot <223556219+Copilot@users.noreply.github.com>` | — (sin co-autor) |

---

## 8. Consideraciones adicionales

- El canvas del juego ocupa toda la pantalla disponible en la `HomePage`.
- El juego se pausa automáticamente si la pestaña pierde el foco (`visibilitychange`).
- Se respeta el `signOut` button existente en la `HomePage`.
- No se necesita persistencia: no hay localStorage ni backend para scores.
