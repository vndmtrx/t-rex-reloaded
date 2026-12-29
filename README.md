# t-rex-reloaded

Versão estendida do clássico **T-Rex Runner** do Chromium, com sistema de combate, defesa, power-ups coletáveis no ar, efeitos sonoros sintetizados via **Web Audio API** e persistência em `localStorage`.

---

## Controles

| Tecla | Ação |
| --- | --- |
| `Espaço` / `↑` | Pular / Iniciar / Reiniciar |
| `↓` | Abaixar |
| `Q` | Selecionar **Escudo** |
| `W` | Selecionar **Fantasma** |
| `E` | Selecionar **Espada** |
| `R` | Selecionar **Magia** |
| `←` | Ativar defesa selecionada (`Q` ou `W`) |
| `→` | Ativar ataque selecionado (`E` ou `R`) |

---

## Mecânicas

- **Defesa (`←`)**:
  - **Escudo (`Q`)**: dura `2s` (cooldown `3s` pós-efeito) e destrói 1 obstáculo ao colidir.
  - **Fantasma (`W`)**: dura `1s` (cooldown `2s` pós-efeito), deixa o dinossauro transparente e intangível a obstáculos (mantendo a coleta de power-ups).
- **Ataque (`→`)**:
  - **Espada (`E`)**: golpe corpo-a-corpo com rastro (`180ms`, cooldown `400ms` pós-efeito).
  - **Magia (`R`)**: projétil arremessável com crescimento progressivo (cooldown `800ms`).
- **Power-ups e Persistência**:
  - Itens surgem no ar em alturas alcançáveis apenas pulando.
  - Recorde (`HI`) e inventário são salvos automaticamente no `localStorage`.
- **Áudio**:
  - Todos os efeitos sonoros (pulo, agachar, espada, magia, escudo, fantasma, coleta, marco de 100 pontos, game over e reinício) são sintetizados em tempo real via Web Audio API, sem arquivos `.mp3` externos.

---

## Executar localmente

```bash
python3 -m http.server 8045
```

Acesse `http://localhost:8045/`.

---

## Créditos e Licença

Este projeto é baseado no código original do **Chromium T-Rex Runner** ([`components/neterror/resources/dino_game/`](https://source.chromium.org/chromium/chromium/src/+/main:components/neterror/resources/dino_game/)) e na extração clássica de [`wayou/t-rex-runner`](https://github.com/wayou/t-rex-runner).

- Código original: `Copyright (c) 2014 The Chromium Authors` — licença BSD-style (veja [LICENSE](LICENSE)).
- Modificações e extensões (`t-rex-reloaded`): `(c) 2026 vndmtrx`.
