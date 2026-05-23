async function loadHtmlPart(selector, url) {
  const target = document.querySelector(selector);
  if (!target) throw new Error(`Chybí cílový element: ${selector}`);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Nepodařilo se načíst ${url}`);
  target.innerHTML = await response.text();
}

async function loadLayout() {
  await Promise.all([
    loadHtmlPart("#backLinkSlot", "./sections/back-link.html"),
    loadHtmlPart("#boardSlot", "./sections/board.html"),
    loadHtmlPart("#controlsSlot", "./sections/controls.html")
  ]);
}

function initNomenclatureGame() {
let tasks = [
      {
        anion: "chlorid",
        stem: "sod",
        suffix: "ný",
        element: "Na",
        oxRoman: "I",
        anionParticle: "Cl",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "NaCl"
      },
      {
        anion: "chlorid",
        stem: "drasel",
        suffix: "ný",
        element: "K",
        oxRoman: "I",
        anionParticle: "Cl",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "KCl"
      },
      {
        anion: "chlorid",
        stem: "vápe",
        suffix: "natý",
        element: "Ca",
        oxRoman: "II",
        anionParticle: "Cl",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "2",
        formula: "CaCl₂"
      },
      {
        anion: "chlorid",
        stem: "hořeč",
        suffix: "natý",
        element: "Mg",
        oxRoman: "II",
        anionParticle: "Cl",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "2",
        formula: "MgCl₂"
      },
      {
        anion: "chlorid",
        stem: "hlin",
        suffix: "itý",
        element: "Al",
        oxRoman: "III",
        anionParticle: "Cl",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "3",
        formula: "AlCl₃"
      },
      {
        anion: "chlorid",
        stem: "želez",
        suffix: "natý",
        element: "Fe",
        oxRoman: "II",
        anionParticle: "Cl",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "2",
        formula: "FeCl₂"
      },
      {
        anion: "chlorid",
        stem: "želez",
        suffix: "itý",
        element: "Fe",
        oxRoman: "III",
        anionParticle: "Cl",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "3",
        formula: "FeCl₃"
      },
      {
        anion: "chlorid",
        stem: "měď",
        suffix: "natý",
        element: "Cu",
        oxRoman: "II",
        anionParticle: "Cl",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "2",
        formula: "CuCl₂"
      },
      {
        anion: "fluorid",
        stem: "sod",
        suffix: "ný",
        element: "Na",
        oxRoman: "I",
        anionParticle: "F",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "NaF"
      },
      {
        anion: "fluorid",
        stem: "drasel",
        suffix: "ný",
        element: "K",
        oxRoman: "I",
        anionParticle: "F",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "KF"
      },
      {
        anion: "fluorid",
        stem: "vápe",
        suffix: "natý",
        element: "Ca",
        oxRoman: "II",
        anionParticle: "F",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "2",
        formula: "CaF₂"
      },
      {
        anion: "fluorid",
        stem: "hlin",
        suffix: "itý",
        element: "Al",
        oxRoman: "III",
        anionParticle: "F",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "3",
        formula: "AlF₃"
      },
      {
        anion: "jodid",
        stem: "drasel",
        suffix: "ný",
        element: "K",
        oxRoman: "I",
        anionParticle: "I",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "KI"
      },
      {
        anion: "jodid",
        stem: "sod",
        suffix: "ný",
        element: "Na",
        oxRoman: "I",
        anionParticle: "I",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "NaI"
      },
      {
        anion: "jodid",
        stem: "stříbr",
        suffix: "ný",
        element: "Ag",
        oxRoman: "I",
        anionParticle: "I",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "AgI"
      },
      {
        anion: "bromid",
        stem: "drasel",
        suffix: "ný",
        element: "K",
        oxRoman: "I",
        anionParticle: "Br",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "KBr"
      },
      {
        anion: "bromid",
        stem: "sod",
        suffix: "ný",
        element: "Na",
        oxRoman: "I",
        anionParticle: "Br",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "NaBr"
      },
      {
        anion: "bromid",
        stem: "stříbr",
        suffix: "ný",
        element: "Ag",
        oxRoman: "I",
        anionParticle: "Br",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "AgBr"
      },
      {
        anion: "oxid",
        stem: "sod",
        suffix: "ný",
        element: "Na",
        oxRoman: "I",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "1",
        formula: "Na₂O"
      },
      {
        anion: "oxid",
        stem: "vápen",
        suffix: "atý",
        element: "Ca",
        oxRoman: "II",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "CaO"
      },
      {
        anion: "oxid",
        stem: "hořeč",
        suffix: "natý",
        element: "Mg",
        oxRoman: "II",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "MgO"
      },
      {
        anion: "oxid",
        stem: "hlin",
        suffix: "itý",
        element: "Al",
        oxRoman: "III",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "3",
        formula: "Al₂O₃"
      },
      {
        anion: "oxid",
        stem: "želez",
        suffix: "natý",
        element: "Fe",
        oxRoman: "II",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "FeO"
      },
      {
        anion: "oxid",
        stem: "želez",
        suffix: "itý",
        element: "Fe",
        oxRoman: "III",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "3",
        formula: "Fe₂O₃"
      },
      {
        anion: "oxid",
        stem: "měď",
        suffix: "natý",
        element: "Cu",
        oxRoman: "II",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "CuO"
      },
      {
        anion: "oxid",
        stem: "zineč",
        suffix: "natý",
        element: "Zn",
        oxRoman: "II",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "ZnO"
      },
      {
        anion: "oxid",
        stem: "olov",
        suffix: "natý",
        element: "Pb",
        oxRoman: "II",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "PbO"
      },
      {
        anion: "oxid",
        stem: "křemič",
        suffix: "itý",
        element: "Si",
        oxRoman: "IV",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "4",
        formula: "SiO₂"
      },
      {
        anion: "oxid",
        stem: "uhl",
        suffix: "ičitý",
        element: "C",
        oxRoman: "IV",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "4",
        formula: "CO₂"
      },
      {
        anion: "oxid",
        stem: "uhel",
        suffix: "natý",
        element: "C",
        oxRoman: "II",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "CO"
      },
      {
        anion: "oxid",
        stem: "siř",
        suffix: "ičitý",
        element: "S",
        oxRoman: "IV",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "4",
        formula: "SO₂"
      },
      {
        anion: "oxid",
        stem: "sír",
        suffix: "ový",
        element: "S",
        oxRoman: "VI",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "6",
        formula: "SO₃"
      },
      {
        anion: "oxid",
        stem: "mangan",
        suffix: "ičitý",
        element: "Mn",
        oxRoman: "IV",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "4",
        formula: "MnO₂"
      },
      {
        anion: "hydroxid",
        stem: "sod",
        suffix: "ný",
        element: "Na",
        oxRoman: "I",
        anionParticle: "OH",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "NaOH"
      },
      {
        anion: "hydroxid",
        stem: "drasel",
        suffix: "ný",
        element: "K",
        oxRoman: "I",
        anionParticle: "OH",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "KOH"
      },
      {
        anion: "hydroxid",
        stem: "vápe",
        suffix: "natý",
        element: "Ca",
        oxRoman: "II",
        anionParticle: "OH",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "2",
        formula: "Ca(OH)₂"
      },
      {
        anion: "hydroxid",
        stem: "hořeč",
        suffix: "natý",
        element: "Mg",
        oxRoman: "II",
        anionParticle: "OH",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "2",
        formula: "Mg(OH)₂"
      },
      {
        anion: "hydroxid",
        stem: "hlin",
        suffix: "itý",
        element: "Al",
        oxRoman: "III",
        anionParticle: "OH",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "3",
        formula: "Al(OH)₃"
      },
      {
        anion: "hydroxid",
        stem: "želez",
        suffix: "natý",
        element: "Fe",
        oxRoman: "II",
        anionParticle: "OH",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "2",
        formula: "Fe(OH)₂"
      },
      {
        anion: "hydroxid",
        stem: "želez",
        suffix: "itý",
        element: "Fe",
        oxRoman: "III",
        anionParticle: "OH",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "3",
        formula: "Fe(OH)₃"
      },
      {
        anion: "hydroxid",
        stem: "měď",
        suffix: "natý",
        element: "Cu",
        oxRoman: "II",
        anionParticle: "OH",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "2",
        formula: "Cu(OH)₂"
      },
      {
        anion: "sulfid",
        stem: "želez",
        suffix: "natý",
        element: "Fe",
        oxRoman: "II",
        anionParticle: "S",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "FeS"
      },
      {
        anion: "sulfid",
        stem: "zineč",
        suffix: "natý",
        element: "Zn",
        oxRoman: "II",
        anionParticle: "S",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "ZnS"
      },
      {
        anion: "sulfid",
        stem: "olov",
        suffix: "natý",
        element: "Pb",
        oxRoman: "II",
        anionParticle: "S",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "PbS"
      },
      {
        anion: "sulfid",
        stem: "stříbr",
        suffix: "ný",
        element: "Ag",
        oxRoman: "I",
        anionParticle: "S",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "1",
        formula: "Ag₂S"
      },
      {
        anion: "sulfid",
        stem: "sod",
        suffix: "ný",
        element: "Na",
        oxRoman: "I",
        anionParticle: "S",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "1",
        formula: "Na₂S"
      },
      {
        anion: "sulfid",
        stem: "měď",
        suffix: "natý",
        element: "Cu",
        oxRoman: "II",
        anionParticle: "S",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "CuS"
      },
      {
        anion: "kyanid",
        stem: "drasel",
        suffix: "ný",
        element: "K",
        oxRoman: "I",
        anionParticle: "CN",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "KCN"
      },
      {
        anion: "kyanid",
        stem: "sod",
        suffix: "ný",
        element: "Na",
        oxRoman: "I",
        anionParticle: "CN",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "1",
        formula: "NaCN"
      },
      {
        anion: "kyanid",
        stem: "vápe",
        suffix: "natý",
        element: "Ca",
        oxRoman: "II",
        anionParticle: "CN",
        anionChargeTop: "-I",
        leftCount: "1",
        rightCount: "2",
        formula: "Ca(CN)₂"
      },
      {
        anion: "oxid",
        stem: "lith",
        suffix: "ný",
        element: "Li",
        oxRoman: "I",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "1",
        formula: "Li₂O"
      },
      {
        anion: "oxid",
        stem: "hořeč",
        suffix: "natý",
        element: "Mg",
        oxRoman: "II",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "MgO"
      },
      {
        anion: "oxid",
        stem: "bor",
        suffix: "itý",
        element: "B",
        oxRoman: "III",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "3",
        formula: "B₂O₃"
      },
      {
        anion: "oxid",
        stem: "křem",
        suffix: "ičitý",
        element: "Si",
        oxRoman: "IV",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "4",
        formula: "SiO₂"
      },
      {
        anion: "oxid",
        stem: "fosfor",
        suffix: "ečný",
        element: "P",
        oxRoman: "V",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "5",
        formula: "P₂O₅"
      },
      {
        anion: "oxid",
        stem: "wolfram",
        suffix: "ový",
        element: "W",
        oxRoman: "VI",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "6",
        formula: "WO₃"
      },
      {
        anion: "oxid",
        stem: "sír",
        suffix: "ový",
        element: "S",
        oxRoman: "VI",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "6",
        formula: "SO₃"
      },
      {
        anion: "oxid",
        stem: "chlor",
        suffix: "istý",
        element: "Cl",
        oxRoman: "VII",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "7",
        formula: "Cl₂O₇"
      },
      {
        anion: "oxid",
        stem: "osm",
        suffix: "ičelý",
        element: "Os",
        oxRoman: "VIII",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "8",
        formula: "OsO₄"
      },
      {
        anion: "oxid",
        stem: "zlat",
        suffix: "itý",
        element: "Au",
        oxRoman: "III",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "3",
        formula: "Au₂O₃"
      },
      {
        anion: "oxid",
        stem: "dus",
        suffix: "itý",
        element: "N",
        oxRoman: "III",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "3",
        formula: "N₂O₃"
      },
      {
        anion: "oxid",
        stem: "jod",
        suffix: "istý",
        element: "I",
        oxRoman: "VII",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "7",
        formula: "I₂O₇"
      },
      {
        anion: "oxid",
        stem: "uhl",
        suffix: "ičitý",
        element: "C",
        oxRoman: "IV",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "4",
        formula: "CO₂"
      },
      {
        anion: "oxid",
        stem: "siř",
        suffix: "ičitý",
        element: "S",
        oxRoman: "IV",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "4",
        formula: "SO₂"
      },
      {
        anion: "oxid",
        stem: "dus",
        suffix: "ičný",
        element: "N",
        oxRoman: "V",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "5",
        formula: "N₂O₅"
      },
      {
        anion: "oxid",
        stem: "dus",
        suffix: "ný",
        element: "N",
        oxRoman: "I",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "1",
        formula: "N₂O"
      },
      {
        anion: "oxid",
        stem: "mangan",
        suffix: "ičitý",
        element: "Mn",
        oxRoman: "IV",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "4",
        formula: "MnO₂"
      },
      {
        anion: "oxid",
        stem: "rtuť",
        suffix: "natý",
        element: "Hg",
        oxRoman: "II",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "HgO"
      },
      {
        anion: "oxid",
        stem: "chlor",
        suffix: "itý",
        element: "Cl",
        oxRoman: "III",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "3",
        formula: "Cl₂O₃"
      },
      {
        anion: "oxid",
        stem: "bar",
        suffix: "natý",
        element: "Ba",
        oxRoman: "II",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "2",
        formula: "BaO"
      },
      {
        anion: "oxid",
        stem: "drasel",
        suffix: "ný",
        element: "K",
        oxRoman: "I",
        anionParticle: "O",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "1",
        formula: "K₂O"
      },
      {
        anion: "sulfid",
        stem: "sod",
        suffix: "ný",
        element: "Na",
        oxRoman: "I",
        anionParticle: "S",
        anionChargeTop: "-II",
        leftCount: "2",
        rightCount: "1",
        formula: "Na₂S"
      }
    ];

    function shuffleArray(array) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
    }

    function mixTasksByAnion(originalTasks) {
      const groups = {};
      originalTasks.forEach((task) => {
        if (!groups[task.anion]) groups[task.anion] = [];
        groups[task.anion].push(task);
      });

      Object.values(groups).forEach(shuffleArray);

      const mixed = [];
      let previousAnion = null;

      while (mixed.length < originalTasks.length) {
        const availableAnions = Object.keys(groups).filter((anion) => groups[anion].length > 0);
        let choices = availableAnions.filter((anion) => anion !== previousAnion);
        if (choices.length === 0) choices = availableAnions;

        choices.sort((a, b) => groups[b].length - groups[a].length || Math.random() - 0.5);
        const topCount = groups[choices[0]].length;
        const bestChoices = choices.filter((anion) => groups[anion].length === topCount);
        const selectedAnion = bestChoices[Math.floor(Math.random() * bestChoices.length)];

        mixed.push(groups[selectedAnion].pop());
        previousAnion = selectedAnion;
      }

      return mixed;
    }

    tasks = mixTasksByAnion(tasks);

    const inputs = [
      ["inputElement", "element"],
      ["inputOxRoman", "oxRoman"],
      ["inputAnionParticle", "anionParticle"],
      ["inputAnionChargeTop", "anionChargeTop"],
      ["inputLeftCount", "leftCount"],
      ["inputRightCount", "rightCount"],
      ["inputFormula", "formula"]
    ];

    let current = 0;

    const el = (id) => document.getElementById(id);

    function normalize(value) {
      let text = String(value)
        .trim()
        .toLowerCase()
        .replaceAll(" ", "")
        .replaceAll(".", "")
        .replaceAll("−", "-")
        .replaceAll("–", "-")
        .replaceAll("₀", "0")
        .replaceAll("₁", "1")
        .replaceAll("₂", "2")
        .replaceAll("₃", "3")
        .replaceAll("₄", "4")
        .replaceAll("₅", "5")
        .replaceAll("₆", "6")
        .replaceAll("₇", "7")
        .replaceAll("₈", "8")
        .replaceAll("₉", "9")
        .replaceAll("ⅰ", "i")
        .replaceAll("ⅱ", "ii")
        .replaceAll("ⅲ", "iii")
        .replaceAll("ⅳ", "iv")
        .replaceAll("ⅴ", "v")
        .replaceAll("ⅵ", "vi")
        .replaceAll("ⅶ", "vii")
        .replaceAll("ⅷ", "viii");

      if (text === "1-" || text === "-1" || text === "-i") return "-";
      if (text === "2-" || text === "-2" || text === "-ii") return "2-";
      if (text === "3-" || text === "-3" || text === "-iii") return "3-";
      return text;
    }

    function clearFields() {
      inputs.forEach(([id]) => {
        el(id).value = "";
        el(id).classList.remove("ok", "bad");
      });
      el("message").className = "message";
      el("message").innerHTML = "";
    }

    function loadTask() {
      const task = tasks[current];
      el("givenAnion").textContent = task.anion;
      el("givenStem").textContent = task.stem;
      el("givenSuffix").textContent = task.suffix;
      clearFields();
    }

    function checkAnswers() {
      const task = tasks[current];
      let allOk = true;

      inputs.forEach(([id, key]) => {
        const ok = normalize(el(id).value) === normalize(task[key]);
        el(id).classList.toggle("ok", ok);
        el(id).classList.toggle("bad", !ok);
        if (!ok) allOk = false;
      });

      el("message").className = "message " + (allOk ? "ok" : "bad");
      el("message").innerHTML = allOk
        ? "Správně ✅"
        : "Něco nesedí ❌ Červeně orámovaná políčka oprav.";
    }

    function showSolution() {
      const task = tasks[current];

      inputs.forEach(([id, key]) => {
        el(id).value = task[key];
        el(id).classList.remove("bad");
        el(id).classList.add("ok");
      });

      el("message").className = "message info";
      el("message").innerHTML =
        "<strong>Řešení je vyplněné přímo v okýnkách.</strong><br>" +
        "Prvek <strong>" + task.element + "</strong>, oxidační číslo <strong>" + task.oxRoman + "</strong>; " +
        "částice <strong>" + task.anionParticle + "</strong>, náboj aniontu římsky <strong>" + task.anionChargeTop + "</strong>.<br>" +
        "Dolní levé okýnko = arabské číslo z pravého horního římského náboje bez znaménka: <strong>" + task.leftCount + "</strong>. " +
        "Dolní pravé okýnko = arabské číslo z levého horního římského oxidačního čísla: <strong>" + task.rightCount + "</strong>.<br>" +
        "Vzorec: <strong style='font-size:1.35em;color:#001c8f;'>" + task.formula + "</strong>.";
    }

    function nextTask() {
      current = (current + 1) % tasks.length;
      loadTask();
    }

    el("checkBtn").addEventListener("click", checkAnswers);
    el("solutionBtn").addEventListener("click", showSolution);
    el("nextBtn").addEventListener("click", nextTask);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Enter") checkAnswers();
    });

    loadTask();
}

loadLayout()
  .then(initNomenclatureGame)
  .catch(error => {
    console.error(error);
    document.body.innerHTML = `<main class="app"><p>${error.message}</p></main>`;
  });
