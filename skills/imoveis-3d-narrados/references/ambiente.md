# Ambiente de produção

O usuário pede os vídeos pelo iPhone e também usa um computador Windows.

- **Padrão: ambiente em nuvem do Claude.** É um shell Linux com 2 núcleos e sem GPU. Em 13/12/2026 tinha ffmpeg/ffprobe 6.1, Node 22 com npm, Python 3.13 e Bun. Confirme as versões antes de usar. Instale Remotion, Three.js e R3F dentro do projeto com npm, que é permitido, e não globalmente.
- **Rede.** O ambiente bloqueia sites fora da lista liberada, incluindo os servidores de arquivos da ElevenLabs. O áudio gerado chega como anexo do usuário. Veja voz-elevenlabs.md.
- **Windows.** Use só se o usuário pedir ou se a conversa estiver ligada ao computador dele. Verifique `node -v`, `ffmpeg -version` e `python --version`, peça autorização antes de instalar e não presuma caminhos.
- **Entrega no iPhone.** O MP4 vai como arquivo na conversa. Confira as legendas e os números na folha de contato em 360px de largura antes de enviar.
