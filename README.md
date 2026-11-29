# Duelo!

Site de jogos para 2 a 4 jogadores, cada um no seu celular: Jogo da Velha, Forca, Damas (regras brasileiras), Dominó, Xadrez com Professor, Stop (Adedonha), Ludo, Detetive e Senha. Salas para até 10 jogadores, com rádio de aperte e fale e câmera.

Um jogador cria a sala, manda o link e os outros entram. A conexão entre os celulares passa por um retransmissor MQTT público (EMQX e HiveMQ, via WSS), sem servidor próprio. Funciona em 4G e Wi-Fi.

Site estático: basta publicar o `index.html` (Vercel, Netlify, GitHub Pages).

- Batalha Naval
- Jogo da Memória (com fotos da família)
- Quiz (Brasil, ciências, bichos, mundo)
- Desenha e Adivinha
- Truco Paulista (1x1 ou duplas)
- Grita Galinha (controlada pela voz)

## Modo TV
Na tela inicial da TV ou do computador, toque em "Abrir na TV (tela grande)". A TV mostra o nome da sala; cada um entra pelo celular escrevendo esse nome em "Nome da sala". A TV só assiste: mostra o tabuleiro grande, o placar e quem está na sala, sem revelar cartas nem segredos.

## Contra a máquina
Na tela inicial, "Jogar contra a máquina" abre os jogos de um celular com a Máquina como adversária (Velha, Forca, Damas, Dominó, Xadrez, Ludo, Batalha Naval, Memória, Truco e Grita Galinha). O modo de duas pessoas no mesmo celular continua no link logo abaixo.
