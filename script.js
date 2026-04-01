const starterSkills = [
  {
    id: "push-up",
    name: "Push-Up",
    category: "push",
    difficulty: "Beginner",
    icon: "⬆️",
    equipment: ["Floor"],
    tips: [
      "Keep your body in one straight line from shoulders to heels.",
      "Lower with control and press the floor away hard.",
      "Keep elbows at a comfortable angle instead of flaring wide.",
    ],
    mistakes: ["Sagging hips", "Short range of motion", "Elbows flaring too much"],
    progressions: [
      "Incline push-up",
      "Knee push-up",
      "Slow eccentric push-up",
      "Single strict push-up",
      "5 strict push-ups",
      "15 strict push-ups",
    ],
    drills: ["Plank holds", "Incline push-ups", "Tempo push-ups"],
    description:
      "Build pressing strength and clean body tension for almost every other push skill.",
  },
  {
    id: "handstand",
    name: "Handstand",
    category: "balance",
    difficulty: "Intermediate",
    icon: "🤸",
    equipment: ["Wall", "Open floor"],
    tips: [
      "Push tall through the shoulders the whole time.",
      "Keep ribs tucked so your stack stays clean.",
      "Practice smooth kick-ups before chasing long holds.",
    ],
    mistakes: [
      "Banana back position",
      "Soft elbows",
      "Looking too far forward",
    ],
    progressions: [
      "Wall hold 20s",
      "Wall hold 45s",
      "Wall shoulder taps",
      "Freestanding kick-up attempts",
      "3-second freestanding hold",
      "10-second freestanding hold",
    ],
    drills: ["Wall handstand hold", "Pike push-ups", "Chest-to-wall line drill"],
    description:
      "Build balance, shoulder strength, and body line awareness until freestanding holds feel calm.",
  },
  {
    id: "elbow-lever",
    name: "Elbow Lever",
    category: "balance",
    difficulty: "Intermediate",
    icon: "🪄",
    equipment: ["Floor", "Parallettes optional"],
    tips: [
      "Place elbows firmly into the lower abdomen for support.",
      "Lean forward slowly until your feet feel light.",
      "Keep the core tight so the shape stays compact.",
    ],
    mistakes: ["Looking too far forward", "Elbows slipping", "Rushing the lean"],
    progressions: [
      "Crow hold 10s",
      "Elbow placement drill",
      "Single-foot balance",
      "Tuck elbow lever",
      "5-second elbow lever",
      "15-second elbow lever",
    ],
    drills: ["Crow pose", "Forward lean holds", "Tuck lever entries"],
    description:
      "A playful balance skill that teaches body control and confidence on the hands.",
  },
  {
    id: "muscle-up",
    name: "Muscle-Up",
    category: "pull",
    difficulty: "Advanced",
    icon: "💥",
    equipment: ["Pull-up bar", "Bands"],
    tips: [
      "Drive the bar to the chest with explosive pull speed.",
      "Keep wrists ready to rotate through the transition.",
      "Pair technique drills with strict pulling strength.",
    ],
    mistakes: ["Pulling too low", "Late transition", "Loose hollow body"],
    progressions: [
      "10 strict pull-ups",
      "10 straight bar dips",
      "Chest-to-bar pull-up",
      "Transition drill",
      "Band-assisted muscle-up",
      "Clean muscle-up",
    ],
    drills: ["Explosive pull-ups", "Straight bar dips", "Band transitions"],
    description:
      "Train power and timing together so the bar path and turnover finally click.",
  },
  {
    id: "back-lever",
    name: "Back Lever",
    category: "static",
    difficulty: "Advanced",
    icon: "🌙",
    equipment: ["Pull-up bar", "Rings optional"],
    tips: [
      "Open the shoulders gradually and respect mobility limits.",
      "Keep the body long and tight through the hold.",
      "Use controlled skin-the-cat work before chasing full holds.",
    ],
    mistakes: ["Dropping in too fast", "Bent hips", "Forcing shoulder range"],
    progressions: [
      "German hang",
      "Skin-the-cat",
      "Tuck back lever",
      "Advanced tuck back lever",
      "5-second back lever",
      "10-second back lever",
    ],
    drills: ["German hangs", "Skin-the-cat", "Tuck back lever holds"],
    description:
      "An advanced straight-arm hold that rewards shoulder mobility and calm control.",
  },
  {
    id: "front-lever",
    name: "Front Lever",
    category: "static",
    difficulty: "Advanced",
    icon: "🪶",
    equipment: ["Pull-up bar", "Rings optional"],
    tips: [
      "Depress the shoulders before each hold.",
      "Keep hips level and squeeze glutes hard.",
      "Progress slowly so your elbows stay happy.",
    ],
    mistakes: ["Bent arms", "Hips sagging", "Shrugged shoulders"],
    progressions: [
      "Tuck lever hold",
      "Advanced tuck hold",
      "Single-leg lever hold",
      "Straddle lever hold",
      "5-second front lever",
      "10-second front lever",
    ],
    drills: ["Scap pulls", "Tuck front lever raises", "Band front lever hold"],
    description:
      "Develop straight-arm pulling strength and a sharp hollow body for a clean horizontal hold.",
  },
  {
    id: "l-sit",
    name: "L-Sit",
    category: "static",
    difficulty: "Beginner+",
    icon: "⚡",
    equipment: ["Parallettes", "Dip bars", "Floor optional"],
    tips: [
      "Lock the knees and point the toes.",
      "Press down hard through the hands.",
      "Lift with abs and hip flexors together.",
    ],
    mistakes: ["Rounded chest", "Bent knees", "Collapsed shoulders"],
    progressions: [
      "Tuck support hold",
      "Single-leg extension",
      "Alternating leg lifts",
      "5-second L-sit",
      "10-second L-sit",
      "20-second L-sit",
    ],
    drills: ["Tuck holds", "Compression lifts", "Support holds"],
    description:
      "A compact quest that feels incredibly rewarding because progress shows up fast.",
  },
  {
    id: "pistol-squat",
    name: "Pistol Squat",
    category: "legs",
    difficulty: "Beginner",
    icon: "🦵",
    equipment: ["Bench optional", "Counterweight optional"],
    tips: [
      "Keep the standing foot grounded through the whole rep.",
      "Reach the free leg long instead of tucking it.",
      "Use controlled eccentrics to build confidence.",
    ],
    mistakes: ["Heel lifting", "Knee collapse", "Dropping too fast"],
    progressions: [
      "Assisted box pistol",
      "Counterweight pistol",
      "Slow eccentric pistol",
      "Partial ROM pistol",
      "Single clean pistol",
      "5 pistols per leg",
    ],
    drills: ["Shrimp squats", "Cossack squats", "Assisted pistols"],
    description:
      "Blend mobility, balance, and leg strength until single-leg squats feel crisp.",
  },
  {
    id: "pull-up",
    name: "Pull-Up",
    category: "pull",
    difficulty: "Beginner",
    icon: "🔷",
    equipment: ["Pull-up bar", "Bands optional"],
    tips: [
      "Start every rep from a controlled dead hang.",
      "Pull elbows down toward the ribs.",
      "Keep your body tight and avoid swinging.",
    ],
    mistakes: ["Half reps", "Kipping unintentionally", "Shoulders rolling forward"],
    progressions: [
      "Scap pull",
      "Dead hang 20s",
      "Band-assisted pull-up",
      "Negative pull-up",
      "Single pull-up",
      "5 strict pull-ups",
    ],
    drills: ["Scap pulls", "Band pull-ups", "Negatives"],
    description:
      "The classic pulling quest and one of the best gateways into stronger calisthenics.",
  },
  {
    id: "one-arm-handstand",
    name: "One-Arm Handstand",
    category: "balance",
    difficulty: "Elite",
    icon: "👆",
    equipment: ["Open floor", "Wall optional"],
    tips: [
      "Shift weight into the base shoulder slowly and deliberately.",
      "Use fingertip pressure and shoulder elevation to steer balance.",
      "Own a strong freestanding handstand before reducing support.",
    ],
    mistakes: ["Rushing the weight shift", "Soft shoulder", "Trying too much airtime too soon"],
    progressions: [
      "Strong 20-second handstand",
      "Wall weight shifts",
      "Finger assist holds",
      "Shoulder tap pauses",
      "1-second one-arm balance",
      "3-second one-arm handstand",
    ],
    drills: ["Wall weight shifts", "Shoulder taps", "Finger support handstands"],
    description:
      "A top-tier balance skill that sits near the summit of hand balancing progress.",
  },
];

const starterState = {
  activeTab: "home",
  adminMode: false,
  selectedFilter: "all",
  focusSkillId: "handstand",
  xp: 0,
  level: 1,
  streak: 0,
  bestStreak: 0,
  workouts: [],
  skills: {
    "push-up": { completed: [], active: false },
    handstand: { completed: [], active: false },
    "elbow-lever": { completed: [], active: false },
    "muscle-up": { completed: [], active: false },
    "back-lever": { completed: [], active: false },
    "front-lever": { completed: [], active: false },
    "l-sit": { completed: [], active: false },
    "pistol-squat": { completed: [], active: false },
    "pull-up": { completed: [], active: false },
    "one-arm-handstand": { completed: [], active: false },
  },
  uploads: [],
  activity: [],
  badges: [],
  creatorMedia: [],
  profile: {
    onboarded: false,
    editing: false,
    name: "",
    age: "",
    bigGoal: "",
    motivation: "",
    vibe: "",
    goals: [],
    theme: "ocean",
    inspirationImages: [],
  },
  introTour: {
    completed: false,
    active: false,
    step: 0,
  },
};

const themeOptions = [
  {
    id: "ocean",
    name: "Ocean Vibes",
    colors: ["#06284f", "#0c4e86", "#3ca7ff", "#69d1ff"],
  },
  {
    id: "muscle-princess",
    name: "Muscle Princess",
    colors: ["#4f1f5f", "#7f3aa0", "#d86dff", "#ff69b4"],
  },
  {
    id: "nature",
    name: "Nature Vibes",
    colors: ["#27422d", "#4f7340", "#76b35d", "#9a6c3e"],
  },
  {
    id: "modern",
    name: "Modern",
    colors: ["#181818", "#47413c", "#8c7e6f", "#d8d1ca"],
  },
];

const STORAGE_KEY = "barquest-state-v2";
let state = loadState();

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");
const filterButtons = document.querySelectorAll("#skill-filters .chip");

const homeSkillCards = document.getElementById("home-skill-cards");
const skillsGrid = document.getElementById("skills-grid");
const skillMap = document.getElementById("skill-map");
const skillDetail = document.getElementById("skill-detail");
const workoutList = document.getElementById("workout-list");
const mediaGallery = document.getElementById("media-gallery");
const milestoneTrail = document.getElementById("milestone-trail");
const activityFeed = document.getElementById("activity-feed");
const trainingSuggestions = document.getElementById("training-suggestions");
const badgeShelf = document.getElementById("badge-shelf");
const focusCard = document.getElementById("focus-card");
const studioSkillMedia = document.getElementById("studio-skill-media");
const studioCoverage = document.getElementById("studio-coverage");
const toast = document.getElementById("toast");
const adminOnlyElements = document.querySelectorAll("[data-admin-only]");

const workoutModal = document.getElementById("workout-modal");
const uploadModal = document.getElementById("upload-modal");
const studioModal = document.getElementById("studio-modal");
const skillPickerModal = document.getElementById("skill-picker-modal");
const resetModal = document.getElementById("reset-modal");
const skillDrawer = document.getElementById("skill-drawer");
const workoutForm = document.getElementById("workout-form");
const uploadForm = document.getElementById("upload-form");
const studioForm = document.getElementById("studio-form");
const workoutSkillSelect = document.getElementById("workout-skill-select");
const uploadSkillSelect = document.getElementById("upload-skill-select");
const studioSkillSelect = document.getElementById("studio-skill-select");
const skillPickerList = document.getElementById("skill-picker-list");
const appBrand = document.getElementById("app-brand");
const onboardingShell = document.getElementById("onboarding-shell");
const onboardingForm = document.getElementById("onboarding-form");
const goalSkillPicker = document.getElementById("goal-skill-picker");
const themePicker = document.getElementById("theme-picker");
const profileThemePicker = document.getElementById("profile-theme-picker");
const coachMessage = document.getElementById("coach-message");
const heroGuideMessage = document.getElementById("hero-guide-message");
const visionInspirationPreview = document.getElementById("vision-inspiration-preview");
const profileInspirationGrid = document.getElementById("profile-inspiration-grid");
const onboardingError = document.getElementById("onboarding-error");
const onboardingNameWrap = document.getElementById("onboarding-name-wrap");
const goalSkillBlock = document.getElementById("goal-skill-block");
const tourGuide = document.getElementById("tour-guide");
const tourMessage = document.getElementById("tour-message");
const tourNext = document.getElementById("tour-next");
const tourSkip = document.getElementById("tour-skip");
const editSetupButton = document.getElementById("edit-setup-button");
const resetJourneyButton = document.getElementById("reset-journey-button");
const resetConfirmOne = document.getElementById("reset-confirm-one");
const resetConfirmTwo = document.getElementById("reset-confirm-two");
const resetConfirmText = document.getElementById("reset-confirm-text");
const confirmResetButton = document.getElementById("confirm-reset-button");

let brandTapCount = 0;
let brandTapTimer = null;
let activeTourTarget = null;
let pendingInspirationPreviews = [];

function loadState() {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return cloneState(starterState);
  }

  try {
    const parsed = JSON.parse(stored);

    if (!parsed.profile) {
      return cloneState(starterState);
    }

    const themeMap = {
      sunburst: "ocean",
      "mint-pop": "nature",
      ember: "muscle-princess",
      skyline: "modern",
    };

    if (parsed.profile.theme && themeMap[parsed.profile.theme]) {
      parsed.profile.theme = themeMap[parsed.profile.theme];
    }

    return {
      ...cloneState(starterState),
      ...parsed,
      uploads: [],
    };
  } catch {
    return cloneState(starterState);
  }
}

function saveState() {
  const serializableState = {
    ...state,
    uploads: [],
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serializableState));
}

function cloneState(value) {
  return JSON.parse(JSON.stringify(value));
}

function generateId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getSkill(skillId) {
  return starterSkills.find((skill) => skill.id === skillId);
}

function getSkillProgress(skillId) {
  const skill = getSkill(skillId);
  const record = state.skills[skillId] || { completed: [], active: false };
  const total = skill.progressions.length;
  const done = record.completed.length;
  const percent = Math.round((done / total) * 100);

  return { record, total, done, percent };
}

function calculateLevel(xp) {
  return Math.max(1, Math.floor(xp / 120) + 1);
}

function render() {
  applyTheme(state.profile.theme);
  renderOnboarding();
  renderTopSummary();
  renderHomeSkills();
  renderActivity();
  renderFocusCard();
  renderSkillMap();
  renderSkillGrid();
  renderWorkouts();
  renderSuggestions();
  renderUploads();
  renderMilestones();
  renderStudio();
  renderProfile();
  renderAdminVisibility();
  renderSelects();
  setActiveTab(state.activeTab);
  updateFilterButtons();
  renderIntroTour();
  saveState();
}

function renderTopSummary() {
  const focus = getSkill(state.focusSkillId);
  const progress = getSkillProgress(state.focusSkillId);
  const nextStep =
    focus.progressions[progress.done] || "Quest complete. Pick a new challenge.";
  const name = state.profile.name || "Athlete";

  document.getElementById("hero-skill-name").textContent = focus.name;
  document.getElementById("hero-next-step").textContent = nextStep;
  document.getElementById("home-welcome").textContent = `${name}'s active skills`;
  document.getElementById("vision-board-title").textContent =
    state.profile.bigGoal || "Focus suggestion";

  const workoutCountThisWeek = state.workouts.length;
  const milestoneCount = Object.values(state.skills).reduce(
    (count, entry) => count + entry.completed.length,
    0
  );

  document.getElementById("profile-level").textContent = state.level;
  document.getElementById("profile-xp").textContent = state.xp;
  document.getElementById("profile-streak").textContent = `${state.streak}d`;
  document.getElementById("weekly-workouts").textContent = workoutCountThisWeek;
  document.getElementById("video-count").textContent = state.uploads.length;
  document.getElementById("completed-milestones").textContent = milestoneCount;
  document.getElementById("badge-count").textContent = state.badges.length;
  heroGuideMessage.textContent = getHeroGuideMessage(focus, progress);
}

function renderHomeSkills() {
  const activeSkills = starterSkills.filter((skill) => state.skills[skill.id]?.active);
  homeSkillCards.innerHTML = activeSkills
    .map((skill) => {
      const progress = getSkillProgress(skill.id);

      return `
        <button class="skill-summary-card" data-open-skill="${skill.id}">
          <div class="skill-card-top">
            <div>
              <p class="mini-label">${skill.category}</p>
              <strong>${skill.name}</strong>
            </div>
            <span class="difficulty-pill">${progress.percent}%</span>
          </div>
          <div class="progress-meter"><span style="width:${progress.percent}%"></span></div>
          <small>${progress.done}/${progress.total} milestones complete</small>
        </button>
      `;
    })
    .join("");
}

function renderActivity() {
  if (!state.activity.length) {
    activityFeed.innerHTML =
      '<article class="activity-item"><strong>Your journey starts here</strong><small>Log a workout or complete a milestone to begin your feed.</small></article>';
    return;
  }

  activityFeed.innerHTML = state.activity
    .slice(0, 6)
    .map(
      (item) => `
        <article class="activity-item">
          <strong>${item.text}</strong>
          <small>${item.meta}</small>
        </article>
      `
    )
    .join("");
}

function renderFocusCard() {
  const skill = getSkill(state.focusSkillId);
  const progress = getSkillProgress(skill.id);
  const nextStep = skill.progressions[progress.done];
  const goalLine =
    state.profile.bigGoal || `Train toward ${skill.name} with steady progress and clean reps.`;
  const vibe = state.profile.vibe || "Playful athlete mode";

  focusCard.innerHTML = `
    <div class="media-head">
      <div>
        <p class="mini-label">Closest reward</p>
        <h3>${skill.name}</h3>
      </div>
      <span class="skill-icon">${skill.icon}</span>
    </div>
    <p>${goalLine}</p>
    <div class="progress-meter"><span style="width:${progress.percent}%"></span></div>
    <p><strong>Next milestone:</strong> ${nextStep || "Quest complete"}</p>
    <small>${vibe}</small>
    <button class="primary-button" data-open-skill="${skill.id}">Open quest</button>
  `;
}

function renderSkillGrid() {
  const unlocked = getUnlockedSkillIds();
  const completed = new Set(getCompletedSkillIds());
  const visibleSkills = starterSkills.filter((skill) => {
    if (state.selectedFilter === "all") {
      return true;
    }

    return skill.category === state.selectedFilter;
  });

  skillsGrid.innerHTML = visibleSkills
    .map((skill) => {
      const progress = getSkillProgress(skill.id);
      const isActive = state.skills[skill.id]?.active;
      const isUnlocked = unlocked.has(skill.id);
      const isCompleted = completed.has(skill.id);
      const statusLabel = isCompleted
        ? "World cleared"
        : isUnlocked
          ? isActive
            ? "Quest active"
            : "Ready to train"
          : "Locked";

      return `
        <button ${isUnlocked ? `data-open-skill="${skill.id}"` : "disabled"} class="${isUnlocked ? "" : "locked"}">
          <div class="skill-card-top">
            <span class="skill-icon">${skill.icon}</span>
            <span class="difficulty-pill">${skill.difficulty}</span>
          </div>
          <div>
            <h3>${skill.name}</h3>
            <p class="subtle">${skill.description}</p>
          </div>
          <div class="skill-pill-row">
            <span class="skill-pill">${skill.category}</span>
            <span class="skill-pill">${statusLabel}</span>
          </div>
          <div class="progress-meter"><span style="width:${progress.percent}%"></span></div>
          <small>${progress.done}/${progress.total} milestones complete</small>
        </button>
      `;
    })
    .join("");
}

function getCompletedSkillIds() {
  return starterSkills
    .filter((skill) => {
      const progress = getSkillProgress(skill.id);
      const hasProof = state.uploads.some((upload) => upload.skillId === skill.id);
      return progress.done === progress.total && hasProof;
    })
    .map((skill) => skill.id);
}

function getUnlockedSkillIds() {
  const completed = new Set(getCompletedSkillIds());
  const worlds = [
    ["push-up", "pull-up", "pistol-squat"],
    ["l-sit", "elbow-lever"],
    ["handstand", "back-lever"],
    ["muscle-up", "front-lever", "one-arm-handstand"],
  ];
  const unlocked = new Set(worlds[0]);

  worlds.forEach((world, index) => {
    if (index === 0) {
      return;
    }

    const previousWorld = worlds[index - 1];
    if (previousWorld.every((skillId) => completed.has(skillId))) {
      world.forEach((skillId) => unlocked.add(skillId));
    }
  });
  return unlocked;
}

function renderSkillMap() {
  const unlocked = getUnlockedSkillIds();
  const completed = new Set(getCompletedSkillIds());
  const worlds = [
    { title: "World 1: Foundation Field", subtitle: "Your beginner base", skills: ["push-up", "pull-up", "pistol-squat"] },
    { title: "World 2: Builder Grove", subtitle: "Intermediate control and balance", skills: ["l-sit", "elbow-lever"] },
    { title: "World 3: Gravity Garden", subtitle: "Advanced shape and inversion", skills: ["handstand", "back-lever"] },
    { title: "World 4: Summit Circuit", subtitle: "Very advanced unlocks", skills: ["muscle-up", "front-lever", "one-arm-handstand"] },
  ];

  skillMap.innerHTML = worlds
    .map((world) => {
      const nodes = world.skills
        .map((skillId) => {
          const skill = getSkill(skillId);
          const progress = getSkillProgress(skillId);
          const stateName = completed.has(skillId)
            ? "completed"
            : unlocked.has(skillId)
              ? "unlocked"
              : "locked";

          return `
            <button class="map-node ${stateName}" data-open-skill="${skill.id}">
              <div class="map-node-badge">${skill.icon}</div>
              <strong>${skill.name}</strong>
              <small>${completed.has(skillId) ? "World cleared with proof" : unlocked.has(skillId) ? "Ready to train" : "Locked"}</small>
              <div class="progress-meter"><span style="width:${progress.percent}%"></span></div>
            </button>
          `;
        })
        .join("");

      return `
        <section class="skill-world">
          <p class="mini-label">${world.subtitle}</p>
          <h3>${world.title}</h3>
          <div class="skill-world-track">${nodes}</div>
        </section>
      `;
    })
    .join("");
}

function renderSkillDetail(skillId) {
  const skill = getSkill(skillId);
  const progress = getSkillProgress(skillId);
  const active = state.skills[skillId]?.active;
  const uploadsForSkill = state.uploads.filter((item) => item.skillId === skillId);
  const creatorMediaForSkill = state.creatorMedia.filter((item) => item.skillId === skillId);
  const heroDemos = creatorMediaForSkill.filter((item) => item.demoType === "hero");
  const progressionDemos = creatorMediaForSkill.filter(
    (item) => item.demoType === "progression"
  );

  skillDetail.innerHTML = `
    <p class="mini-label">${skill.category} quest</p>
    <h2>${skill.name}</h2>
    <p>${skill.description}</p>
    <div class="skill-pill-row">
      <span class="difficulty-pill">${skill.difficulty}</span>
      <span class="skill-pill">${active ? "Quest active" : "Not started"}</span>
    </div>

    <section class="panel">
      <div class="section-head">
        <div>
          <p class="mini-label">Progress</p>
          <h3>${progress.percent}% complete</h3>
        </div>
        <button class="tiny-button" data-focus-skill="${skill.id}">
          Make focus skill
        </button>
      </div>
      <div class="progress-meter"><span style="width:${progress.percent}%"></span></div>
      <p class="subtle">${progress.done} of ${progress.total} milestones complete</p>
    </section>

    <section class="panel">
      <div class="section-head">
        <div>
          <p class="mini-label">Official demos</p>
          <h3>Creator media</h3>
        </div>
        ${
          state.adminMode
            ? `
              <button class="tiny-button" data-open-studio-skill="${skill.id}">
                Add official demo
              </button>
            `
            : ""
        }
      </div>
      <div class="demo-grid">
        ${
          heroDemos.length
            ? heroDemos.map((item) => renderDemoCard(item)).join("")
            : `
              <article class="placeholder-card">
                <strong>Hero demo placeholder</strong>
                <p class="subtle">Add a creator-owned overview photo or video for ${skill.name} later.</p>
              </article>
            `
        }
      </div>
    </section>

    <section class="panel">
      <div class="section-head">
        <div>
          <p class="mini-label">Quest path</p>
          <h3>Milestones</h3>
        </div>
        <button class="tiny-button" data-toggle-active="${skill.id}">
          ${active ? "Pause quest" : "Start quest"}
        </button>
      </div>
      <div class="quest-path">
        ${skill.progressions
          .map((step, index) => {
            const complete = progress.record.completed.includes(index);

            return `
              <div class="quest-node ${complete ? "done" : ""}">
                <span class="node-badge"></span>
                <div>
                  <strong>${step}</strong>
                  <p class="subtle">${complete ? "Completed and banked." : "Ready when you are."}</p>
                </div>
                <button data-mark-milestone="${skill.id}:${index}">
                  ${complete ? "Undo" : "Complete"}
                </button>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>

    <section class="panel">
      <div class="section-head">
        <div>
          <p class="mini-label">Progression demos</p>
          <h3>Step-by-step library</h3>
        </div>
        ${
          state.adminMode
            ? `
              <button class="tiny-button" data-open-studio-skill="${skill.id}">
                Add step demo
              </button>
            `
            : ""
        }
      </div>
      <div class="demo-grid">
        ${skill.progressions
          .map((step) => {
            const demo = progressionDemos.find(
              (item) => item.progression.toLowerCase() === step.toLowerCase()
            );

            if (demo) {
              return renderDemoCard(demo);
            }

            return `
              <article class="placeholder-card">
                <strong>${step}</strong>
                <p class="subtle">Placeholder for your future demo of this progression step.</p>
              </article>
            `;
          })
          .join("")}
      </div>
    </section>

    <section class="split-grid">
      <article class="panel">
        <p class="mini-label">Form tips</p>
        <h3>Stay sharp</h3>
        <ul>${skill.tips.map((tip) => `<li>${tip}</li>`).join("")}</ul>
      </article>
      <article class="panel">
        <p class="mini-label">Common mistakes</p>
        <h3>Watch-outs</h3>
        <ul>${skill.mistakes.map((mistake) => `<li>${mistake}</li>`).join("")}</ul>
      </article>
    </section>

    <section class="split-grid">
      <article class="panel">
        <p class="mini-label">Equipment</p>
        <h3>What you need</h3>
        <ul>${skill.equipment.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
      <article class="panel">
        <p class="mini-label">Suggested drills</p>
        <h3>Train the pattern</h3>
        <ul>${skill.drills.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
    </section>

    <section class="panel">
      <div class="section-head">
        <div>
          <p class="mini-label">Proof vault</p>
          <h3>Progress uploads</h3>
        </div>
        <button class="tiny-button" data-open-upload-skill="${skill.id}">Add proof</button>
      </div>
      ${
        uploadsForSkill.length
          ? uploadsForSkill
              .slice(0, 4)
              .map(
                (upload) => `
                  <article class="list-item">
                    <strong>${upload.milestone || "Progress update"}</strong>
                    <small>${upload.notes || "Saved to your quest vault."}</small>
                  </article>
                `
              )
              .join("")
          : '<p class="subtle">No uploads yet. Add your first proof clip or progress photo.</p>'
      }
    </section>
  `;
}

function renderWorkouts() {
  workoutList.innerHTML = state.workouts
    .slice()
    .reverse()
    .map((workout) => {
      const skill = getSkill(workout.skillId);
      return `
        <article class="list-item">
          <p class="mini-label">${formatDate(workout.createdAt)}</p>
          <strong>${workout.title}</strong>
          <p>${workout.exercises.join(" • ")}</p>
          <small>${skill.name} quest ${workout.notes ? `• ${workout.notes}` : ""}</small>
        </article>
      `;
    })
    .join("");
}

function renderSuggestions() {
  trainingSuggestions.innerHTML = starterSkills
    .filter((skill) => state.skills[skill.id]?.active)
    .slice(0, 3)
    .map(
      (skill) => `
        <article class="tip-card">
          <p class="mini-label">${skill.name}</p>
          <strong>${skill.drills[0]}</strong>
          <p class="subtle">${skill.tips[0]}</p>
        </article>
      `
    )
    .join("");
}

function renderUploads() {
  if (!state.uploads.length) {
    mediaGallery.innerHTML =
      '<p class="subtle">Your proof vault is empty. Upload a video or image to make progress tangible.</p>';
    return;
  }

  mediaGallery.innerHTML = state.uploads
    .slice()
    .reverse()
    .map((upload) => {
      const skill = getSkill(upload.skillId);
      const mediaMarkup =
        upload.kind === "video"
          ? `<video src="${upload.preview}" controls muted playsinline></video>`
          : `<img src="${upload.preview}" alt="${skill.name} progress upload" />`;

      return `
        <article class="media-card">
          <div class="media-head">
            <div>
              <p class="mini-label">${skill.name}</p>
              <strong>${upload.milestone || "Progress update"}</strong>
            </div>
            <span class="skill-pill">${formatDate(upload.createdAt)}</span>
          </div>
          <small>${upload.notes || "Saved to your quest vault."}</small>
          ${mediaMarkup}
        </article>
      `;
    })
    .join("");
}

function renderMilestones() {
  const items = [];

  starterSkills.forEach((skill) => {
    const progress = getSkillProgress(skill.id);
    progress.record.completed.forEach((index) => {
      items.push({
        skill: skill.name,
        milestone: skill.progressions[index],
      });
    });
  });

  milestoneTrail.innerHTML = items.length
    ? items
        .slice()
        .reverse()
        .map(
          (item) => `
            <article class="list-item">
              <strong>${item.milestone}</strong>
              <small>${item.skill}</small>
            </article>
          `
        )
        .join("")
    : '<p class="subtle">Complete a milestone to start your trail.</p>';
}

function renderProfile() {
  document.getElementById("profile-level-large").textContent = state.level;
  document.getElementById("profile-xp-large").textContent = state.xp;
  document.getElementById("profile-best-streak").textContent = `${state.bestStreak}d`;
  document.getElementById("profile-workouts").textContent = state.workouts.length;
  document.getElementById("profile-heading").textContent = state.profile.name
    ? `${state.profile.name}'s quest stats`
    : "Quest stats";
  document.getElementById("profile-vision-goal").textContent =
    state.profile.bigGoal || "Set your goals in onboarding";
  document.getElementById("profile-vision-motivation").textContent =
    state.profile.motivation || "Personal motivation will show up here.";
  document.getElementById("profile-name-pill").textContent =
    state.profile.name || "Name";
  document.getElementById("profile-age-pill").textContent = state.profile.age
    ? `Age ${state.profile.age}`
    : "Age";
  renderInspirationGrid(profileInspirationGrid, state.profile.inspirationImages);

  badgeShelf.innerHTML = state.badges
    .map(
      (badge) => `
        <article class="badge-card">
          <p class="mini-label">Unlocked patch</p>
          <h3>${badge.name}</h3>
          <p>${badge.description}</p>
        </article>
      `
    )
    .join("");

  renderThemePickers();
}

function renderStudio() {
  if (!state.creatorMedia.length) {
    studioSkillMedia.innerHTML =
      '<article class="placeholder-card"><strong>No official demos yet</strong><p class="subtle">Upload your own skill and progression media here when you are ready.</p></article>';
  } else {
    studioSkillMedia.innerHTML = state.creatorMedia
      .slice()
      .reverse()
      .map((item) => {
        const skill = getSkill(item.skillId);

        return `
          <article class="demo-card">
            <div class="media-head">
              <div>
                <p class="mini-label">${skill.name}</p>
                <strong>${item.label}</strong>
              </div>
              <span class="skill-pill">${item.demoType === "hero" ? "Hero" : "Step"}</span>
            </div>
            <small>${item.progression || "Skill overview demo"}</small>
            ${renderDemoMedia(item)}
          </article>
        `;
      })
      .join("");
  }

  studioCoverage.innerHTML = starterSkills
    .map((skill) => {
      const skillMedia = state.creatorMedia.filter((item) => item.skillId === skill.id);
      const heroCount = skillMedia.filter((item) => item.demoType === "hero").length;
      const progressionCount = skillMedia.filter(
        (item) => item.demoType === "progression"
      ).length;

      return `
        <article class="list-item">
          <strong>${skill.name}</strong>
          <small>${heroCount}/1 hero demos, ${progressionCount}/${skill.progressions.length} progression demos</small>
        </article>
      `;
    })
    .join("");
}

function renderOnboarding() {
  const showOnboarding = !state.profile.onboarded || state.profile.editing;
  onboardingShell.classList.toggle("hidden", !showOnboarding);
  document.querySelector(".app-shell").classList.toggle("hidden", showOnboarding);

  if (!showOnboarding) {
    return;
  }

  populateOnboardingForm();
  renderGoalSkillPicker();
  renderThemePickers();
  syncVisionPreview();
  validateOnboardingRequirements();
}

function populateOnboardingForm() {
  const nameInput = onboardingForm.elements.namedItem("name");
  const ageInput = onboardingForm.elements.namedItem("age");
  const goalInput = onboardingForm.elements.namedItem("bigGoal");
  const motivationInput = onboardingForm.elements.namedItem("motivation");
  const vibeInput = onboardingForm.elements.namedItem("vibe");

  if (nameInput) {
    nameInput.value = state.profile.name || "";
  }

  if (ageInput) {
    ageInput.value = state.profile.age || "";
  }

  if (goalInput) {
    goalInput.value = state.profile.bigGoal || "";
  }

  if (motivationInput) {
    motivationInput.value = state.profile.motivation || "";
  }

  if (vibeInput) {
    vibeInput.value = state.profile.vibe || "";
  }
}

function validateOnboardingRequirements() {
  const name = String(onboardingForm.elements.namedItem("name")?.value || "").trim();
  const nameInput = onboardingForm.elements.namedItem("name");
  const hasName = Boolean(name);
  const hasGoals = state.profile.goals.length > 0;

  onboardingError.classList.add("onboarding-error-text");
  onboardingNameWrap?.classList.toggle("field-error", !hasName);
  goalSkillBlock?.classList.toggle("field-error", !hasGoals);
  if (nameInput instanceof HTMLElement) {
    nameInput.classList.toggle("field-error", !hasName);
    nameInput.setAttribute("aria-invalid", String(!hasName));
  }

  if (!hasName && !hasGoals) {
    onboardingError.textContent = "Add your name and choose at least one goal skill.";
    return false;
  }

  if (!hasName) {
    onboardingError.textContent = "Add your name before continuing.";
    return false;
  }

  if (!hasGoals) {
    onboardingError.textContent = "Choose at least one goal skill before continuing.";
    return false;
  }

  onboardingError.textContent = "";
  return true;
}

function handleInspirationSelection() {
  const files = onboardingForm.elements.namedItem("inspiration")?.files;

  pendingInspirationPreviews = files && files.length
    ? Array.from(files).map((file, index) => ({
        id: `pending-${index}`,
        name: file.name,
        preview: URL.createObjectURL(file),
      }))
    : [];

  syncVisionPreview();
}

function renderGoalSkillPicker() {
  goalSkillPicker.innerHTML = starterSkills
    .map((skill) => {
      const selected = state.profile.goals.includes(skill.id);

      return `
        <button
          type="button"
          class="goal-card ${selected ? "selected" : ""}"
          data-goal-skill="${skill.id}"
        >
          <div class="skill-card-top">
            <span class="skill-icon">${skill.icon}</span>
            <span class="difficulty-pill">${skill.difficulty}</span>
          </div>
          <strong>${skill.name}</strong>
          <small>${skill.description}</small>
        </button>
      `;
    })
    .join("");
}

function renderThemePickers() {
  const markup = themeOptions
    .map(
      (theme) => `
        <button
          type="button"
          class="theme-swatch ${state.profile.theme === theme.id ? "active" : ""}"
          data-theme-choice="${theme.id}"
        >
          <div class="theme-row">
            ${theme.colors
              .map(
                (color) => `<span class="theme-dot" style="background:${color}"></span>`
              )
              .join("")}
          </div>
          <strong>${theme.name}</strong>
        </button>
      `
    )
    .join("");

  themePicker.innerHTML = markup;
  profileThemePicker.innerHTML = markup;
}

function getTourSteps() {
  return [
    {
      selector: "#hero-continue",
      message: "Start here when you want to jump into your current quest.",
    },
    {
      selector: "#hero-change-skill",
      message: "Use this to switch your focus skill whenever your goals change.",
    },
    {
      selector: '[data-tab="progress"]',
      message: "This tab is where your proof photos, videos, and milestone trail live.",
    },
    {
      selector: '[data-tab="profile"]',
      message: "Customize your theme and check your vision board here.",
    },
  ];
}

function renderIntroTour() {
  const shouldShow =
    state.profile.onboarded && state.introTour.active && !state.introTour.completed;

  tourGuide.classList.toggle("hidden", !shouldShow);
  if (!shouldShow) {
    if (activeTourTarget) {
      activeTourTarget.classList.remove("tour-target");
      activeTourTarget = null;
    }
    return;
  }

  const steps = getTourSteps();
  const step = steps[state.introTour.step] || steps[0];
  const target = document.querySelector(step.selector);

  tourMessage.textContent = step.message;
  if (!target) {
    return;
  }

  if (activeTourTarget && activeTourTarget !== target) {
    activeTourTarget.classList.remove("tour-target");
  }
  activeTourTarget = target;
  activeTourTarget.classList.add("tour-target");

  const rect = target.getBoundingClientRect();
  const guideRect = tourGuide.getBoundingClientRect();
  const guideWidth = guideRect.width || 290;
  const guideHeight = guideRect.height || 120;
  const margin = 12;

  let left = rect.right + margin;
  if (left + guideWidth > window.innerWidth - margin) {
    left = rect.left - guideWidth - margin;
  }
  if (left < margin) {
    left = Math.max(margin, Math.min(rect.left, window.innerWidth - guideWidth - margin));
  }

  let top = rect.top;
  if (top + guideHeight > window.innerHeight - margin) {
    top = window.innerHeight - guideHeight - margin;
  }
  if (top < margin) {
    top = Math.min(rect.bottom + margin, window.innerHeight - guideHeight - margin);
  }

  tourGuide.style.top = `${top}px`;
  tourGuide.style.left = `${left}px`;
}

function syncVisionPreview() {
  const formData = new FormData(onboardingForm);
  const name = String(formData.get("name") || state.profile.name || "Future athlete");
  const age = String(formData.get("age") || state.profile.age || "Age");
  const vibe = String(formData.get("vibe") || state.profile.vibe || "Your vibe");
  const goal =
    String(formData.get("bigGoal") || state.profile.bigGoal || "Your goal and vibe will appear here.");
  const previewImages = pendingInspirationPreviews.length
    ? pendingInspirationPreviews
    : state.profile.inspirationImages;

  document.getElementById("vision-name").textContent = name;
  document.getElementById("vision-goal").textContent = goal;
  document.getElementById("vision-age").textContent = age.startsWith("Age") ? age : `Age ${age}`;
  document.getElementById("vision-vibe").textContent = vibe;
  document.getElementById("vision-goal-skills").innerHTML = state.profile.goals.length
    ? state.profile.goals
        .map((skillId) => `<span class="skill-pill">${getSkill(skillId).name}</span>`)
        .join("")
    : '<span class="skill-pill">Choose 1-3 goals</span>';
  coachMessage.textContent = getCoachMessage(name, goal, vibe);
  renderInspirationGrid(visionInspirationPreview, previewImages);
  validateOnboardingRequirements();
}

function renderInspirationGrid(container, images) {
  if (!container) {
    return;
  }

  container.innerHTML = images?.length
    ? images
        .map(
          (image) => `
            <article class="inspiration-card">
              <img src="${image.preview}" alt="${image.name || "Vision board inspiration"}" />
            </article>
          `
        )
        .join("")
    : '<div class="inspiration-empty">Add inspiration images for your board.</div>';
}

function getCoachMessage(name, goal, vibe) {
  if (!state.profile.goals.length) {
    return "Pick 1 to 3 goal skills and I’ll help shape your first quest board.";
  }

  if (!goal || goal === "Your goal and vibe will appear here.") {
    return `Nice start, ${name}. Add a big goal so your board feels motivating every time you open it.`;
  }

  if (!vibe || vibe === "Your vibe") {
    return "Now choose your training vibe so the app mood matches the energy you want.";
  }

  return `This is looking strong, ${name}. Your board is shaping up around ${goal.toLowerCase()}.`;
}

function getHeroGuideMessage(focus, progress) {
  if (!state.profile.onboarded) {
    return "Pick your first goal and I’ll help you get moving.";
  }

  if (!state.workouts.length) {
    return `Welcome in, ${state.profile.name || "athlete"}. Start with your first ${focus.name} session and we’ll build momentum fast.`;
  }

  if (!progress.done) {
    return `You’re set up. Chase the first ${focus.name} milestone and I’ll keep the next step clear.`;
  }

  return `You’ve already banked ${progress.done} ${focus.name} milestone${progress.done === 1 ? "" : "s"}. Keep rolling.`;
}

function renderAdminVisibility() {
  adminOnlyElements.forEach((element) => {
    element.hidden = !state.adminMode;
  });

  if (!state.adminMode && state.activeTab === "studio") {
    setActiveTab("home");
  }
}

function renderSelects() {
  const options = starterSkills
    .map((skill) => `<option value="${skill.id}">${skill.name}</option>`)
    .join("");

  workoutSkillSelect.innerHTML = options;
  uploadSkillSelect.innerHTML = options;
  studioSkillSelect.innerHTML = options;
}

function updateFilterButtons() {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === state.selectedFilter);
  });
}

function setActiveTab(tab) {
  state.activeTab = tab;
  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tab);
  });
  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === `panel-${tab}`);
  });
}

function openDrawer(skillId) {
  renderSkillDetail(skillId);
  skillDrawer.classList.remove("hidden");
  skillDrawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  skillDrawer.classList.add("hidden");
  skillDrawer.setAttribute("aria-hidden", "true");
}

function openWorkoutModal(defaultSkillId = state.focusSkillId) {
  workoutForm.reset();
  renderSelects();
  workoutSkillSelect.value = defaultSkillId;
  workoutModal.classList.remove("hidden");
  workoutModal.setAttribute("aria-hidden", "false");
}

function closeWorkoutModal() {
  workoutModal.classList.add("hidden");
  workoutModal.setAttribute("aria-hidden", "true");
}

function openUploadModal(defaultSkillId = state.focusSkillId) {
  uploadForm.reset();
  renderSelects();
  uploadSkillSelect.value = defaultSkillId;
  uploadModal.classList.remove("hidden");
  uploadModal.setAttribute("aria-hidden", "false");
}

function closeUploadModal() {
  uploadModal.classList.add("hidden");
  uploadModal.setAttribute("aria-hidden", "true");
}

function openStudioModal(defaultSkillId = state.focusSkillId) {
  if (!state.adminMode) {
    showToast("Admin mode required.");
    return;
  }

  studioForm.reset();
  renderSelects();
  studioSkillSelect.value = defaultSkillId;
  studioModal.classList.remove("hidden");
  studioModal.setAttribute("aria-hidden", "false");
}

function closeStudioModal() {
  studioModal.classList.add("hidden");
  studioModal.setAttribute("aria-hidden", "true");
}

function openSkillPickerModal() {
  const skillsMarkup = starterSkills
    .map((skill) => {
      const progress = getSkillProgress(skill.id);
      const active = state.skills[skill.id]?.active;

      return `
        <button class="skill-summary-card" data-pick-skill="${skill.id}">
          <div class="skill-card-top">
            <div>
              <p class="mini-label">${skill.category}</p>
              <strong>${skill.name}</strong>
            </div>
            <span class="difficulty-pill">${active ? "Active" : skill.difficulty}</span>
          </div>
          <div class="progress-meter"><span style="width:${progress.percent}%"></span></div>
          <small>${progress.done}/${progress.total} milestones complete</small>
        </button>
      `;
    })
    .join("");

  skillPickerList.innerHTML = skillsMarkup;
  skillPickerModal.classList.remove("hidden");
  skillPickerModal.setAttribute("aria-hidden", "false");
}

function closeSkillPickerModal() {
  skillPickerModal.classList.add("hidden");
  skillPickerModal.setAttribute("aria-hidden", "true");
}

function openResetModal() {
  resetConfirmOne.checked = false;
  resetConfirmTwo.checked = false;
  resetConfirmText.value = "";
  syncResetConfirmState();
  resetModal.classList.remove("hidden");
  resetModal.setAttribute("aria-hidden", "false");
}

function closeResetModal() {
  resetModal.classList.add("hidden");
  resetModal.setAttribute("aria-hidden", "true");
}

function syncResetConfirmState() {
  confirmResetButton.disabled = !(
    resetConfirmOne.checked &&
    resetConfirmTwo.checked &&
    resetConfirmText.value.trim() === "RESET"
  );
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function addActivity(text, meta) {
  state.activity.unshift({ text, meta });
  state.activity = state.activity.slice(0, 8);
}

function awardXp(amount, reason) {
  state.xp += amount;
  state.level = calculateLevel(state.xp);
  addActivity(reason, `${amount} XP earned`);
}

function toggleMilestone(skillId, index) {
  const record = state.skills[skillId] || { completed: [], active: false };
  const alreadyComplete = record.completed.includes(index);
  const skill = getSkill(skillId);

  if (alreadyComplete) {
    record.completed = record.completed.filter((item) => item !== index);
    showToast("Milestone removed.");
  } else {
    record.completed = [...record.completed, index].sort((a, b) => a - b);
    awardXp(40, `Unlocked ${skill.progressions[index]} on ${skill.name}`);
    showToast("Quest progress updated.");

    if (record.completed.length === skill.progressions.length) {
      const badgeName = `${skill.name} Unlocked`;
      state.badges.unshift({
        id: `${skill.id}-mastered`,
        name: badgeName,
        description: `Completed the full ${skill.name} quest path.`,
      });
      addActivity(`Earned ${badgeName} badge`, "Quest line completed");
    }
  }

  state.skills[skillId] = record;
  renderSkillDetail(skillId);
  render();
}

function toggleActiveSkill(skillId) {
  const record = state.skills[skillId] || { completed: [], active: false };
  record.active = !record.active;
  state.skills[skillId] = record;
  showToast(record.active ? "Quest started." : "Quest paused.");
  renderSkillDetail(skillId);
  render();
}

function setFocusSkill(skillId) {
  state.focusSkillId = skillId;
  showToast(`${getSkill(skillId).name} is now your focus skill.`);
  closeDrawer();
  closeSkillPickerModal();
  render();
}

function toggleAdminMode() {
  state.adminMode = !state.adminMode;

  if (!state.adminMode) {
    closeStudioModal();
  }

  showToast(state.adminMode ? "Admin mode unlocked." : "Admin mode hidden.");
  render();
}

function handleWorkoutSubmit(event) {
  event.preventDefault();
  const formData = new FormData(workoutForm);
  const skillId = formData.get("skill");
  const workout = {
    id: generateId(),
    title: formData.get("title"),
    skillId,
    exercises: String(formData.get("exercises"))
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
    notes: String(formData.get("notes")).trim(),
    createdAt: new Date().toISOString(),
  };

  state.workouts.push(workout);
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  awardXp(25, `Logged ${workout.title}`);
  addActivity(`Logged ${workout.title}`, "Momentum preserved");
  closeWorkoutModal();
  showToast("Workout logged. Momentum saved.");
  render();
}

function handleUploadSubmit(event) {
  event.preventDefault();
  const formData = new FormData(uploadForm);
  const file = formData.get("media");

  if (!(file instanceof File) || !file.size) {
    showToast("Choose a file first.");
    return;
  }

  const upload = {
    id: generateId(),
    skillId: formData.get("skill"),
    milestone: String(formData.get("milestone")).trim(),
    notes: String(formData.get("notes")).trim(),
    createdAt: new Date().toISOString(),
    kind: file.type.startsWith("video/") ? "video" : "image",
    preview: URL.createObjectURL(file),
  };

  state.uploads.push(upload);
  awardXp(18, `Saved proof for ${getSkill(upload.skillId).name}`);
  addActivity(`Saved proof for ${getSkill(upload.skillId).name}`, "Proof logged");
  closeUploadModal();
  showToast("Proof uploaded.");
  render();
}

function handleStudioSubmit(event) {
  event.preventDefault();
  const formData = new FormData(studioForm);
  const file = formData.get("media");

  if (!(file instanceof File) || !file.size) {
    showToast("Choose a file first.");
    return;
  }

  const demo = {
    id: generateId(),
    skillId: formData.get("skill"),
    demoType: formData.get("demoType"),
    progression: String(formData.get("progression")).trim(),
    label: String(formData.get("label")).trim(),
    notes: String(formData.get("notes")).trim(),
    createdAt: new Date().toISOString(),
    kind: file.type.startsWith("video/") ? "video" : "image",
    preview: URL.createObjectURL(file),
  };

  state.creatorMedia.push(demo);
  addActivity(
    `Added official demo for ${getSkill(demo.skillId).name}`,
    "Creator library updated"
  );
  closeStudioModal();
  showToast("Official demo saved.");
  render();
}

function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

function renderDemoMedia(item) {
  if (item.kind === "video") {
    return `<video src="${item.preview}" controls muted playsinline></video>`;
  }

  return `<img src="${item.preview}" alt="${item.label}" />`;
}

function renderDemoCard(item) {
  return `
    <article class="demo-card">
      <strong>${item.label}</strong>
      <small>${item.progression || "Skill overview demo"}</small>
      ${renderDemoMedia(item)}
    </article>
  `;
}

function applyTheme(themeId) {
  document.body.dataset.theme = themeId || "sunburst";
}

function selectGoalSkill(skillId) {
  const alreadySelected = state.profile.goals.includes(skillId);

  if (alreadySelected) {
    state.profile.goals = state.profile.goals.filter((id) => id !== skillId);
  } else {
    if (state.profile.goals.length >= 3) {
      showToast("Pick up to 3 goal skills.");
      return;
    }

    state.profile.goals.push(skillId);
  }

  renderGoalSkillPicker();
  syncVisionPreview();
}

function chooseTheme(themeId) {
  state.profile.theme = themeId;
  applyTheme(themeId);
  renderThemePickers();
  saveState();
}

function readFilesAsDataUrls(fileList) {
  return Promise.all(
    Array.from(fileList).map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve({
              id: generateId(),
              name: file.name,
              preview: String(reader.result),
            });
          reader.readAsDataURL(file);
        })
    )
  );
}

async function handleOnboardingSubmit(event) {
  event.preventDefault();
  if (!validateOnboardingRequirements()) {
    showToast("Finish the required onboarding steps first.");
    return;
  }

  const formData = new FormData(onboardingForm);
  const goals = state.profile.goals.length ? state.profile.goals : ["handstand"];
  const wasOnboarded = state.profile.onboarded;
  const inspirationFiles = onboardingForm.elements.namedItem("inspiration")?.files;
  const inspirationImages =
    inspirationFiles && inspirationFiles.length
      ? await readFilesAsDataUrls(inspirationFiles)
      : state.profile.inspirationImages;

  state.profile = {
    ...state.profile,
    onboarded: true,
    editing: false,
    name: String(formData.get("name")).trim(),
    age: String(formData.get("age")).trim(),
    bigGoal: String(formData.get("bigGoal")).trim(),
    motivation: String(formData.get("motivation")).trim(),
    vibe: String(formData.get("vibe")).trim(),
    goals,
    inspirationImages,
  };

  if (!wasOnboarded) {
    state.focusSkillId = goals[0];
    Object.keys(state.skills).forEach((skillId) => {
      state.skills[skillId].active = goals.includes(skillId);
      state.skills[skillId].completed = [];
    });
    state.activity = [
      {
        text: `${state.profile.name || "Athlete"} started their training board`,
        meta: "Quest board created",
      },
    ];
    state.badges = [];
    state.workouts = [];
    state.uploads = [];
    state.xp = 0;
    state.level = 1;
    state.streak = 0;
    state.bestStreak = 0;
    state.introTour = {
      completed: false,
      active: true,
      step: 0,
    };
  } else {
    Object.keys(state.skills).forEach((skillId) => {
      state.skills[skillId].active = goals.includes(skillId);
    });

    if (!goals.includes(state.focusSkillId)) {
      state.focusSkillId = goals[0];
    }

    addActivity("Updated profile setup", "Goals and theme refreshed");
  }

  render();
  showToast(wasOnboarded ? "Setup updated." : "Vision board created.");
}

function advanceTour() {
  const steps = getTourSteps();
  if (state.introTour.step >= steps.length - 1) {
    completeTour();
    return;
  }

  state.introTour.step += 1;
  render();
}

function completeTour() {
  state.introTour.active = false;
  state.introTour.completed = true;
  state.introTour.step = 0;
  render();
}

function openSetupEditor() {
  state.profile.editing = true;
  completeTour();
  render();
}

function resetJourney() {
  window.localStorage.removeItem(STORAGE_KEY);
  state = cloneState(starterState);
  closeResetModal();
  render();
  showToast("Journey reset. Dave is ready to show you around again.");
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveTab(button.dataset.tab);
    saveState();
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.selectedFilter = button.dataset.filter;
    renderSkillGrid();
    updateFilterButtons();
    saveState();
  });
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  const navTargetElement = target.closest("[data-nav-target]");
  const tabTarget = navTargetElement?.dataset.navTarget;
  if (tabTarget) {
    setActiveTab(tabTarget);
    saveState();
  }

  const skillOpenElement = target.closest("[data-open-skill]");
  const skillId = skillOpenElement?.dataset.openSkill;
  if (skillId) {
    openDrawer(skillId);
    return;
  }

  const milestoneElement = target.closest("[data-mark-milestone]");
  const markMilestone = milestoneElement?.dataset.markMilestone;
  if (markMilestone) {
    const [selectedSkillId, index] = markMilestone.split(":");
    toggleMilestone(selectedSkillId, Number(index));
    return;
  }

  const activeToggleElement = target.closest("[data-toggle-active]");
  const toggleActive = activeToggleElement?.dataset.toggleActive;
  if (toggleActive) {
    toggleActiveSkill(toggleActive);
    return;
  }

  const focusSkillElement = target.closest("[data-focus-skill]");
  const focusSkill = focusSkillElement?.dataset.focusSkill;
  if (focusSkill) {
    setFocusSkill(focusSkill);
    return;
  }

  const uploadSkillElement = target.closest("[data-open-upload-skill]");
  const uploadSkill = uploadSkillElement?.dataset.openUploadSkill;
  if (uploadSkill) {
    openUploadModal(uploadSkill);
    return;
  }

  const studioSkillElement = target.closest("[data-open-studio-skill]");
  const studioSkill = studioSkillElement?.dataset.openStudioSkill;
  if (studioSkill) {
    openStudioModal(studioSkill);
    return;
  }

  const pickSkillElement = target.closest("[data-pick-skill]");
  const pickedSkill = pickSkillElement?.dataset.pickSkill;
  if (pickedSkill) {
    setFocusSkill(pickedSkill);
    return;
  }

  const goalSkillElement = target.closest("[data-goal-skill]");
  const goalSkill = goalSkillElement?.dataset.goalSkill;
  if (goalSkill) {
    selectGoalSkill(goalSkill);
    return;
  }

  const themeChoiceElement = target.closest("[data-theme-choice]");
  const themeChoice = themeChoiceElement?.dataset.themeChoice;
  if (themeChoice) {
    chooseTheme(themeChoice);
    return;
  }

  if (target.closest("[data-close-drawer]")) {
    closeDrawer();
    return;
  }

  if (target.closest("[data-close-workout]")) {
    closeWorkoutModal();
    return;
  }

  if (target.closest("[data-close-upload]")) {
    closeUploadModal();
    return;
  }

  if (target.closest("[data-close-studio]")) {
    closeStudioModal();
    return;
  }

  if (target.closest("[data-close-skill-picker]")) {
    closeSkillPickerModal();
    return;
  }

  if (target.closest("[data-close-reset]")) {
    closeResetModal();
  }
});

document.getElementById("open-workout").addEventListener("click", () => openWorkoutModal());
document.getElementById("quick-log-button").addEventListener("click", () => openWorkoutModal());
document.getElementById("train-log-button").addEventListener("click", () => openWorkoutModal());
document.getElementById("open-upload").addEventListener("click", () => openUploadModal());
document.getElementById("quick-video-button").addEventListener("click", () => openUploadModal());
document
  .getElementById("progress-upload-button")
  .addEventListener("click", () => openUploadModal());
document
  .getElementById("studio-upload-button")
  .addEventListener("click", () => openStudioModal());
document.getElementById("hero-continue").addEventListener("click", () => openDrawer(state.focusSkillId));
document.getElementById("hero-change-skill").addEventListener("click", () => openSkillPickerModal());
onboardingForm.addEventListener("input", syncVisionPreview);
onboardingForm.addEventListener("change", (event) => {
  const target = event.target;
  if (target instanceof HTMLInputElement && target.name === "inspiration") {
    handleInspirationSelection();
    return;
  }

  syncVisionPreview();
});

appBrand.addEventListener("click", () => {
  brandTapCount += 1;
  window.clearTimeout(brandTapTimer);

  if (brandTapCount >= 5) {
    brandTapCount = 0;
    toggleAdminMode();
    return;
  }

  brandTapTimer = window.setTimeout(() => {
    brandTapCount = 0;
  }, 1200);
});
tourNext.addEventListener("click", advanceTour);
tourSkip.addEventListener("click", completeTour);
editSetupButton.addEventListener("click", openSetupEditor);
resetJourneyButton.addEventListener("click", openResetModal);
confirmResetButton.addEventListener("click", resetJourney);
resetConfirmOne.addEventListener("change", syncResetConfirmState);
resetConfirmTwo.addEventListener("change", syncResetConfirmState);
resetConfirmText.addEventListener("input", syncResetConfirmState);

workoutForm.addEventListener("submit", handleWorkoutSubmit);
uploadForm.addEventListener("submit", handleUploadSubmit);
studioForm.addEventListener("submit", handleStudioSubmit);
onboardingForm.addEventListener("submit", handleOnboardingSubmit);
window.addEventListener("resize", renderIntroTour);

render();
