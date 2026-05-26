# Clone Xamânico - Quiz Funnel

## Visão Geral

Clone funcional do funil de quiz xamânico / leitura espiritual. Originalmente construído com Vue 2 + Webpack, reconstruído como **HTML + CSS + JS vanilla** funcional como SPA (Single Page Application).

## Estrutura do Funil

O quiz possui **8 steps** + tela de loading + resultado com áudio + VSL:

| Step | Tela | Descrição |
|------|------|-----------|
| 1 | Mês de Nascimento | Grid com 12 meses |
| 2 | Dia de Nascimento | Grid dinâmico (28-31 dias) |
| 3 | Década | Grid com décadas (1940-2010) |
| 4 | Ano | Grid com anos da década selecionada |
| 5 | Estado Civil | 6 opções com ícones |
| 6 | Desafio | 4 opções (Amor, Finanças, Saúde, Felicidade) |
| 7 | Gênero | Masculino / Feminino |
| 8 | Nome | Input de texto + validação |
| Loading | Barra de progresso | Animação de 4.5s |
| Resultado | Áudio P1 + P2 + VSL | Leitura personalizada |

## Lógica de Numerologia

O "Número do Destino" é calculado somando:
- Numerologia do mês (soma dos dígitos)
- Numerologia do dia (soma dos dígitos)
- Numerologia do ano (soma dos dígitos)

O resultado é reduzido a um único dígito (1-9).

## Sistema de Áudios

### Fase 1 (P1) - Baseado na Numerologia
- Arquivo: `./audio/p1/{numeroDestino}.mp3`
- 9 áudios possíveis (1.mp3 a 9.mp3)
- Legendas: `./legends/p1/{numeroDestino}.vtt`

### Fase 2 (P2) - Baseado no Desafio + Gênero + Estado Civil
- Lógica condicional:
  - `felicidade` → felicidade.mp3
  - `saude` → saude.mp3
  - `financas` → dinheiro.mp3
  - `amor` + casado/namorando/noivo + homem → h_casado.mp3
  - `amor` + casado/namorando/noivo + mulher → m_casada.mp3
  - `amor` + solteiro/separado/viúvo + homem → h_solteiro.mp3
  - `amor` + solteiro/separado/viúvo + mulher → m_solteira.mp3

### Áudio de Fundo
- `./media/audio_fundo.mp3` - Loop contínuo durante a leitura

## Player VSL (ConverteAI)

- **Player ID**: `6914dd1ffcd65c26e0e0d6fa`
- **Account ID**: `0a246cdd-c6bd-48cb-b2bf-d2a8c03c2dd5`
- **M3U8**: `https://cdn.converteai.net/0a246cdd-c6bd-48cb-b2bf-d2a8c03c2dd5/6914dce3bbe67e1b1d1f276d/main.m3u8`
- **Script**: `https://scripts.converteai.net/0a246cdd-c6bd-48cb-b2bf-d2a8c03c2dd5/players/6914dd1ffcd65c26e0e0d6fa/v4/player.js`

## Estrutura de Arquivos

```
clone-xamanico/
├── index.html          # SPA principal (quiz completo funcional)
├── styles.css          # Todos os estilos
├── app.js              # Lógica do quiz, navegação, áudios
├── favicon.png         # Favicon
├── manifest.json       # Mapa do funil
├── README.md           # Esta documentação
├── step1.html          # Referência Step 1 (Mês)
├── step2.html          # Referência Step 2 (Dia)
├── step3.html          # Referência Step 3 (Década)
├── step4.html          # Referência Step 4 (Ano)
├── step5.html          # Referência Step 5 (Estado Civil)
├── step6.html          # Referência Step 6 (Desafio)
├── step7.html          # Referência Step 7 (Gênero)
├── step8.html          # Referência Step 8 (Nome)
├── img/
│   ├── bg_xaman.png    # Background principal
│   ├── masculine.png   # Ícone masculino
│   ├── female.png      # Ícone feminino
│   ├── pause.png       # Ícone pause
│   ├── play.png        # Ícone play
│   ├── stop.png        # Ícone stop/warning
│   └── icons/          # Ícones de estado civil e desafios
│       ├── amor.png
│       ├── casado.png
│       ├── divorciado.png
│       ├── felicidade.png
│       ├── financas.png
│       ├── namorando.png
│       ├── noivo.png
│       ├── saude.png
│       ├── solteiro.png
│       └── viuvo.png
├── audio/
│   ├── p1/             # Áudios da Fase 1 (numerologia)
│   │   ├── 1.mp3 ... 9.mp3
│   └── p2/             # Áudios da Fase 2 (condicional)
│       ├── dinheiro.mp3
│       ├── felicidade.mp3
│       ├── h_casado.mp3
│       ├── h_solteiro.mp3
│       ├── m_casada.mp3
│       ├── m_solteira.mp3
│       └── saude.mp3
├── media/
│   └── audio_fundo.mp3 # Áudio de fundo (loop)
├── animations/
│   ├── p1/             # Animações JSON fase 1
│   └── p2/             # Animações JSON fase 2
└── legends/
    ├── p1/             # Legendas VTT fase 1
    └── p2/             # Legendas VTT fase 2
```

## Como Usar

1. Abra `index.html` em qualquer navegador moderno
2. Ou sirva com qualquer servidor HTTP estático:
   ```bash
   # Python
   python3 -m http.server 8000
   
   # Node.js
   npx serve .
   
   # PHP
   php -S localhost:8000
   ```

## Notas Técnicas

- **Sem trackers**: Facebook Pixel, GTM e Google Analytics foram removidos
- **Sem proteções anti-devtools**: Código limpo e acessível
- **Paths relativos**: Todos os assets usam `./` para funcionar em qualquer hosting
- **Fontes**: Google Fonts (Sora, Domine, PT Sans, Rosarivo) carregadas via CDN
- **Bootstrap 4.5.2**: Carregado via CDN para grid responsivo
- **Video.js**: Usado para player de áudio com controles customizados
- **ConverteAI**: Player VSL carregado dinamicamente após áudios

## Origem

Clone da versão francesa do funil em `quizchamanique.misteriosdaalma.com` (equivalente a `testexamanico.misteriosdaalma.com/v2` que estava offline no momento da clonagem).
