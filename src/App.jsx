import React, { useState, useMemo } from "react";
import "./app.css";
import { motion, AnimatePresence } from "framer-motion";

const bg = "/images/bg-logistics.jpg";

/* =======================================================
   ESTADOS DAS TELAS
======================================================= */
const SCREENS = {
  0: "intro",
  1: "menu",
  2: "instrucoes",
  3: "start",
  4: "play",
  5: "result",
  6: "gameover",
  7: "finish",
  8: "ranking",
  9: "score",
  10: "creditos",
  11: "obrigado",
};

/* =======================================================
   CONFIGURAÇÃO DO JOGO
======================================================= */
const stages = [
  {
    key: "pesca",
    number: 5,
    title: "PESCA",
    text: "Escolha a quantidade de peixe que será pescado.",
    stageImage: "/images/5-pesca.png",
    options: [
      {
        id: "pequena",
        label: "Quantidade Pequena",
        moedas: +250,
        tempo: -10,
        qualidade: +5,
        desc: "Produção segura, menor risco e boa qualidade.",
        image: "/images/6-pesca-opcao1.png",
      },
      {
        id: "alta",
        label: "Quantidade Alta",
        moedas: +400,
        tempo: -20,
        qualidade: 0,
        desc: "Maior lucro imediato, porém exige velocidade.",
        image: "/images/7-pesca-opcao2.png",
      },
    ],
  },

  {
    key: "pcp",
    number: 8,
    title: "GESTÃO DA PRODUÇÃO",
    text: "Defina como será o processamento.",
    stageImage: "/images/8-pcp.png",
    options: [
      {
        id: "planejada",
        label: "Produção Planejada",
        moedas: -25,
        tempo: -10,
        qualidade: +10,
        desc: "Fluxo controlado e excelente padronização.",
        image: "/images/9-pcp-opcao1.png",
      },
      {
        id: "improvisada",
        label: "Produção Improvisada",
        moedas: -40,
        tempo: -30,
        qualidade: -15,
        desc: "Desorganização operacional e perdas.",
        image: "/images/10-pcp-opcao2.png",
      },
    ],
  },

  {
    key: "armazenagem",
    number: 11,
    title: "ARMAZENAGEM",
    text: "Escolha onde manter a carga.",
    stageImage: "/images/11-armazenagem.png",
    options: [
      {
        id: "estoque",
        label: "Estoque Comum",
        moedas: -20,
        tempo: 0,
        qualidade: -15,
        desc: "Baixo custo, porém reduz conservação.",
        image: "/images/12-armazenagem-opcao1.png",
      },
      {
        id: "camara",
        label: "Câmara Fria",
        moedas: -40,
        tempo: 0,
        qualidade: 0,
        desc: "Melhor preservação do produto.",
        image: "/images/13-armazenagem-opcao2.png",
      },
    ],
  },

  {
    key: "transporte",
    number: 14,
    title: "TRANSPORTE",
    text: "Escolha o modelo de transporte.",
    stageImage: "/images/14-transporte.png",
    options: [
      {
        id: "gelo",
        label: "Baú com Gelo",
        moedas: -100,
        tempo: -20,
        qualidade: -15,
        desc: "Mais barato, porém menos eficiente.",
        image: "/images/15-transporte-opcao1.png",
      },
      {
        id: "refrigerado",
        label: "Baú Refrigerado",
        moedas: -120,
        tempo: -10,
        qualidade: -5,
        desc: "Mais moderno e seguro.",
        image: "/images/16-transporte-opcao2.png",
      },
    ],
  },

  {
    key: "seguranca",
    number: 17,
    title: "SEGURANÇA",
    text: "Escolha sua estratégia logística.",
    stageImage: "/images/17-seguranca.png",
    options: [
      {
        id: "sorte",
        label: "Tentar a Sorte",
        moedas: -90,
        tempo: -25,
        qualidade: -20,
        desc: "Grande risco operacional.",
        image: "/images/18-seguranca-opcao1.png",
      },
      {
        id: "tms",
        label: "TMS + Segurança",
        moedas: -40,
        tempo: 0,
        qualidade: 0,
        desc: "Monitoramento profissional da carga.",
        image: "/images/19-seguranca-opcao2.png",
      },
    ],
  },

  {
    key: "modal",
    number: 20,
    title: "MODAL FINAL",
    text: "Escolha o modal final de entrega.",
    stageImage: "/images/20-modal.png",
    options: [
      {
        id: "aereo",
        label: "Aéreo",
        moedas: -150,
        tempo: -30,
        qualidade: -5,
        desc: "Entrega rápida e premium.",
        image: "/images/21-modal-opcao1.png",
      },
      {
        id: "maritimo",
        label: "Marítimo",
        gameover: true,
        desc: "Atraso crítico e perda da operação.",
        image: "/images/22-modal-opcao2.png",
      },
    ],
  },
];

/* =======================================================
   COMPONENTE PRINCIPAL
======================================================= */
export default function App() {
  const [gameState, setGameState] = useState(SCREENS[0]);
  const [stageIndex, setStageIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const [stats, setStats] = useState({
    moedas: 250,
    tempo: 100,
    qualidade: 100,
  });

  const currentStage = stages[stageIndex];

  const score = useMemo(() => {
    return stats.moedas + stats.tempo * 2 + stats.qualidade * 3;
  }, [stats]);

  const rank = useMemo(() => {
    if (score <= 0) return "Falha Logística";
    if (score <= 600) return "Operação Fraca";
    if (score <= 900) return "Bom Gestor";
    return "Mestre da Logística";
  }, [score]);

  /* =======================================================
     ESCOLHA DO PLAYER
     - Atualiza stats e opção selecionada no mesmo ciclo de render
     - Sem setTimeout: evita tela em branco intermediária
  ======================================================= */
  function handleChoice(option) {
    if (!option.gameover) {
      setStats((prev) => ({
        moedas: prev.moedas + option.moedas,
        tempo: prev.tempo + option.tempo,
        qualidade: prev.qualidade + option.qualidade,
      }));
    }

    setSelectedOption(option);
    setGameState(SCREENS[5]); // result
  }

  /* =======================================================
     CONTINUAR
     - Lê selectedOption ANTES de limpá-lo
     - Sem setTimeout: todas as atualizações de estado no
       mesmo ciclo de render, sem flash de tela em branco
  ======================================================= */
  function nextStep() {
    const option = selectedOption; // captura o valor atual antes de limpar

    setSelectedOption(null);

    if (option?.gameover) {
      setGameState(SCREENS[6]); // gameover
      return;
    }

    if (stageIndex >= stages.length - 1) {
      setGameState(SCREENS[7]); // finish
      return;
    }

    setStageIndex((prev) => prev + 1);
    setGameState(SCREENS[4]); // próxima fase
  }

  /* =======================================================
     REINICIAR
  ======================================================= */
  function restartGame() {
    setStageIndex(0);
    setSelectedOption(null);
    setStats({
      moedas: 250,
      tempo: 100,
      qualidade: 100,
    });
    setGameState(SCREENS[1]); // menu
  }

  /* =======================================================
     RENDER
  ======================================================= */
  return (
    <div
      className="app-shell"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.72),rgba(0,0,0,.82)), url(${bg})`,
      }}
    >
      <AnimatePresence mode="wait">

        {/* 0 - TELA DE INTRODUÇÃO */}
        {gameState === SCREENS[0] && (
          <motion.div
            key="intro"
            className="screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <img src="/images/1-intro.png" alt="Introdução" className="main-image" />
            <button className="primary-btn" onClick={() => setGameState(SCREENS[1])}>
              Continuar
            </button>
          </motion.div>
        )}

        {/* 1 - MENU INICIAL */}
        {gameState === SCREENS[1] && (
          <motion.div
            key="menu"
            className="screen"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
          >
            <img src="/images/2-menu.png" alt="Menu" className="main-image" />
            <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
              <button className="primary-btn" onClick={() => setGameState(SCREENS[2])}>
                Instruções
              </button>
              <button className="primary-btn" onClick={() => setGameState(SCREENS[3])}>
                Iniciar Jogo
              </button>
            </div>
          </motion.div>
        )}

        {/* 2 - TELA DE INSTRUÇÕES */}
        {gameState === SCREENS[2] && (
          <motion.div
            key="instrucoes"
            className="screen"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
          >
            <img src="/images/3-instrucoes.png" alt="Instruções" className="main-image" />
            <button className="primary-btn" onClick={() => setGameState(SCREENS[1])}>
              Voltar ao Menu
            </button>
          </motion.div>
        )}

        {/* 3 - TELA START */}
        {gameState === SCREENS[3] && (
          <motion.div
            key="start"
            className="screen"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
          >
            <img src="/images/4-start.png" alt="Start" className="main-image" />
            <button
              className="primary-btn"
              onClick={() => {
                setStageIndex(0);
                setSelectedOption(null);
                setGameState(SCREENS[4]);
              }}
            >
              Começar Operação
            </button>
          </motion.div>
        )}

        {/* 4 - TELA DE JOGO (FASES) */}
        {gameState === SCREENS[4] && currentStage && (
          <motion.div
            key={`play-${stageIndex}`}
            className="screen"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
          >
            <header className="hud">
              <div>💰 {stats.moedas}</div>
              <div>⏱️ {stats.tempo}</div>
              <div>⭐ {stats.qualidade}%</div>
            </header>

            <h2>{currentStage.title}</h2>
            <p>{currentStage.text}</p>

            <img
              src={currentStage.stageImage}
              alt={currentStage.title}
              className="main-image"
            />

            <div className="grid">
              {currentStage.options.map((option) => (
                <button
                  key={option.id}
                  className="option-btn"
                  onClick={() => handleChoice(option)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* 5 - TELA DE RESULTADO */}
        {gameState === SCREENS[5] && selectedOption && (
          <motion.div
            key="result"
            className="screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <h2>Decisão Tomada</h2>

            {selectedOption.image && (
              <img
                src={selectedOption.image}
                alt="resultado"
                className="main-image"
              />
            )}

            <p className="desc">{selectedOption.desc}</p>

            {!selectedOption.gameover && (
              <div className="impact-box">
                <span>💰 {selectedOption.moedas > 0 ? `+${selectedOption.moedas}` : selectedOption.moedas}</span>
                <span>⏱️ {selectedOption.tempo > 0 ? `+${selectedOption.tempo}` : selectedOption.tempo}</span>
                <span>⭐ {selectedOption.qualidade > 0 ? `+${selectedOption.qualidade}` : selectedOption.qualidade}</span>
              </div>
            )}

            <button className="primary-btn" onClick={nextStep}>
              Continuar
            </button>
          </motion.div>
        )}

        {/* 6 - TELA GAME OVER */}
        {gameState === SCREENS[6] && (
          <motion.div
            key="gameover"
            className="screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h1 className="danger-title">GAME OVER</h1>
            <p>A operação falhou.</p>
            <img
              src="/images/22-modal-opcao2.png"
              className="main-image"
              alt="gameover"
            />
            <button className="primary-btn" onClick={restartGame}>
              Reiniciar
            </button>
          </motion.div>
        )}


        {/* 7 - TELA DE CONCLUSÃO */}
        {gameState === SCREENS[7] && (
          <motion.div
            key="finish"
            className="screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h1 className="success-title">MISSÃO CONCLUÍDA</h1>
            <img src="/images/23-final1.png" alt="sucesso" className="main-image" />
            <h2>Pontuação: {score}</h2>
            <p>{rank}</p>
            <div className="impact-box">
              <span>💰 {stats.moedas}</span>
              <span>⏱️ {stats.tempo}</span>
              <span>⭐ {stats.qualidade}%</span>
            </div>
            <div style={{ display: "flex", gap: "12px", marginTop: "20px", flexWrap: "wrap", justifyContent: "center" }}>
              <button className="primary-btn" onClick={() => setGameState(SCREENS[8])}>
                Ver Ranking
              </button>
              <button className="primary-btn" onClick={() => setGameState(SCREENS[9])}>
                Ver Tabela de Pontuação
              </button>
              <button className="primary-btn" onClick={() => setGameState(SCREENS[10])}>
                Créditos
              </button>
              <button className="primary-btn" onClick={() => setGameState(SCREENS[11])}>
                Agradecimento
              </button>
              <button className="primary-btn" onClick={restartGame}>
                Jogar Novamente
              </button>
            </div>
          </motion.div>
        )}

        {/* 8 - TELA DE RANKING */}
        {gameState === SCREENS[8] && (
          <motion.div
            key="ranking"
            className="screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <img src="/images/24-ranking.png" alt="Ranking" className="main-image" />
            <button className="primary-btn" onClick={() => setGameState(SCREENS[7])}>
              Voltar
            </button>
          </motion.div>
        )}

        {/* 9 - TELA DE TABELA DE PONTUAÇÃO */}
        {gameState === SCREENS[9] && (
          <motion.div
            key="score"
            className="screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <img src="/images/25-score.png" alt="Tabela de Pontuação" className="main-image" />
            <button className="primary-btn" onClick={() => setGameState(SCREENS[7])}>
              Voltar
            </button>
          </motion.div>
        )}

        {/* 10 - TELA DE CRÉDITOS */}
        {gameState === SCREENS[10] && (
          <motion.div
            key="creditos"
            className="screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <img src="/images/26-creditos.png" alt="Créditos" className="main-image" />
            <button className="primary-btn" onClick={() => setGameState(SCREENS[7])}>
              Voltar
            </button>
          </motion.div>
        )}

        {/* 11 - TELA DE AGRADECIMENTO */}
        {gameState === SCREENS[11] && (
          <motion.div
            key="obrigado"
            className="screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <img src="/images/27-obrigado.png" alt="Obrigado" className="main-image" />
            <button className="primary-btn" onClick={() => setGameState(SCREENS[1])}>
              Voltar ao Menu
            </button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}