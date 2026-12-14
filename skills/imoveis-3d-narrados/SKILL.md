---
name: imoveis-3d-narrados
description: Produzir vídeos verticais narrados e animados em 3D, em português, para o mercado imobiliário (Grupo Área, Área 47 e Área 48, foco em Minha Casa Minha Vida). Cobre jornada do comprador, explicativos de financiamento, subsídio e FGTS, e tours de empreendimento. Faz copy, voz pela ElevenLabs, animação, legendas e MP4. Usar para Reels, Shorts e TikToks imobiliários a partir de um tema, copy, áudio ou material do empreendimento.
---

# Imóveis 3D narrados

Esta skill produz um vídeo vertical original que explica um assunto imobiliário de forma clara e visual, ou que apresenta um empreendimento, e termina com uma chamada para contato. A entrega padrão é o MP4 pronto para postar, junto com as legendas (SRT), o roteiro e o projeto editável.

## Fluxo completo

1. **Briefing.** Aproveite o que já está na conversa: tema, formato, unidade (Área 47 ou Área 48), público e material enviado. Pergunte somente o que faltar e que mude o resultado, de preferência numa única pergunta agrupada.
2. **Pesquisa.** Regras do MCMV, faixas, tetos, juros e documentos mudam. Confira cada fato em fonte oficial (gov.br/cidades, caixa.gov.br, portarias do Ministério das Cidades) na data da produção e registre as fontes no roteiro. Leia [conformidade.md](references/conformidade.md).
3. **Copy.** Escreva a copy pelos formatos de [formatos-e-roteiro.md](references/formatos-e-roteiro.md). Apresente a copy e um plano curto de cenas, e espere a aprovação. A aprovação da copy autoriza a voz, a animação e o render completo, sem perguntar de novo a cada etapa.
4. **Voz.** Gere a narração pela ElevenLabs conforme [voz-elevenlabs.md](references/voz-elevenlabs.md). Se o usuário mandar um áudio gravado, use esse áudio e não gere voz.
5. **Produção.** Meça o áudio. A voz é o relógio do vídeo: duração = ceil(segundos × 30)/30, em 1080×1920 a 30fps. Monte o plano de cenas, a animação, as legendas e o render, conforme [producao-e-entrega.md](references/producao-e-entrega.md) e [ambiente.md](references/ambiente.md).
6. **Revisão e entrega.** Siga a checagem antes da entrega descrita abaixo. Entregue o MP4 como arquivo na conversa, junto com o SRT, o roteiro com as fontes e o ZIP editável.

Se o usuário pedir só a copy, só a análise ou só a voz, entregue apenas esse escopo.

## Marca e chamada final

Os dados da marca ficam em [marca.md](references/marca.md). Todo vídeo publicitário termina com o nome da unidade, o número do CRECI e o contato (WhatsApp). Se algum desses dados estiver em branco, pergunte antes do render e proponha registrá-lo em marca.md. Não invente telefone, CRECI nem endereço.

## Direção visual

- **Mundo persistente.** Um bairro ou condomínio estilizado em low-poly, com o prédio, a rua, as árvores e o céu ocupando o quadro. O mesmo cenário evolui ao longo do vídeo: canteiro de obras, prédio pronto, chaves.
- **Personagens genéricos e originais.** Uma família ou pessoa compradora com identidade estável entre os planos: mesma roupa, mesma escala. Não retratar pessoas reais nem usar logos de construtoras, bancos ou do programa sem autorização e arquivo fornecido. Ícones originais podem representar o banco e o governo.
- **Cada frase da narração tem uma ação legível.** Por exemplo: "o banco analisa seu crédito" mostra uma pasta passando por uma lupa e recebendo um carimbo; "o FGTS abate a entrada" mostra um cofrinho que diminui a barra da entrada. Um ícone parado não basta.
- **Câmera com motivo.** Acompanhar a família, aproximar o documento, revelar o prédio, entrar pela porta. Varie tracking, dolly e arcos. Mantenha rostos, textos e a ação principal dentro da área segura.
- **Números grandes e legíveis.** Valores, prazos e faixas aparecem como pop-ups curtos, somente quando a voz os fala e quando estão verificados. Não usar rodapés nem texto miúdo, porque as notas ficam no roteiro.
- **Empreendimento real.** Use somente as plantas, renders ou fotos enviados pelo usuário. Não invente metragem, preço, prazo de entrega ou itens de lazer. A animação pode estilizar, mas não pode prometer o que o material não mostra.

## Legendas e som

- **Legendas:** blocos curtos, com a palavra ativa em destaque e contorno de alto contraste. Ponto de partida em 1080×1920: fonte de 66px, margem lateral de 90px, legenda perto de y=1418 e badges perto de y=262. Ajuste olhando o vídeo em 360px de largura. Corrija o texto pela copy aprovada, porque o reconhecimento automático erra palavras.
- **Som:** a voz é dominante. Trilha original ou licenciada, de 20 a 26 dB abaixo da voz. Efeitos curtos presos às ações: carimbo, clique, porta. Meta de -14 a -16 LUFS e pico de -1,5 dBTP ou menos.

## Checagem antes da entrega

- Os fatos da copy foram conferidos em fonte oficial, com a data registrada no roteiro.
- A chamada final tem a unidade, o CRECI e o contato corretos.
- Quadros de todos os planos foram vistos em tamanho de celular. Não há texto cortado, objeto atravessando outro, nem personagem fora do quadro.
- O MP4 completo foi renderizado. O helper `scripts/verificar_video.py` conferiu resolução, fps, frames e presença de áudio, e a folha de contato foi gerada e olhada.
- A loudness foi medida. O REVIEW.md separa o que foi observado, o que foi medido e o que não foi verificado.
- Só chame de vídeo final o MP4 completo e verificado.

## Alternativa rápida

Para clipes de até 30 segundos sem animação sob medida, o conector do Canva (create-video) gera imagem, voz e música juntos. Ofereça esse caminho quando o usuário quiser volume e rapidez em vez de controle. Ele usa o limite de IA do Canva do usuário, então siga o aviso de limite que o próprio conector exige.
