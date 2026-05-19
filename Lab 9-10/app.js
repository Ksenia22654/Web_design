(() => {
  "use strict";
  const MAX_ERRORS = 6;
  const MAX_HINTS = 2;

  const WORDS = [
    { phrase: "КЛАСС", hint: "Шаблон или чертёж для создания объектов." },
    { phrase: "НАСЛЕДОВАНИЕ", hint: "Механизм, позволяющий создать новый класс на основе существующего." },
    { phrase: "ЦИКЛ", hint: "Управляющая конструкция, выполняющая блок кода несколько раз." },
    { phrase: "КОМПИЛЯТОР", hint: "Программа, переводящая исходный код в машинные инструкции целиком." },
    { phrase: "РЕКУРСИЯ", hint: "Вызов функцией самой себя." },
    { phrase: "КОНСТРУКТОР", hint: "Специальный метод, вызываемый при создании нового объекта." },
    { phrase: "ПОЛЕ", hint: "Переменная, объявленная внутри класса (хранит состояние объекта)." },
    { phrase: "ИНТЕРФЕЙС", hint: "Набор методов без реализации, которые должен поддерживать класс." },
    { phrase: "КОРТЕЖ", hint: "Неизменяемая упорядоченная коллекция элементов (есть в Python, C#)." },
    { phrase: "КЭШ", hint: "Промежуточное хранилище для ускорения доступа к часто используемым данным." },
    { phrase: "ДЕЛЕГАТ", hint: "Объект, который передаёт выполнение задачи другому объекту (слабая альтернатива наследованию)." },
    { phrase: "КНОПКА", hint: "Интерактивный элемент, призывающий пользователя к действию (CTA)." },
    { phrase: "АДАПТИВНОСТЬ", hint: "Способность сайта подстраиваться под разные размеры экрана." },
    { phrase: "МЕДИАЗАПРОС", hint: "Инструмент CSS для применения разных стилей на разных устройствах." },
    { phrase: "ХЕДЕР", hint: "Верхняя шапка сайта с логотипом и навигацией." },
    { phrase: "МОДАЛКА", hint: "Всплывающее окно поверх страницы, блокирующее взаимодействие с фоном." },
    { phrase: "ОБЪЕКТ", hint: "Экземпляр класса со своими данными и поведением." },
    { phrase: "МЕТОД", hint: "Функция, объявленная внутри класса." },
    { phrase: "ИНКАПСУЛЯЦИЯ", hint: "Сокрытие внутреннего состояния и деталей реализации." },
    { phrase: "ПОЛИМОРФИЗМ", hint: "Одинаковый интерфейс — разная реализация." },
    { phrase: "АБСТРАКЦИЯ", hint: "Выделение главного и скрытие лишних деталей." },
    { phrase: "МАССИВ", hint: "Упорядоченная коллекция элементов." },
    { phrase: "СЛОВАРЬ", hint: "Коллекция пар ключ-значение (в разных языках по-разному называется)." },
    { phrase: "СТРОКА", hint: "Последовательность символов." },
    { phrase: "ПЕРЕМЕННАЯ", hint: "Имя для хранения значения." },
    { phrase: "ФУНКЦИЯ", hint: "Блок кода, который можно вызывать по имени." },
    { phrase: "СОБЫТИЕ", hint: "То, что происходит в интерфейсе (клик, ввод, и т.д.)." },
    { phrase: "ОБРАБОТЧИК", hint: "Функция, которая реагирует на событие." },
    { phrase: "ВАЛИДАЦИЯ", hint: "Проверка корректности введённых данных." },
    { phrase: "ПОЛЬЗОВАТЕЛЬСКИЙ ИНТЕРФЕЙС", hint: "То, с чем взаимодействует пользователь на экране." },
  ];

  const RU_LETTERS = [
    "А",
    "Б",
    "В",
    "Г",
    "Д",
    "Е",
    "Ё",
    "Ж",
    "З",
    "И",
    "Й",
    "К",
    "Л",
    "М",
    "Н",
    "О",
    "П",
    "Р",
    "С",
    "Т",
    "У",
    "Ф",
    "Х",
    "Ц",
    "Ч",
    "Ш",
    "Щ",
    "Ъ",
    "Ы",
    "Ь",
    "Э",
    "Ю",
    "Я",
  ];

  const KEY_BINDINGS = new Map([
    ["А", "A"],
    ["Б", "B"],
    ["В", "V"],
    ["Г", "G"],
    ["Д", "D"],
    ["Е", "E"],
    ["Ё", "Q"],
    ["Ж", "J"],
    ["З", "Z"],
    ["И", "I"],
    ["Й", "Y"],
    ["К", "K"],
    ["Л", "L"],
    ["М", "M"],
    ["Н", "N"],
    ["О", "O"],
    ["П", "P"],
    ["Р", "R"],
    ["С", "S"],
    ["Т", "T"],
    ["У", "U"],
    ["Ф", "F"],
    ["Х", "H"],
    ["Ц", "C"],
    ["Ч", "X"],
    ["Ш", "W"],
    ["Щ", "K"],
    ["Ъ", "]"],
    ["Ы", "Y"],
    ["Ь", "'"],
    ["Э", "\\"],
    ["Ю", ","],
    ["Я", "Z"],
  ]);

  const DEFAULT_BINDINGS = new Map([
    ["А", "A"],
    ["Б", "B"],
    ["В", "V"],
    ["Г", "G"],
    ["Д", "D"],
    ["Е", "E"],
    ["Ё", "Q"],
    ["Ж", "J"],
    ["З", "Z"],
    ["И", "I"],
    ["Й", "Y"],
    ["К", "K"],
    ["Л", "L"],
    ["М", "M"],
    ["Н", "N"],
    ["О", "O"],
    ["П", "P"],
    ["Р", "R"],
    ["С", "S"],
    ["Т", "T"],
    ["У", "U"],
    ["Ф", "F"],
    ["Х", "H"],
    ["Ц", "C"],
    ["Ч", "X"],
    ["Ш", "W"],
    ["Щ", "1"],
    ["Ъ", "2"],
    ["Ы", "3"],
    ["Ь", "4"],
    ["Э", "5"],
    ["Ю", "6"],
    ["Я", "7"],
  ]);

  const BINDINGS = DEFAULT_BINDINGS;

  const REVEALED_ALWAYS = new Set([" ", "-", "—", "–", ",", ".", "!", "?", ":", ";", "(", ")", "\"", "«", "»"]);

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function isCyrillicLetter(ch) {
    return /[А-ЯЁ]/.test(ch);
  }

  function normalizeLetter(input) {
    const s = String(input || "").toUpperCase();
    if (s === "Ё") return "Ё";
    return s;
  }

  function create(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function assertUniqueBindings(bindings, letters) {
    const used = new Set();
    for (const ru of letters) {
      const key = bindings.get(ru);
      if (!key) {
        throw new Error(`Нет привязки клавиши для буквы ${ru}`);
      }
      if (used.has(key)) {
        throw new Error(`Клавиша ${key} назначена более чем одной букве`);
      }
      used.add(key);
    }
  }

  assertUniqueBindings(BINDINGS, RU_LETTERS);

  const state = {
    phrase: "",
    hint: "",
    revealed: new Set(),
    guessed: new Set(),
    wrong: new Set(),
    errors: 0,
    hintsUsed: 0,
    status: "playing", // playing | win | lose
    pressedPhysicalKey: null,
  };

  const refs = {
    app: null,
    canvas: null,
    ctx: null,
    word: null,
    attempts: null,
    guessed: null,
    wrong: null,
    msg: null,
    keyboard: null,
    hintBtn: null,
  };

  function buildUI() {
    const app = create("div", "app");

    const header = create("div", "header");
    const title = create("h1", "title", "Виселица");

    const controls = create("div", "controls");
    const newBtn = create("button", "btn", "Новая игра");
    newBtn.type = "button";
    newBtn.addEventListener("click", () => startNewGame());

    const hintBtn = create("button", "btn", "Подсказка");
    hintBtn.type = "button";
    hintBtn.addEventListener("click", () => useHint());

    controls.append(newBtn, hintBtn);
    header.append(title, controls);

    const main = create("div", "main");

    const left = create("div", "panel canvasWrap");
    const canvasTitle = create("div", "canvasTitle");
    const canvasH = create("div", "", "Виселица");
    canvasH.style.fontWeight = "600";
    const attempts = create("div", "meta", "Попытки: 0");
    canvasTitle.append(canvasH, attempts);

    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 480;

    left.append(canvasTitle, canvas);

    const right = create("div", "panel");

    const word = create("div", "word");

    const infoGrid = create("div", "infoGrid");

    const badgeGuessed = create("div", "badge");
    const badgeGuessedTitle = create("div", "badgeTitle", "Угаданные буквы");
    const guessed = create("div", "badgeValue good", "—");
    badgeGuessed.append(badgeGuessedTitle, guessed);

    const badgeWrong = create("div", "badge");
    const badgeWrongTitle = create("div", "badgeTitle", "Ошибочные буквы");
    const wrong = create("div", "badgeValue bad", "—");
    badgeWrong.append(badgeWrongTitle, wrong);

    infoGrid.append(badgeGuessed, badgeWrong);

    const msg = create("div", "message", "Нажмите букву на клавиатуре или кнопке ниже.");

    const keyboard = create("div", "keyboard");

    right.append(word, infoGrid, msg, keyboard);

    main.append(left, right);
    app.append(header, main);

    document.body.append(app);

    refs.app = app;
    refs.canvas = canvas;
    refs.ctx = canvas.getContext("2d");
    refs.word = word;
    refs.attempts = attempts;
    refs.guessed = guessed;
    refs.wrong = wrong;
    refs.msg = msg;
    refs.keyboard = keyboard;
    refs.hintBtn = hintBtn;

    buildKeyboard();
    attachPhysicalKeyboard();
    onResize();
    window.addEventListener("resize", onResize);
  }

  function buildKeyboard() {
    refs.keyboard.textContent = "";

    for (const ru of RU_LETTERS) {
      const key = BINDINGS.get(ru);
      const btn = create("button", "key");
      btn.type = "button";
      btn.dataset.letter = ru;
      btn.dataset.key = key;

      const top = create("div", "keyTop", ru);
      const bottom = create("div", "keyBottom", key);
      btn.append(top, bottom);

      btn.addEventListener("mousedown", () => {
        if (!btn.disabled) btn.classList.add("pressed");
      });
      btn.addEventListener("mouseup", () => btn.classList.remove("pressed"));
      btn.addEventListener("mouseleave", () => btn.classList.remove("pressed"));

      btn.addEventListener("click", () => {
        handleGuess(ru);
      });

      refs.keyboard.append(btn);
    }
  }

  function onResize() {
    const canvas = refs.canvas;
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;

    const cssW = Math.max(10, Math.floor(rect.width));
    const cssH = Math.max(10, Math.floor((rect.width * 3) / 4));

    const nextW = Math.floor(cssW * ratio);
    const nextH = Math.floor(cssH * ratio);

    if (canvas.width !== nextW || canvas.height !== nextH) {
      canvas.width = nextW;
      canvas.height = nextH;
      drawHangman();
    }
  }

  function startNewGame() {
    const item = randomItem(WORDS);
    state.phrase = String(item.phrase || "").toUpperCase();
    state.hint = String(item.hint || "");
    state.revealed = new Set();
    state.guessed = new Set();
    state.wrong = new Set();
    state.errors = 0;
    state.hintsUsed = 0;
    state.status = "playing";

    for (const ch of state.phrase) {
      if (!isCyrillicLetter(ch) && REVEALED_ALWAYS.has(ch)) {
        state.revealed.add(ch);
      }
    }

    refs.msg.className = "message";
    refs.msg.textContent = "Игра началась. Удачи!";

    updateUI();
  }

  function updateUI() {
    renderWord();
    renderAttempts();
    renderUsedLetters();
    updateKeyboardState();
    drawHangman();

    const remaining = Math.max(0, MAX_ERRORS - state.errors);
    refs.hintBtn.disabled = state.status !== "playing" || state.hintsUsed >= MAX_HINTS;
    refs.hintBtn.textContent = `Подсказка (${MAX_HINTS - state.hintsUsed})`;

    if (state.status !== "playing") {
      refs.hintBtn.disabled = true;
    }

    if (remaining === 0 && state.status === "playing") {
      // Should not happen; endGame is called earlier.
    }
  }

  function renderAttempts() {
    const remaining = Math.max(0, MAX_ERRORS - state.errors);
    refs.attempts.textContent = `Попытки: ${remaining} / ${MAX_ERRORS}`;
  }

  function renderUsedLetters() {
    refs.guessed.textContent = state.guessed.size ? Array.from(state.guessed).join(" ") : "—";
    refs.wrong.textContent = state.wrong.size ? Array.from(state.wrong).join(" ") : "—";
  }

  function renderWord() {
    refs.word.textContent = "";

    for (const ch of state.phrase) {
      const cell = create("div", "cell");

      if (!isCyrillicLetter(ch)) {
        cell.classList.add("punct");
        cell.textContent = ch;
        refs.word.append(cell);
        continue;
      }

      if (state.revealed.has(ch)) {
        cell.textContent = ch;
      } else {
        cell.textContent = "_";
      }

      refs.word.append(cell);
    }
  }

  function updateKeyboardState() {
    const buttons = refs.keyboard.querySelectorAll("button.key");
    for (const btn of buttons) {
      const letter = btn.dataset.letter;
      btn.classList.remove("good", "bad");

      const used = state.guessed.has(letter) || state.wrong.has(letter);
      btn.disabled = used || state.status !== "playing";

      if (state.guessed.has(letter)) btn.classList.add("good");
      if (state.wrong.has(letter)) btn.classList.add("bad");
    }
  }

  function endGame(nextStatus) {
    state.status = nextStatus;

    if (nextStatus === "win") {
      refs.msg.className = "message win";
      refs.msg.textContent = `Победа! Слово: ${state.phrase}`;
      for (const ch of state.phrase) {
        if (isCyrillicLetter(ch)) state.revealed.add(ch);
      }
    } else {
      refs.msg.className = "message lose";
      refs.msg.textContent = `Поражение. Слово: ${state.phrase}`;
      for (const ch of state.phrase) {
        if (isCyrillicLetter(ch)) state.revealed.add(ch);
      }
    }

    updateUI();
  }

  function checkWin() {
    for (const ch of state.phrase) {
      if (isCyrillicLetter(ch) && !state.revealed.has(ch)) return false;
    }
    return true;
  }

  function handleGuess(rawLetter) {
    if (state.status !== "playing") return;

    const letter = normalizeLetter(rawLetter);
    if (!RU_LETTERS.includes(letter)) return;

    if (state.guessed.has(letter) || state.wrong.has(letter)) {
      return;
    }

    if (state.phrase.includes(letter)) {
      state.guessed.add(letter);
      state.revealed.add(letter);
      refs.msg.className = "message";
      refs.msg.textContent = `Есть буква: ${letter}`;

      if (checkWin()) {
        endGame("win");
        return;
      }
    } else {
      state.wrong.add(letter);
      state.errors += 1;
      refs.msg.className = "message";
      refs.msg.textContent = `Нет буквы: ${letter}`;

      if (state.errors >= MAX_ERRORS) {
        endGame("lose");
        return;
      }
    }

    updateUI();
  }

  function useHint() {
    if (state.status !== "playing") return;
    if (state.hintsUsed >= MAX_HINTS) return;

    state.hintsUsed += 1;

    let revealedSomething = false;

    for (const ch of state.phrase) {
      if (isCyrillicLetter(ch) && !state.revealed.has(ch)) {
        state.revealed.add(ch);
        state.guessed.add(ch);
        revealedSomething = true;
        break;
      }
    }

    refs.msg.className = "message";
    if (state.hint) {
      refs.msg.textContent = `Подсказка: ${state.hint}`;
    } else {
      refs.msg.textContent = revealedSomething ? "Подсказка: открыта одна буква." : "Подсказка недоступна.";
    }

    if (checkWin()) {
      endGame("win");
      return;
    }

    updateUI();
  }

  function keyToLetter(event) {
    const code = String(event.code || "");

    let keyLabel = "";
    if (code.startsWith("Key")) keyLabel = code.slice(3).toUpperCase();
    else if (code.startsWith("Digit")) keyLabel = code.slice(5);
    else if (code === "BracketRight") keyLabel = "]";
    else if (code === "Quote") keyLabel = "'";
    else if (code === "Backslash") keyLabel = "\\";
    else if (code === "Comma") keyLabel = ",";
    else if (code === "Period") keyLabel = ".";
    else if (code === "Minus") keyLabel = "-";

    if (!keyLabel) return null;

    for (const [ru, key] of BINDINGS.entries()) {
      if (key === keyLabel) return ru;
    }

    return null;
  }

  function setVirtualPressed(ru, pressed) {
    const btn = refs.keyboard.querySelector(`button.key[data-letter="${ru}"]`);
    if (!btn) return;
    if (pressed) btn.classList.add("pressed");
    else btn.classList.remove("pressed");
  }

  function attachPhysicalKeyboard() {
    window.addEventListener("keydown", (e) => {
      if (e.repeat) return;

      if (state.pressedPhysicalKey !== null) {
        return;
      }

      const ru = keyToLetter(e);
      if (!ru) return;

      state.pressedPhysicalKey = ru;
      setVirtualPressed(ru, true);
      handleGuess(ru);
    });

    window.addEventListener("keyup", (e) => {
      const ru = keyToLetter(e);
      if (!ru) return;

      if (state.pressedPhysicalKey === ru) {
        state.pressedPhysicalKey = null;
        setVirtualPressed(ru, false);
      }
    });

    window.addEventListener("blur", () => {
      if (state.pressedPhysicalKey) {
        setVirtualPressed(state.pressedPhysicalKey, false);
      }
      state.pressedPhysicalKey = null;
    });
  }

  function drawHangman() {
    const ctx = refs.ctx;
    const canvas = refs.canvas;
    if (!ctx || !canvas) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    const scale = Math.min(w / 640, h / 480);

    function s(v) {
      return v * scale;
    }

    ctx.lineWidth = s(6);
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(229, 231, 235, 0.9)";

    ctx.beginPath();
    ctx.moveTo(s(80), s(420));
    ctx.lineTo(s(260), s(420));
    ctx.moveTo(s(120), s(420));
    ctx.lineTo(s(120), s(60));
    ctx.lineTo(s(360), s(60));
    ctx.lineTo(s(360), s(110));
    ctx.stroke();

    const stage = Math.max(0, Math.min(MAX_ERRORS, state.errors));

    // 1: rope 
    if (stage >= 1) {
      ctx.beginPath();
      ctx.moveTo(s(360), s(110));
      ctx.lineTo(s(360), s(150));
      ctx.stroke();
    }

    // 2: head
    if (stage >= 2) {
      ctx.beginPath();
      ctx.arc(s(360), s(185), s(35), 0, Math.PI * 2);
      ctx.stroke();
    }

    // 3: body
    if (stage >= 3) {
      ctx.beginPath();
      ctx.moveTo(s(360), s(220));
      ctx.lineTo(s(360), s(320));
      ctx.stroke();
    }

    // 4: arms
    if (stage >= 4) {
      ctx.beginPath();
      ctx.moveTo(s(360), s(245));
      ctx.lineTo(s(310), s(285));
      ctx.moveTo(s(360), s(245));
      ctx.lineTo(s(410), s(285));
      ctx.stroke();
    }

    // 5: left leg
    if (stage >= 5) {
      ctx.beginPath();
      ctx.moveTo(s(360), s(320));
      ctx.lineTo(s(325), s(390));
      ctx.stroke();
    }

    // 6: right leg
    if (stage >= 6) {
      ctx.beginPath();
      ctx.moveTo(s(360), s(320));
      ctx.lineTo(s(395), s(390));
      ctx.stroke();
    }
  }

  buildUI();
  startNewGame();
})();
