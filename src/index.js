 const mario = {
              name: "Mario",
              velocidade: 4,
              manobrabilidade: 3,
              poder: 3,
              pontos: 0
};

 const peache = {
              name: "Peache",
              velocidade: 3,
              manobrabilidade: 4,
              poder: 2,
              pontos: 0
 };

const yoshi = {
              name: "Yoshi",
              velocidade: 2,
              manobrabilidade: 4,
              poder: 3,
              pontos: 0
};

const bowser = {
               name: "Bowser",
               velocidade: 5,
               manobrabilidade: 2,
               poder: 5,
               pontos: 0
};

const luigi = {
              name: "Luigi",
              velocidade: 3,
              manobrabilidade: 4,
              poder: 4,
              pontos: 0
};

const donkeyKong = {
              name: "Donkey Kong",
              velocidade: 5,
              manobrabilidade: 2,
              poder: 5,
              pontos: 0
};

async function chooseCharacter(playerName) {
              // lógica para escolher personagem
              const characters = [mario, peache, yoshi, bowser, luigi, donkeyKong];
              const randomIndex = Math.floor(Math.random() * characters.length);
              return characters[randomIndex];
}

async function rollDice() {
              return Math.floor(Math.random() * 6) + 1;
};

async function getRandomBloc(){
              let randombloc = Math.random();
              let result;

              switch (true) {
                            case randombloc <= 0.33:
                             result = "RETA";
                             break;
                            case randombloc <= 0.66:
                             result = "CURVA";
                             break;
                            default:
                             result = "CONFRONTO";
                             break;
              }

              return result;
}

async function cascoOrBomb() {
              let randomItem = Math.random();
              let result;

              if (randomItem <= 0.33) {
                            result = "CASCO";
              } else if (randomItem <= 0.66) {
                            result = "BOMBA";
              } else {
                            result = "NADA";
              }

              return result;
}

async function logRollResult(caracterName, block, diceresult, attribute) {
              console.log(`${caracterName} 🎲 rolou um dado de ${block} ${diceresult} + ${attribute} =  ${diceresult + attribute}`);
          
}

async function startRaceEngine(caracter1, caracter2) {
              // lógica da corrida
              for (let round = 1; round <= 5; round++) {
                            console.log(`---  🏁🏁🏁  Rodada ${round}  🏁🏁🏁  ---`);

              // definir o bloco da corrida
              let block = await getRandomBloc();
              console.log(`A corrida será: ${block}\n`);
              

              //rolar dados
              let diceResult1 = await rollDice();
              let diceResult2 = await rollDice();

              // teste de habilidade
              let totalTestSkill1 = 0;
              let totalTestSkill2 = 0;

              if (block === "RETA"){
                            totalTestSkill1 = caracter1.velocidade + diceResult1;
                            totalTestSkill2 = caracter2.velocidade + diceResult2;

                            await logRollResult(
                                          caracter1.name,
                                         "velocidade",
                                          diceResult1,
                                          caracter1.velocidade
                            );
                            await logRollResult(
                                          caracter2.name,
                                          "velocidade",
                                          diceResult2,
                                          caracter2.velocidade
                            );               
             }
              if (block === "CURVA"){
                            totalTestSkill1 = caracter1.manobrabilidade + diceResult1;
                            totalTestSkill2 = caracter2.manobrabilidade + diceResult2;
                            
                            await logRollResult(
                                          caracter1.name,
                                         "manobrabilidade",
                                          diceResult1,
                                          caracter1.manobrabilidade
                            );
                            await logRollResult(
                                          caracter2.name,
                                          "manobrabilidade",
                                          diceResult2,
                                          caracter2.manobrabilidade
                            );            
              
              }
              if (block === "CONFRONTO"){
                            let powerResult1 = caracter1.poder + diceResult1;
                            let powerResult2 = caracter2.poder + diceResult2;

                            console.log(`💥 ${caracter1.name} entrou em confronto com 🥊 ${caracter2.name}!\n`);

                            await logRollResult(
                                          caracter1.name,
                                         "poder",
                                          diceResult1,
                                          caracter1.poder
                            );
                            await logRollResult(
                                          caracter2.name,
                                          "poder",
                                          diceResult2,
                                          caracter2.poder
                            );

                            //regras de casco ou bomba
                            let item1 = await cascoOrBomb();
                            let item2 = await cascoOrBomb();
                            

                            //if simples e combinado para descontar pontos
                            if (item1 === "CASCO") 
                                          console.log(`${caracter1.name} usou um casco! 🐢 ${caracter2.name} perde 1 ponto.\n`);
                                          if (caracter2.pontos > 0) caracter2.pontos--;
                            if (item1 === "BOMBA") 
                                          console.log(`${caracter1.name} usou uma bomba! 💣 ${caracter1.name} perde 2 pontos.\n`);
                                          if (caracter1.pontos > 0) caracter1.pontos-2;
                            if (item2 === "CASCO") 
                                          console.log(`${caracter2.name} usou um casco! 🐢 ${caracter1.name} perde 1 ponto.\n`);
                                          if (caracter1.pontos > 0) caracter1.pontos--;
                            if (item2 === "BOMBA") 
                                          console.log(`${caracter2.name} usou uma bomba! 💣 ${caracter2.name} perde 2 pontos.\n`);
                                          if (caracter2.pontos > 0) caracter2.pontos-2;

                            if (powerResult1 === powerResult2) {
                                          console.log(`Empate no confronto! Ninguém perde pontos.\n`);
                            }

                            //Ifs ternarios para descontar pontos
                            // caracter2.pontos -= 
                            //               powerResult1 > powerResult2 && caracter2.pontos > 0 ? 1 : 0;
                            // caracter1.pontos -= 
                            //               powerResult2 > powerResult1 && caracter1.pontos > 0 ? 1 : 0;
                            
                            // console.log(powerResult2 === powerResult1 ? "Empate no confronto! Ninguém perde pontos.\n" : "");
                          
              }

              //verificar vencedor da rodada
              if (totalTestSkill1 > totalTestSkill2) {
                            console.log(`🏆 ${caracter1.name} venceu a rodada! ${caracter1.name} ganhou 1 ponto.\n`);
                            caracter1.pontos++;
              }else if (totalTestSkill2 > totalTestSkill1) {
                            console.log(`🏆 ${caracter2.name} venceu a rodada! ${caracter2.name} ganhou 1 ponto.\n`);
                            caracter2.pontos++;
              }

              console.log("________________________________________________\n");
};

};

async function declareWinner(caracter1, caracter2) {
              console.log("🏁🏁🏁  Fim da corrida!  🏁🏁🏁\n");
              console.log(`Placar final:\n ${caracter1.name}: ${caracter1.pontos} ponto(s) \n ${caracter2.name}: ${caracter2.pontos} pontos\n`);

              if (caracter1.pontos > caracter2.pontos) {
                            console.log(`🎉🎉🎉 ${caracter1.name} é o grande vencedor! 🏆 - 🎉🎉🎉`);
              } else if (caracter2.pontos > caracter1.pontos) {
                            console.log(`🎉🎉🎉 ${caracter2.name} é o grande vencedor! 🏆 - 🎉🎉🎉`);
              } else {
                            console.log("🤝 A corrida terminou em empate! 🤝");
              }
              
}


(async function main () {
              
              const player1 = await chooseCharacter("Player 1");
              const player2 = await chooseCharacter("Player 2");

              console.log("Bem vindo ao simulador de corridas do Mario Kart!\n");
              console.log(`Acorrida será entre ${player1.name} e ${player2.name} \n`);
              
              await startRaceEngine(player1, player2);
              await declareWinner(player1, player2);

})();
