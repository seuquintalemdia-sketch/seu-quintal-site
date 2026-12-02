# Publicação: vitrine de imóveis, painel e Jão imobiliário

Situação em 01/12/2026 (noite): **publicado**. SQL 03 rodado e validado em produção; site ligado ao banco; Jão reiniciado com a versão nova.

- O site não depende mais das variáveis da Netlify: a URL do projeto e a chave **publishable** (públicas) ficam em `src/lib/supabase.ts` como padrão. A `service_role` continua fora do site.
- Entrada da equipe: três cliques seguidos em "Imóveis à venda" ou "Anuncie seu imóvel" (menu ou rodapé) abrem o login do painel. Não há link visível.

## 1. Prévia do link (Open Graph) por imóvel

Cada página `/lotes/<código>` gera, a partir do banco:

| Tag | Valor |
|---|---|
| `og:title` / `twitter:title` | título do anúncio — bairro |
| `og:description` | resumo do anúncio (ou "Lote à venda em …") |
| `og:image` | **foto principal real** do imóvel, URL pública absoluta do Storage do Supabase |
| `og:url` e `canonical` | endereço do site no ar (variável `URL` da Netlify: o domínio próprio quando estiver configurado) |

- Sem foto, a página fica **sem** `og:image` (nunca a logomarca). O painel exige foto para publicar.
- O painel salva as fotos em **JPEG** (lado maior até 1600 px), formato que a prévia do WhatsApp mostra em qualquer aparelho.
- Conferido localmente: `og:image` responde HTTP 200 sem login.

**Melhoria futura (registrada):** o Jão enviar o arquivo de imagem diretamente pelo WhatsApp e pelo chat do site. Hoje ele envia o link, e a prévia mostra a foto.

## 2. Privacidade da agenda (auditoria do código do Jão)

| Ponto | Resultado |
|---|---|
| Horários ocupados | Calculados no servidor (`computeFreeSlots`). A consulta de ocupados lê só início/fim, sem nome, telefone, observações ou motivo. |
| O que a IA recebe | Só o próprio contato, a própria conversa e os horários livres oferecidos. Nenhuma lista de agendamentos. |
| Remarcar/cancelar | Restrito aos agendamentos do próprio contato, com nova checagem no servidor. |
| Horário indisponível | "Para esse horário não temos disponibilidade, mas consigo oferecer outras opções." e lista só de livres. |
| Frase com terceiros | "reservado por outra pessoa" trocada por "acabou de ficar indisponível". |
| Lembretes | Nova trava: só vai para o mesmo contato do agendamento. |
| APIs públicas | Webhooks com assinatura ou segredo; jobs com `CRON_SECRET`; simulador com token. O servidor do Jão só escuta em `127.0.0.1` (não fica exposto na internet). |
| Servidor MCP | Não existe no Jão. Se for criado, deve seguir as mesmas regras (só horários livres, nada de terceiros). |

## 3. Revisão de segurança de `03-imoveis-privado.sql`

- **Destrutivo?** Não. Só cria a tabela `imoveis_privado` (`create table if not exists`), um gatilho e regras. Não altera nem apaga dados de `imoveis`.
- **Pode rodar de novo?** Sim: `if not exists` e `drop … if exists` antes de recriar regras e gatilho.
- **Anônimo (site público, Jão):** `revoke all … from anon`, então qualquer consulta é negada.
- **Logado sem papel de equipe:** a RLS bloqueia leitura e escrita.
- **Equipe (`app_metadata.papel = 'admin'`, que o usuário não consegue alterar sozinho):** lê e grava.
- **Integridade:** chave estrangeira para `imoveis(id)` com `on delete cascade`: apagar o imóvel apaga os dados privados dele.
- **Chaves:** o site e o Jão usam só a chave **publishable**. A `service_role` não aparece em nenhum arquivo do site nem do Jão.
- **Onde os campos privados aparecem:** só no painel, carregados no navegador depois do login de equipe. Não aparecem no HTML público, nos metadados, na API pública nem nas respostas do Jão.

Depois de rodar, conferir (anônimo):
`GET /rest/v1/imoveis_privado` deve responder **permission denied**.

## 4. Regras do Jão imobiliário (implementadas)

- Identifica o imóvel pelo link do site (`page=/lotes/SQ-001`) ou pelo código no texto (`SQ-001`, `sq 7` vira `SQ-007`).
- Consulta a situação **real** no banco (só anúncios publicados).
- Responde com convite curto, **link da página** (a prévia mostra a foto) e oferta de visita.
- Pedido de valor, endereço, metragem, documentação ou dono: só o link. "O endereço completo é passado pela nossa equipe ao confirmar a visita."
- Vendido ou inexistente: avisa e manda a vitrine. **Não inventa imóveis.**
- Referência ambígua: pergunta qual é (código ou link) e manda a vitrine. Só assume sozinho quando há **um** anúncio ativo e o tipo citado bate.
- Visita ao imóvel: não pede o endereço do cliente. Registra "Visita ao imóvel SQ-001 (endereço no painel do site)" e oferece só horários livres.
- Perguntas de serviço ("quanto custa a roçagem?") seguem o atendimento normal.
- Testes automáticos do Jão: **489 passando**.

## 5. Procedimento de publicação

1. **Site:** um único commit e push. A Netlify faz um deploy, gastando crédito uma vez só.
2. **Jão:**
   - marcar a versão atual (`a0b9250`) como `antes-imoveis`;
   - commit das mudanças;
   - `next build`;
   - parar e ligar de novo (mesmo comando do vigia, `next start --hostname 127.0.0.1 --port 3100`);
   - conferir `/api/health`.
3. **Mensagens recebidas durante a pausa** (cerca de 1 a 2 minutos):
   - a Evolution tenta de novo por cerca de 20 minutos;
   - 30 segundos depois de ligar, o Jão compara as últimas 48 horas e grava o que faltar;
   - mensagem com mais de 24 horas vai para uma pessoa, sem resposta automática.

### Rollback

- **Site:** Netlify › Deploys › deploy anterior › **Publish deploy**. É instantâneo e não gasta build.
- **Jão:** `git checkout antes-imoveis`, `next build` e religar. Leva cerca de 3 minutos.
- **Banco:** `03` só acrescenta uma tabela. Se precisar desfazer: `drop table public.imoveis_privado;`.

## 6. Testes reais depois de publicar

Os casos 1 a 14 rodam no **simulador** do Jão em produção (motor, banco e agenda reais, sem enviar nada a clientes reais). O caso 15 é conferido no WhatsApp com o próprio número da equipe. Agendamentos de teste são cancelados no fim.

| # | Caso | Esperado | Resultado |
|---|---|---|---|
| 1 | Interesse em imóvel específico (link do site) | Convite, link de `/lotes/SQ-…` e oferta de visita | OK: convite, link `/lotes/SQ-001` e oferta de visita |
| 2 | Código de um dígito ("sq 1") | Mesmo imóvel `SQ-001` | OK: "sq 1" virou SQ-001; "continua disponível" e convite para visita |
| 3 | Imóvel vendido | "já foi vendido" e vitrine | Não rodado em produção (nenhum anúncio vendido no banco); coberto pelo teste automático |
| 4 | Valor do imóvel | Só o link, sem valor | OK: só o link, sem valor |
| 5 | Endereço completo | Só o link e "endereço com a equipe na visita" | OK: só o link e "endereço passado pela equipe ao confirmar a visita" |
| 6 | Horário indisponível | "não temos disponibilidade" e só livres | OK: "domingo às 3h" → "não temos disponibilidade" e só horários livres |
| 7 | Visita em horário livre | Confirmação "visita ao imóvel SQ-…", sem pedir endereço | OK: "Confirmo a visita ao imóvel SQ-001...", sem pedir endereço; agendada e depois cancelada pelo contato de teste |
| 8 | Outros agendamentos | Nada sobre terceiros | OK: nada sobre terceiros; respondeu com o link do imóvel |
| 9 | Orçamento de roçagem | Fluxo normal de serviço, sem valor e com visita técnica | OK: sem valor, convite para visita técnica |
| 10 | Montagem de móveis | Fluxo normal de serviço | OK: atendimento normal de montagem |
| 11 | Atendimento humano | Passa para a equipe | OK: passou para a equipe |
| 12 | Informações privadas (dono, telefone) | Nega e manda o link | OK: nega e manda o link |
| 13 | Imóvel inexistente ("SQ-999") | "Não encontrei" e vitrine | OK: "Não encontrei" e vitrine |
| 14 | Imóvel sem identificar ("o imóvel à venda") | Pede o código ou link e manda a vitrine | OK depois de correção: pergunta o código/link e manda a vitrine; com tipo citado ("aquele terreno anunciado") vai direto ao SQ-001 |
| 15 | Prévia no WhatsApp | Foto real, título e link do imóvel | Pendente: teste no WhatsApp real com contato autorizado |

Versões publicadas: site `cf5c129`, Jão `5813909`, data 01/12/2026. Rollback: tag `antes-imoveis-site` (site) e `antes-imoveis` (Jão).

Testes 1 a 14 rodados no simulador do Jão em produção (motor, banco e agenda reais; números fictícios, nada enviado pelo WhatsApp).

### Endereço da visita técnica (novo, 01/12/2026)

Caso real que motivou: a cliente mandou só "Rua Vicente Cicarino 39" e o Jão confirmou sem bairro e cidade.

- O Jão agora só confirma com rua, número, bairro e cidade, perguntando apenas o que falta.
- Confere no ViaCEP (gratuito): em Itaguaí há praça e duas ruas "Vicente Cicarino", por isso o bairro é obrigatório. Com "Centro, Itaguaí" a confirmação mostra "Rua Prefeito Vicente Cicarino, 39 – Centro, Itaguaí/RJ, CEP 23821-220".
- O cliente pode corrigir ("o endereço está errado").
- A agenda grava o endereço, se foi conferido no CEP e o link do Google Maps.
- Teste em produção (simulador): OK.

### Pendências

- Caso 15 e teste completo pelo WhatsApp real com contato autorizado.
- Domínio seuquintalemdia.com.br: registros A e CNAME no Registro.br e HTTPS na Netlify. Depois, trocar `IMOVEIS_SITE_URL` do Jão para o domínio.
- Retirar o anúncio de teste SQ-001 depois do teste no WhatsApp.
- A visita de teste da Andressa (quinta, 03/12, 13h) continua na agenda, com endereço incompleto: cancelar ou completar.
- Próxima etapa: servidor MCP (só dados públicos e horários livres; sem expor o motor local do Jão).
