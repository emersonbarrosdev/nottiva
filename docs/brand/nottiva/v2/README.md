# Nottiva — Kit de marca v2.0 (Verde Petróleo & Lima 60/30/10)

Evolução cromática aprovada pelo proprietário em 28/12/2026: preserva integralmente a geometria vetorial original da marca Nottiva (folha de notas + check, slogan “Suas ideias em ação.”, tipografia Inter Display em curvas) e atualiza a paleta oficial para o padrão 60/30/10.

O kit histórico [`docs/brand/nottiva/v1/`](../v1/README.md) permanece preservado intacto como baseline histórico e registro permanente do M00.

## Paleta Oficial (60 / 30 / 10)

| Proporção | Nome | HEX | Uso principal |
| :--- | :--- | :--- | :--- |
| **60%** | Branco esverdeado | `#F5F7F4` | Fundos e áreas de trabalho (canvas claro) |
| **30%** | Verde petróleo | `#163D36` | Menu/navegação, cabeçalhos, títulos e identidade visual |
| **10%** | Verde lima | `#D4F06A` | Botões principais, seleção, foco e destaques (**sempre com texto escuro `#163D36`**) |

### Tokens de suporte (contraste WCAG 2.2 AA/AAA)

- Superfície elevada (cards/modais): `#FFFFFF`
- Superfície secundária: `#EBF0EA` / Hover: `#E1E8E0`
- Bordas: `#CFDAD3` (foco: `#163D36`)
- Texto principal: `#163D36` (contraste `10,9:1` em `#F5F7F4` e `11,7:1` em `#FFFFFF`)
- Texto secundário: `#3B5A54` (`6,9:1` em `#F5F7F4`)
- Texto discreto/auxiliar: `#516E68` (`5,0:1` em `#F5F7F4`)
- Contraste do destaque lima: `#163D36` sobre `#D4F06A` (`9,3:1` — AAA) e `#D4F06A` sobre `#163D36` (`9,3:1` — AAA)
- Regra de acessibilidade: **nunca** aplicar texto `#D4F06A` diretamente sobre fundos claros (`#F5F7F4` ou `#FFFFFF`); o verde lima atua como fundo de botões/seleções com texto `#163D36` ou como traço/destaque sobre `#163D36`.

## Arquivos incluídos

- 14 SVG vetoriais em [`svg/`](svg/): assinaturas horizontais e verticais, claras, escuras, digitais escuras, monocromáticas e ícones.
- `icone-digital.svg` é a fonte oficial do `src/favicon.svg` e do `src/favicon.ico` (16 px e 32 px), gerados de forma reproduzível via `node scripts/generate-favicon.cjs`.
- PNGs: o script [`export-png.sh`](export-png.sh) exporta tamanhos de 16, 32, 48, 96, 192, 512 e 1024 px para ícones e 800, 1600, 3200 px de largura para assinaturas.
- Usar versão clara sobre fundos claros (`#F5F7F4` / `#FFFFFF`) e escura sobre fundos em verde petróleo (`#163D36`). Preservar proporção e margem de segurança.
- Não altera gates de publicação, contrato comercial ou serviços externos.
