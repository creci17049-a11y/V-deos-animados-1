# Produção e entrega

## Relógio e 3D

Toda animação depende do frame atual. Não usar Date.now, timers, Math.random sem semente ou estado acumulado. Remotion/R3F usa ThreeCanvas com width/height e iluminação; não animar por useFrame. Aplicar câmera e geometrias atualizadas em useLayoutEffect antes do avanço de render quando a implementação nativa exigir. Em Sequence dentro do canvas, layout="none".

Use materiais opacos para corpos opacos. Transparência apenas no que precisa dela; partículas, anéis e efeitos translúcidos normalmente não devem escrever profundidade. Revisar interseção da água com o corpo de cima e de baixo. Evitar materiais compartilhados quando um personagem precisa mudar opacidade sem alterar os demais.

Funções de update precisam reiniciar todos os estados que variam por plano (posição, rotação, escala, visibilidade, opacidade). Renderizar frames fora de ordem deve gerar o mesmo resultado. Prevenir rotações de fruta ou poses herdadas do frame anterior. Escala de uma esfera elipsoidal é o tamanho, não um fator neutro: setScalar(1) pode converter uma pequena gota em uma bola gigante.

## Voz e áudio

Meça com ffprobe. Preserve a gravação pronta numa trilha contínua, salvo motivo de edição explícito; isso evita criar pausas, duplicar falas ou cortar sílabas ao dividir cenas. Tempos da legenda devem usar a mesma origem global. Se houver alinhamento por ASR, conferir substituições e intervalos sem correspondência; texto aprovado é a fonte da copy.

Mix de referência: voz dominante, trilha 20–26dB abaixo dela como ponto inicial e efeitos curtos. Medir após exportar, preferencialmente -14 a -16LUFS integrados e pico verdadeiro ≤-1,5dBTP. Normalização em duas passagens pode copiar o vídeo sem recodificar a imagem. O volume de uma faixa isolada não comprova loudness da mixagem final. Não alegar audição humana quando apenas foi medido.

## Revisão e exportação

1. Abrir a prévia e renderizar 1–2 quadros relevantes por plano; montar folhas em tamanho de celular.
2. Renderizar sequências curtas em torno da ação: antecipação, contato, reação. Revisar cauda/patas, boca/alimento, eclosão, respingo e transições.
3. Corrigir falhas concretas. Obter revisão independente quando disponível e autorizada; não alegar que houve se não ocorreu.
4. Rodar verificações de tipos/lint do projeto e checar arquivos de áudio, fonte e geometrias.
5. Render completo com configuração compatível instalada. Exemplo comprovado: Remotion 4.0.538, --gl=angle, --concurrency=2, --crf=18. Não tratar esses números como universais; ajustar ao hardware e à qualidade necessária.
6. Contar frames com ffprobe, confirmar duração/resolução/fps e áudio presente; extrair quadros do MP4 final. O helper incluído pode fazer a parte mecânica.
7. Medir loudness/true peak com ferramenta instalada (por exemplo hyperframes audio ou ffmpeg). Rever a mixagem se necessário; não normalizar indefinidamente sem nova evidência.
8. ZIP editável contém fontes, dados, mídias necessárias, referências usadas/licenças, versões e instrução de render. Excluir node_modules, .git, caches, segredos e temporários. Conferir integridade do ZIP.

Exemplo do helper:

    python scripts/verificar_video.py video.mp4 --fps 30 --width 1080 --height 1920 --frames 2644 --sheet revisao.jpg --report verificacao.json

O helper não mede loudness nem valida a ciência ou estética. Leia o relatório e olhe as imagens.

## Revisões visuais após a entrega

Quando a revisão altera somente imagem ou textos, preservar o áudio final já aprovado. Exportar a nova imagem para um arquivo separado e, se duração e origem temporal forem iguais, copiar a faixa de áudio do MP4 anterior sem nova normalização. Esperar a exportação e a montagem terminarem antes de iniciar verificações dependentes. Manter o arquivo anterior disponível até concluir essa etapa.

Conferir a nova versão por quadros extraídos de todos os planos, duração, resolução, contagem de frames e sincronização do áudio. Em remoção de textos pequenos, verificar sua ausência em todos os planos e conservar as legendas da voz e os títulos principais. Só depois atualizar o arquivo principal, o relatório e o ZIP editável, incluindo a alteração no código-fonte para que o próximo render não restaure os textos removidos.
