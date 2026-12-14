# Ambiente local observado

Caminhos e versões abaixo foram verificados em 03/11/2026. Confirmar existência antes de reutilizar; não são dependências portáteis da skill.

- Skills instaladas em C:/Users/gabri/.codex/skills: remotion-problem-resolve-video, hyperframes, hyperframes-registry, animation-principles e media-use.
- Repositório HyperFrames: C:/Users/gabri/Documents/Codex/2026-11-03/ins/outputs/hyperframes . Origem https://github.com/heygen-com/hyperframes.git . Catálogo local consultado continha 448 itens. CLI em C:/Users/gabri/.bun/bin/hyperframes.exe .
- Dependências Remotion existentes: C:/Users/gabri/Documents/Codex/2026-11-01/ins/outputs/cervo-do-pantanal/projeto/node_modules . Remotion e @remotion/three/cli/renderer 4.0.538, React Three Fiber 9.4.0, Three.js 0.185.0, TypeScript 5.9.3. Verificar package.json de cada módulo, não só declaração no projeto.
- Produção piranha: C:/Users/gabri/Documents/Codex/2026-10-24/analisa-esse-video-e-destrincha-ele/work/piranha . Render validado em outputs/piranha.mp4 na raiz desse projeto.
- Node e Python: C:/Users/gabri/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe e .../python/python.exe . npm não estava no PATH, mas módulos locais permitiram execução direta do CLI. Não concluir que precisa reinstalar tudo por npm não estar no PATH.
- ffmpeg e ffprobe disponíveis no PATH. Faster Whisper e modelo work/models/base-local estavam instalados no projeto original; transcrição funcionou offline.

Junction para dependências pode permitir reaproveitar módulos sem duplicar download, quando permitido. Não empacotar essa junction como dependência portátil: guardar versões no package.json e permitir reinstalação independente. Operações fora das raízes graváveis devem usar o mecanismo de permissões disponível, sem tentar contornar a restrição.

Consultar catálogo antes de reconstruir um efeito: hyperframes catalog --query "camera" --json . Buscar em inglês. Diferenciar fontes disponíveis de componentes efetivamente importados/adaptados. A pasta desta skill guarda apenas as referências usadas no exemplo, não os 448 elementos.
