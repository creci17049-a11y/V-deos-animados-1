# Exemplo comprovado: Você é uma piranha

Produção original vertical em 20 cenas: gancho → ninho/risco → pai protegendo → juvenil manchado → alimento acessível → cheia → fruta → seca → dieta variada → crescimento → comparação → recapitulação.

Narração fornecida: 88,111s. Entrega medida: 88,133333s,1080×1920,30fps,2644quadros,H.264/AAC. Áudio -15,3LUFS,pico verdadeiro -1,8dBTP,zero amostras saturadas. Conferidos quadros dos 20 momentos, sequências curtas e nove imagens extraídas do MP4. TypeScript e lint passaram. Isso é evidência deste exemplo, não garantia de vídeos futuros ou de retenção.

Rig e cenário em assets/piranha/river.ts, com import relativo de hyperframes-motion.ts. O arquivo constrói objetos Three.js e retorna world/update(t,camera); integrar ao ThreeCanvas e atualizar pelo frame. É código de um exemplo de piranha com timeline própria; adaptar/remove-la para outro roteiro e criar rig próprio para outro animal. Não contém áudio, fonte, projeto Remotion completo ou mídia do usuário.

Lições concretas:

- Recuar câmera na defesa para não cortar o pai; aproximar juvenil e boca/food nos planos de alimentação.
- Boca deve tocar o alimento no frame da captura. Vegetação genérica e bolhas não substituem essa ação.
- Cheia/seca precisaram de indicador de nível e marca no tronco para serem compreensíveis.
- Linha “comparação de tamanho” era pequena e redundante; retirar e manter badge ANTES/DEPOIS.
- Remover aparência de lábios exagerados e reduzir mandíbula no modelo de peixe.
- Restaurar rotação de frutas em cada update e preservar a escala elipsoidal de gotas.
- Curvas HyperFrames back-out e cúbicas foram adaptadas para o mesmo relógio do Remotion; não houve dois motores de animação concorrentes.

Fontes da espécie consultadas (rever conforme o tema): Smithsonian National Zoo, LA Zoo, Shedd Aquarium e Ferreira et al. 2014 sobre dieta no Pantanal. Não generalizar escassez na seca: esse estudo encontrou maior ingestão na seca na população amostrada. A copy usava “pode”; a ilustração mostrou dificuldade pontual de acesso.

Links: https://www.nationalzoo.si.edu/animals/red-bellied-piranha ; https://lazoo.org/explore-your-zoo/our-animals/fish/red-bellied-piranha/ ; https://www.sheddaquarium.org/red-bellied-piranha ; https://www.scielo.br/j/alb/a/JzvVSMz8nx8Pv5hsPDppchj/ .

Limites: anatomia e física estilizadas; não houve inspeção dos 2644 quadros individuais nem audição integral. O código foi revisado por imagens e medidas; avaliar o próximo vídeo novamente.
