# Direção e roteiro

## Estrutura flexível

Gancho imediato com o animal → origem/nascimento → perigo observável → comportamento que ajuda a sobreviver → desafio alimentar ou ambiental → adaptação/crescimento → recapitulação visual → fechamento da copy. A vida não precisa ser apresentada como uma máquina montada por partes. Não encaixar anatomia ou comportamentos só para preencher um template.

Uma frase exige uma ação legível. Exemplo: “seu pai protege o ninho” pede pai interposto entre intruso e ovos; “você também come frutas” pede boca tocando fruta. Uma fruta em outro canto enquanto o peixe mastiga no vazio não comunica essa relação.

## Plano executável

Uma linha por plano, normalmente 3–8s, com exceções para gancho/piada/recapitulação. Registrar:

- início/fim em segundos e frames inteiros, [início,fim), sem lacunas;
- narração exata e âncora da fala;
- estado inicial/final de cada personagem e objeto;
- câmera inicial/final e alvo (ou chaves intermediárias);
- propriedade animada, valores, janela local e easing;
- badge/legenda, quando entram e saem;
- áudio e status real de cada arquivo.

Se usar o contrato ScenePlan de uma skill Remotion instalada, manter ids/estrutura e sua validação. Não substituir um roteiro aprovado por outra versão silenciosamente. Ajustes técnicos devem ficar nas notas de implementação.

## Movimento orgânico

Separar principal, secundário e ambiente. Cabeça orienta a ação; corpo acompanha; cauda, orelhas ou nadadeiras terminam depois. No nado, aumentar a flexão em direção à cauda e atrasar os apêndices. Na caminhada, distinguir apoio e balanço; evitar cascos deslizando. Use parâmetros proporcionais ao porte e à espécie, não a mesma senoide para todos.

Trabalhar curvas: impulso rápido, contato no momento certo, reação e desaceleração. Reservar linear para fases contínuas; usar easing em aproximações, frenagens e mudanças de câmera. Uma câmera que se move muito pode esconder a ausência de atuação: confira a silhueta do animal em sequência.

Mantenha escala e detalhes legíveis em celular. Aproximar juvenil, inseto, boca e ovos quando forem o assunto. Plano geral explica ambiente; detalhe explica função. Variação de ângulo deve revelar informação, sem dar voltas completas sem necessidade.

## Efeitos com causa

Referências úteis do catálogo HyperFrames: spring-pop para badges, yt-camera-move para curvas de movimento, whip-pan-cut para passagens rápidas, ripple-waves/ripples para estudo de ondas. Consultar a versão instalada antes de usar. Um shader WebGPU de fundo não é automaticamente uma superfície 3D integrada ao rio.

Bolhas, gotas, raízes em primeiro plano e fruta cruzando a lente podem motivar transições. Use ondas locais e de curta duração; anéis persistentes por toda a tela competem com a boca e os alimentos. Na cheia/seca, mostrar a interseção com troncos, marca molhada e/ou indicador simples; mudar apenas uma faixa de cor tende a ser ambíguo.

Metáforas como “segurança particular” ou “supermercado flutuante” ganham um pop-up breve depois de a ação mostrar a função. Não transformar a explicação inteira em cartelas ou interface de aplicativo.

Variar cenário, luz e clima conforme o pedido e a história: dia/noite, sol/chuva, abrigo e campo aberto. Cada mudança deve preservar a identidade do animal e tornar uma ação ou passagem de tempo compreensível. Para este usuário, usar apenas legendas da voz e títulos/pop-ups principais, sem textos pequenos explicativos ou rodapés; notas e fontes ficam nos documentos de entrega.
