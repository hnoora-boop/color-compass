/* WRITE YOUR JS HERE... YOU MAY REQUIRE MORE THAN ONE JS FILE. IF SO SAVE IT SEPARATELY IN THE SCRIPTS DIRECTORY */

/* start my code */
// Point arrays always follow this order: Spring, Summer, Autumn, Winter.
const seasons = [
  {
    name: "Spring",
    description: "Warm, clear color with a fresh, light touch.",
    swatches: [
      { name: "Peach", hex: "#F4D1BD" },
      { name: "Vermilion", hex: "#E35537" },
      { name: "Golden Yellow", hex: "#EDB63D" },
      { name: "Leaf Green", hex: "#5F8434" },
      { name: "Turquoise", hex: "#58BBC1" },
      { name: "Lavender", hex: "#997BB7" },
      { name: "Deep Navy", hex: "#212F52" },
      { name: "Sand", hex: "#D3C4A5" },
      { name: "Warm Brown", hex: "#7D5C3B" }
    ],
    advice: [
      "Choose warm, bright, and fresh colors such as coral, peach, and golden yellow. These shades enhance your natural warmth and bring a lively glow to your complexion. Avoid overly dark or muted colors.",
      "Golden blonde, honey brown, and soft copper enhance your natural warmth. Avoid overly ashy or blue-toned shades that may dull your complexion.",
      "Yellow gold, champagne gold, and warm-toned gemstones complement your bright, warm coloring. Choose luminous finishes and delicate details.",
      "Peach blush, coral lips, and warm champagne eyeshadow enhance your naturally fresh appearance. Opt for luminous finishes rather than heavy, dark makeup."
    ]
  },
  {
    name: "Summer",
    description: "Cool, muted color with soft transitions.",
    swatches: [
      { name: "Pale Pink", hex: "#F1D2E4" },
      { name: "Rose Pink", hex: "#E18AB5" },
      { name: "Berry Rose", hex: "#C34455" },
      { name: "Powder Blue", hex: "#C1DCF0" },
      { name: "Cornflower Blue", hex: "#4C80C0" },
      { name: "Jade Green", hex: "#2A7B5A" },
      { name: "Lemon", hex: "#ECEB6C" },
      { name: "Soft Brown", hex: "#5D4A3B" },
      { name: "Light Gray", hex: "#D3D2D0" }
    ],
    advice: [
      "Choose cool, muted colors such as dusty rose, powder blue, and lavender. Soft color combinations complement your gentle coloring without overpowering your features. Avoid harsh contrasts and overly saturated colors.",
      "Ash brown, cool beige, and muted blonde complement your soft, cool undertones. Avoid strongly golden, copper, or orange tones.",
      "Silver, white gold, and soft pearls enhance your delicate, cool coloring. Choose refined designs with subtle shine rather than intensely yellow metals.",
      "Dusty pink, mauve, and cool taupe create a naturally harmonious look. Keep the makeup softly blended, avoiding harsh lines and overly bright colors."
    ]
  },
  {
    name: "Autumn",
    description: "Warm, rich color with an earthy finish.",
    swatches: [
      { name: "Apricot", hex: "#E19A64" },
      { name: "Burnt Orange", hex: "#BC4A23" },
      { name: "Oxblood", hex: "#5C1012" },
      { name: "Olive", hex: "#797343" },
      { name: "Forest Green", hex: "#366531" },
      { name: "Deep Teal", hex: "#165253" },
      { name: "Black Olive", hex: "#1B2618" },
      { name: "Ochre", hex: "#AB813F" },
      { name: "Dark Olive", hex: "#493F23" }
    ],
    advice: [
      "Choose rich, earthy colors such as olive, terracotta, camel, and chocolate brown. These shades enhance your natural warmth and depth, creating a rich, harmonious appearance. Avoid icy pastels and neon colors.",
      "Warm chestnut, auburn, caramel, and rich chocolate brown enhance your earthy coloring. Avoid overly cool or ashy shades.",
      "Antique gold, bronze, copper, and amber complement your warm, rich undertones. Textured metals and earthy gemstones work particularly well.",
      "Terracotta blush, cinnamon lips, and bronze eyeshadow enhance your natural warmth and depth. Choose rich, earthy shades rather than icy or blue-toned colors."
    ]
  },
  {
    name: "Winter",
    description: "Cool, clear color with strong contrast.",
    swatches: [
      { name: "Orchid", hex: "#D8AFCF" },
      { name: "Brick Red", hex: "#993D38" },
      { name: "Wine", hex: "#592B35" },
      { name: "Citron", hex: "#DAD229" },
      { name: "Evergreen", hex: "#1E382B" },
      { name: "Deep Plum", hex: "#423168" },
      { name: "Mist Gray", hex: "#C5D1C7" },
      { name: "Silver Gray", hex: "#9E9E9E" },
      { name: "Espresso", hex: "#382215" }
    ],
    advice: [
      "Choose cool, highly saturated colors, deep jewel tones, and striking black-and-white combinations. These colors enhance your natural contrast and bring definition to your features. Avoid muted, yellow-toned, or dusty shades.",
      "Cool dark brown, blue-black, and violet-toned black can enhance your natural contrast and create a polished, defined appearance. Avoid overly golden or orange-toned highlights.",
      "Silver, platinum, white gold, and clear gemstones complement your cool, high-contrast coloring. Choose polished finishes and striking designs for a crisp, sophisticated look.",
      "Cool red, berry, fuchsia, and plum shades enhance your natural contrast. Defined eyeliner and crisp makeup details can complement your features without creating a muddy appearance."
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
    help: "In indirect daylight, look at your bare cheek and neck. Choose the description closest to the tint you notice, or select Unsure.",
    guide: "Compare skin undertones",
    note: "These illustrations compare tint at lighter and deeper skin depths. Compare your bare skin in even daylight.",
    examples: [
      { name: "Warm (yellow / golden)", colors: ["#F6CB96"] },
      { name: "Cool (rosy / pink)", colors: ["#EDBEC9"] },
      { name: "Balanced (neutral)", colors: ["#C3AAA1"] },
      { name: "Unsure (not clear)", colors: ["#E7DDE9"] }
    ],
    options: [
      { label: "Warm, with a golden, yellow, or peach tint", points: [2, 0, 2, 0], clue: "a golden or peach undertone" },
      { label: "Cool, with a rosy, pink, or reddish tint", points: [0, 2, 0, 2], clue: "a rosy or reddish undertone" },
      { label: "Balanced, with mixed tones or no strong tint", points: [0, 0, 0, 0] }
    ]
  },
  {
    title: "What tone is your natural hair?",
    help: "Look at your natural roots in daylight. Compare their underlying tone with the examples, then choose Warm, Cool, Neutral, or Unsure.",
    guide: "Natural Hair Tone Examples",
    note: "These are illustrative examples. Focus on the underlying tone of your natural roots. Hair can be light or dark, straight, wavy, curly, or coily with any tone.",
    tip: "If you cannot clearly identify a warm or cool tone, it is okay to select Unsure.",
    examples: [],
    options: [
      { label: "Warm: golden, coppery, or warm brown", points: [1, 0, 1, 0], clue: "warm hair tones" },
      { label: "Cool: ashy, cool brown, or blue-black", points: [0, 1, 0, 1], clue: "cool hair tones" },
      { label: "Neutral: balanced tones, without strong warmth or coolness", points: [0, 0, 0, 0] }
    ]
  },
  {
    title: "Which iris color is closest to yours?",
    help: "In indirect daylight, look at the colored ring around your pupil. Choose the closest match, or select Unsure.",
    guide: "Iris Color Examples",
    note: "Iris colors vary continuously. These images show broad visual groups; choose Unsure if none is a close match.",
    examples: [],
    options: [
      { label: "Amber (golden / copper)", points: [1, 0, 1, 0], clue: "an amber iris color" },
      { label: "Blue / gray", points: [0, 1, 0, 1], clue: "a blue or gray iris color" },
      { label: "Hazel (green + brown)", points: [0, 0, 0, 0] },
      { label: "Brown / dark brown", points: [0, 0, 0, 0] }
    ]
  },
  {
    title: "Which jewelry do you prefer near your face?",
    help: "If you have both metals, hold them near your face in the same lighting. Which looks more in harmony with your features?",
    guide: "Metal tones",
    note: "Compare simple pieces with a similar shine in the same lighting.",
    tip: "If you cannot tell which metal you prefer, choose Unsure.",
    examples: [
      { name: "Gold", description: "Looks warmer or more harmonious.", colors: ["#E8CC7D", "#C39944"] },
      { name: "Silver / white gold", description: "Looks clearer or brighter.", colors: ["#DDE1E5", "#9AA6B3"] },
      { name: "Both", description: "Both metals look equally balanced.", colors: ["#D5AF58", "#BEC7D0"] }
    ],
    options: [
      { label: "Yellow gold", points: [2, 0, 2, 0], clue: "a preference for yellow gold" },
      { label: "Silver or white gold", points: [0, 2, 0, 2], clue: "a preference for silver or white gold" },
      { label: "Both look equally good", points: [0, 0, 0, 0] }
    ]
  },
  {
    title: "Which colors look better on you?",
    help: "Compare a bright, clear color and a softer, muted color near your face in the same light. Which feels more natural and flattering?",
    guide: "Clear vs. Muted Colors",
    intro: "Each pair shows clear colors on the left and muted colors on the right. Compare the color intensity near the face.",
    note: "Try fabrics near your face in the same daylight. These examples illustrate color intensity.",
    tip: "If the difference is hard to judge, choose Unsure.",
    examples: [
      { name: "Clear Colors", description: "More saturated and vivid.", colors: ["#E71E72", "#2779CB", "#189778", "#EEAD25"] },
      { name: "Muted Colors", description: "Softer and less saturated.", colors: ["#C28DA4", "#7A95B5", "#9EAD9D", "#D9C3A1"] }
    ],
    options: [
      { label: "Clear, bright colors feel more natural", points: [3, 0, 0, 3], clue: "a preference for clear colors" },
      { label: "Softer, muted colors feel more natural", points: [0, 3, 3, 0], clue: "a preference for muted colors" },
      { label: "Both feel equally natural", points: [0, 0, 0, 0] }
    ]
  }
];

const unsureOption = { label: "Unsure", points: [0, 0, 0, 0] };

 
// Photos illustrate the feature or styling idea. Captions describe what to look for.
const quizPhotos = [
  [
    {
      file: "veins-cool",
      caption: "Cool · Blue or purple veins."
    },
    {
      file: "veins-warm",
      caption: "Warm · Green veins."
    },
    {
      file: "veins-neutral",
      caption: "Neutral · Blue-green veins."
    }
  ],
  [
    {"file": "undertone-warm", "label": "Warm", "caption": "A golden, yellow, or peach tint to the skin. Look for this tint across your cheek and neck."},
    {"file": "undertone-cool", "label": "Cool", "caption": "A rosy, pink, or reddish tint to the skin."},
    {"file": "undertone-balanced", "label": "Balanced", "caption": "A mix of warm and cool tones, or no strong tint."},
    {"file": "undertone-unsure", "label": "Unsure", "caption": "You cannot clearly see a warm or cool tint, or it changes in different lighting."}
  ],
  [
    {"file": "hair-warm", "label": "Warm Tones", "caption": "Examples: golden blonde, copper red, chestnut brown, warm dark brown."},
    {"file": "hair-cool", "label": "Cool Tones", "caption": "Examples: ash blonde, ash brown, cool dark brown, blue-black."},
    {"file": "hair-neutral", "label": "Neutral Tones", "caption": "Examples: beige blonde, natural brown, medium brown, soft black."}
  ],
  [
    {"file": "iris-amber", "label": "Amber", "caption": "Golden or copper-colored iris."},
    {"file": "iris-blue-gray", "label": "Blue / Gray", "caption": "Blue or gray iris."},
    {"file": "iris-hazel", "label": "Hazel", "caption": "A mix of green and brown."},
    {"file": "iris-brown", "label": "Brown", "caption": "Brown to dark brown iris."}
  ],
  [
    {
      file: "metal-comparison",
      caption: "Silver-toned bracelets (left) and gold-toned bracelets (right)."
    }
  ],
  [
    {"file": "colors-red", "caption": "Bright red / dusty rose"},
    {"file": "colors-blue", "caption": "Cobalt / slate blue"},
    {"file": "colors-green", "caption": "Emerald / sage green"},
    {"file": "colors-yellow", "caption": "Golden yellow / beige"},
    {"file": "colors-pink", "caption": "Hot pink / dusty mauve"},
    {"file": "colors-purple", "caption": "Violet / muted lavender"}
  ]
];
questions.forEach((question, index) => {
  question.photos = quizPhotos[index];
});

// Two references for each category: clothing, hair, jewelry, and makeup.
const stylingPhotos = [
  [
    [
      {
        "file": "wear-spring-clothing-1",
        "caption": "Golden yellow knit with warm ivory. A light, sunny outfit."
      },
      {
        "file": "wear-spring-clothing-2",
        "caption": "Coral pink with olive. Keep the colors warm and fresh."
      }
    ],
    [
      {
        "file": "wear-spring-hair-1",
        "caption": "Golden blonde with a warm, buttery finish."
      },
      {
        "file": "wear-spring-hair-2",
        "caption": "Honey blonde with soft golden highlights."
      }
    ],
    [
      {
        "file": "wear-spring-jewelry-1",
        "caption": "Yellow-gold layers with warm-toned details."
      },
      {
        "file": "wear-spring-jewelry-2",
        "caption": "Delicate gold and pale, luminous accents."
      }
    ],
    [
      {
        "file": "wear-spring-makeup-1",
        "caption": "Peach blush, a warm pink lip, and softly defined eyes."
      },
      {
        "file": "wear-spring-makeup-2",
        "caption": "Peach, coral, and golden beige. Use the shades as color references."
      }
    ]
  ],
  [
    [
      {
        "file": "wear-summer-clothing-1",
        "caption": "Powder blue, dusty pink, and soft cream. A gentle color mix."
      },
      {
        "file": "wear-summer-clothing-2",
        "caption": "A pale blue top with light neutral details."
      }
    ],
    [
      {
        "file": "wear-summer-hair-1",
        "caption": "Ash brown with a soft gray undertone."
      },
      {
        "file": "wear-summer-hair-2",
        "caption": "Muted beige brown with a gentle, neutral-cool finish."
      }
    ],
    [
      {
        "file": "wear-summer-jewelry-1",
        "caption": "Fine silver-tone layers with pale, reflective details."
      },
      {
        "file": "wear-summer-jewelry-2",
        "caption": "Pale pearls and a silver-tone pendant for a softer finish."
      }
    ],
    [
      {
        "file": "wear-summer-makeup-1",
        "caption": "Muted rosy lips and softly blended pink eye makeup."
      },
      {
        "file": "wear-summer-makeup-2",
        "caption": "Dusty rose, mauve, and cool taupe. Keep the edges softly blended."
      }
    ]
  ],
  [
    [
      {
        "file": "wear-autumn-clothing-1",
        "caption": "Olive knit with dark denim. An earthy everyday combination."
      },
      {
        "file": "wear-autumn-clothing-2",
        "caption": "Warm brown with a golden patterned top. Rich, tonal layers."
      }
    ],
    [
      {
        "file": "wear-autumn-hair-1",
        "caption": "Auburn detail with a rich red-brown base."
      },
      {
        "file": "wear-autumn-hair-2",
        "caption": "Deep chestnut-red waves. Compare the warmth in daylight."
      }
    ],
    [
      {
        "file": "wear-autumn-jewelry-1",
        "caption": "Golden metal and an amber-colored pendant."
      },
      {
        "file": "wear-autumn-jewelry-2",
        "caption": "Rich gold-tone rings and warm brown styling."
      }
    ],
    [
      {
        "file": "wear-autumn-makeup-1",
        "caption": "Warm brown eyes, a peach-brown cheek, and a rose-brown lip."
      },
      {
        "file": "wear-autumn-makeup-2",
        "caption": "Terracotta, caramel, and brown rose. Adjust the depth to your skin."
      }
    ]
  ],
  [
    [
      {
        "file": "wear-winter-clothing-1",
        "caption": "A deep berry top with dark denim. A crisp, simple pairing."
      },
      {
        "file": "wear-winter-clothing-2",
        "caption": "Deep plum with black accessories. Keep the color rich and defined."
      }
    ],
    [
      {
        "file": "wear-winter-hair-1",
        "caption": "Glossy blue-black with a cool reflective finish."
      },
      {
        "file": "wear-winter-hair-2",
        "caption": "Violet-black for a deeper, cool-toned color option."
      }
    ],
    [
      {
        "file": "wear-winter-jewelry-1",
        "caption": "A silver-tone setting with a black-and-clear pendant."
      },
      {
        "file": "wear-winter-jewelry-2",
        "caption": "Clear pear-cut stones in a rhodium-plated setting."
      }
    ],
    [
      {
        "file": "wear-winter-makeup-1",
        "caption": "A cool berry-red lip with defined gray-brown eyes."
      },
      {
        "file": "wear-winter-makeup-2",
        "caption": "Cool pink lips and charcoal eye definition."
      }
    ]
  ]
];
seasons.forEach((season, index) => {
  season.photos = stylingPhotos[index];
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
  quiz.className = "container screen quiz-layout";
  if (questionIndex === 5) {
    quiz.className = "container screen quiz-layout color-question";
  }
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
  exampleList.className = "example-list";
  if (questionIndex === 0) {
    exampleList.className = "example-list wrist-examples";
  }
  if (questionIndex === 1) {
    exampleList.className = "example-list undertone-examples";
  }
  if (questionIndex === 2) {
    exampleList.className = "example-list hair-examples";
  }
  if (questionIndex === 3) {
    exampleList.className = "example-list eye-examples";
  }
  if (questionIndex === 4) {
    exampleList.className = "example-list metal-examples";
  }
  if (questionIndex === 5) {
    exampleList.className = "example-list color-examples";
  }
  if (question.intro) {
    const intro = document.createElement("p");
    intro.className = "color-intro";
    intro.textContent = question.intro;
    exampleList.appendChild(intro);
  }
  question.photos.forEach((photo) => {
    const figure = document.createElement("figure");
    figure.className = "reference-photo";
    const image = document.createElement("img");
    if (questionIndex === 0) {
      figure.className = "reference-photo wrist-photo";
    }
    image.src = "images/" + photo.file + ".jpg";
    if (questionIndex === 1) {
      image.src = "images/" + photo.file + ".png";
      figure.className = "reference-photo undertone-photo " + photo.file;
    }
    if (questionIndex === 2) {
      image.src = "images/" + photo.file + ".png";
      figure.className = "reference-photo hair-photo " + photo.file;
    }
    if (questionIndex === 3) {
      figure.className = "reference-photo eye-photo";
    }
    if (questionIndex === 4) {
      image.src = "images/" + photo.file + ".png";
      figure.className = "reference-photo metal-photo";
    }
    if (questionIndex === 5) {
      figure.className = "reference-photo color-photo";
    }
    image.alt = photo.caption;
    figure.appendChild(image);
    const caption = document.createElement("figcaption");
    if (photo.label) {
      const label = document.createElement("strong");
      label.className = "undertone-label";
      label.textContent = photo.label;
      if (questionIndex === 2) {
        label.className = "hair-label";
        figure.appendChild(label);
      } else {
        caption.appendChild(label);
      }
      const description = document.createElement("p");
      description.textContent = photo.caption;
      caption.appendChild(description);
    } else {
      caption.textContent = photo.caption;
    }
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
    if (example.description) {
      const text = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = example.name;
      const description = document.createElement("p");
      description.textContent = example.description;
      text.appendChild(name);
      text.appendChild(description);
      row.appendChild(text);
    } else {
      const exampleName = document.createElement("span");
      exampleName.textContent = example.name;
      row.appendChild(exampleName);
    }
    exampleList.appendChild(row);
  });
  if (question.tip) {
    const help = document.createElement("div");
    help.className = "hair-help";
    const title = document.createElement("strong");
    title.textContent = "I'm not sure?";
    if (questionIndex === 4) {
      help.className = "metal-help";
      title.textContent = "Unsure";
    }
    const text = document.createElement("p");
    text.textContent = question.tip;
    help.appendChild(title);
    help.appendChild(text);
    exampleList.appendChild(help);
  }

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
  // Use a temperature clue and the answer about bright colors.
  const temperatureQuestions = [1, 4, 0, 2, 3];
  for (let i = 0; i < temperatureQuestions.length; i++) {
    const answer = answers[temperatureQuestions[i]];
    if (answer.points[seasonIndex] > 0) {
      clues.push(answer.clue);
      break;
    }
  }

  const brightnessAnswer = answers[5];
  if (brightnessAnswer.points[seasonIndex] > 0) {
    clues.push(brightnessAnswer.clue);
  }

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
  gallery.className = "photo-grid";
  if (styleIndex === 3) {
    gallery.className = "photo-grid makeup-gallery";
  }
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
