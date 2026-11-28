# Duelo!

Site de jogos para 2 a 4 jogadores, cada um no seu celular: Jogo da Velha, Forca, Damas (regras brasileiras), Dominó, Xadrez com Professor, Stop (Adedonha) e Ludo. Salas para até 4 jogadores.

Um jogador cria a sala, manda o link e os outros entram. A conexão entre os celulares passa por um retransmissor MQTT público (EMQX e HiveMQ, via WSS), sem servidor próprio. Funciona em 4G e Wi-Fi.

Site estático: basta publicar o `index.html` (Vercel, Netlify, GitHub Pages).
