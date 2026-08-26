# Serviços de Operação em coluna única

Os seis serviços institucionais de Operação permanecem com as imagens WebP e os títulos existentes. A seção passou a uma composição vertical centralizada: a introdução aparece acima dos serviços e os cards reutilizáveis ocupam uma coluna única de largura controlada, permitindo leitura direta em desktop, tablet e mobile.

Cada card de Serviço é uma ação contextual acessível para o contato da própria página. Depois da sequência, o CTA **“Falar com a equipe”** permanece disponível. O wrapper `atlas-segment-services__content` é independente e mantém cards e ação agrupados, sem alterar a estrutura da Hero, dos diferenciais, da frota ou das rotas existentes.

## Verificação

As validações desta atualização confirmam a coluna centralizada, seis cards com imagens preservadas, CTA posterior e títulos internos com `line-height: 1.5em`. A medição responsiva em `390 px` é executada antes da integração.

Em desktop, a seção computou seis cards na mesma coluna, introdução e CTA centralizados e `line-height` de 72,96 px para uma fonte de 48,64 px no título, equivalente a `1.5em`.

Em `390 px`, a seção confirmou seis cards na mesma coluna, CTA posterior com o rótulo correto, razão de `line-height` igual a `1.5`, e largura de documento igual ao viewport, sem overflow horizontal.
