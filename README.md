# Dev Planner Pessoal — MVP (Vídeo da AEP)

Aplicação **frontend** (React + Vite) que implementa exatamente o escopo descrito no resumo:
- **Quadros Kanban** (múltiplos) com colunas **A Fazer / Fazendo / Feito**;
- **Tarefas** com **prioridade**, **horas** e **pontos**;
- **Movimentação** por **drag & drop** entre colunas;
- **Gamificação**: pontos somados para tarefas em **Feito** (dinâmico, sem "farmar");
- **Estatísticas**: total/concluídas, **% concluído**, **horas dedicadas**, **pontos**;
- **Persistência local** via `localStorage` (não requer backend).

## Como rodar

1. Instale o Node.js (v18+).  
2. Na pasta do projeto, rode:
   ```bash
   npm install
   npm run dev
   ```
3. Acesse o endereço mostrado (por padrão, `http://localhost:5173`).

## Pitch sugerido (3–5 min)

- **Problema**: muitos prazos e atividades; ferramentas genéricas pouco adaptadas ao estudante.  
- **Solução**: Dev Planner Pessoal com Kanban + Gamificação.  
- **Demo**: criar um quadro, adicionar tarefas, mover para *Feito* e mostrar estatísticas/pontos.  
- **Impacto**: mais disciplina, motivação e visão de progresso.

## Observação
Este MVP não inclui login ou backend por escolha **consciente de escopo**: atende **exatamente** o que foi prometido no resumo (nem mais, nem menos) e é ideal para demonstração no vídeo.