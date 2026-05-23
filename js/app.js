import { topics } from "./data/topics.js";

export async function loadHtmlPart(selector, url) {
  const target = document.querySelector(selector);
  if (!target) throw new Error(`Chybí cílový element: ${selector}`);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Nepodařilo se načíst ${url}`);
  target.innerHTML = await response.text();
}

async function loadLayout() {
  await Promise.all([
    loadHtmlPart("#headerSlot", "./sections/header.html"),
    loadHtmlPart("#startScreenSlot", "./sections/start-screen.html"),
    loadHtmlPart("#gameScreenSlot", "./sections/game-screen.html"),
    loadHtmlPart("#resultScreenSlot", "./sections/result-screen.html")
  ]);
}

function initQuizApp() {
function shuffle(array) {
      return [...array].sort(() => Math.random() - 0.5);
    }

    function makeOptions(correct, allOptions) {
      const wrongOptions = shuffle(allOptions.filter(option => option !== correct)).slice(0, 3);
      return shuffle([correct, ...wrongOptions]);
    }

    function createElementQuestion(element, direction, elements) {
      if (direction === "nameToSymbol") {
        const symbolOptions = makeOptions(element.symbol, elements.map(item => item.symbol));
        return {
          question: `Jakou chemickou značku má prvek ${element.name}?`,
          answers: symbolOptions,
          correct: symbolOptions.indexOf(element.symbol),
          explanation: `Prvek ${element.name} má chemickou značku ${element.symbol}.`
        };
      }

      const nameOptions = makeOptions(element.name, elements.map(item => item.name));
      return {
        question: `Jaký název má chemická značka ${element.symbol}?`,
        answers: nameOptions,
        correct: nameOptions.indexOf(element.name),
        explanation: `Chemická značka ${element.symbol} patří prvku ${element.name}.`
      };
    }

    function createElementRound(topic, requestedCount) {
      const total = Math.min(requestedCount, topic.elements.length * 2);
      const nameToSymbolCount = Math.ceil(total / 2);
      const symbolToNameCount = Math.floor(total / 2);
      const shuffledElements = shuffle(topic.elements);

      const nameToSymbol = shuffledElements
        .slice(0, nameToSymbolCount)
        .map(element => createElementQuestion(element, "nameToSymbol", topic.elements));

      const symbolToName = shuffledElements
        .slice(nameToSymbolCount, nameToSymbolCount + symbolToNameCount)
        .map(element => createElementQuestion(element, "symbolToName", topic.elements));

      return shuffle([...nameToSymbol, ...symbolToName]);
    }

    function normalizeQuestion(question) {
      const normalized = { ...question };

      // Podporované zápisy otázky v libovolném tématu:
      // 1) Text + ABCD:
      //    { question: "Otázka?", answers: ["A", "B", "C", "D"], correct: 0 }
      // 2) Obrázek v zadání + ABCD:
      //    { question: "Co je na obrázku?", promptImage: "obrazek.jpg", answers: ["A", "B", "C", "D"], correct: 0 }
      //    Funguje i kratší alias image: "obrazek.jpg".
      // 3) Text v zadání + výběr ze 2 obrázků:
      //    { question: "Vyber kádinku", images: ["spatne.jpg", "spravne.jpg"], correct: 1 }
      //    Funguje i alias answerImages: ["spatne.jpg", "spravne.jpg"].
      if (!normalized.promptImage && normalized.image) normalized.promptImage = normalized.image;
      if (!normalized.images && normalized.answerImages) normalized.images = normalized.answerImages;
      if (!normalized.type) {
        if (normalized.images) normalized.type = "imageChoice";
        else if (normalized.promptImage) normalized.type = "imagePromptABCD";
        else normalized.type = "textABCD";
      }
      return normalized;
    }

    function prepareQuestionForRound(question) {
      const q = normalizeQuestion(question);
      const prepared = { ...q };

      if (Array.isArray(q.answers)) {
        prepared.answers = [...q.answers];
      }

      if (Array.isArray(q.images)) {
        prepared.images = [...q.images];
        // U otázek se dvěma obrázky se možnosti v každém kole promíchají,
        // aby správná odpověď nebyla pořád na stejné straně.
        if (prepared.images.length === 2 && Math.random() > 0.5) {
          [prepared.images[0], prepared.images[1]] = [prepared.images[1], prepared.images[0]];
          prepared.correct = prepared.correct === 0 ? 1 : 0;
        }
      }

      return prepared;
    }

    function createQuestionRound(topic, requestedCount) {
      const questions = topic.questions.map(normalizeQuestion);
      const uniqueQuestions = Array.from(new Map(questions.map(q => [
        `${q.question}|${q.promptImage || ""}|${Array.isArray(q.answers) ? q.answers.join("|") : ""}|${Array.isArray(q.images) ? q.images.join("|") : ""}`,
        q
      ])).values());

      // U témat s mixem typů otázek se otázky skládají do kola tak,
      // aby se střídaly: text + ABCD → obrázek + ABCD → text + 2 obrázky.
      if (topic.mixQuestionTypes) {
        const typeOrder = ["textABCD", "imagePromptABCD", "imageChoice"];
        const groups = Object.fromEntries(typeOrder.map(type => [
          type,
          shuffle(uniqueQuestions.filter(q => q.type === type))
        ]));
        const total = Math.min(requestedCount, uniqueQuestions.length);
        const mixedRound = [];

        while (mixedRound.length < total && typeOrder.some(type => groups[type].length)) {
          for (const type of typeOrder) {
            if (mixedRound.length >= total) break;
            const next = groups[type].shift();
            if (next) mixedRound.push(next);
          }
        }

        return mixedRound.map(prepareQuestionForRound);
      }

      return shuffle(uniqueQuestions)
        .slice(0, Math.min(requestedCount, uniqueQuestions.length))
        .map(prepareQuestionForRound);
    }

    function createImageRound(topic, requestedCount) {
      return createQuestionRound(topic, requestedCount);
    }

    const state = {
      selectedTopic: topics[0],
      requestedCount: 10,
      round: [],
      current: 0,
      score: 0,
      lightnings: 0,
      answered: false,
      history: []
    };

    const $ = (id) => document.getElementById(id);

    function imageSrc(src) {
      if (!src) return src;
      if (/^(https?:|data:|\/|\.\/|\.\.\/|images\/|img\/)/.test(src)) return src;
      return `images/${src}`;
    }
    const screens = { start: $("startScreen"), game: $("gameScreen"), result: $("resultScreen") };

    function showScreen(name) {
      Object.values(screens).forEach(screen => screen.classList.remove("active"));
      screens[name].classList.add("active");
    }

    function isCompetitionTopic(topic) {
      return topic.title.toLowerCase().includes("soutěže") || topic.title.toLowerCase().includes("olympiády");
    }

    function populateTopicTiles() {
      const tiles = $("topicTiles");
      const competitionTiles = $("competitionTiles");
      tiles.innerHTML = "";
      competitionTiles.innerHTML = "";
      topics.forEach((topic, index) => {
        const total = topic.type === "elements" ? topic.elements.length * 2 : topic.questions.length;
        const isCompetition = isCompetitionTopic(topic);
        const button = document.createElement("button");
        button.type = "button";
        button.className = `topic-tile${isCompetition ? " competition-tile" : ""}${topic.id === state.selectedTopic.id ? " active" : ""}`;
        button.setAttribute("role", "radio");
        button.setAttribute("aria-checked", topic.id === state.selectedTopic.id ? "true" : "false");
        button.innerHTML = `<strong>${topic.title}</strong><span>${topic.subtitle}<br>${total} otázek</span>`;
        button.addEventListener("click", () => {
          state.selectedTopic = topic;
          document.querySelectorAll(".topic-tile").forEach(tile => {
            tile.classList.remove("active");
            tile.setAttribute("aria-checked", "false");
          });
          button.classList.add("active");
          button.setAttribute("aria-checked", "true");
          updateTopicPreview();
        });
        if (index === 0) button.tabIndex = 0;
        (isCompetition ? competitionTiles : tiles).appendChild(button);
      });

      const nomenclatureButton = document.createElement("button");
      nomenclatureButton.type = "button";
      nomenclatureButton.className = "topic-tile";
      nomenclatureButton.setAttribute("role", "button");
      nomenclatureButton.innerHTML = `<strong>Názvosloví anorganických sloučenin</strong><span>Samostatná hra otevřená z dalšího okýnka<br>spustí původní HTML</span>`;
      nomenclatureButton.addEventListener("click", () => {
        window.location.href = "nazvoslovi/index.html";
      });
      tiles.appendChild(nomenclatureButton);

      updateTopicPreview();
    }

    function getSelectedTopic() {
      return state.selectedTopic || topics[0];
    }

    function getTopicTotal(topic) {
      return topic.type === "elements" ? topic.elements.length * 2 : topic.questions.length;
    }

    function getSelectedCount() {
      const value = document.querySelector('input[name="questionCount"]:checked').value;
      return value === "all" ? getTopicTotal(getSelectedTopic()) : Number(value);
    }

    function updateTopicPreview() {
      const topic = getSelectedTopic();
      const total = getTopicTotal(topic);
      const selectedValue = document.querySelector('input[name="questionCount"]:checked').value;
      const countLabel = selectedValue === "all" ? "všechny otázky" : `${Math.min(Number(selectedValue), total)} otázek`;
      $("topicPreview").textContent = `${topic.subtitle} • dostupných otázek: ${total} • vybráno: ${countLabel}`;
    }

    function buildRound(topic, requestedCount) {
      if (topic.type === "elements") return createElementRound(topic, requestedCount);
      return createQuestionRound(topic, requestedCount);
    }

    function startGame() {
      state.selectedTopic = getSelectedTopic();
      state.requestedCount = getSelectedCount();
      state.round = buildRound(state.selectedTopic, state.requestedCount);
      state.current = 0;
      state.score = 0;
      state.lightnings = 0;
      state.answered = false;
      state.history = [];
      $("review").hidden = true;
      $("showReviewBtn").textContent = "Zobrazit přehled";
      $("headerTitle").textContent = state.selectedTopic.title;
      $("headerSubtitle").textContent = state.selectedTopic.subtitle;
      $("topicLabel").textContent = state.selectedTopic.title;
      showScreen("game");
      renderQuestion();
    }

    function updateHeader() {
      const total = state.round.length;
      $("roundNow").textContent = total ? Math.min(state.current + 1, total) : 0;
      $("roundTotal").textContent = total;
      $("lightnings").textContent = state.lightnings;
      $("scoreLabel").textContent = `Správně: ${state.score}`;
      const progress = total ? (state.current / total) * 100 : 0;
      $("progressBar").style.width = `${progress}%`;
    }

    function renderQuestion() {
      const q = state.round[state.current];
      state.answered = false;
      $("questionText").textContent = q.question;
      $("feedback").className = "feedback";
      $("feedback").textContent = "";
      $("nextBtn").hidden = true;
      $("answers").innerHTML = "";
      $("answers").className = "answers";
      const oldPromptImage = document.getElementById("promptImageWrap");
      if (oldPromptImage) oldPromptImage.remove();
      if (q.promptImage) {
        const wrap = document.createElement("div");
        wrap.id = "promptImageWrap";
        wrap.className = "prompt-image-wrap";
        wrap.innerHTML = `<img src="${imageSrc(q.promptImage)}" alt="Obrázek k otázce">`;
        $("answers").before(wrap);
      }
      updateHeader();

      if (Array.isArray(q.images) && q.images.length) {
        renderImageQuestion(q);
        return;
      }

      if (!Array.isArray(q.answers) || q.answers.length < 2) {
        $("feedback").innerHTML = "U této otázky chybí odpovědi. Zkontroluj pole <strong>answers</strong>.";
        $("feedback").classList.add("show");
        $("nextBtn").hidden = false;
        return;
      }

      const mappedAnswers = q.answers.map((text, originalIndex) => ({ text, originalIndex }));
      shuffle(mappedAnswers).forEach((answer, visibleIndex) => {
        const button = document.createElement("button");
        button.className = "answer";
        button.type = "button";
        button.dataset.originalIndex = answer.originalIndex;
        button.innerHTML = `<span aria-hidden="true">${String.fromCharCode(65 + visibleIndex)}.</span> ${answer.text}`;
        button.addEventListener("click", () => chooseAnswer(button, answer.originalIndex));
        $("answers").appendChild(button);
      });
    }

    function renderImageQuestion(q) {
      $("answers").classList.add("image-answers");
      q.images.forEach((src, index) => {
        const button = document.createElement("button");
        button.className = "answer image-answer";
        button.type = "button";
        button.innerHTML = `<img src="${src}" alt="Možnost ${String.fromCharCode(65 + index)}"><span>${String.fromCharCode(65 + index)}. Obrázek ${index + 1}</span>`;
        button.addEventListener("click", () => chooseImageAnswer(button, index));
        $("answers").appendChild(button);
      });
    }

    function chooseAnswer(button, selectedIndex) {
      if (state.answered) return;
      state.answered = true;

      const q = state.round[state.current];
      const isCorrect = selectedIndex === q.correct;
      const buttons = [...document.querySelectorAll(".answer")];

      buttons.forEach(btn => {
        btn.disabled = true;
        const originalIndex = Number(btn.dataset.originalIndex);
        if (originalIndex === q.correct) btn.classList.add("correct");
      });

      if (isCorrect) {
        state.score += 1;
        state.lightnings += 1;
        button.classList.add("correct");
        $("feedback").innerHTML = `✅ Správně! Získáváš energii.<br><span class="small">${q.explanation || ""}</span>`;
      } else {
        button.classList.add("wrong");
        $("feedback").innerHTML = `❌ To není správně. Správná odpověď: <strong>${q.answers[q.correct]}</strong>.<br><span class="small">${q.explanation || ""}</span>`;
      }

      state.history.push({ question: q.question, promptImg: q.promptImage, selected: q.answers[selectedIndex], correct: q.answers[q.correct], isCorrect });
      $("feedback").classList.add("show");
      $("nextBtn").hidden = false;
      updateHeader();
    }

    function chooseImageAnswer(button, selectedIndex) {
      if (state.answered) return;
      state.answered = true;

      const q = state.round[state.current];
      const isCorrect = selectedIndex === q.correct;
      const buttons = [...document.querySelectorAll(".image-answer")];

      buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === q.correct) btn.classList.add("correct");
      });

      const selectedLabel = `${String.fromCharCode(65 + selectedIndex)}. obrázek ${selectedIndex + 1}`;
      const correctLabel = `${String.fromCharCode(65 + q.correct)}. obrázek ${q.correct + 1}`;

      if (isCorrect) {
        state.score += 1;
        state.lightnings += 1;
        $("feedback").innerHTML = `✅ Správně! Vybrala jsi správný obrázek.<br><span class="small">${q.explanation || ""}</span>`;
      } else {
        button.classList.add("wrong");
        $("feedback").innerHTML = `❌ To není správně. Správně je <strong>${correctLabel}</strong>.<br><span class="small">${q.explanation || ""}</span>`;
      }

      state.history.push({
        question: q.question,
        selected: selectedLabel,
        correct: correctLabel,
        selectedImg: q.images[selectedIndex],
        correctImg: q.images[q.correct],
        isCorrect
      });
      $("feedback").classList.add("show");
      $("nextBtn").hidden = false;
      updateHeader();
    }

    function nextQuestion() {
      state.current += 1;
      if (state.current >= state.round.length) showResults();
      else renderQuestion();
    }

    function showResults() {
      $("roundNow").textContent = state.round.length;
      $("roundTotal").textContent = state.round.length;
      $("progressBar").style.width = "100%";
      showScreen("result");

      const total = state.round.length;
      const percent = Math.round((state.score / total) * 100);
      $("finalScore").textContent = `${state.score}/${total}`;
      $("finalLightnings").textContent = state.lightnings;

      let message = `Téma: ${state.selectedTopic.title}. Dobrá práce!`;
      if (percent === 100) message = `Téma: ${state.selectedTopic.title}. Perfektní výsledek! Máš maximum energie.`;
      else if (percent >= 80) message = `Téma: ${state.selectedTopic.title}. Výborně! Většinu otázek máš správně.`;
      else if (percent >= 50) message = `Téma: ${state.selectedTopic.title}. Slušný výkon. Ještě pár pokusů a bude to skvělé.`;
      else message = `Téma: ${state.selectedTopic.title}. Nevadí, zkus další kolo a nasbírej více energie.`;
      $("resultMessage").textContent = message;
      renderReview();
    }

    function renderReview() {
      const review = $("review");
      review.innerHTML = "";
      state.history.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = `review-item ${item.isCorrect ? "good" : "bad"}`;
        const promptReview = item.promptImg
          ? `<div class="review-prompt-image"><div class="small">Obrázek v zadání</div><img src="${imageSrc(item.promptImg)}" alt="Obrázek v zadání"></div>`
          : "";
        const imageReview = item.correctImg
          ? `<div class="review-images"><div><div class="small">Tvoje volba</div><img src="${imageSrc(item.selectedImg)}" alt="Tvoje odpověď"></div><div><div class="small">Správně</div><img src="${imageSrc(item.correctImg)}" alt="Správná odpověď"></div></div>`
          : "";
        div.innerHTML = `<strong>${index + 1}. ${item.question}</strong>${promptReview}<div class="small">Tvoje odpověď: ${item.selected}</div><div class="small">Správně: ${item.correct}</div>${imageReview}`;
        review.appendChild(div);
      });
    }

    function goHome() {
      showScreen("start");
      $("headerTitle").textContent = "Chemické kvízy";
      $("headerSubtitle").textContent = "Vyber téma a počet otázek";
      $("roundNow").textContent = "0";
      $("roundTotal").textContent = "0";
      $("lightnings").textContent = "0";
      $("progressBar").style.width = "0%";
    }

    document.querySelectorAll('input[name="questionCount"]').forEach(input => input.addEventListener("change", updateTopicPreview));
    $("startBtn").addEventListener("click", startGame);
    $("nextBtn").addEventListener("click", nextQuestion);
    $("homeBtn").addEventListener("click", goHome);
    $("backToMenuBtn").addEventListener("click", goHome);
    $("restartBtn").addEventListener("click", startGame);
    $("showReviewBtn").addEventListener("click", () => {
      const review = $("review");
      review.hidden = !review.hidden;
      $("showReviewBtn").textContent = review.hidden ? "Zobrazit přehled" : "Skrýt přehled";
    });

    populateTopicTiles();
    goHome();
}

loadLayout()
  .then(initQuizApp)
  .catch(error => {
    console.error(error);
    document.querySelector("#app").innerHTML = `<main class="intro"><h2>Aplikaci se nepodařilo načíst</h2><p>${error.message}</p><p>Pravděpodobně jsi otevřela index.html dvojklikem z disku. Modulární verze potřebuje lokální server. Spusť soubor <strong>SPUSTIT_WINDOWS.bat</strong> nebo <strong>spustit-server.py</strong>. Pro otevření bez serveru použij <strong>index-jednim-klikem.html</strong>.</p></main>`;
  });
