# Ambiente de produção

O usuário pede os vídeos pelo iPhone e também usa um computador Windows. Não há caminhos fixos registrados: confirme as ferramentas na hora de produzir, sem presumir que algo está instalado.

## Onde produzir

- **Pedido pelo celular (padrão):** produzir no ambiente em nuvem do Claude, que tem shell Linux. Em 13/12/2026 ele tinha ffmpeg/ffprobe 6.1, Node 22 com npm, Python 3.13 e Bun. Confirme as versões antes de usar. Instale Remotion, Three.js e R3F dentro do projeto, não globalmente. O ambiente tem 2 núcleos e não tem GPU, então use `--concurrency=2` e renderize trechos curtos antes do vídeo completo.
- **Computador Windows:** use apenas quando o usuário pedir ou quando a conversa estiver ligada ao computador dele. Antes de tudo, verifique `node -v`, `npm -v`, `ffmpeg -version` e `python --version`. Se faltar alguma ferramenta, peça autorização antes de instalar. Não presuma caminhos de usuário.

## Entrega no iPhone

- Mande o MP4 final como arquivo na conversa, para ser aberto no celular e publicado em Reels, Shorts ou TikTok.
- Mande também o SRT, o roteiro e o ZIP editável. O ZIP não deve incluir `node_modules`.
- Antes de mandar, monte a folha de contato em 360px de largura e verifique a legibilidade, porque o vídeo vai ser revisado na tela do celular.

## Bibliotecas de referência

- HyperFrames: https://github.com/heygen-com/hyperframes (Apache-2.0). Se estiver instalado, consulte o catálogo com `hyperframes catalog --query "camera" --json`. Busque em inglês. Esta pasta guarda só as duas referências usadas no exemplo da piranha.
- Remotion e @remotion/three: o exemplo da piranha usou a versão 4.0.538 com React Three Fiber 9.4 e Three.js 0.185. Use versões compatíveis com essas e registre no `package.json` as versões que realmente usar.
- Transcrição: use Faster Whisper local, se estiver disponível. Se não estiver, use a copy e os tempos medidos. Nunca alegue alinhamento preciso sem ter verificado.
