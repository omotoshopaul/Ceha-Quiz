const entry_overlay = document.getElementById("entry_overlay");
const start_now = document.getElementById("start_now");
const second_half = document.getElementById("second_half");
const start_quiz = document.getElementById("start_quiz");
const instructions_popup = document.getElementById("instructions_popup");
const exit_quiz = document.getElementById("exit_quiz");
const continuebtn = document.getElementById("continue");
const quiz_page = document.getElementById("quiz_page");
const timer = document.getElementById("timer");

const quizContainer = document.getElementById("quiz_questions");
const quizFooter = document.getElementById("quiz_footer");

start_now.addEventListener("click", () => {
  entry_overlay.classList.add("hidden");
  second_half.classList.remove("hidden");
});

start_quiz.addEventListener("click", () => {
  instructions_popup.classList.remove("hidden");
  second_half.classList.add("fixed"); 
  start_quiz.classList.add("hidden"); 
});

exit_quiz.addEventListener("click", () => {
  instructions_popup.classList.add("hidden");
  start_quiz.classList.remove("hidden"); 
  second_half.classList.remove("fixed");
});

continuebtn.addEventListener("click", () => {
  instructions_popup.classList.add("hidden");
  second_half.classList.add("fixed"); 
  start_quiz.classList.remove("hidden");
  quiz_page.classList.remove("hidden");
  startTimer();
  renderQuestion();
});

let countdown;
let timeLeft = 600;

function startTimer() {
  clearInterval(countdown);

  countdown = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(countdown);
      finishQuiz();
      return;
    }

    timeLeft--;

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    if (seconds < 10) seconds = "0" + seconds;

    timer.textContent = `${minutes}:${seconds}`;
  }, 1000);
}

const questions = [
  {
    question: "What does CEHA do?",
    options: [
      "Design, Student, Web3",
      "Design, Web3",
      "Nothing at all",
      "Drink, Party, Dance",
    ],
    correctIndex: 0,
  },
  {
    question: "What is CEHA most passionate about?",
    options: ["Cooking", "Graphic Design", "Football", "Banking"],
    correctIndex: 1,
  },
  {
    question: "What design style does CEHA prefer?",
    options: ["Baroque", "Minimal & Futuristic", "Vintage Only", "Cartoonish"],
    correctIndex: 1,
  },
  {
    question: "What tool does CEHA primarily use?",
    options: ["Photoshop", "Figma", "Canva & CorelDRAW", "Blender"],
    correctIndex: 2,
  },
  {
    question: "CEHA is currently studying?",
    options: ["Medicine", "Law", "Industrial Mathematics", "Architecture"],
    correctIndex: 2,
  },
{ question: "Which field interests CEHA?", options: ["Fashion","Aviation","UI/UX & Web3","Agriculture"], correctIndex: 2 },
  { question: "CEHA's brand represents?", options: ["Random ideas","Height & Vision","Luxury clothing","Gym lifestyle"], correctIndex: 1 },
  { question: "What does CEHA want to master?", options: ["Cooking","Painting","Figma & Photoshop","DJ skills"], correctIndex: 2 },
  { question: "CEHA is enrolled in a cohort for?", options: ["Photography","Basic Web Development","Animation","Accounting"], correctIndex: 1 },
  { question: "Which languages is CEHA learning?", options: ["Python & Java","HTML, CSS & JS","C++ Only","Swift"], correctIndex: 1 },
  { question: "What is CEHA's favorite color?", options: ["Red","Blue","Black","Yellow"], correctIndex: 2 },
  { question: "How many years has CEHA been designing?", options: ["1 year","2 years","3 years","5 years"], correctIndex: 2 },
  { question: "Which social media is CEHA most active on?", options: ["Twitter","Instagram","TikTok","LinkedIn"], correctIndex: 1 },
  { question: "What's CEHA's design philosophy?", options: ["More is more","Less is more","Chaos is art","Simplicity is weakness"], correctIndex: 1 },
  { question: "CEHA prefers working with?", options: ["Traditional tools","Digital tools","Both equally","Neither"], correctIndex: 1 },
  { question: "What motivates CEHA to create?", options: ["Money","Fame","Passion & innovation","Obligation"], correctIndex: 2 },
  { question: "CEHA's dream project involves?", options: ["Fashion brand","Tech startup","Art gallery","Social enterprise"], correctIndex: 1 },
  { question: "How does CEHA stay updated with design trends?", options: ["Instagram","Design blogs","Communities","All of above"], correctIndex: 3 },
  { question: "What's CEHA's approach to feedback?", options: ["Ignore it","Learn from it","Defensive about it","Selective"], correctIndex: 1 },
  { question: "CEHA's workspace environment is?", options: ["Cluttered","Minimal","Organized chaos","Constantly changing"], correctIndex: 2 },
  { question: "What's CEHA's biggest strength?", options: ["Technical skills","Creative vision","Communication","All equal"], correctIndex: 1 },
  { question: "CEHA thinks the future of design is?", options: ["Print only","Digital only","Mixed media","AI-driven"], correctIndex: 2 },
  { question: "How long can CEHA focus on design?", options: ["30 minutes","1 hour","3+ hours","Varies"], correctIndex: 2 },
  { question: "CEHA's inspiration comes from?", options: ["Textbooks","Nature","People","Art history"], correctIndex: 1 },
  { question: "What does CEHA think about Web3 design?", options: ["Irrelevant","Interesting","Essential","Overhyped"], correctIndex: 1 },
  { question: "CEHA's learning style is?", options: ["Visual","Auditory","Hands-on","Reading"], correctIndex: 2 },
  { question: "What's CEHA's stance on design gatekeeping?", options: ["Support it","Against it","Neutral","Don't care"], correctIndex: 1 },
  { question: "CEHA wants to collaborate with?", options: ["Developers","Marketers","Other designers","Everyone"], correctIndex: 3 },
  { question: "What's CEHA's favorite design era?", options: ["80s","90s","2000s","2020s"], correctIndex: 3 },
  { question: "CEHA's ideal client is?", options: ["Corporate","Startup","Creative","Doesn't matter"], correctIndex: 2 },
  { question: "How does CEHA define good design?", options: ["Beautiful","Functional","Both","Personal taste"], correctIndex: 2 },
  { question: "CEHA's biggest challenge in design?", options: ["Tools","Ideas","Time","Execution"], correctIndex: 2 },
  { question: "What role does CEHA play in a team?", options: ["Leader","Follower","Collaborator","Independent"], correctIndex: 2 },
  { question: "CEHA believes design education should include?", options: ["Theory only","Practice only","Both","Neither"], correctIndex: 2 },
  { question: "What's CEHA's take on design trends?", options: ["Follow all","Ignore all","Select wisely","Create trends"], correctIndex: 2 },
  { question: "CEHA's creative process starts with?", options: ["Sketching","Research","Inspiration","Deadline"], correctIndex: 1 },
  { question: "How often does CEHA update their work?", options: ["Rarely","Monthly","Quarterly","Constantly"], correctIndex: 3 },
  { question: "CEHA thinks the best design tool is?", options: ["Figma","Photoshop","Adobe XD","The mind"], correctIndex: 3 },
  { question: "What motivates CEHA to keep learning?", options: ["Competition","Curiosity","Pressure","Boredom"], correctIndex: 1 },
  { question: "CEHA's goal in 5 years is?", options: ["Be famous","Master craft","Help others","Build brand"], correctIndex: 2 },
  { question: "How does CEHA handle creative blocks?", options: ["Rest","Walk away","Force work","Experiment"], correctIndex: 1 },
  { question: "CEHA's favorite design community is?", options: ["Dribbble","Behance","Twitter","Personal circles"], correctIndex: 2 },
  { question: "What's CEHA's take on AI in design?", options: ["Threat","Tool","Future","Neutral"], correctIndex: 1 },
  { question: "CEHA believes in design for?", options: ["Money","Impact","Fun","All"], correctIndex: 3 },
  { question: "How does CEHA measure design success?", options: ["Views","Sales","Feedback","Satisfaction"], correctIndex: 3 },
  { question: "CEHA's next skill to master is?", options: ["Animation","3D","Marketing","Speaking"], correctIndex: 0 },
  { question: "What's CEHA's design superpower?", options: ["Speed","Aesthetics","Problem-solving","Consistency"], correctIndex: 1 },
  { question: "CEHA thinks great design requires?", options: ["Talent","Hard work","Experience","All"], correctIndex: 3 },
  { question: "How does CEHA stay creatively recharged?", options: ["Sleep","Hobbies","Travel","Community"], correctIndex: 1 },
  { question: "What's CEHA's philosophy on feedback?", options: ["Always right","Always wrong","Contextual","Learning tool"], correctIndex: 3 }
];

let currentQuestionIndex = 0;
let score = 0;
let selected = false;

function renderQuestion() {
  selected = false;
  const q = questions[currentQuestionIndex];

  quizContainer.innerHTML = `
    <p class="text-2xl font-semibold">
  ${q.question.replaceAll("CEHA", "<span class=\"font-['Changa_One']\">CEHA</span>")}
</p>
    <div class="mt-4 flex flex-col gap-2">
      ${q.options
        .map(
          (option, index) => `
        <div class="option w-full h-15 text-[18px] px-3 rounded-[5px] border border-[#343A40] bg-[#343a400e] text-[#343A40] hover:bg-[#3c434a38] transition-all duration-300 flex items-center justify-between cursor-pointer"
            data-index="${index}">
            <p>${option}</p>
        </div>
      `
        )
        .join("")}
    </div>
  `;

  renderFooter();
}

function renderFooter() {
  quizFooter.innerHTML = `
    <div class="text-[14px] flex items-center gap-1">
      <span class="font-semibold">${currentQuestionIndex + 1}</span>
      <p>of</p>
      <span class="font-semibold">${questions.length}</span>
      <p>Questions</p>
    </div>

    <button id="nextBtn"
      class="px-3 py-2 rounded-[5px] border border-[#343A40] bg-[#343a400e] text-[#343A40] hover:bg-[#343a4028] hover:text-[#2a2f35] opacity-50 cursor-pointer cursor-not-allowed"
      disabled>
      ${currentQuestionIndex === questions.length - 1 ? "Finish" : "Next"}
    </button>
  `;

  document.getElementById("nextBtn").addEventListener("click", nextQuestion);
}

quizContainer.addEventListener("click", (e) => {
  const option = e.target.closest(".option");
  if (!option || selected) return;

  selected = true;

  const selectedIndex = Number(option.dataset.index);
  const correctIndex = questions[currentQuestionIndex].correctIndex;

  const allOptions = document.querySelectorAll(".option");

  allOptions.forEach((opt, idx) => {
    opt.classList.remove("hover:bg-[#3c434a38]");
    opt.classList.remove("cursor-pointer");

    if (idx === correctIndex) {
      opt.classList.add("bg-green-100", "border-green-400");
      opt.innerHTML += `
        <div class="h-7.5 w-7.5 bg-green-100 rounded-full flex items-center justify-center">
          <i class="fa-solid fa-check text-green-500 text-[12px]"></i>
        </div>
      `;
    }

    if (idx === selectedIndex && selectedIndex !== correctIndex) {
      opt.classList.add("bg-red-100", "border-red-400");
      opt.innerHTML += `
        <div class="h-7.5 w-7.5 bg-red-100 rounded-full flex items-center justify-center">
          <i class="fa-solid fa-x text-red-500 text-[12px]"></i>
        </div>
      `;
    }
  });

  if (selectedIndex === correctIndex) score++;

  const nextBtn = document.getElementById("nextBtn");
  nextBtn.disabled = false;
  nextBtn.classList.remove("opacity-50", "cursor-not-allowed");
});

function nextQuestion() {
  if (!selected) return;

  currentQuestionIndex++;

  if (currentQuestionIndex >= questions.length) {
    finishQuiz();
    return;
  }

  renderQuestion();
}

function finishQuiz() {
  clearInterval(countdown);

  const percentage = Math.round((score / questions.length) * 100);

  quizContainer.innerHTML = `
    <div class="text-center space-y-6">
      <h2 class="text-3xl font-bold">Quiz Completed 🎉</h2>
      
      <p class="text-xl">
        Your Score: <span class="font-semibold">${score}</span> / ${questions.length}
      </p>
      
      <p class="text-xl">Percentage: ${percentage}%</p>
      
      <p class="text-lg">
        ${
          percentage >= 80
            ? "You're a CEHA Master 🔥"
            : percentage >= 50
            ? "Not bad! Keep learning 🚀"
            : "You need to study CEHA more 😅"
        }
      </p>

      <div class="flex justify-center gap-4 mt-4">
        <button id="retakeQuiz"
          class="px-5 py-2 rounded-[5px] border border-[#343A40] bg-[#343a400e] hover:bg-[#343a401f] cursor-pointer">
          Retake Quiz
        </button>

        <button id="exitToHome"
          class="px-5 py-2 rounded-[5px] bg-[#343A40] text-white hover:bg-black cursor-pointer">
          Exit
        </button>
      </div>
    </div>
  `;

  quizFooter.innerHTML = "";

  document.getElementById("retakeQuiz").addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 600;
    timer.textContent = "10:00";
    startTimer();
    renderQuestion();
  });

 document.getElementById("exitToHome").addEventListener("click", () => {
  quiz_page.classList.add("hidden");

  second_half.classList.remove("hidden");
  second_half.classList.remove("fixed");

  currentQuestionIndex = 0;
  score = 0;
  timeLeft = 600;
});
}