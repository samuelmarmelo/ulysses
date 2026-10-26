# Mapa no rodapé global

> **Atualizado em 2026-10-26:** o título do rodapé passou a ser a base de operações, **Jurujuba Iate Clube**, com o mapa apontando para o clube; a sede (Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu) aparece na linha "Sede e ULOG". Ver `docs/cookie-banner-e-sede.md`. O texto abaixo é o registro histórico.

O componente `assets/js/components/site-footer.ts` concentra o rodapé institucional e o widget incorporado do Google Maps. O título exibido no rodapé é **Rua Dep. Jorge Cury, 21 – Itaipu, Niterói – RJ, CEP 24346-098**, com hífen convencional e sem quebra artificial em larguras usuais. O mapa continua utilizando a localização institucional em Itaipu, Niterói ( Rua Dep. Jorge Cury, 21 – Itaipu, Niterói – RJ, CEP 24346-098 ).

O mapa é carregado de forma preguiçosa (`loading="lazy"`), possui título acessível e é acompanhado por um link alternativo para a pesquisa da localização no Google Maps. O componente foi integrado à homepage, às páginas de Operação, Turismo, Frota e detalhes de embarcação. As páginas institucionais também o recebem no retorno comum de seus modelos.

| Elemento | Decisão |
| --- | --- |
| Origem do mapa | Google Maps Embed por consulta de localização, sem chave exposta no cliente. |
| Acessibilidade | `title` no iframe e link alternativo para abrir o mapa. |
| Responsividade | Grade em duas colunas no desktop e pilha vertical no mobile. |
| Segurança | `referrerpolicy="no-referrer-when-downgrade"`; CSP existente já permite `https:` para o iframe. |

## Conferência visual

A prévia da página de Operação confirmou o rodapé após o conteúdo institucional, o mapa carregado na área de Itaipu, o link **Abrir no Google Maps** e a disposição em duas colunas no desktop.

Na medição desktop, o título `Rua Dep. Jorge Cury, 21 – Itaipu, Niterói – RJ, CEP 24346-098` usou `white-space: nowrap`, apresentou uma única linha e não causou overflow horizontal.

Em 390 px, o título manteve a grafia com hífen, adaptou a regra de espaço em branco para `normal`, permaneceu em uma linha útil de 286 px e não causou overflow horizontal.
