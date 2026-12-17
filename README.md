# Naruto Card Gallery

Galeria interativa com quatro estágios do chakra de Naruto Uzumaki: Vazão de Chakra, Modo Sábio, Modo Sábio dos Seis Caminhos e Modo Bárion. Cada card expande para revelar o modo, com a cor de destaque da transformação tingindo a página.

**Deploy:** https://naruto-card-gallery.netlify.app/

<div align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white">
  <img src="https://img.shields.io/badge/Motion-15-FF0055?style=for-the-badge&logo=framer&logoColor=white">
</div>

## Destaques

- **Acessível:** cada card é um botão com `aria-expanded` e `aria-controls`; setas, Home e End navegam entre os cards; foco visível; imagens com texto alternativo; animações respeitam `prefers-reduced-motion`.
- **Responsivo:** accordion horizontal em telas largas e vertical em telas estreitas, de 320px a 2560px.
- **Leve:** imagens geradas em AVIF, WebP e JPEG em quatro larguras, servidas com `<picture>` e `srcset`; a primeira com prioridade alta, as demais sob demanda; fontes auto-hospedadas com `preload`.
- **Seguro:** Content Security Policy sem scripts inline e cabeçalhos de segurança no Netlify.
- **Verificado:** ESLint estrito (TypeScript e acessibilidade), Prettier, testes com Vitest e Testing Library e CI no GitHub Actions.

## Stack

| Camada    | Tecnologia                                       |
| --------- | ------------------------------------------------ |
| UI        | React 19 + TypeScript (modo estrito)             |
| Build     | Vite 8 + vite-imagetools                         |
| Estilo    | Tailwind CSS 4 com design tokens em `@theme`     |
| Animação  | Motion (`LazyMotion` + `domAnimation`)           |
| Qualidade | ESLint 10, typescript-eslint, jsx-a11y, Prettier |
| Testes    | Vitest, Testing Library, jsdom                   |
| Deploy    | Netlify                                          |

## Como rodar

Requer Node.js 22.12 ou superior.

```bash
git clone https://github.com/DevSanthiago/naruto-card-gallery.git
cd naruto-card-gallery
npm ci
npm run dev
```

| Script              | O que faz                                |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento              |
| `npm run build`     | Typecheck e build de produção em `dist/` |
| `npm run preview`   | Serve o build de produção                |
| `npm run lint`      | ESLint                                   |
| `npm run typecheck` | TypeScript sem emitir arquivos           |
| `npm test`          | Testes                                   |
| `npm run format`    | Formata com Prettier                     |

## Arquitetura

O conteúdo fica separado da apresentação e a lógica fica fora do JSX.

```
src/
├── data/chakra-modes.ts      # conteúdo tipado dos modos (texto, cor, imagem)
├── types/                    # contratos de tipo
├── hooks/
│   ├── use-gallery.ts        # card ativo e navegação por teclado
│   └── use-pointer-tilt.ts   # inclinação do card sob o mouse
├── lib/                      # funções puras (navegação, formatação)
├── animations/               # variants e transições do Motion
├── components/
│   ├── gallery/              # galeria, card, painel, imagem, progresso
│   └── layout/               # cabeçalho, rodapé, fundo
├── styles/global.css         # Tailwind, @font-face e tokens
└── app.tsx                   # composição da página
```

A versão exibida no rodapé vem do git: `major.minor` do `package.json` mais o número de commits (`git rev-list --count HEAD`), injetada no build como `__APP_VERSION__`.

## Como adicionar um modo

1. Coloque a imagem em `src/assets/images/`.
2. Adicione um objeto em `src/data/chakra-modes.ts`, importando a imagem com a mesma query das demais (`?w=480;800;1200;1600&format=avif;webp;jpg&as=picture`).
3. Informe `id`, `title`, `era`, `description`, `accent` (cor hexadecimal), `imageAlt` e `imageFocus` (ponto focal do recorte).

O TypeScript valida o formato e os testes verificam ids únicos, cores válidas e texto alternativo.

## Deploy

O `netlify.toml` define o build (`npm run build`), a pasta publicada (`dist`), a versão do Node, o cache de longo prazo para os assets com hash e os cabeçalhos de segurança.

## Licença

Código sob licença MIT. As fontes Bebas Neue, Inter e Yuji Syuku (recortada aos caracteres de うずまきナルト) estão sob a SIL Open Font License (ver `src/assets/fonts/`).

Projeto de fã, sem fins lucrativos. Naruto e seus personagens pertencem a Masashi Kishimoto e à Shueisha.

## Contato

- **GitHub:** [DevSanthiago](https://github.com/DevSanthiago)
- **LinkedIn:** [Johnatan dos Santos Reis](https://www.linkedin.com/in/johnatan-dos-santos-reis-945092b7/)
