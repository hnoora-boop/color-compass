/* WRITE YOUR JS HERE... YOU MAY REQUIRE MORE THAN ONE JS FILE. IF SO SAVE IT SEPARATELY IN THE SCRIPTS DIRECTORY */

/* start my code */
// Point arrays always follow this order: Spring, Summer, Autumn, Winter.
const seasons = [
  {
    name: "Spring",
    description: "Warm, clear color with a fresh, light touch.",
    swatches: [
      { name: "Peach Coral", hex: "#F4A594" },
      { name: "Golden Honey", hex: "#E8B64E" },
      { name: "Apple Green", hex: "#94A95B" },
      { name: "Clear Aqua", hex: "#59ADA2" },
      { name: "Cream", hex: "#FFF0D7" }
    ],
    advice: [
      "Try a cream shirt with clear aqua or peach coral. Add golden honey as an accent to keep the outfit light and lively.",
      "If you color your hair, try honey, golden brown, or light copper highlights in a depth close to your natural color.",
      "Try polished yellow gold, warm pearls, or a coral-colored accent near your face.",
      "Try peach blush, a sheer coral lip, or a light golden-brown shadow. Choose the depth that suits your skin."
    ]
  },
  {
    name: "Summer",
    description: "Cool, muted color with soft transitions.",
    swatches: [
      { name: "Dusty Rose", hex: "#D09BA9" },
      { name: "Soft Lavender", hex: "#ADABD0" },
      { name: "Rain Blue", hex: "#899EB5" },
      { name: "Soft Navy", hex: "#56627E" },
      { name: "Pearl Gray", hex: "#E9E8EC" }
    ],
    advice: [
      "Wear dusty rose with rain blue, or pair soft navy with pearl gray for a gentler contrast near your face.",
      "If you color your hair, explore cool beige, ash brown, or a soft neutral brown in a depth close to your natural color.",
      "Try brushed silver, soft white gold, or gray pearls.",
      "Try a muted rose lip, mauve blush, or a cool taupe shadow. Adjust the depth to match your skin."
    ]
  },
  {
    name: "Autumn",
    description: "Warm, rich color with an earthy finish.",
    swatches: [
      { name: "Camel", hex: "#D2A66E" },
      { name: "Russet", hex: "#A94F34" },
      { name: "Olive", hex: "#737746" },
      { name: "Chestnut", hex: "#55382E" },
      { name: "Oat", hex: "#EBD5B2" }
    ],
    advice: [
      "Pair an olive jacket with an oat knit and a russet scarf. Camel and chestnut also make an easy tonal combination.",
      "If you color your hair, try warm chestnut, auburn, or deep caramel in a depth close to your natural color.",
      "Try antique gold, bronze, copper, or warm amber.",
      "Try terracotta blush, a brick-rose lip, or a bronze shadow. Choose a lighter or deeper version for your skin."
    ]
  },
  {
    name: "Winter",
    description: "Cool, clear color with strong contrast.",
    swatches: [
      { name: "Ice Blue", hex: "#D8EAFF" },
      { name: "Fuchsia", hex: "#C32E69" },
      { name: "Cobalt", hex: "#2857A4" },
      { name: "Ink", hex: "#22232E" },
      { name: "Pure White", hex: "#FFFFFF" }
    ],
    advice: [
      "Put cobalt or fuchsia against ink or pure white. Try placing the clearest color close to your face.",
      "If you color your hair, explore cool espresso, cool dark brown, or a cool toner that works with your natural depth.",
      "Try bright silver, polished white gold, or a clear stone with a sharp sparkle.",
      "Try a cool berry lip, a clear pink blush, or charcoal liner. Choose the intensity that works for your skin."
    ]
  }
];

const questions = [
  {
    title: "What color are your wrist veins?",
    help: "Look at the inside of your wrist in indirect daylight. If the color is hard to see, choose Unsure.",
    guide: "Vein tints",
    note: "Vein visibility varies across skin depths and lighting. If you cannot see a clear tint, choose Unsure.",
    examples: [
      { name: "Green", colors: ["#A7A780", "#6F834E"] },
      { name: "Blue / purple", colors: ["#8497B0", "#777195"] },
      { name: "Mixed", colors: ["#869A83", "#8794AC"] }
    ],
    options: [
      { label: "Mostly green or olive", points: [1, 0, 1, 0], clue: "green-looking veins" },
      { label: "Mostly blue or purple", points: [0, 1, 0, 1], clue: "blue or purple-looking veins" },
      { label: "A mix of green and blue", points: [0, 0, 0, 0] }
    ]
  },
  {
    title: "Which undertone do you notice in your skin?",
    help: "In indirect daylight, look for a tint such as gold or rose. Skin can be light or deep with any undertone.",
    guide: "Undertones at different depths",
    note: "Warm, cool, and balanced undertones can occur at any skin depth. Photos show varied appearances; check your own bare skin in even daylight.",
    examples: [
      { name: "Warm", colors: ["#E9B48E", "#C68C5C", "#794833"] },
      { name: "Cool", colors: ["#E8B5B7", "#B78082", "#704754"] },
      { name: "Balanced", colors: ["#E6BAA8", "#B58B76", "#745448"] }
    ],
    options: [
      { label: "Warm, with a golden or peach tint", points: [2, 0, 2, 0], clue: "a golden or peach undertone" },
      { label: "Cool, with a rosy or reddish tint", points: [0, 2, 0, 2], clue: "a rosy or reddish undertone" },
      { label: "Balanced or hard to place", points: [0, 0, 0, 0] }
    ]
  },
  {
    title: "What tone is your natural hair?",
    help: "Look at your roots in daylight. Pick the description that fits the tone you see.",
    guide: "Natural hair tones",
    note: "Warm, cool, or neutral tones can occur in straight, wavy, curly, or coily hair at any depth. Use your natural roots.",
    examples: [
      { name: "Golden / copper", colors: ["#D5AB63", "#A8663F", "#543229"] },
      { name: "Ash / cool", colors: ["#C1B1A0", "#87786F", "#40363D"] },
      { name: "Neutral", colors: ["#BEA287", "#795D4B", "#49362C"] }
    ],
    options: [
      { label: "Golden, coppery, or warm brown", points: [1, 0, 1, 0], clue: "warm hair tones" },
      { label: "Ashy, cool brown, or blue-black", points: [0, 1, 0, 1], clue: "cool hair tones" },
      { label: "Neutral, mixed, or neither description", points: [0, 0, 0, 0] }
    ]
  },
  {
    title: "What do you notice in your eye color?",
    help: "Look closely at your iris in indirect daylight. Think about the overall color and any hints of warmth or coolness.",
    guide: "Iris color examples",
    note: "Brown, hazel, green, and blue eyes can have a range of tones. Look for the closest impression.",
    examples: [
      { name: "Amber / warm", colors: ["#AB7445", "#936038", "#654233"] },
      { name: "Gray / cool", colors: ["#7596AB", "#8D9C99", "#594C50"] },
      { name: "Mixed", colors: ["#77846F", "#8F7354", "#635044"] }
    ],
    options: [
      { label: "Golden flecks, amber, or a warm brown or hazel", points: [1, 0, 1, 0], clue: "warm iris tones" },
      { label: "Gray, blue, or a cool green or brown", points: [0, 1, 0, 1], clue: "cool iris tones" },
      { label: "A mix of warm and cool tones", points: [0, 0, 0, 0] }
    ]
  },
  {
    title: "How much contrast do your features have?",
    help: "Compare the lightness and darkness of your hair, skin, and eyes. A black-and-white photo can help you judge.",
    guide: "Light and dark contrast",
    note: "Compare the distance between the lightest and darkest blocks in each group.",
    examples: [
      { name: "Gentle", colors: ["#CBC5C3", "#B2ADAD", "#918C90"] },
      { name: "Moderate", colors: ["#DDD7D3", "#9F928D", "#635956"] },
      { name: "Strong", colors: ["#E8E7E9", "#A29FA3", "#28252B"] }
    ],
    options: [
      { label: "Gentle contrast", points: [0, 2, 1, 0], clue: "gentle facial contrast" },
      { label: "Moderate contrast", points: [1, 1, 1, 0], clue: "moderate facial contrast" },
      { label: "Strong contrast", points: [0, 0, 0, 2], clue: "strong facial contrast" }
    ]
  },
  {
    title: "Which jewelry do you prefer near your face?",
    help: "If you have both metals, hold them near your face in the same lighting. Which looks more in harmony with your features?",
    guide: "Metal tones",
    note: "Try comparing simple pieces with a similar shine so the metal color is easier to judge.",
    examples: [
      { name: "Gold", colors: ["#E8CC7D", "#C39944"] },
      { name: "Silver", colors: ["#DDE1E5", "#9AA6B3"] },
      { name: "Both", colors: ["#D5AF58", "#BEC7D0"] }
    ],
    options: [
      { label: "Yellow gold", points: [2, 0, 2, 0], clue: "a preference for yellow gold" },
      { label: "Silver or white gold", points: [0, 2, 0, 2], clue: "a preference for silver or white gold" },
      { label: "Both look equally good", points: [0, 0, 0, 0] }
    ]
  },
  {
    title: "How do bright colors look on you?",
    help: "Hold a clear color and a softer color next to your face in the same light. Which one feels more at home on you?",
    guide: "Clear and muted colors",
    note: "Try comparing pieces with a similar depth, such as a clear pink and a dusty pink.",
    examples: [
      { name: "Clear", colors: ["#DA407C", "#4282C8", "#49A68F"] },
      { name: "Muted", colors: ["#AD7287", "#6E829D", "#7B9388"] },
      { name: "Between", colors: ["#C86287", "#5F83AA", "#5B9F8B"] }
    ],
    options: [
      { label: "Clear, bright colors feel natural", points: [3, 0, 0, 3], clue: "a preference for clear colors" },
      { label: "Softer, muted colors feel natural", points: [0, 3, 3, 0], clue: "a preference for muted colors" },
      { label: "Both feel equally natural", points: [0, 0, 0, 0] }
    ]
  }
];

const unsureOption = { label: "Unsure", points: [0, 0, 0, 0] };

 
// Photos illustrate the feature or styling idea. Captions describe what to look for.
const quizPhotos = [
  [
    {
      "file": "wrist",
      "caption": "Look at the inner wrist, where small blue-looking veins may show through the skin."
    },
    {
      "file": "undertone-guide",
      "caption": "Four wrist examples from GRWM Cosmetics. Compare the original guide’s blue/purple, mixed, green/olive, and olive appearances."
    }
  ],
  [
    {
      "file": "hair",
      "caption": "Lighter skin example. Observe the cheek and neck separately from hair color."
    },
    {
      "file": "portrait-deep",
      "caption": "Deeper skin example. Look across the cheek, jaw, and neck. Skin depth and undertone are separate features."
    },
    {
      "file": "portrait-curls",
      "caption": "Medium skin example photographed outdoors. Compare your own skin in even daylight."
    },
    {
      "file": "portrait-straight",
      "caption": "Another skin-depth example. Warm background lighting can add a tint, so check yourself away from colored reflections."
    },
    {
      "file": "makeup",
      "caption": "A makeup example. Blush, foundation, and studio light change the visible tint; use bare skin for your answer."
    }
  ],
  [
    {
      "file": "hair-copper",
      "caption": "Copper hair example. Look for red or golden reflections near your own roots."
    },
    {
      "file": "hair",
      "caption": "Lighter blonde hair example. Observe whether your own roots look golden, neutral, or ashy."
    },
    {
      "file": "portrait-deep",
      "caption": "Very dark, closely cropped hair. A dark depth can have warm, cool, or neutral reflections."
    },
    {
      "file": "portrait-straight",
      "caption": "Dark straight hair example. Compare the root area, away from highlights."
    },
    {
      "file": "portrait-curls",
      "caption": "Curly hair with lighter highlights. Judge natural roots separately from colored lengths."
    },
    {
      "file": "portrait-long-curls",
      "caption": "Long dark curls example. Texture and hair depth are separate from warm or cool tone."
    }
  ],
  [
    {
      "file": "eye-brown",
      "caption": "Brown iris with amber detail. Look within the colored ring around the pupil."
    },
    {
      "file": "eye-blue",
      "caption": "Blue iris with gray detail. Compare the overall impression and the small color variations."
    },
    {
      "file": "eye-green",
      "caption": "Green iris with golden detail near the pupil. Mixed tones can occur in the same eye."
    },
    {
      "file": "portrait-deep",
      "caption": "Dark brown eyes in a portrait. Deep irises may need soft daylight to show their detail."
    }
  ],
  [
    {
      "file": "hair",
      "caption": "Compare hair, skin, and eyes in a lighter-haired portrait. Judge their lightness difference."
    },
    {
      "file": "portrait-deep",
      "caption": "Compare the hair, skin, and eyes in a deeper-skinned portrait. Look at the difference between features."
    },
    {
      "file": "portrait-straight",
      "caption": "Dark hair and lighter skin. Compare the darkest hair with the cheek in even light."
    },
    {
      "file": "portrait-curls",
      "caption": "Lighter highlights around the face change the visible contrast. Use your natural roots as a guide."
    },
    {
      "file": "portrait-long-curls",
      "caption": "A long-haired portrait. Compare the face and hair separately from the patterned shirt and background."
    },
    {
      "file": "portrait-short-curls",
      "caption": "Black-and-white reference. Use this image only to compare light and dark values."
    }
  ],
  [
    {
      "file": "gold",
      "caption": "Yellow gold and pearls. Try a small gold piece near your face."
    },
    {
      "file": "silver",
      "caption": "A delicate necklace near the face. Compare your own gold and silver pieces in the same light."
    },
    {
      "file": "portrait-deep",
      "caption": "Small earrings beside deeper skin. Compare metal color near your own face using similar-sized pieces."
    },
    {
      "file": "flatlay",
      "caption": "Fine gold details and pale accessories. Compare the finish as well as the metal color."
    }
  ],
  [
    {
      "file": "pink-look",
      "caption": "A soft pink knit gives a muted color impression."
    },
    {
      "file": "makeup",
      "caption": "A clearer pink makeup accent. Compare similar depths of pink near your own face."
    },
    {
      "file": "portrait-curls",
      "caption": "A red lip against a dark outfit. Observe a clear accent separately from the neutral clothing."
    },
    {
      "file": "portrait-long-curls",
      "caption": "A colorful patterned shirt on a dark-haired person. For your own comparison, try one solid color at a time."
    }
  ]
];
questions.forEach((question, index) => {
  question.photos = quizPhotos[index];
});

const clothingPhotos = [
  { file: "pink-look", caption: "Soft pink knitwear. Use your season’s swatches to choose the warmth and depth." },
  { file: "silver", caption: "A pale pink top paired with a delicate necklace." }
];
const warmHair = [
  { file: "hair-copper", caption: "Copper warmth and a soft, natural texture." },
  { file: "hair", caption: "Blonde depth reference. Compare the tone with your natural roots." }
];
const coolHair = [
  { file: "hair", caption: "Blonde depth reference. Ask for the cool or neutral tone described below." },
  { file: "makeup", caption: "Dark hair creates a stronger frame around the face." }
];
const warmJewelry = [
  { file: "gold", caption: "Gold and pearl pieces in different shapes and finishes." },
  { file: "flatlay", caption: "Delicate gold details paired with soft pink." }
];
const coolJewelry = [
  { file: "silver", caption: "A delicate necklace worn close to the face." },
  { file: "gold", caption: "Compare metal finishes and pearl details before choosing your own piece." }
];
const makeupPhotos = [
  { file: "makeup", caption: "Pink eye makeup, a softly defined cheek, and a glossy lip." },
  { file: "lipstick", caption: "Pink lip gloss texture. Use the advice below to choose your season’s shade." }
];
seasons.forEach((season, index) => {
  season.photos = [clothingPhotos, coolHair, coolJewelry, makeupPhotos];
  if (index === 0 || index === 2) {
    season.photos = [clothingPhotos, warmHair, warmJewelry, makeupPhotos];
  }
});


const home = document.getElementById("home");
const quiz = document.getElementById("quiz");
const results = document.getElementById("results");
const save = document.getElementById("save");
const screens = [home, quiz, results, save];

const startButton = document.getElementById("start-quiz");
const questionTitle = document.getElementById("question-title");
const questionHelp = document.getElementById("question-help");
const progressText = document.getElementById("progress-text");
const answerList = document.getElementById("answers");
const feedback = document.getElementById("quiz-feedback");
const nextButton = document.getElementById("next-question");
const visualTitle = document.getElementById("visual-title");
const visualNote = document.getElementById("visual-note");
const exampleList = document.getElementById("examples");

const resultLabel = document.getElementById("result-label");
const resultTitle = document.getElementById("result-title");
const resultExplanation = document.getElementById("result-explanation");
const resultPalettes = document.getElementById("result-palettes");
const stylingSection = document.getElementById("styling-section");
const stylePicker = document.getElementById("style-picker");
const styleSeason = document.getElementById("style-season");
const styleButtons = document.querySelectorAll("#styling-buttons button");
const stylingAdvice = document.getElementById("styling-advice");
const compareSeason = document.getElementById("compare-season");
const comparison = document.getElementById("comparison");
const saveButton = document.getElementById("save-result");
const homeLink = document.getElementById("home-link");
const seasonsLink = document.getElementById("seasons-link");
const navStartBtn = document.getElementById("nav-start");
const backBtn = document.getElementById("back-question");
const reviewBtn = document.getElementById("review-answers");
const retakeBtn = document.getElementById("retake-quiz");
const backResultBtn = document.getElementById("back-result");

let questionIndex = 0;
let answers = [];
let matches = [];
let comparisonBase = 0;
let styleIndex = 0;

function showScreen(activeScreen) {
  screens.forEach((screen) => {
    screen.hidden = screen !== activeScreen;
  });
}

function goHome() {
  showScreen(home);
  if (answers.length > 0) {
    startButton.textContent = "Continue the quiz";
  } else {
    startButton.textContent = "Start the quiz";
  }
}

// Clear the old answers, then print the current question.
function showQuestion() {
  const question = questions[questionIndex];
  const questionNumber = questionIndex + 1;
  questionTitle.textContent = question.title;
  questionHelp.textContent = question.help;
  progressText.textContent = `Question ${questionNumber} of ${questions.length}`;
  nextButton.textContent = "Next";
  if (questionNumber === questions.length) {
    nextButton.textContent = "See my result";
  }

  feedback.textContent = "";
  answerList.innerHTML = "";
  question.options.forEach(addAnswer);
  addAnswer(unsureOption);
  showExamples(question);
  showScreen(quiz);
}

function addAnswer(option) {
  const label = document.createElement("label");
  label.className = "answer-option";
  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "quiz-answer";
  radio.checked = answers[questionIndex] === option;
  if (radio.checked) {
    label.className = "answer-option selected";
  }

  radio.addEventListener("change", () => {
    const oldAnswer = answerList.querySelector(".selected");
    if (oldAnswer) {
      oldAnswer.className = "answer-option";
    }
    label.className = "answer-option selected";
    answers[questionIndex] = option;
    feedback.textContent = "";
  });

  label.appendChild(radio);
  const answerText = document.createElement("span");
  answerText.textContent = option.label;
  label.appendChild(answerText);
  answerList.appendChild(label);
}

function showExamples(question) {
  visualTitle.textContent = question.guide;
  visualNote.textContent = question.note;
  exampleList.innerHTML = "";
  question.photos.forEach((photo) => {
    const figure = document.createElement("figure");
    figure.className = "reference-photo";
    const image = document.createElement("img");
    if (photo.file === "undertone-guide") {
      figure.className = "reference-photo full-photo";
    }
    image.src = "images/" + photo.file + ".jpg";
    image.alt = photo.caption;
    figure.appendChild(image);
    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption;
    figure.appendChild(caption);
    exampleList.appendChild(figure);
  });
  question.examples.forEach((example) => {
    const row = document.createElement("div");
    row.className = "example";
    const colors = document.createElement("div");
    colors.className = "example-colors";
    colors.setAttribute("aria-hidden", "true");
    example.colors.forEach((color) => {
      const sample = document.createElement("span");
      sample.style.backgroundColor = color;
      colors.appendChild(sample);
    });
    row.appendChild(colors);
    const exampleName = document.createElement("span");
    exampleName.textContent = example.name;
    row.appendChild(exampleName);
    exampleList.appendChild(row);
  });
}

function nextQuestion() {
  if (!answers[questionIndex]) {
    feedback.textContent = "Choose an answer or select Unsure to continue.";

    return;
  }

  if (questionIndex === questions.length - 1) {
    showResults();
  } else {
    questionIndex = questionIndex + 1;
    showQuestion();
  }
}

function previousQuestion() {
  if (questionIndex === 0) {
    goHome();

  } else {
    questionIndex = questionIndex - 1;
    showQuestion();
  }
}

// Add the points again so changed answers use the new scores.
function findMatches() {
  // The order is Spring, Summer, Autumn, Winter.
  const scores = [0, 0, 0, 0];

  for (let i = 0; i < answers.length; i++) {
    const points = answers[i].points;
    scores[0] = scores[0] + points[0];
    scores[1] = scores[1] + points[1];
    scores[2] = scores[2] + points[2];
    scores[3] = scores[3] + points[3];
  }

  // Find the highest score.
  let highestScore = 0;
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] > highestScore) {
      highestScore = scores[i];
    }
  }

  // Keep every season with the highest score.
  matches = [];
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] > 0 && scores[i] === highestScore) {
      matches.push(i);
    }
  }
}

function explainMatch(seasonIndex) {
  const clues = [];
  // Lead with the strongest temperature clue, then mention contrast and brightness.
  const temperatureQuestions = [1, 5, 0, 2, 3];
  for (let i = 0; i < temperatureQuestions.length; i++) {
    const answer = answers[temperatureQuestions[i]];
    if (answer.points[seasonIndex] > 0) {
      clues.push(answer.clue);
      break;
    }
  }

  [4, 6].forEach((index) => {
    const answer = answers[index];
    if (answer.points[seasonIndex] > 0) {
      clues.push(answer.clue);
    }
  });

  let clueText = clues[0];
  if (clues.length > 1) {
    const lastClue = clues.pop();
    clueText = clues[0];
    for (let i = 1; i < clues.length; i++) {
      clueText = clueText + ", " + clues[i];
    }
    clueText = clueText + " and " + lastClue;
  }
  return `Clues such as ${clueText} gave this palette the highest score. Try these colors near your face to see how they feel.`;
}

function renderPalette(container, seasonIndex) {
  const season = seasons[seasonIndex];
  const card = document.createElement("div");
  card.className = "palette";
  const swatches = document.createElement("ul");
  swatches.className = "swatch-list";
  const seasonName = document.createElement("p");
  seasonName.className = "palette-name";
  seasonName.textContent = season.name;
  card.appendChild(seasonName);
  const description = document.createElement("p");
  description.className = "palette-description";
  description.textContent = season.description;
  card.appendChild(description);

  season.swatches.forEach((swatch) => {
    const item = document.createElement("li");
    item.className = "swatch";
    const color = document.createElement("span");
    color.className = "swatch-color";
    const info = document.createElement("div");
    info.className = "swatch-info";
    color.style.backgroundColor = swatch.hex;
    const colorName = document.createElement("strong");
    colorName.textContent = swatch.name;
    info.appendChild(colorName);
    const hexCode = document.createElement("code");
    hexCode.textContent = swatch.hex;
    info.appendChild(hexCode);
    item.appendChild(color);
    item.appendChild(info);
    swatches.appendChild(item);
  });
  card.appendChild(swatches);
  container.appendChild(card);
}

function showResults() {
  findMatches();
  resultPalettes.innerHTML = "";
  stylingSection.hidden = matches.length === 0;
  saveButton.hidden = matches.length === 0;
  comparisonBase = 0;

  if (matches.length === 0) {
    resultLabel.textContent = "Your results";
    resultTitle.textContent = "No clear match yet";
    resultExplanation.textContent = "Your answers gave too few clues to suggest a season. Explore the palettes below, or review any answers you can judge in daylight.";
  } else {
    comparisonBase = matches[0];
    const firstName = seasons[matches[0]].name;
    renderPalette(resultPalettes, matches[0]);

    if (matches.length === 1) {
      resultLabel.textContent = "Your suggested season";
      resultTitle.textContent = firstName;
      resultExplanation.textContent = explainMatch(matches[0]);
    } else {
      const secondName = seasons[matches[1]].name;
      resultLabel.textContent = "Your closest palettes";
      resultTitle.textContent = firstName + " & " + secondName;
      resultExplanation.textContent = "Your answers gave both palettes the same highest score. Compare their colors and see which palette you prefer in daylight.";
      if (matches.length > 2) {
        const names = [];
        matches.forEach((index) => {
          names.push(seasons[index].name);
        });
        let seasonNames = names[0];
        for (let i = 1; i < names.length; i++) {
          seasonNames = seasonNames + ", " + names[i];
        }
        resultExplanation.textContent = `The highest score was shared by ${seasonNames}. Two are shown here. Use the comparison menu to see the others.`;
      }
      renderPalette(resultPalettes, matches[1]);
    }
    setupStyling();
  }

  setupComparison();
  showScreen(results);
}

function addSeasonOption(menu, index) {
  const option = document.createElement("option");
  option.textContent = seasons[index].name;
  option.value = index;
  menu.appendChild(option);
}

function setupStyling() {
  styleSeason.innerHTML = "";
  stylePicker.hidden = matches.length === 1;
  matches.forEach((seasonIndex) => {
    addSeasonOption(styleSeason, seasonIndex);
  });
  styleIndex = 0;
  updateStyling();
}

function updateStyling() {
  styleButtons.forEach((button, index) => {
    button.setAttribute("aria-pressed", index === styleIndex);
  });
  const season = seasons[styleSeason.value];
  stylingAdvice.textContent = season.advice[styleIndex];
  const gallery = document.getElementById("styling-gallery");
  gallery.innerHTML = "";
  season.photos[styleIndex].forEach((photo) => {
    const figure = document.createElement("figure");
    figure.className = "reference-photo";
    const image = document.createElement("img");
    image.src = "images/" + photo.file + ".jpg";
    image.alt = photo.caption;
    figure.appendChild(image);
    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption;
    figure.appendChild(caption);
    gallery.appendChild(figure);
  });
}

function setupComparison() {
  compareSeason.innerHTML = "";
  seasons.forEach((season, index) => {
    if (index !== comparisonBase) {
      addSeasonOption(compareSeason, index);
    }
  });
  if (matches.length > 1) {
    compareSeason.value = matches[1];
  }
  updateComparison();
}

function updateComparison() {
  comparison.innerHTML = "";
  renderPalette(comparison, comparisonBase);
  renderPalette(comparison, compareSeason.value);
}

function showSave() {
  const summaryPalettes = document.getElementById("summary-palettes");
  document.getElementById("summary-title").textContent = resultTitle.textContent;
  const summaryExplanation = document.getElementById("summary-explanation");
  summaryExplanation.textContent = resultExplanation.textContent;
  if (matches.length > 2) {
    summaryExplanation.textContent = "Two of your highest-scoring palettes are shown.";
  }
  summaryPalettes.innerHTML = "";
  renderPalette(summaryPalettes, matches[0]);
  if (matches.length > 1) {
    renderPalette(summaryPalettes, matches[1]);
  }
  showScreen(save);
}

function backToResults() {
  showScreen(results);
}

function retakeQuiz() {
  answers = [];
  questionIndex = 0;
  showQuestion();
}

homeLink.addEventListener("click", goHome);
seasonsLink.addEventListener("click", goHome);
navStartBtn.addEventListener("click", showQuestion);
startButton.addEventListener("click", showQuestion);
nextButton.addEventListener("click", nextQuestion);
backBtn.addEventListener("click", previousQuestion);
reviewBtn.addEventListener("click", showQuestion);
retakeBtn.addEventListener("click", retakeQuiz);
saveButton.addEventListener("click", showSave);
backResultBtn.addEventListener("click", backToResults);

styleSeason.addEventListener("change", updateStyling);
compareSeason.addEventListener("change", updateComparison);
styleButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    styleIndex = index;
    updateStyling();
  });
});

/* end my code */
