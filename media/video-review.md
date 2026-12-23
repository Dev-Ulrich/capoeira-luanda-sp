# Revisão dos vídeos dos professores — 23/12/2026

13 arquivos recebidos em `Videos professores/`; originais preservados. Correspondências Julio Hanada → Japonês e Humberto Rey → Guá confirmadas pelo usuário. Todos os vídeos finais são locais e têm pôster próprio.

## Método e limites

- Inventário com ffprobe e comparação visual de amostras a 10%, 35%, 65% e 90% da duração. No arquivo de fotos, a última amostra repetiu a última imagem disponível após o seek. Revisão adicional de sequência densa de musicalidade (5–7s) com Video Understanding.
- Testes de tratamento em trechos de 3s dos arquivos 4, 5, 6, 7, 8 e 10, comparados com o original em tamanho de exibição equivalente. Não houve aumento artificial da resolução.
- Decodificação técnica completa dos arquivos finais; verificação de duração, proporção/orientação, codec, faixa de áudio e preservação exata do conteúdo AAC por hash. Isso não equivale a escuta integral nem a avaliação visual contínua de cada segundo.
- Não há certificação de “qualidade 720p”. Os arquivos pequenos continuam limitados pelo original, principalmente em tela cheia. O usuário autorizou expressamente incluir Japonês e Flávio/VID-20261220-WA0425 mesmo após informado de que o tratamento não resolve o desfoque.
- H.264/yuv420p e faststart para web. Cadência preservada, sem geração de quadros. Áudio original copiado; montagem do Sofrimento permanece sem áudio.
- Formato pequeno do carrossel não implica recorte: o player usa contain e pode abrir em tela cheia. A capa do site não foi alterada.

## Arquivos

### sofrimento — Registros do grupo

- Origem: `Videos professores/2025-05-24-221541865 - Luciano Jannuzzi.mp4`
- Original: 1080 × 1920; 9.00s; 0.70 MB.
- Análise: Montagem de fotos; baixa cadência faz parte do arquivo. Sem faixa de áudio. Preservado sem recompressão.
- Processo: remux sem recompressão; filtros: `nenhum`.
- Final: [encontro-01.mp4](Videos/Sofrimento/encontro-01.mp4), 1080 × 1920, 0.70 MB.
- Resultado: **revisado para uso no site**.

### gringo — Jogo na roda

- Origem: `Videos professores/2026-01-20-192147685 - Gringo Luanda.mp4`
- Original: 1080 × 1920; 49.77s; 60.97 MB.
- Análise: Boa definição geral; sombras e desfoque pontual nos movimentos rápidos já existem no original. Exportação web sem filtros de nitidez.
- Processo: remux sem recompressão; filtros: `nenhum`.
- Final: [roda-01.mp4](Videos/Gringo/roda-01.mp4), 1080 × 1920, 60.97 MB.
- Resultado: **revisado para uso no site**.

### gua — Vivências de capoeira infantil

- Origem: `Videos professores/InShot_20261218_230914462 - Humberto Rey.mp4`
- Original: 2160 × 2700; 42.64s; 76.46 MB.
- Análise: Montagem com cenas e proporções variadas, margens e marca InShot incorporadas. Preservados enquadramento e montagem. Redução de 2160 × 2700 para 1080 × 1350 e conversão de faixa de cor para compatibilidade.
- Processo: H.264, preset fast, CRF 19; filtros: `scale=1080:1350:flags=lanczos:in_range=pc:out_range=tv`.
- Final: [aulas-infantis-01.mp4](Videos/Guá/aulas-infantis-01.mp4), 1080 × 1350, 18.53 MB.
- Resultado: **revisado para uso no site**.

### gringo — Treino de movimentos

- Origem: `Videos professores/PXL_20251206_200125750 - Gringo Luanda.mp4`
- Original: 1920 × 1080; 36.28s; 150.15 MB.
- Análise: Boa definição e movimento próximo de 60 fps. Rotação de -90 graus incorporada aos pixels; saída vertical correta. Conversão de faixa de cor, mantendo cadência.
- Processo: H.264, preset fast, CRF 19; filtros: `scale=iw:ih:in_range=pc:out_range=tv`.
- Final: [treino-01.mp4](Videos/Gringo/treino-01.mp4), 1080 × 1920, 73.14 MB.
- Resultado: **revisado para uso no site**.

### flavio — Musicalidade com pandeiros

- Origem: `Videos professores/VID-20260627-WA0007 - Mestre Flavio.mp4`
- Original: 478 × 850; 22.80s; 5.11 MB.
- Análise: Original 478 × 850; leve ruído e suavidade. Tratamento moderado melhora discretamente contornos, sem ampliar nem recuperar detalhes ausentes.
- Processo: H.264, preset fast, CRF 17; filtros: `hqdn3d=0.8:0.8:1.2:1.2,unsharp=3:3:0.5:3:3:0`.
- Final: [musicalidade-infantil.mp4](Videos/Flavio/musicalidade-infantil.mp4), 478 × 850, 12.72 MB.
- Resultado: **revisado para uso no site**.

### flavio — Aula de maculelê

- Origem: `Videos professores/VID-20260706-WA0000 - Mestre Flavio.mp4`
- Original: 1280 × 576; 87.34s; 23.74 MB.
- Análise: Imagem interna com definição razoável, alguma suavidade nos movimentos. Redução leve de ruído e nitidez moderada; mantida proporção panorâmica 1280 × 576.
- Processo: H.264, preset fast, CRF 17; filtros: `hqdn3d=0.8:0.8:1.2:1.2,unsharp=3:3:0.5:3:3:0`.
- Final: [maculele.mp4](Videos/Flavio/maculele.mp4), 1280 × 576, 34.52 MB.
- Resultado: **revisado para uso no site**.

### flavio — Capoeira infantil com atividades

- Origem: `Videos professores/VID-20261031-WA0228 - Mestre Flavio.mp4`
- Original: 478 × 850; 8.16s; 1.55 MB.
- Análise: Original 478 × 850 com suavidade e movimento. Ganho discreto de contornos com tratamento leve, preservando a resolução nativa.
- Processo: H.264, preset fast, CRF 17; filtros: `hqdn3d=0.8:0.8:1.2:1.2,unsharp=3:3:0.5:3:3:0`.
- Final: [aula-infantil.mp4](Videos/Flavio/aula-infantil.mp4), 478 × 850, 3.32 MB.
- Resultado: **revisado para uso no site**.

### flavio — Jogo de capoeira na roda

- Origem: `Videos professores/VID-20261109-WA0000 - Mestre Flavio.mp4`
- Original: 478 × 850; 23.83s; 5.69 MB.
- Análise: Mesmo registro usado como origem da capa. Tratamento leve dos contornos, sem upscale; desfoque de movimento original permanece.
- Processo: H.264, preset fast, CRF 17; filtros: `hqdn3d=0.8:0.8:1.2:1.2,unsharp=3:3:0.5:3:3:0`.
- Final: [roda-01.mp4](Videos/Flavio/roda-01.mp4), 478 × 850, 13.86 MB.
- Resultado: **revisado para uso no site**.

### flavio — Roda e integração do grupo

- Origem: `Videos professores/VID-20261220-WA0425 - Mestre Flavio.mp4`
- Original: 1080 × 1920; 35.64s; 13.86 MB.
- Análise: Mesmo em 1080 × 1920 há perda de detalhes e desfoque. Tratamento leve de ruído/nitidez e ajuste pequeno de gamma/contraste. Não atinge nitidez de um bom original HD. Inclusão com limitação expressamente aceita pelo usuário.
- Processo: H.264, preset fast, CRF 17; filtros: `hqdn3d=0.8:0.8:1.2:1.2,unsharp=3:3:0.5:3:3:0,eq=gamma=1.035:contrast=1.02`.
- Final: [roda-02.mp4](Videos/Flavio/roda-02.mp4), 1080 × 1920, 44.57 MB.
- Resultado: **aprovado com limitação aceita pelo usuário**.

### baixinho — Treino coletivo na quadra

- Origem: `Videos professores/VID20261204191450 - Rogerio Maia.mp4`
- Original: 1920 × 1080; 47.44s; 100.63 MB.
- Análise: Boa definição geral na quadra; iluminação e movimentos preservados. Exportação para web sem filtros de melhoria artificial.
- Processo: remux sem recompressão; filtros: `nenhum`.
- Final: [treino-01.mp4](Videos/Baixinho/treino-01.mp4), 1920 × 1080, 100.26 MB.
- Resultado: **revisado para uso no site**.

### japones — Jogo de capoeira

- Origem: `Videos professores/WhatsApp Video 2026-03-28 at 11.47.10 (15) - Julio Hanada.mp4`
- Original: 480 × 848; 34.62s; 6.55 MB.
- Análise: Original 480 × 848, cerca de 22 fps, com desfoque forte em movimento. Tratamento moderado não recupera detalhes. Inclusão com limitação expressamente aceita pelo usuário.
- Processo: H.264, preset fast, CRF 17; filtros: `hqdn3d=0.8:0.8:1.2:1.2,unsharp=3:3:0.5:3:3:0`.
- Final: [roda-01.mp4](Videos/Japones/roda-01.mp4), 480 × 848, 9.90 MB.
- Resultado: **aprovado com limitação aceita pelo usuário**.

### gringo — Musicalidade e capoeira infantil

- Origem: `Videos professores/lv_0_20260701193544 - Gringo Luanda.mp4`
- Original: 1080 × 1920; 57.47s; 70.52 MB.
- Análise: Boa definição nas cenas de musicalidade. Exportação web sem filtros de nitidez; áudio e enquadramento preservados.
- Processo: remux sem recompressão; filtros: `nenhum`.
- Final: [musicalidade-infantil.mp4](Videos/Gringo/musicalidade-infantil.mp4), 1080 × 1920, 70.54 MB.
- Resultado: **revisado para uso no site**.

### sombra — Capoeira e bem-estar

- Origem: `Videos professores/para mais dicas de bem-estar!_20261217_233345_0000 - David Fernando Cordeiro.mp4`
- Original: 1080 × 1920; 42.05s; 41.40 MB.
- Análise: Vídeo editado com texto e encerramento. Legibilidade e cores preservadas; não alterados os textos e cortes originais.
- Processo: remux sem recompressão; filtros: `nenhum`.
- Final: [capoeira-bem-estar.mp4](Videos/Sombra/capoeira-bem-estar.mp4), 1080 × 1920, 41.42 MB.
- Resultado: **revisado para uso no site**.

## Validação funcional

Testes automatizados cobrem catálogo local, caminhos, proporção/codec, 5 vídeos de Flávio, 3 de Gringo e 1 dos demais, navegação e encerramento do player anterior. O ambiente não disponibilizou navegador para teste visual real de fullscreen/mobile; os controles usam as APIs nativas do navegador.
