# Accessibility

## Medidas verificadas

- A aplicação possui um landmark `main`, header, navegações nomeadas e footer.
- O skip link aponta para `#main-content`.
- As seções da Home usam `aria-labelledby` e headings em ordem hierárquica.
- O menu mobile anuncia estado expandido, fecha com Escape e preserva navegação por teclado.
- Buttons, inputs, tabs, modal e Accordion possuem foco visível e semântica ARIA própria.
- Elementos decorativos usam `aria-hidden`.
- Motion respeita `prefers-reduced-motion`; o conteúdo não depende de animação para existir ou ser compreendido.

## Pendências

- Executar auditoria manual com leitor de tela e teclado em ambiente de preview.
- Rodar auditoria de contraste automatizada após a revisão visual final.
- Revisar o foco inicial e o retorno de foco do menu mobile em uma rodada dedicada, se a navegação móvel ganhar novos controles.
