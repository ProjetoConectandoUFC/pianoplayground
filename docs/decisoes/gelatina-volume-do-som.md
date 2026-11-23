# Gelatina: volume do som

**23/11/2026**

## O que mudou

O volume geral do som do Piano Gelatina (`src/gelatina/services/somService.ts`) passou de 0,22 para 1,0, e entrou um limitador (DynamicsCompressor) antes da saída.

## Por quê

No teste em evento, o som do Genius estava adequado e o do Gelatina, muito baixo. As duas sínteses são parecidas (onda triangular), mas:

- Genius: pico de cerca de 0,18 por nota, direto na saída.
- Gelatina: pico de 0,10 a 0,24 (conforme a força da tecla), multiplicado pelo volume geral de 0,22. Na prática, de 0,02 a 0,05: entre 4 e 8 vezes mais baixo (12 a 18 dB).

Com o volume geral em 1,0, uma nota de força média no Gelatina fica no mesmo nível do Genius, e a força da tecla continua mudando o volume.

O limitador existe porque, com o volume maior, um acorde soma várias notas e poderia passar do teto e estalar. Ele só age perto do teto (-6 dB), então notas soltas não mudam.

## Para testar

Tocar a mesma nota no Genius e no Gelatina, no mesmo computador e caixa de som, e comparar. Se ainda ficar baixo, o próximo passo é subir o pico das notas (`pico` em `tocar`) ou criar um controle de volume no painel.
