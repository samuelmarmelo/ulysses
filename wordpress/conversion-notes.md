# Conversão nativa para Elementor

## API local

`const {convertHTML,rewriteURL,mediaPath}=require('./convert-elementor.cjs')`

`convertHTML(html, mediaMap, {namespace:'operacao'})` retorna `{elements,report}`. Use `elements` como conteúdo Elementor; `report.widgets` mapeia cada ID para tag/classe/âncora original. Namespace distinto por página evita colisões quando combinar resultados; IDs são determinísticos por namespace e ordem.

mediaMap aceita chave do pathname original ou src literal, valor `{id,url}`. Imagens não mapeadas permanecem apontando à origem e aparecem em report.unmappedMedia; isso deve ser resolvido antes de publicar. Nenhum upload é feito pelo conversor.

## Estrutura

- main/header/footer/nav/section/article/div e links compostos tornam-se containers Flexbox, largura full, padding/margin/gap inicialmente zero para receber CSS fiel.
- H1-H6 tornam-se heading editáveis.
- Parágrafos, trechos inline, tabelas, dt/dd e legendas tornam-se text-editor, preservando HTML semântico interno e links. Não há página/seção inteira em HTML.
- Imagens tornam-se image; âncoras textuais simples e botões tornam-se button; hr torna-se divider.
- Mapa iframe permanece HTML isolado para preservar URL embed e atributos exatos; google_maps reescreveria consulta e enquadramento. SVG, se houver, é HTML isolado. Não há integração shortcode na fonte atual.
- figure/ul/ol/li/dl usam container div com data-origin-tag e aviso; Elementor não oferece essas tags entre as opções semânticas usuais do container. Um adaptador pode restaurar semântica usando report.widgets.
- Classes originais e marker ulysses-native ficam em _css_classes; âncoras em _element_id. _attributes contém data-origin-tag e ARIA/role/title/data originais.

## Loops e single

Cada .atlas-fleet-grid é substituído integralmente por UM loop-grid. Nenhum card estático da frota é copiado. O placeholder template_id='0' deve ser substituído pelo ID real do Loop Item, depois validado com a versão Elementor instalada.

report.loopPlaceholders identifica variante all/operation/tourism e query_id ulysses_fleet_all / ulysses_fleet_operation / ulysses_fleet_tourism. Configurar consultas CPT embarcação e filtro segmento no destino; query_id apenas marca o ponto de integração, não cria consulta sozinho.

Os nove fragments singles são referências estruturais para gerar UM Single Template dinâmico. Não publicar nove páginas estáticas: converter widgets para dynamic tags ACF/título/featured image no template. Este conversor não cria CPT, ACF, query hooks ou templates remotos.

## Links

Links relativos internos ganham /ulysses/. /frota/{slug}/ vira /ulysses/embarcacoes/{slug}/; /frota/ permanece /ulysses/frota/. Hash local e WhatsApp/mailto/tel externos são preservados. Corrigir as âncoras inexistentes na origem continua sendo decisão separada documentada.

## CSS e comportamento que exigem adaptação

Classes do widget ficam no wrapper Elementor, enquanto heading/img/button aparecem internamente. Ajustar seletores filhos diretos e tamanhos/fluxo com report.widgets; não presumir que copiar CSS bruto reproduz o layout. Text-editor conserva a tag interna original, podendo duplicar classes entre wrapper e conteúdo; estilizar conscientemente.

Native button adiciona wrappers .elementor-button e não garante tag button. O menu e cookies precisam adaptador para eventos, aria-expanded, Escape, estados e semântica de botão real. O conversor relata esses widgets. Containers de link usam settings.link, que deve ser validado na instalação Elementor.

## Teste executado

`node work/test-convert-elementor.cjs` passou nas 18 rotas. Verificou unicidade de IDs, retenção de títulos e âncoras, imagens mapeadas, classes/atributos de origem, ausência de cards estáticos e de HTML de página/seção, quantidade de loops e reescrita de links internos.

Esses testes estruturais não comprovam renderização Elementor nem paridade visual. Não foram feitas mutações remotas.
