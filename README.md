# Roberto Nascimento · Personal Trainer — landing

`start.bat` sobe `python serve.py 2311` (sem cache e com Range, necessário para o vídeo do método) e abre http://localhost:2311.
HTML/CSS/JS puro; interações em `js/script.js`, movimento em `js/motion.js` (GSAP + ScrollTrigger + SplitText + Lenis).

## De onde veio cada coisa
- **Instagram @robertonascimentopersonall** (`raw/_social.py`, `raw/_posts.py`, `raw/_reels.py`, via Playwright com o Edge instalado): bio, posts com legendas (`raw/_posts.json`) e os 22 reels mais recentes (`raw/_caps.json`, vídeos em `raw/reels/`).
- **Textos**: tirados das legendas. Post fixado "Quem é Roberto Nascimento?" (formação, pós em Fisiologia do Exercício e Biomecânica, +10 anos, Personal Trainer Ouro São Roque 2024, especialidades); "Evolução do Leonardo"; "Antes e depois — Ana Flávia Fermiano"; posts da pós em Bodybuilding Coach.
- **Capa**: quadro do reel em que o Roberto treina com halteres (`img/hero.webp`). É vídeo de celular em ambiente escuro, então a nitidez é limitada.
- **Vídeo de treino** (seção "Começar"): reel do agachamento hack com mini band (`video/metodo.mp4`).
- **Paleta**: laranja do logo do tigre, seções claras e escuras alternadas. Sora + Instrument Serif itálica + Inter.
- **Referências de layout**: capa escura centralizada (modelo enviado pelo cliente) + componentes e movimento do projeto Mara Fiori.

## O que tem
Abertura (monograma RN desenhado em linha fina) · capa escura com texto à esquerda e a foto dele em arco à direita · faixa laranja inclinada · "Como funciona" (clara) com 4 cartões que entram um a um numa linha do tempo · sanfona das 5 especialidades (escura) · resultados (clara) em cartões antes → depois (Leonardo, Ana Flávia) + cartão de chamada · "Prazer, Roberto Nascimento" (escura) com a foto do Arnold South America, selo do Instagram clicável e barra de formação · "Monte o seu pedido" (clara) com vídeo de treino → abre o WhatsApp com a mensagem preenchida.
A versão anterior (toda escura, capa centralizada) está guardada em `raw/_v6/`.

**v8** (versão anterior em `raw/_v7_antes_imc/`): cabeçalho aéreo (pílula escura flutuante ao rolar, como o da NYA) · barra de progresso no topo · selo girando "Ouro 2024" na capa e números que contam · faixa que entorta com a velocidade da rolagem · **Desafio da prancha** (seção laranja, depois dos resultados): contagem 3-2-1, cronômetro de 1 minuto, tempo alcançado, recorde salvo no aparelho e botão para mandar o tempo no WhatsApp · **IMC no pedido**: peso + altura geram o IMC com classificação (OMS), régua colorida e explicação; vai junto na mensagem · botão "Quero começar minha consultoria" → abre o WhatsApp, mostra "Pedido enviado!" e em 4 s o formulário recomeça · botão fixo agora é do WhatsApp (verde) e, no celular, há uma barra fixa "Quero começar minha consultoria".

**v9** (versão anterior em `raw/_v8/`): capa com a altura da tela inteira · formulário em 4 páginas (Objetivo → Rotina → IMC → Você) com contador 01/04, barra de progresso, validação do objetivo, "Pedido enviado, Nome!" e contagem de 4 s até recomeçar · acabamento de luxo: grão de filme, anel de cursor, brilho nos botões, foto da capa que se aproxima devagar com reflexo passando, traço desenhado sob "resultado.", cartões de resultado com inclinação 3D, letreiro gigante vazado em "Quem sou", fotos das especialidades com cortina · rodapé novo ("Vamos treinar?", navegação, contato, nome gigante vazado).

**v25** (gerada por `raw/_patch_v25.py` a partir de `raw/_v14/`): parceiros como uma soma (nutrição + recuperação + saúde) · avaliações do Google no modelo da Corpo Lounge, com um cartão de espera; quando o Google Business estiver no ar, preencher `GOOGLE` e `AVALIACOES` no `js/script.js` · formulário com a mesma altura em todas as páginas. Outras versões dos parceiros: `raw/_patch_v15.py` a `_v21.py`.

## Pendências
- **Dr. Tiago**: falta o CRM (e o RQE de endocrinologia) para pôr ao lado do nome. O desconto para alunos da arte ficou fora do site até ele confirmar que pode divulgar.
- **Parceiros**: confirmar textos e uso das fotos com os três.
- **WhatsApp**: (11) 97123-9118, informado pelo cliente. Fica em `WHATS` no topo de `js/script.js` e no link do botão da capa em `index.html`.
- Número do CREF não aparece no perfil.
- Seção "Feedback dos alunos" (depoimentos escritos, prints de mensagens, vídeos curtos): ainda não existe porque não há material; precisa que o Roberto envie, com autorização dos alunos.
- "Presencial na New Concept Academia" vem da marcação de local dos posts: confirmar.
- Capa: a foto veio de uma captura de tela enviada pelo cliente (736 px); o arquivo original do fotógrafo ficaria mais nítido (`img/hero-capa.webp`).
- "4 países" vem das bandeiras da bio (Brasil, Inglaterra, Itália) e do destaque "Consultoria" (França/Reino Unido): confirmar.
- Os textos das 4 etapas do método foram redigidos a partir da frase dele ("prescrito, periodizado e acompanhado"): confirmar.
- Autorização de imagem dos alunos que aparecem (Leonardo, Ana Flávia e os alunos dos reels).
- Uma foto profissional do Roberto na academia melhoraria a capa: basta trocar `img/hero.webp`.

## Portfólio (`portfolio.html` e `portfolio_roberto_nascimento.pdf`)
Deck de 10 páginas 16:9 (1440x810) no formato do portfólio da DC Usinagem (fundo preto, molduras e caixas com borda, Michroma + Manrope),
em laranja. Estrutura pedida em 09/12/2026: capa · 01 Apresentação (quem sou + formação e especializações) · 02 Metodologia (etapas e
princípios + diferenciais) · 03 Parceiros · 04 Serviços e modalidades (tabela + destaque presencial/on-line) · 05 Planos e investimentos ·
06 Contato e próximos passos. Material do cliente em `raw/pf2/` (certificados, artes de valores e planos, fotos e vídeo de treino);
imagens tratadas por `raw/_pf2_assets.py` em `img/pf2/`. PDF: `python raw/_pf2_pdf.py` (não precisa do servidor). Conferência: `raw/_pf2_shot.py`.
O portfólio anterior (modelo "Personal Trainer Portfolio") está em `raw/_portfolio_antigo/`.

### A confirmar no portfólio
- "Melhor treinador de São Roque 2024 e 2026" veio da arte dos certificados; o site ainda diz "Ouro 2024".
- Curso "Peptídeos e esteroides" (Kaminski) listado como está no certificado: confirmar se ele quer mostrar.
- Formas de pagamento além do cartão e condições de contratação (fidelidade, validade dos pacotes) não foram informadas.
- Bodybuilding Coach "em curso" e "New Concept Academia" vêm de posts antigos.
