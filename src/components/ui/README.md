# RanTech UI base

Componentes sem copy de produto, projetados para composição em páginas futuras.

- `Button`: ação com variantes primary, secondary, outline, ghost, whatsapp e diagnostic; suporta `loading`.
- `Card`: superfície default, interactive, glass, metric, case ou service; controles internos mantêm a semântica correta.
- `Badge`: rótulo neutral, premium, live ou recommended.
- `Container` e `Section`: largura, gutters e ritmo vertical responsivos.
- `Heading`: tamanho visual separado do nível semântico do título.
- `Input` e `Textarea`: label, descrição, erro, sucesso, disabled e ARIA integrados.
- `Accordion`: lista de disclosures acessível, single ou multiple, controlada ou não.
- `Modal`: controlado por `open`, com foco contido, Escape e clique fora para fechar.
- `Tabs`: tablist controlada ou não, com setas, Home e End.

Tokens ficam em `src/styles/tokens.css`. A classe `dark` no elemento raiz ativa o tema escuro; o `ThemeProvider` existente é o responsável por ela.
`n- `Grid`: grade responsiva de 1–4 colunas para conteúdos repetíveis.`n`nBreakpoints: sm 640px, tablet/md 768px, desktop/lg 1024px, xl 1280px e wide 1440px.
