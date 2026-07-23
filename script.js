const pagina = document.getElementById("pagina");
function play(){
    const nome = prompt("Digite seu nome");
    alert(`Bem vindo ${nome}!!!`);
    let jogo = parseInt(prompt("Escolha o jogo desejado\n 1-Resgate a Princesa\n 2-Fuga da prisão\n 3-Ladrão de galinha"));

    let pergunta1, pergunta2, pergunta3, pergunta4, pergunta5;

    switch (jogo){
        case 1:

            alert("Seja bem-vindo ao Resgate da Princesa!!!");

            alert(`Em um belo dia no Reino Doce, a Princesa foi raptada pelo Rei do Reino de Gelo. Ao receber a notícia, ${nome} fica encorajado em salvá-la.`);

            alert("Você, a caminho do Reino de Gelo, encontra um tigre. Acerte a pergunta para derrotá-lo.");

            pergunta1 = parseFloat(prompt("Joãozinho foi ao mercado e comprou 3 maçãs e 1 banana. Quantas frutas ele comprou?"));

            if (pergunta1 == 4) {

                alert("Parabéns! O tigre foi derrotado!");

                alert("Ao sair da floresta você chega ao Reino de Gelo, mas é parado pelos guardas.");

                pergunta2 = parseFloat(prompt("Malaquias comeu 35 chocolates e 4 fatias de bolo. Quanto ele comeu?"));

                if (pergunta2 == 39) {

                    alert("Parabéns! Você derrotou os guardas!");

                    alert("Após sua vitória contra os guardas você encontra o Rei Gelado com a Princesa.");

                    alert(`${nome} - Rei Gelado, devolva a Princesa!\nRei Gelado - Só devolvo se você me vencer em uma luta!\n${nome} - Eu aceito o desafio!`);

                    pergunta3 = parseFloat(prompt("Para acertar o Rei Gelado resolva:\n20+20+20+7"));

                    if (pergunta3 == 67) {

                        alert("Você acertou o primeiro soco!");

                        pergunta4 = parseFloat(prompt("Resolva:\n16 + 17"));

                        if (pergunta4 == 33) {

                            alert("Você acertou o segundo soco!");

                            pergunta5 = parseFloat(prompt("Última pergunta:\n20 + 35"));

                            if (pergunta5 == 55) {

                                alert(`Parabéns, ${nome}! Você derrotou o Rei Gelado!`);
                                alert("Você está livre, Princesa! Vamos voltar ao Reino Doce.");
                                alert("FIM!");
                            }
                            else {
                                alert("Resposta errada! O Rei Gelado venceu.");
                            }

                        }
                        else {
                            alert("Resposta errada! O Rei Gelado venceu.");
                        }

                    }
                    else {
                        alert("Resposta errada! O Rei Gelado venceu.");
                    }

                }
                else {
                    alert("Resposta errada! Os guardas derrotaram você.");
                }

            }
            else {
                alert("Resposta errada! O tigre derrotou você.");
            }

            break;
        case 2:
            

            alert("Seja bem vindo a Fuga da Prisão!!!");

            alert(`A dois anos ${nome} foi preso por roubar uma galinha do seu vizinho, ${nome} foi condenado a prisão perpétua`);

            alert("Você acordou decidido que irá fugir da prisão.\n No refeitorio você senta com seus amigos e planeja um plano de fuga.");

            pergunta1 = parseFloat(prompt("Você decide pegar uma colher para cavar no chão da cela, para você pegar responda a pergunta.\n 67+67"));

            if(pergunta1 == 134){

                alert("Você coletou a colher");
                alert("Ao voltar para a cela você começa a cavar o chão.");

                pergunta2 = parseFloat(prompt("Para você conseguir cavar o chão acerta a pergunta.\n 30+37"));

                if (pergunta2 == 67){

                    alert("Six Seven!!!, você conseguiu cavar o chão");
                    alert("Enquanto você cavava o chão um policial se aproxima");

                    pergunta3 = parseFloat(prompt("Para você não ser pego acerta a pergunta.\n 50+51"));

                    if(pergunta3 == 101){

                        alert("Boa jogada, você conseguiu se esconder antes do policial te ver");
                        alert("No portão da prisão aparece um guarda");

                        pergunta4 = parseFloat(prompt("Para derrubar o guarda acerta a pergunta.\n21/3"));

                        if(pergunta4 == 7){

                            alert("Parabens você conseguiu derrubar o guarda!!!");

                            pergunta5 = parseFloat(prompt("Para abrir o portão da prisão acerta a pergunta.\n7x7"));

                            if(pergunta5 == 49){
                                alert("Parabens você escapou da prisão");
                            }
                            else{
                                alert("Você foi pego tentando abrir o portão");
                            }
                        }
                        else {
                            alert("Você foi derrotado pelo guarda");
                        }

                    }
                    else{
                        alert("Você foi visto pelo policial");
                    }
                }
                else{
                    alert("A colher quebrou");
                }
            }
            else{
                alert("Você não conseguiu pegar a colher.");
            }
            break;
           
            case 3:
                alert("Bem vindo ao Ladrão de galinha");

                alert(`${nome} um menino que mora em uma zona rural, ele decide um dia ir roubar galinhas para a sua fazenda`);

                pergunta1 = parseFloat(prompt("No caminho para a fazenda de seu vizinho, sua carroceria entala na lama. Reponda a pergunta para sua carroça desatolar.\n 89+90"));

                if(pergunta1 == 179){

                    alert("Você desatolou sua carroceria!!!");

                    pergunta2 = parseFloat(prompt("Chegando na fazenda você entra, você ve o velho (dono da fazenda). Responda a pergunta para não ser visto pelo velho.\n 9x3"));

                    if(pergunta2 == 27){

                        alert("Você passou despercebido pelo velho!!!");

                        pergunta3 = parseFloat(prompt("Você vê o galinheiro e entra, ao entrar um bando de galinhas vem para cima de você. Responda a pergunta para acalmar as galinhas.\n 4x3"));

                        if(pergunta3 == 12){

                            alert("Você acalmou as galinhas!!!");

                            pergunta4 = parseFloat(prompt("Ao acalmar as galinhas você procura a galinha que bota ovos de ouro. Responda a pergunta para pegar a galinha certa.\n 45+12"));

                            if(pergunta4 == 57){

                                alert("Você pegou a galinha correta!!!");

                                alert("Infelizmente o velho ouviu o barulho das galinhas.");

                                pergunta5 = parseFloat(prompt("Responda a pergunta para derrubar o velho.\n 80+1"));

                                if(pergunta5 == 81){
                                    alert("Você fugiu com a galinha e ficou milionário, PARABENS!!!");
                                }
                                else{
                                    alert("Você foi pego pelo velho");
                                }
                            }
                            else{
                                alert("Você não achou a galinha");
                            }
                        }
                        else{
                            alert("Você foi atacado pelo velho");
                        }
                    }
                    else{
                        alert("Você foi visto pelo velho");
                    }
                }
                else{
                    alert("Você não conseguiu desatolar a carroça");
                }
                break;

                default:
                    alert("Opção invalida!!!");
                    break;
    }
}