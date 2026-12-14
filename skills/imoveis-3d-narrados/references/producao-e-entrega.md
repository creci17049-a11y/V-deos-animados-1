# Produção e entrega

## Motor e relógio

- Use Remotion com @remotion/three (ThreeCanvas e React Three Fiber) para o 3D. As legendas e os pop-ups são feitos em React por cima do canvas.
- Use um único relógio determinístico: toda animação depende do frame atual. Não usar Date.now, timers, Math.random sem semente nem estado acumulado, e não animar com useFrame. A função de update reinicia posição, rotação, escala, visibilidade e opacidade em cada plano, de modo que um frame renderizado fora de ordem saia igual.
- Use materiais opacos para prédios e personagens. Transparência só onde for necessária: vidro, partículas e brilho. Efeitos translúcidos não escrevem profundidade.
- As curvas em `assets/motion/hyperframes-motion.ts` (backOut para pop-ups, cubicInOut para câmera) já estão adaptadas ao relógio do Remotion.

## Modelagem low-poly

- **Prédio:** caixas com janelas instanciadas, sacadas e telhado. O crescimento da obra é feito andar por andar, com escala em Y e um guindaste.
- **Personagens:** cápsulas e esferas com articulação simples. Na caminhada, braços e pernas alternam e a cabeça se orienta para a ação. Simplesmente deslizar um modelo rígido não basta.
- **Objetos de cena:** pasta, carimbo, cofrinho, chave e contrato, modelados uma vez e reutilizados entre os vídeos. Guarde os que ficarem bons em `assets/` da skill para os próximos vídeos.

## Áudio

- A narração entra numa trilha contínua, sem cortes. Os tempos das legendas usam a mesma origem.
- A mixagem fica com a trilha de 20 a 26 dB abaixo da voz. Meça depois de exportar, com meta de -14 a -16 LUFS integrados e pico verdadeiro de -1,5 dBTP ou menos.

## Revisão e exportação

1. Renderize 1 ou 2 stills por plano e monte uma folha em tamanho de celular. Olhe a folha antes do render completo.
2. Renderize trechos curtos em torno das ações principais (carimbo, chave, porta) para conferir a fluidez.
3. Faça o render completo com `--concurrency=2` no ambiente em nuvem, que não tem GPU. Escreva num arquivo temporário e renomeie só quando o render terminar sem erro.
4. Rode a verificação mecânica:

       python3 scripts/verificar_video.py video.mp4 --fps 30 --width 1080 --height 1920 --frames N --sheet revisao.jpg --report verificacao.json

   Depois, olhe a folha de contato. O helper não avalia estética nem loudness.
5. Meça a loudness com o ffmpeg (filtro `loudnorm` ou `ebur128`). Se precisar ajustar, normalize em duas passagens copiando o vídeo sem recodificar (`-c:v copy`).
6. Monte o ZIP editável com fontes, dados, mídias necessárias, licenças e as instruções de render. Não inclua `node_modules`, `.git`, caches nem segredos.

## Revisões depois da entrega

- Se a mudança for só na imagem, preserve o áudio aprovado: renderize o vídeo novo e copie a faixa de áudio do MP4 anterior com `-c:v copy` e `-map`.
- Se a mudança for no texto falado, apresente a nova copy, gere uma nova voz e refaça a sincronia.
- Confira a nova versão por quadros de todos os planos antes de substituir a entrega anterior.
