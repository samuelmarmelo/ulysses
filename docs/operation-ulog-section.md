# Seção ULOG na página Operação

A página `/operacao/` apresenta uma seção independente sobre a ULOG após os serviços de Operação. O bloco identifica a ULOG como base de apoio terrestre e logístico da Ulysses e explica suas frentes de **transporte terrestre**, **armazenamento de equipamentos** e **preparação e mobilização para a operação marítima**.

O endereço da base é lido de `CONTACT_CONFIG.locationLabel`, evitando uma segunda fonte de verdade. O CTA **Conhecer a ULOG** aponta para `/ulog-apoio-terrestre` e possui nome acessível explícito. O componente retorna uma string vazia quando a configuração mínima de endereço não está disponível, preservando a renderização da página sem o bloco opcional.

A validação mínima desta mudança é feita com `pnpm typecheck`, `git diff --check` e `pnpm validate:ulysses`; o build completo deve ser executado quando o ambiente permitir.
