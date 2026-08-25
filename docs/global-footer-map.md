# Mapa no rodapé global

O componente `assets/js/components/site-footer.ts` concentra o rodapé institucional e o widget incorporado do Google Maps. Ele utiliza a localização já publicada no site: **Jurujuba Iate Clube, Niterói — RJ**.

O mapa é carregado de forma preguiçosa (`loading="lazy"`), possui título acessível e é acompanhado por um link alternativo para a pesquisa da localização no Google Maps. O componente foi integrado à homepage, às páginas de Operação, Turismo, Frota e detalhes de embarcação. As páginas institucionais também o recebem no retorno comum de seus modelos.

| Elemento | Decisão |
| --- | --- |
| Origem do mapa | Google Maps Embed por consulta de localização, sem chave exposta no cliente. |
| Acessibilidade | `title` no iframe e link alternativo para abrir o mapa. |
| Responsividade | Grade em duas colunas no desktop e pilha vertical no mobile. |
| Segurança | `referrerpolicy="no-referrer-when-downgrade"`; CSP existente já permite `https:` para o iframe. |

## Conferência visual

A prévia da página de Operação confirmou o rodapé após o conteúdo institucional, o mapa carregado na área de Jurujuba Iate Clube, o link **Abrir no Google Maps** e a disposição em duas colunas no desktop.
