# REGRAS DE DOCUMENTAÇÃO — Template Base Site

> Padrões obrigatórios para documentar qualquer alteração neste projeto.

---

## 1. Comentários no Código

### HTML — Seções

Toda seção HTML deve ter um comentário de bloco identificador:

```html
<!-- ══════════════════════════════════════════════════════════
     NOME DA SEÇÃO
══════════════════════════════════════════════════════════ -->
<section class="nome-section">
```

### CSS — Agrupamento

Cada grupo de componentes no CSS deve ter um cabeçalho:

```css
/* ════════════════════════════════════════════════════════════
   NOME DO COMPONENTE
   ════════════════════════════════════════════════════════════ */
.componente { ... }
```

### TypeScript — Módulos e Componentes

Cada função/módulo deve ter comentário de bloco. Componentes reutilizáveis devem declarar seu uso:

```typescript
/* ══════════════════════════════════════════════════════════
   NOME DO MÓDULO — Safe Widget, reutilizável
   Uso: importar initNome() em qualquer página.
   Elemento alvo: #nome-container
════════════════════════════════════════════════════════════ */
export function initNome(containerId = "nome-container"): void {
  // ...
}
```

---

## 2. Convenção de Nomenclatura CSS (BEM)

Use BEM (Block Element Modifier):

```css
/* Block */
.servico-card { }

/* Element */
.servico-card__titulo { }
.servico-card__preco { }

/* Modifier */
.servico-card--destaque { }
.servico-card--desabilitado { }
```

**Regras:**
- Classes em português (`servico-card`, não `service-card`) — exceto utilitários genéricos
- Duas hífens para modificadores (`--`)
- Dois underscores para elementos (`__`)
- Sem aninhamento de BEM além de dois níveis (`.card__header__title` é errado)

---

## 3. Padrão de Commits Git

### Formato

```
<tipo>(<escopo>): <descrição curta em português>
```

### Tipos

| Tipo       | Quando usar                                           |
|------------|-------------------------------------------------------|
| `feat`     | Novo recurso ou seção                                 |
| `fix`      | Correção de bug                                       |
| `style`    | Ajuste visual, CSS, espaçamento (sem mudança de lógica) |
| `perf`     | Melhoria de performance (compressão, lazy load, etc.) |
| `content`  | Atualização de texto, imagem ou conteúdo              |
| `docs`     | Atualização de documentação (MD files)                |
| `chore`    | Configuração, dependências, build                     |
| `refactor` | Refatoração sem mudança de comportamento              |
| `fix-lgpd` | Correção relacionada à conformidade LGPD              |

### Exemplos

```bash
feat(hero): adiciona badge de garantia de 7 dias
fix(faq): corrige accordion que não fecha em mobile
style(navbar): ajusta espaçamento do logo em mobile
perf(hero): converte hero-foto.png para webp (67% menor)
content(sobre): atualiza texto com história real da empresa
docs(checklist): atualiza checklist com itens de acessibilidade
chore(fonts): adiciona DM Sans woff2 auto-hospedada em public/fonts/
refactor(css): move estilos de governança inline para style.css
fix-lgpd(cookies): cookies de analytics agora carregam após consentimento
```

### Disciplina de commits

- **Um commit por funcionalidade** — nunca agrupar mudanças não relacionadas
- **Sempre push após commit** — aciona rebuild automático no CPanel via GitHub Actions
- **Verificar antes de commitar**: nenhum `console.log`, nenhuma chave de API, nenhuma imagem não otimizada

---

## 4. Safe Widget — Padrão de Documentação

Toda função de inicialização de componente deve seguir o Safe Widget Pattern e ser documentada conforme o modelo abaixo. Ausência do elemento não pode causar erros.

```typescript
/* ══════════════════════════════════════════════════════════
   NOME DO COMPONENTE — Safe Widget
   Descrição em uma linha do que faz.
════════════════════════════════════════════════════════════ */
function initComponente(): void {
  // 1. Guard: sai silenciosamente se o elemento não existir
  const el = document.getElementById("componente-id");
  if (!el) return;

  // 2. Lógica isolada
  // ...
}
```

---

## 5. Componentes Reutilizáveis — Padrão de Documentação

Componentes exportados em `assets/js/components/` devem declarar:
1. O que fazem (uma linha)
2. O elemento HTML que ocupam (ID do container)
3. Como importar e usar

```typescript
/* ══════════════════════════════════════════════════════════
   COMPONENTE NOME — Safe Widget, reutilizável
   O que faz: descrição de uma linha.
   Uso: importar initNome() em main.ts; todas as páginas compartilham esse entry point.
   Container: <div id="nome-container"></div> no HTML.
════════════════════════════════════════════════════════════ */
export function initNome(containerId = "nome-container"): void {
  try {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.outerHTML = getNomeHTML();
    // ... lógica de interação
  } catch { /* isolado */ }
}
```

---

## 6. Registro de Alterações

Toda alteração relevante deve ser documentada no `DOCUMENTACAO.md` na seção de histórico (adicionar se não existir):

```markdown
## Histórico de Alterações

### YYYY-MM-DD
- feat: adicionada seção de blog com carrossel
- fix: corrigido bug no formulário de contato no Safari
```

---

## 7. Atualização Obrigatória de Documentos LGPD

Sempre que qualquer ferramenta de terceiro for adicionada ou removida, **atualizar imediatamente**:

1. `politica-de-privacidade.html` — seção "Com quem compartilhamos"
2. `politica-de-cookies.html` — tabelas de cookies correspondentes
3. `inject/header.html` ou `inject/footer.html` — código da ferramenta
4. Data de "Última atualização" nos dois documentos de governança

---

## 8. Atualização do Sitemap

Toda nova página HTML adicionada deve ser registrada no `sitemap.xml`:

```xml
<url>
  <loc>https://seusite.com.br/nova-pagina</loc>
  <lastmod>YYYY-MM-DD</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.7</priority>
</url>
```

---

## 9. Versionamento Semântico de Assets

Ao atualizar qualquer arquivo CSS ou JS referenciado diretamente no HTML, incrementar a versão no atributo `href`/`src`:

| Tipo de mudança | Exemplo |
|-----------------|---------|
| Correção visual pequena (`PATCH`) | `?v=1.0.0` → `?v=1.0.1` |
| Novo componente ou seção (`MINOR`) | `?v=1.0.1` → `?v=1.1.0` |
| Reestruturação completa (`MAJOR`) | `?v=1.1.0` → `?v=2.0.0` |

---

## 10. Soft Delete — Nunca Excluir Conteúdo Estrutural

É **proibida** a exclusão de arquivos, seções ou componentes estruturais. Toda remoção deve ser um soft delete:

- **Arquivo**: mover para branch `archived/nome-feature`
- **Seção HTML**: comentar com marcação clara
  ```html
  <!-- ARQUIVADO 2025-01-15: seção removida a pedido do cliente
  <section class="secao-antiga">...</section>
  -->
  ```
- **Função JS/TS**: marcar com `// @deprecated — não remover`

---

## 11. Reforços de Processo

- **Antes de iniciar**: verificar alterações, commits e contexto anteriores no GitHub
- **Commit por funcionalidade**: um commit atômico por feature, nunca agrupar
- **Componentes independentes**: ausência não quebra; presença conecta normalmente
- **Antecipar erros**: prever e remediar problemas antes de acontecerem
- **Push após cada commit**: rebuild automático via GitHub Actions
- **Qualidade acima de velocidade**: tempo de entrega é secundário
- **Atualizar documentação**: toda mudança estrutural atualiza os arquivos MD
