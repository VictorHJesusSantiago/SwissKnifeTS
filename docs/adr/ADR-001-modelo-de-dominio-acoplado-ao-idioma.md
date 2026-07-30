# ADR-001: Modelo de domínio acoplado ao idioma de exibição

Status: Proposed
Date: 2026-07-29

## Context

Os tipos do domínio em [src/types/index.ts](../../src/types/index.ts) codificam valores de negócio
como uniões de string em português:

```ts
severity: 'Crítica' | 'Alta' | 'Média' | 'Baixa'
status:   'Aberta' | 'Em correção' | 'Aceita' | 'Resolvida'   // Vulnerability
status:   'Ativo' | 'Manutenção' | 'Estoque'                   // Asset
status:   'Backlog' | 'Em andamento' | 'Revisão' | 'Concluído' // Ticket
```

Isso cria três problemas concretos:

1. **A app tem i18n (pt/en) mas o modelo só existe em pt-BR.** Traduzir a UI para inglês não
   traduz estes valores — eles aparecem crus na tela e nas exportações.
2. **Os valores viram chaves de lógica.** Há comparações e mapas indexados por acento
   (`severityRank['Crítica']`, `severityClass()` removendo acentos com `.replace('í','i')` para
   derivar nomes de classe CSS). Renomear um rótulo de exibição quebra lógica e estilo.
3. **Persistência.** Estes valores são serializados no `localStorage`. Trocá-los agora invalida
   os dados já salvos dos usuários sem uma migração.

Não foi corrigido durante a auditoria por uma razão de risco explícita: a mudança atravessa
`types/`, ~8 arquivos em `data/`, e 4 páginas grandes (`VulnerabilitiesPage`, `AssetsPage`,
`TicketsPage`, `NamespacesPage`) que **não têm testes de unidade**. A cobertura atual protege
`utils/` e `hooks/`, não as páginas. Um refactor amplo sem essa rede é como se introduzem
regressões silenciosas em filtros, ordenações e contadores.

## Decision

Separar **código de domínio** (estável, neutro de idioma) de **rótulo de exibição** (traduzível):

```ts
// Código estável — é isto que persiste e que a lógica compara.
export type SeverityCode = 'critical' | 'high' | 'medium' | 'low'

// Rótulo vem do i18n, nunca de um literal no modelo.
const SEVERITY_LABEL_KEY: Record<SeverityCode, TranslationKey> = {
  critical: 'severity.critical', high: 'severity.high',
  medium: 'severity.medium', low: 'severity.low',
}
```

A ordenação passa a usar o código (`SEVERITY_ORDER: Record<SeverityCode, number>`) e as classes
CSS passam a derivar do código diretamente (`vuln--${code}`), eliminando o
`normalize`/`replace('í','i')` que existe hoje só para reconstruir um slug a partir do rótulo.

## Consequences

**Positivas**
- A tradução para inglês passa a cobrir os dados, não só os rótulos de interface.
- Rótulos deixam de ser identificadores: mudar um texto não quebra lógica nem CSS.
- Elimina a normalização de acentos usada para derivar classes.
- Ordenação e agrupamento ficam explícitos e testáveis sem depender de idioma.

**Negativas**
- Toca ~15 arquivos, incluindo 4 páginas sem cobertura de unidade.
- Exige migração dos dados já persistidos no `localStorage`.
- Amplia `translations.ts`, que já tem 2081 linhas.

## Migration Path

Expand-contract, em passos verificáveis e cada um entregável isolado:

1. **Expand — adicionar sem remover.** Introduzir os tipos `*Code` e os mapas
   `CODE_FROM_LABEL` / `LABEL_KEY_FROM_CODE` em `src/domain/`. Nada muda em runtime.
2. **Cobrir antes de mover.** Escrever testes de unidade para a lógica de filtro/ordenação/
   contagem de cada página afetada, extraindo essa lógica para `utils/` (que já tem gate de
   cobertura de 80%). Este passo é o que torna os seguintes seguros.
3. **Migrar a leitura.** Fazer a app ler por código, convertendo rótulo→código na fronteira de
   desserialização (`useLocalStorage`), com fallback para dados antigos.
4. **Migrar os dados de mock** em `src/data/*` para códigos.
5. **Migrar a escrita.** Passar a persistir códigos. Manter o conversor de leitura por pelo menos
   uma versão (`APP_VERSION`) para não invalidar dados existentes.
6. **Contract.** Remover as uniões em português de `src/types/index.ts` e o conversor de
   compatibilidade. Remover `normalize()`/`severityClass()` de `VulnerabilitiesPage`.

Critério de pronto: `npm run verify` verde e um teste que renderize a app em `en` e afirme que
nenhum rótulo em português aparece nos dados exibidos.
