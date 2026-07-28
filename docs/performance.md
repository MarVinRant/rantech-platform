# Performance

## Decisões aplicadas

- GSAP é carregado de forma dinâmica após a renderização inicial da Home. O conteúdo principal não depende do runtime de motion para aparecer.
- As animações usam `transform` e `opacity`, são executadas uma vez por trigger e são revertidas quando a Home desmonta.
- O Navbar passou a manter uma única assinatura de rota, em vez de uma assinatura por link de navegação.
- Não foram aplicados `React.memo`, callbacks adicionais ou memoização em componentes estáticos: não havia ganho mensurável que justificasse aumentar a complexidade.
- A Home não usa imagens de conteúdo; as composições são HTML e CSS leves.

## Bundle de referência

Após a Sprint 11, o bundle principal de produção é aproximadamente 91,67 kB gzip. O runtime GSAP está em chunk adiado de aproximadamente 55,93 kB gzip.

## Pendências

- Executar Lighthouse em ambiente de preview/deploy para registrar LCP, INP e CLS reais.
- Reavaliar o chunk de GSAP caso motion passe a ser necessário em páginas além da Home.
- Medir Web Vitals reais antes de aplicar otimizações de renderização adicionais.
