---
name: animais-3d-narrados
description: Produzir vídeos educativos verticais originais em português sobre animais no formato “Você é um animal”, com narração, ciclo de vida, adaptações, câmeras móveis, animação 3D articulada, legendas e efeitos. Usar para criar ou refazer Shorts, Reels e TikToks desse formato a partir de tema, copy, áudio ou vídeo de referência.
---

# Animais 3D narrados

Produza um vídeo educativo original que faça o espectador acompanhar a vida de um animal: nascimento, riscos, alimentação, adaptações e mudança de aparência. Preserve a copy e o áudio fornecidos. Entregue o MP4 completo quando essa for a solicitação, junto do projeto editável e das legendas.

## Escopo e autorização

- Use o contexto: tema, copy, áudio e preferências já enviados não precisam ser pedidos novamente.
- Se o usuário já pediu a produção e forneceu a copy e a voz, salve o planejamento e avance dentro dessa autorização. Uma aprovação explícita de um plano autoriza sua implementação e render completo; não repetir a pergunta a cada etapa.
- Se pediu somente análise ou roteiro, entregue esse escopo. Se pediu para aprovar uma proposta antes de produzir, apresente a direção de cenas e aguarde. Caso outra skill explicitamente invocada exija uma aprovação, cumpra essa exigência e explique sua origem.
- Não gerar novo TTS quando existe áudio pronto. Mudanças de conteúdo/fatos em uma copy aprovada devem ser apresentadas antes de alterar sua narração. Ajustes de câmera e sincronização que preservem conteúdo são escolhas de produção.
- Uso de serviços pagos e publicação dependem de autorização específica. A entrega padrão é local.

## Direção principal

1. Abra com o animal em ação e o gancho aprovado. O formato frequente é “Você é uma piranha”, mas respeite a formulação enviada. Não prometer viralização nem atribuir retenção a uma referência sem dados.
2. Encadeie necessidade → risco → resposta do animal → consequência. Revele a função antes do termo técnico e use metáforas curtas que a imagem consiga explicar. Não forçar um número fixo de problemas ou inventar adaptações.
3. Escolha uma espécie concreta. Verifique alimentação, reprodução, estágio juvenil e coloração com fontes primárias ou institucionais. Não misture traços de espécies próximas. Preserve condicionais: “pode” não significa “sempre”.
4. Faça modelos e cenas originais. Vídeo de referência orienta ritmo, composição e linguagem, não fornece quadros para a montagem sem pedido explícito. Não apresentar uma reedição da referência como animação nova.
5. Construa um ambiente persistente que ocupe o quadro: rio, floresta, savana etc. Preserve identidade, escala e posição dos personagens entre planos. Use passagem de tempo para crescimento; comparações simultâneas devem parecer comparações.
6. Animação precisa de articulação, intenção e contato. Ondular cauda/corpo/nadadeiras no nado; apoio e suspensão com joelhos na caminhada; mandíbula ligada à captura; cabeça e orelhas reagindo ao perigo. Simples translação de um modelo rígido não basta.
7. Cada plano tem um movimento de câmera com motivo: acompanhar, aproximar um detalhe, revelar escala, descer ao ninho, atravessar a superfície. Varie tracking, dolly e arcos; mantenha olhos, boca e ação principal dentro da tela. Não usar tremor constante como substituto de encenação.
8. Efeitos acompanham ações: bolhas em impulsos, sedimento em contato com o leito, chuva na superfície, splash quando a fruta toca a água. Texto e partículas apoiam uma ação principal; muitos efeitos não significam todos simultâneos.

Leia [direcao-e-roteiro.md](references/direcao-e-roteiro.md) ao escrever cenas e coreografar movimento.

## Preparar a produção

- Meça o áudio antes de definir duração. Como ponto de partida: 1080×1920, 30fps; duração final = ceil(segundos_do_audio × fps)/fps, com respiro adicional somente quando necessário.
- Transcreva localmente quando houver ferramenta instalada. Corrija o texto das legendas pela copy; reconhecimento automático erra palavras. Conserve os tempos e confira os pontos ambíguos. Não alegar alinhamento preciso sem verificação.
- Salve roteiro.md, scene-plan e production-status.md em pasta nova por tema. Registre a origem da autorização e o que falta; o arquivo de status não substitui a autorização no histórico.
- Identifique bibliotecas e versões realmente presentes. Reutilize as compatíveis. Se falta algo necessário e a instalação foi autorizada, instale no projeto. Não atualizar versões globais apenas por existir uma mais nova.
- Use Remotion + ThreeCanvas/R3F para animação 3D quando esse é o motor escolhido. HyperFrames pode fornecer efeitos, curvas e componentes ou ser o motor se esse foi o escolhido. Mantenha um só relógio determinístico de render; não rodar animações autônomas em paralelo.
- Abra cedo uma prévia editável. Continue até o MP4 quando a produção completa estiver autorizada, sem parar apenas em código ou storyboard.

Leia [producao-e-entrega.md](references/producao-e-entrega.md) antes de implementar/renderizar. Para saber onde produzir e como entregar no celular, consulte [ambiente-local.md](references/ambiente-local.md); confirme as ferramentas antes de usá-las.

## Legendas, som e revisão

Legendas em blocos curtos, palavra ativa em destaque e contorno de alto contraste. Em 1080×1920, comece com fonte 66px, margens laterais 90px, legenda perto de y=1418px e badges acima da ação, perto de y=262px. Ajuste pela revisão em 360px; não cobrir olhos, focinho ou comida.

Preferência deste usuário, atualizada em 24/11/2026: não adicionar legendas pequenas ilustrativas, rodapés explicativos ou ressalvas em texto miúdo (por exemplo, “A QUEDA NÃO CONFIRMA GRAVIDEZ”). Manter as legendas da narração e os títulos/pop-ups principais; números e nomes essenciais de diagramas podem permanecer legíveis. Guardar fontes e notas de precisão no roteiro e no relatório. Se um erro factual relevante exigir mudar a copy, apresentar a correção ao usuário antes de alterar a voz; texto pequeno não substitui essa conversa. Aplicar este padrão aos próximos vídeos, salvo novo pedido.

Use a voz como relógio. Trilha discreta e efeitos subordinados à fala. Somente marque áudio como pronto quando o arquivo existir. A música/efeitos podem vir de arquivos locais licenciados ou síntese original quando apropriado e autorizado; não contratar um gerador pago implicitamente.

Antes da entrega:

- Verificar tipos/lint quando aplicáveis, continuidade de frames e presença dos arquivos.
- Inspecionar frames de todos os momentos e sequências curtas de nado/caminhada, mordida, eclosão e contatos relevantes. Imagem estática não comprova fluidez.
- Corrigir cortes de personagem, objetos atravessando outros, texto pequeno e erros de transparência. Água e efeitos transparentes não devem abrir faixas no corpo.
- Renderizar o MP4 inteiro e esperar a conclusão. Conferir metadados e quadros extraídos do próprio arquivo; medir áudio e picos.
- Salvar REVIEW.md distinguindo o que foi observado, medido e não verificado. Informar se áudio foi medido sem audição integral.
- Entregar MP4, projeto editável, roteiro e SRT. Marcar CONCLUÍDO somente após as verificações essenciais. Não chamar prévia, render parcial ou arquivo ausente de vídeo final.

O helper [verificar_video.py](scripts/verificar_video.py) confere metadados/contagem de frames e opcionalmente extrai uma folha de contato. Execute e olhe a folha; ele não avalia a estética ou o som.

## Material reutilizável

- [Exemplo da piranha](references/exemplo-piranha.md): decisões, medidas e limitações da produção usada para formar esta skill.
- `assets/piranha/river.ts`: cenário e rig originais como exemplo de implementação. `hyperframes-motion.ts` contém curvas adaptadas de fontes locais HyperFrames. Reaproveitar somente quando o animal e o contexto forem adequados; outro animal exige modelagem própria.
- `assets/hyperframes-reference/`: fontes de referência e licença Apache-2.0. Ao incorporar/adaptar esses trechos, preservar atribuição e licença. Estas fontes não substituem o catálogo completo de uma instalação HyperFrames.
