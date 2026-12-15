# Duelo!

Site de jogos para 2 a 4 jogadores, cada um no seu celular: Jogo da Velha, Forca, Damas (regras brasileiras), Dominó, Xadrez com Professor, Stop (Adedonha), Ludo, Detetive e Senha. Salas para até 10 jogadores, com rádio de aperte e fale e câmera.

Um jogador cria a sala, manda o link e os outros entram. A conexão entre os celulares passa por um retransmissor MQTT público (EMQX e HiveMQ, via WSS), sem servidor próprio. Funciona em 4G e Wi-Fi.

Site estático: basta publicar o `index.html` (Vercel, Netlify, GitHub Pages).

- Batalha Naval
- Jogo da Memória (com fotos da família)
- Quiz (Brasil, ciências, bichos, mundo)
- Desenha e Adivinha
- Truco Paulista (1x1 ou duplas)
- Batata Quente
- Quebra-cabeça (com fotos da família)
- Caça-palavras
- Genius
- Rumo ao Milhão (16 perguntas com ajudas)
- Cara a Cara
- Mico
- Cores e Números
- Pegadinha Relâmpago
- Solta o Parafuso (raciocínio contra o tempo)

## Contra a máquina
Na tela inicial, "Jogar contra a máquina" abre os jogos de um celular com a Máquina como adversária (Velha, Forca, Damas, Dominó, Xadrez, Ludo, Batalha Naval, Memória e Truco).

## Extras
Lista de jogos com abas (Favoritos, Crianças, Cartas, Tabuleiro, Festa) e estrela para favoritar; botão "?" com as regras de cada jogo; medalhas guardadas em cada celular.
