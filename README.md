# LetterMind

Jogo de forca moderno feito com React, Vite e Tailwind CSS. O objetivo é descobrir a palavra antes de estourar o limite de erros, com níveis de dificuldade e dicas que consomem tentativas.

## Visão geral

O LetterMind é um hangman em português com interface acessível, teclado virtual e suporte ao teclado físico. As palavras vêm de uma API pública e, se necessário, caem para uma lista local em português. O jogo evita repetir a palavra imediatamente.

## Funcionalidades

- Três dificuldades (Fácil, Médio, Difícil) com tamanhos de palavra e erros máximos diferentes
- Teclado virtual com estado de letras usadas
- Suporte ao teclado físico (A–Z) e reinício com Enter
- Sistema de dicas com custo por dificuldade
- Estatísticas persistentes em `localStorage` (wins, losses, streak, best)
- Seleção de palavra via API com fallback local

## Stack

- React
- Vite
- Tailwind CSS

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Scripts

- `npm run dev`: ambiente de desenvolvimento
- `npm run build`: build de produção
- `npm run preview`: pré-visualização do build
- `npm run lint`: lint do projeto

## Como jogar

- Use o teclado físico (A–Z) ou clique nas letras
- Use o botão **Dica** para revelar uma letra (custa erros conforme a dificuldade)
- Pressione **Enter** ao final da partida para reiniciar

## Dificuldades

| Nível  | Tamanho da palavra | Erros máximos | Custo da dica |
|--------|--------------------|--------------|---------------|
| Fácil  | 4–6                | 8            | 0             |
| Médio  | 6–9                | 7            | 1             |
| Difícil| 9–14               | 6            | 2             |

## Fonte das palavras

O jogo tenta buscar uma palavra aleatória via API. Se houver erro ou a palavra não se encaixar nos filtros de tamanho, ele usa uma lista local em português.

- API: `https://random-word-api.herokuapp.com/word`
- Lista local: `src/data/ptWords.js`

## Estrutura de pastas (resumo)

```
src/
  components/   UI reutilizável
  hooks/        lógica do jogo
  lib/          utilitários (palavras, stats)
  data/         listas de palavras
```

## Personalização rápida

- Adicionar novas palavras: edite `src/data/ptWords.js`
- Ajustar limites do jogo: edite `DIFFICULTIES` em `src/App.jsx`
- Alterar visual: classes Tailwind nos componentes de `src/components/`

---

Feito com carinho para treinar lógica e vocabulário. 🚀
