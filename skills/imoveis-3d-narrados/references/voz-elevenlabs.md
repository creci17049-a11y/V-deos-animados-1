# Voz pela ElevenLabs

## Antes de gerar

1. Chame `account_get_usage`. Se o plano for `free`, avise em uma frase que o plano gratuito não tem licença comercial: o áudio serve para teste, mas um vídeo publicitário precisa de plano pago, e o Starter basta. Peça confirmação antes de gerar para publicação.
2. Gere somente com a copy aprovada. Confira se os créditos restantes (`character_limit` menos `character_count`) cobrem o texto. Para textos longos, use `estimate_only` antes.

## Escolha da voz

- Busque com `creative_list_voices`, passando `languages: ["pt"]`, sotaque pt-brazilian e um caso de uso de `social_media`, `advertisement` ou `informative_educational`.
- Se o usuário tiver uma voz padrão registrada em marca.md, use essa. Senão, escolha a que combina com o tom e diga qual foi escolhida. As vozes de referência testadas em 13/12/2026 foram:
  - **Paulo – Narrador Energético de Shorts e Reels** (`o1OFbwdvCgUIEgO4HfqF`): masculina, jovem e energética.
  - **Celina – Viral, Shorts & Storytelling** (`oOGHmureaquK8vYEBdgu`): feminina, jovem e calorosa.
- Antes de usar um voice_id, confirme pelo `creative_list_voices` que ele continua disponível. Não use um id de memória sem essa confirmação.

## Geração

- Use `creative_generate_speech` com `model_id` igual a `eleven_v4` e `generations_count` igual a 1, salvo pedido do usuário.
- Mande o texto exato da copy. Números por extenso evitam leituras erradas ("trinta e cinco anos"). Siglas que devem ser soletradas recebem hífens ("FGTS" pode virar "éfe-gê-tê-ésse" se a leitura sair errada).
- Não chame de novo para "tentar outra vez", porque cada chamada cobra créditos. Para trocar de voz, o usuário usa o seletor do widget.

## Levar o áudio para a produção

O ambiente de produção não acessa os servidores de arquivos da ElevenLabs. Depois da geração, peça ao usuário que abra o link do flow ou o app da ElevenLabs, baixe o MP3 e o anexe na conversa. Enquanto o arquivo não chegar, deixe o áudio como "pendente" no production-status.md e adiante o que não depende dele: plano de cenas, cenário e personagens.

Se o domínio de arquivos for liberado nas configurações do Claude no futuro, baixe o `full_res_url` retornado por `creative_get_generations` diretamente.

## Depois do áudio

Meça com ffprobe e transcreva localmente, se houver ferramenta, para alinhar as legendas. O texto das legendas vem da copy, e apenas os tempos vêm da transcrição.
