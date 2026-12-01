import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Github,
  Mail,
  Linkedin,
  ExternalLink,
  Phone,
  FileText,
  Download,
} from "lucide-react";

/**
 * Edward Wang — robotics & controls portfolio.
 * Single React component, state-based routing between three views:
 *   - home       : hero + selected work index
 *   - project    : per-project detail page
 *   - about      : bio, education, experience, skills, contact
 *
 * Data lives in `profile` and `projects` at the top of this file.
 */

const profile = {
  name: "Edward Wang",
  initials: "EW",
  role: "Robotics & AI engineer",
  location: "San Diego, CA · M.S. ECE at UC San Diego · Graduating June 2027",
  tagline:
    "I build robots that plan, check, and act.",
  heroLine:
    "M.S. student in Intelligent Systems, Robotics & Control at UC San Diego, working on humanoid planning in simulation, agentic AI for lab automation, and vision on real robot arms — with Python, PyTorch, MuJoCo, Isaac Sim, ROS and OpenCV.",
  bio: [
    "I'm an M.S. student in Electrical and Computer Engineering at UC San Diego, focused on Intelligent Systems, Robotics & Control, and I expect to graduate in June 2027. I finished my B.S. in Computer Engineering at UCSD in June 2026.",
    "My recent work is humanoid planning in simulation: a closed-loop door-opening planner for a Unitree G1 in MuJoCo, and a study of whether a planner's improver can improve itself in Isaac Sim. I care about evaluations that can fail — held-out worlds, fixed baselines, and paired statistical tests.",
    "In summer 2026 I interned at Bioyond Robotics, building an agentic experiment planner that turns open-ended research goals into robot actions checked in an NVIDIA digital twin. Before that, at c12.ai, I wrote vision code for liquid-volume estimation and calibrated cameras for AprilTag-guided pick-and-place on a physical arm.",
  ],
  email: "wanghanqing66@gmail.com",
  phone: "+1 (650) 537-7182",
  socials: [
    { label: "GitHub", href: "https://github.com/Edwardwang66", icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/edwardwang123/", icon: Linkedin },
    { label: "Email", href: "mailto:wanghanqing66@gmail.com", icon: Mail },
  ],
  education: [
    {
      year: "Sep 2026 — Jun 2027 (Expected)",
      org: "University of California, San Diego",
      note: "M.S. Electrical and Computer Engineering — Intelligent Systems, Robotics & Control",
    },
    {
      year: "Sep 2024 — Jun 2026",
      org: "University of California, San Diego",
      note: "B.S. Computer Engineering",
    },
    {
      year: "Sep 2022 — May 2024",
      org: "Diablo Valley College",
      note: "A.S. Computer Science",
    },
  ],
  experience: [
    {
      year: "Jul 2026 — Aug 2026",
      role: "Agentic AI Engineer Intern, AI for Science",
      org: "Bioyond Robotics · Shanghai",
      href: "https://www.bioyond.com/en/",
      points: [
        "Built a conversational experiment planner with DeepSeek Flash in a Python/FastAPI and React prototype. The planner asked follow-up questions to turn open-ended goals into experimental steps users could review.",
        "Built a workflow that used a lab knowledge base to fill gaps in written procedures and, after user approval, translated the steps into an executable sequence of robot actions in JSON/YAML.",
        "Ran the generated actions in an NVIDIA digital twin to verify that simulated lab equipment executed the steps in the intended order.",
      ],
    },
    {
      year: "Oct 2024 — May 2026",
      role: "Undergraduate Researcher",
      org: "Liangfang Zhang's Lab, UC San Diego",
      href: "https://zhanggroup.ucsd.edu/",
      points: [
        "Maintained cell cultures for drug-delivery experiments, and developed a research interest in whether machine learning could help identify carrier coatings that speed drug transport in the body.",
      ],
    },
    {
      year: "Jun 2024 — Aug 2024",
      role: "Engineering Intern",
      org: "c12.ai · Shanghai",
      href: "https://www.c12.ai/en",
      points: [
        "Wrote Python/OpenCV code to estimate liquid volume in milliliters from the liquid surface position and two visible graduation marks on a test tube.",
        "Tested readings on site with live images of partly obscured tubes and worn markings; separately tested a depth-based method that selected a tube mask by estimated length.",
        "Calibrated wrist-mounted and overhead cameras to the robot arm and tested AprilTag-guided bottle pickup and placement on the physical robot, with vision and ROS control on a single workstation.",
      ],
    },
  ],
  research: [
    {
      title: "Medical Image Segmentation Is Now Just Another Coding Task",
      role: "Co-author",
      venue: "CVPR 2027 submission",
      href: "https://arxiv.org/abs/2611.31673",
    },
    {
      title: "PAVER: Turning Multi-LLM Agreement into Higher-Yield Biomedical Review Queues",
      role: "Co-author",
      venue: "ACL Rolling Review, October 2026 submission",
    },
  ],
  leadership: [
    {
      role: "President",
      org: "Chinese Engineering Society, UC San Diego",
      note: "Led five departments with 70 active members and coordinated technical workshops and research talks with faculty and industry partners.",
    },
  ],
  skills: {
    "Software Engineering": ["Python", "C / C++", "FastAPI", "NumPy", "Linux", "Git"],
    "Machine Learning": [
      "PyTorch",
      "TorchScript inference",
      "Offline model evaluation",
      "Paired statistical tests",
    ],
    "Generative AI": [
      "DeepSeek Flash integration",
      "Knowledge-base lookup",
      "JSON / YAML workflow generation",
    ],
    "Robotics & Vision": [
      "ROS",
      "MuJoCo",
      "Isaac Sim",
      "OpenCV",
      "Depth sensing",
      "Camera calibration",
      "AprilTag localization",
    ],
    Hardware: ["SystemVerilog", "FPGA", "Digital design"],
  },
  coursework: {
    "Robotics & AI":
      "ECE 276A Sensing and Estimation in Robotics · ECE 276B Planning and Learning in Robotics · ECE 276C and ECE 285 graduate projects (Fall 2026) · ECE 148 Introduction to Autonomous Vehicles · ECE 176 Deep Learning and Applications",
    "Computer Vision": "CSE 152A/B Introduction to Computer Vision",
    "Systems & Hardware":
      "ECE 111 Advanced Digital Design · CSE 141 Computer Architecture · CSE 141L Computer Architecture Project · CSE 140 Digital Systems Design",
    "Software Engineering": "CSE 110 Software Engineering · CSE 100 Advanced Data Structures",
  },
  languages: [
    { name: "Chinese", level: "Native / bilingual" },
    { name: "English", level: "Native / bilingual" },
  ],
};

const projects = [
  {
    id: "g1-door-push",
    no: "01",
    year: "2026",
    title: "Closed-Loop Door Opening for a Unitree G1 Humanoid",
    role: "Course project · Planning, learning & evaluation",
    tags: ["Humanoid", "MuJoCo", "Planning"],
    summary:
      "A simulated Unitree G1 walks to a cabinet, pushes the door open and lets go. Changing the actions — rather than checking each one in a simulator preview — raised held-out success from 49% to 94%.",
    cover: "from-neutral-900 via-neutral-700 to-neutral-400",
    context: "UC San Diego · ECE 276C · Fall 2026 · Simulation",
    overview:
      "A planner can check each action before running it, or the actions themselves can be changed so they fail less often. I built both around a frozen AMO locomotion controller in MuJoCo and compared them on 300 environments neither method had seen.",
    challenge:
      "The baseline — A* to a stance, inverse kinematics for the hand, PD control and a scripted push — completed 148 of 300 tasks and collided on 144. A forward-dynamics preview removes collisions when its model is exact, but an unmodeled 5 N push on the pelvis erases that advantage.",
    approach:
      "A closed-loop planner uses the simulated robot pose, door angle and contact feedback after every action to choose the next move. I bypassed a fixed-height command in the default runtime by calling AMO inference directly at 50 Hz — a 0.65 m crouch command produced a measured pelvis height of 0.654 m. A learned model selects the door-push parameters from candidate settings; adding wrist pitch as a fourth parameter raised successes from 96 to 115 across the same 150 held-out tasks. Two diagnosed rules steer the walk to the door normal and shift the stance away from side obstacles.",
    outcome:
      "On the same 300 held-out environments, the final system completed 281 tasks (vs. 148) with 15 collisions (vs. 144), and 211 vs. 74 under an unknown 5 N push. Hypotheses, seeds and code were frozen beforehand; all four primary comparisons hold after Holm correction (p < .001).",
    stack: ["Python", "MuJoCo", "TorchScript", "Unitree G1", "AMO controller", "A* / IK"],
    links: [{ label: "Project page", href: "https://edwardwang66.github.io/g1-door-push/" }],
    gallery: [],
    media: {
      type: "figures",
      coverVideo: "/projects/g1-door-push/teaser.mp4",
      files: [
        {
          src: "/projects/g1-door-push/system.png",
          caption: "The planner loop, the three changes to the actions, and where a check attaches.",
        },
      ],
    },
  },
  {
    id: "planner-rsi-g1",
    no: "02",
    year: "2026",
    title: "Recursive Self-Improvement for Humanoid Navigation Planning",
    role: "Course project · Self-improving planners & evaluation",
    tags: ["Humanoid", "Isaac Sim", "Self-improvement"],
    summary:
      "Can an improver that revises its own procedure build better planners for a simulated Unitree G1? Three designs, a strict test fixed in advance, and a measured negative result.",
    cover: "from-slate-800 via-slate-600 to-slate-400",
    context: "UC San Diego · ECE 285 · Fall 2026 · Isaac Sim",
    overview:
      "I built three designs in which an improver revises its own procedure for modifying a humanoid robot's planner, in procedurally generated worlds with a Unitree G1 and a frozen locomotion policy in Isaac Sim.",
    challenge:
      "A system that gets better over time may be improving itself recursively — or only accumulating data, searching more, or being engineered. The test, fixed before any experiment, required the revised improver's planner to beat the original improver and a hand-written baseline on new worlds, at equal memory and compute budgets.",
    approach:
      "I compared three self-revising methods — ordering planner configurations, learning feedback rules from logged choices, and choosing which motion options to calibrate — with the original planner improver. To make the comparison affordable, I built an offline evaluator from 2,428 simulated executions; on 80 validation outcomes it matched the simulator's ranking of four planners and achieved a Brier score of 0.154 versus 0.250 for the nominal model.",
    outcome:
      "None of the three methods met the preset test against both the original improver and the hand-written baseline. Two adaptations held up on fresh worlds — two hand-written feedback rules raised success from 13 to 16 of 20 — and the report measures why a recursive gain stays below what this setup can detect.",
    stack: ["Python", "Isaac Sim", "Isaac Lab", "Unitree G1", "Statistical testing"],
    links: [{ label: "Project page", href: "https://edwardwang66.github.io/planner-rsi-g1/" }],
    gallery: [],
    media: {
      type: "figures",
      coverImage: "/projects/planner-rsi-g1/arena.png",
      files: [
        {
          src: "/projects/planner-rsi-g1/method_loop.png",
          caption: "The loop under test: what a generation builds, how it produces its successor, and the fixed controls and gate.",
        },
      ],
    },
  },
  {
    id: "off-road-vehicle",
    no: "03",
    year: "2025",
    title: "1/5 Scale Autonomous Off-Road Vehicle",
    role: "Autonomy stack · Sensing, planning & control",
    tags: ["Autonomous vehicles", "ROS", "Perception"],
    summary:
      "Full autonomy stack for a 1/5 scale off-road vehicle — onboard compute, camera perception, GNSS, and actuation — built and tested end-to-end at UCSD.",
    cover: "from-neutral-900 via-neutral-700 to-neutral-400",
    context: "UC San Diego · ECE 191 Capstone",
    overview:
      "A team build of a 1/5 scale autonomous off-road vehicle. I worked across sensing, planning, and control to bring up the autonomy stack on real hardware and test it on outdoor courses.",
    challenge:
      "Stitch camera perception, GNSS, and vehicle actuation into a reliable real-time loop on an off-road platform where surfaces, lighting, and connectivity all vary. Many of the failure modes only appear once the vehicle is moving.",
    approach:
      "Built on DonkeyCar and ROS-based workflows for path recording, path following, and live actuation. Isolated integration problems by separating sensing, planning, and control rigs, then re-integrating with consistent message contracts. Iterated quickly between bench tests and field runs to harden the system.",
    outcome:
      "Reliable path-following behavior on recorded routes. Documented bring-up procedure and debugging playbook now used by the next team rotation.",
    stack: ["ROS", "DonkeyCar", "Python", "OpenCV", "GNSS", "Linux"],
    links: [],
    gallery: [
      "from-stone-200 to-stone-50",
      "from-neutral-300 to-neutral-100",
      "from-zinc-200 to-zinc-50",
    ],
    media: {
      type: "images",
      coverImage: "/ece191/1.png",
      files: [
        "/ece191/2.png",
        "/ece191/3.png",
        "/ece191/4.png",
      ],
    },
  },
  {
    id: "lab-robotic-arm",
    no: "04",
    year: "2024",
    title: "Vision-Guided Robotic Arm for Automated Lab Operations",
    role: "Engineering Intern · Vision & robot-arm integration",
    tags: ["Robotic arm", "Computer vision", "ROS"],
    summary:
      "Python/OpenCV liquid-volume estimation from test-tube graduation marks, and camera-to-arm calibration for AprilTag-guided pick-and-place on a physical robot at c12.ai.",
    cover: "from-stone-700 via-stone-500 to-stone-300",
    context: "c12.ai · Shanghai · Summer 2024",
    overview:
      "Summer internship on vision for a lab-automation robot arm: reading liquid volumes from test tubes, and getting the arm to pick up and place bottles at specified locations.",
    challenge:
      "Real tubes are partly obscured and their markings are worn, so a reading that works on clean images can fail on site. Pick-and-place needs a wrist-mounted and an overhead camera that both agree with the arm's frame.",
    approach:
      "Wrote Python/OpenCV code that estimates volume in milliliters from the liquid surface position and two visible graduation marks, and separately tested a depth-based method that selects a tube mask by estimated length. Calibrated the wrist-mounted and overhead cameras to the arm and tested AprilTag-guided bottle pickup and placement; vision and ROS control ran on a single workstation.",
    outcome:
      "Tested volume readings on site with live images of partly obscured tubes and worn markings, and ran AprilTag-guided pickup and placement at specified locations on the physical robot.",
    stack: ["Python", "OpenCV", "ROS", "AprilTag", "Camera calibration", "Depth sensing"],
    links: [{ label: "c12.ai", href: "https://www.c12.ai/en" }],
    gallery: [],
    media: {
      type: "mixed",
      coverImage: "/c12.ai/1.JPG",
      items: [
        { type: "video", src: "/c12.ai/IMG_1671.mp4", label: "Lab operations demo" },
        { type: "video", src: "/c12.ai/IMG_1672.mp4", label: "Robotic arm in action" },
      ],
    },
  },
  {
    id: "state-estimation",
    no: "05",
    year: "2025",
    title: "Sensing and State Estimation in Robotics",
    role: "Course project · Estimation algorithms",
    tags: ["State estimation", "Sensor fusion", "Kalman filtering"],
    summary:
      "Implementations of pose estimation, sensor fusion, and Kalman-style filters on noisy IMU and observation data — the math behind robots that know where they are.",
    cover: "from-zinc-800 via-zinc-600 to-zinc-400",
    context: "UC San Diego · ECE 276A",
    overview:
      "Coursework that pushed me into the probabilistic core of robotics: how a system maintains a belief about its own state when every sensor lies a little.",
    challenge:
      "Estimate the pose of a moving system from noisy IMU and observation data, accounting for drift, bias, and uncertainty over long runs.",
    approach:
      "Worked with robot motion and observation models to implement filtering pipelines — prediction from motion model, correction from observations — and tuned for stability under realistic noise profiles. Compared filter behavior across synthetic and recorded data.",
    outcome:
      "Working implementations of the core estimation routines plus an intuition for when a filter is failing because of modeling, tuning, or data — useful in every hardware project I've touched since.",
    stack: ["Python", "NumPy", "Probabilistic modeling", "IMU data", "MATLAB"],
    links: [],
    gallery: [
      "from-slate-300 to-slate-100",
      "from-neutral-300 to-neutral-100",
      "from-zinc-300 to-zinc-100",
    ],
    media: {
      type: "pdfs",
      coverImage: "/ece276a/1.png",
      files: [
        { name: "PR1 - Pose Estimation", src: "/ece276a/ece276_pr1.pdf" },
        { name: "PR2 - Sensor Fusion", src: "/ece276a/pr2.pdf" },
        { name: "PR3 - State Estimation Report", src: "/ece276a/pr3_report.pdf" },
      ],
    },
  },
  {
    id: "planning-control",
    no: "06",
    year: "2025",
    title: "Planning and Learning in Robotics",
    role: "Course project · MDPs, planning & reinforcement learning",
    tags: ["Motion planning", "Reinforcement learning", "MDP"],
    summary:
      "Discrete and continuous planning across two projects — MDP-based policy learning in grid-world environments and reinforcement learning across diverse physics simulations.",
    cover: "from-indigo-900 via-violet-700 to-indigo-400",
    context: "UC San Diego · ECE 276B",
    overview:
      "Two-project course spanning the core algorithms behind robot planning. PR1 covered discrete MDPs and value iteration in the MiniGrid DoorKey environment; PR2 applied policy-gradient reinforcement learning to a set of continuous, physics-based simulation environments.",
    challenge:
      "Bridge the gap between clean algorithmic definitions — Bellman equations, policy gradients — and environments that are stochastic, partially observable, or physically complex enough to expose implementation subtleties.",
    approach:
      "PR1: Implemented value iteration and policy extraction over the full MDP, then tested across DoorKey maps of increasing size (5×5 through 10×10) and varying key-door configurations including shortcut and direct-route variants. PR2: Applied a policy-gradient method to seven benchmark environments ranging from 2D games (Flappy Bird, Maze, Monza) to 3D manipulation tasks (Single Cube, Tower, Window, Room), tuning hyper-parameters per environment.",
    outcome:
      "Solid intuition for when discrete planning is tractable and when it isn't, and direct experience debugging RL policies across environments with very different reward structures and dynamics.",
    stack: ["Python", "NumPy", "MiniGrid", "Reinforcement learning", "Policy gradient", "MDP"],
    links: [],
    gallery: [],
    media: {
      type: "pr-reports",
      coverImage: "/ece276b/pr1/gif/partA/doorkey.gif",
      reports: [
        {
          name: "PR1 — Discrete Planning & MDPs",
          pdf: { name: "PR1 Report", src: "/ece276b/pr1/report.pdf" },
          sections: [
            {
              label: "Part A — DoorKey Environments",
              gifs: [
                {
                  src: "/ece276b/pr1/gif/partA-all.gif",
                  label: "All 9 DoorKey environments — plays each run end to end, then the next",
                },
              ],
            },
            {
              label: "Part B — 10×10 DoorKey (Random Maps)",
              gifs: [
                {
                  src: "/ece276b/pr1/gif/partB-all.gif",
                  label: "All 36 random 10×10 maps — plays each run end to end, then the next",
                },
              ],
            },
          ],
        },
        {
          name: "PR2 — Reinforcement Learning Across Environments",
          pdf: { name: "PR2 Report", src: "/ece276b/pr2/ECE276B_PR2_report.pdf" },
          sections: [
            {
              label: "All Environments",
              gifs: [
                { src: "/ece276b/pr2/gifs/E1_Flappy_Bird.gif", label: "E1 Flappy Bird" },
                { src: "/ece276b/pr2/gifs/E2_Maze.gif", label: "E2 Maze" },
                { src: "/ece276b/pr2/gifs/E3_Monza.gif", label: "E3 Monza" },
                { src: "/ece276b/pr2/gifs/E4_Single_Cube.gif", label: "E4 Single Cube" },
                { src: "/ece276b/pr2/gifs/E5_Tower.gif", label: "E5 Tower" },
                { src: "/ece276b/pr2/gifs/E6_Window.gif", label: "E6 Window" },
                { src: "/ece276b/pr2/gifs/E7_Room.gif", label: "E7 Room" },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "embedded-digital",
    no: "07",
    year: "2024 — 2025",
    title: "Embedded & Digital Control Systems",
    role: "Course projects · Hardware design",
    tags: ["SystemVerilog", "FPGA", "Embedded"],
    summary:
      "Hardware-oriented systems in SystemVerilog — FSMs, datapaths, memory modules, and verification — the low-level layer underneath every robot I work on.",
    cover: "from-neutral-700 via-neutral-500 to-neutral-300",
    context: "UC San Diego · ECE / CSE Coursework",
    overview:
      "A series of projects across ECE 111, CSE 140, and CSE 141L covering digital design, computer architecture, and verification — building the low-level intuition I lean on when robotics work touches actuator control logic or real-time behavior.",
    challenge:
      "Move from clean spec to working hardware: handle timing, state, and edge cases in a way that survives waveform-level inspection.",
    approach:
      "Designed and tested systems with finite state machines, datapaths, and memory modules in SystemVerilog. Built debugging workflows around waveform inspection, timing analysis, and iterative verification using simulation testbenches.",
    outcome:
      "Low-level systems experience that transfers directly to embedded robotics work — knowing where a bug is most likely to live when the simulation says one thing and the board says another.",
    stack: ["SystemVerilog", "FPGA", "Testbenches", "Waveform analysis"],
    links: [],
    gallery: [
      "from-slate-300 to-slate-100",
      "from-stone-300 to-stone-100",
      "from-neutral-300 to-neutral-100",
    ],
  },
];

/* --------------------------------- helpers -------------------------------- */

function classNames(...c) {
  return c.filter(Boolean).join(" ");
}

/* ----------------------------------- UI ----------------------------------- */

function Nav({ view, go }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 border-b border-neutral-200">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
        <button
          onClick={() => go({ page: "home" })}
          className="flex items-center gap-3 text-sm tracking-tight"
        >
          <span className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center text-xs font-medium">
            {profile.initials}
          </span>
          <span className="font-medium">{profile.name}</span>
        </button>
        <nav className="flex items-center gap-1 text-sm">
          <NavLink
            label="Work"
            active={view.page === "home" || view.page === "project"}
            onClick={() => go({ page: "home" })}
          />
          <NavLink
            label="About"
            active={view.page === "about"}
            onClick={() => go({ page: "about" })}
          />
          <a
            href={`mailto:${profile.email}`}
            className="ml-2 hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-neutral-900 text-white text-xs hover:bg-neutral-700 transition"
          >
            Get in touch <ArrowUpRight className="w-3 h-3" />
          </a>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={classNames(
        "px-3 py-1.5 rounded-full transition",
        active ? "text-neutral-900" : "text-neutral-500 hover:text-neutral-900"
      )}
    >
      {label}
    </button>
  );
}

/* ----------------------------------- Home ---------------------------------- */

function Home({ go }) {
  return (
    <main className="max-w-5xl mx-auto px-6 sm:px-10">
      {/* Hero */}
      <section className="pt-24 sm:pt-32 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 min-[520px]:grid-cols-[minmax(0,1fr)_10rem] sm:grid-cols-3 gap-8 sm:gap-12 items-start">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2 text-xs text-neutral-500 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {profile.location}
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.05] tracking-tight text-neutral-900 max-w-3xl">
              {profile.tagline}
            </h1>
            <p className="mt-8 text-neutral-500 max-w-xl text-base sm:text-lg leading-relaxed">
              {profile.heroLine}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  const el = document.getElementById("work");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 text-white text-sm hover:bg-neutral-700 transition"
              >
                Selected work
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => go({ page: "about" })}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 text-neutral-900 text-sm hover:border-neutral-900 transition"
              >
                About me
              </button>
            </div>
            <div className="mt-8 flex gap-4">
              {profile.socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 transition"
                  >
                    <Icon className="w-5 h-5" />
                    {s.label}
                  </a>
                );
              })}
            </div>
          </div>
          <div className="sm:col-span-1 flex items-start justify-center min-[520px]:justify-end pt-2 sm:pt-8">
            <img
              src="/IMG_9036.JPG"
              alt="Edward Wang"
              className="w-40 h-40 sm:w-64 sm:h-64 object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Work index */}
      <section id="work" className="border-t border-neutral-200 pt-12 pb-24">
        <div className="flex items-baseline justify-between mb-10">
          <h2 className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Selected work
          </h2>
          <span className="text-xs text-neutral-400">
            {projects.length} projects · Robotics, ML, perception
          </span>
        </div>
        <ul className="divide-y divide-neutral-200">
          {projects.map((p) => (
            <li key={p.id}>
              <button
                onClick={() => go({ page: "project", id: p.id })}
                className="group w-full text-left py-6 grid grid-cols-12 gap-4 items-center hover:bg-neutral-50/60 transition rounded-md px-2 -mx-2"
              >
                <span className="col-span-1 text-xs text-neutral-400 tabular-nums">
                  {p.no}
                </span>
                <div className="col-span-7 sm:col-span-6">
                  <div className="font-serif text-lg sm:text-xl text-neutral-900 leading-snug">
                    {p.title}
                  </div>
                  <div className="mt-1 text-sm text-neutral-500">{p.role}</div>
                </div>
                <div className="col-span-3 hidden sm:flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="text-xs text-neutral-500 border border-neutral-200 rounded-full px-2 py-0.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="col-span-3 sm:col-span-1 text-right text-xs text-neutral-400 tabular-nums">
                  {p.year}
                </span>
                <span className="col-span-1 flex justify-end">
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Research */}
      <section className="border-t border-neutral-200 pt-12 pb-20">
        <h2 className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-8">
          Research
        </h2>
        <ResearchList />
      </section>

      {/* Footer CTA */}
      <section className="border-t border-neutral-200 py-20">
        <div className="max-w-2xl">
          <h3 className="font-serif text-2xl sm:text-3xl text-neutral-900 leading-tight">
            Working on robotics or machine learning? I graduate in June 2027 and
            I'm happy to talk about roles and research.
          </h3>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-flex items-center gap-2 text-sm text-neutral-900 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900 transition"
          >
            {profile.email}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </main>
  );
}

/* --------------------------------- Project --------------------------------- */

function ProjectDetail({ id, go }) {
  const project = projects.find((p) => p.id === id) ?? projects[0];
  const idx = projects.findIndex((p) => p.id === project.id);
  const next = projects[(idx + 1) % projects.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  return (
    <main className="max-w-5xl mx-auto px-6 sm:px-10 pb-24">
      <button
        onClick={() => go({ page: "home" })}
        className="mt-10 inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 transition"
      >
        <ArrowLeft className="w-4 h-4" /> All work
      </button>

      {/* Header */}
      <header className="pt-12 pb-10 border-b border-neutral-200">
        <div className="flex items-center gap-3 text-xs text-neutral-500 uppercase tracking-[0.2em]">
          <span>{project.no}</span>
          <span>·</span>
          <span>{project.year}</span>
          <span>·</span>
          <span>{project.context}</span>
        </div>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl leading-[1.05] tracking-tight text-neutral-900 max-w-3xl">
          {project.title}
        </h1>
        <p className="mt-5 text-neutral-500 max-w-2xl text-base sm:text-lg">
          {project.summary}
        </p>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
          <Meta label="Role" value={project.role} />
          <Meta label="Year" value={project.year} />
          <Meta label="Stack" value={project.stack.slice(0, 3).join(", ")} />
          <div>
            <div className="text-xs text-neutral-400 uppercase tracking-wider mb-1">
              Links
            </div>
            <div className="flex flex-col gap-1">
              {project.links.length === 0 && (
                <span className="text-neutral-400 text-xs">
                  Available on request
                </span>
              )}
              {project.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="inline-flex items-center gap-1 text-neutral-900 hover:underline"
                >
                  {l.label} <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Cover */}
      {project.media?.coverVideo ? (
        <video
          src={project.media.coverVideo}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          className="mt-12 aspect-[16/9] w-full rounded-lg object-contain bg-black"
        />
      ) : project.media?.coverImage ? (
        <img
          src={project.media.coverImage}
          alt="Project cover"
          className={project.media.type === "pr-reports" ? "mt-12 w-64 h-64 rounded-lg object-contain mx-auto" : "mt-12 aspect-[16/9] w-full rounded-lg object-contain"}
        />
      ) : project.media && project.media.type === "images" && project.media.files[0] ? (
        <img
          src={project.media.files[0]}
          alt="Project cover"
          className="mt-12 aspect-[16/9] w-full rounded-lg object-contain"
        />
      ) : project.media && project.media.type === "mixed" ? (
        (() => {
          const firstImage = project.media.items?.find(item => item.type === "image");
          return firstImage ? (
            <img
              src={firstImage.src}
              alt="Project cover"
              className="mt-12 aspect-[16/9] w-full rounded-lg object-contain"
            />
          ) : (
            <div
              className={classNames(
                "mt-12 aspect-[16/9] w-full rounded-lg bg-gradient-to-br",
                project.cover
              )}
            />
          );
        })()
      ) : (
        <div
          className={classNames(
            "mt-12 aspect-[16/9] w-full rounded-lg bg-gradient-to-br",
            project.cover
          )}
        />
      )}

      {/* Body */}
      <article className="mt-16 grid grid-cols-1 sm:grid-cols-12 gap-8">
        <div className="sm:col-span-3">
          <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Overview
          </div>
        </div>
        <p className="sm:col-span-9 text-neutral-700 leading-relaxed text-base sm:text-lg">
          {project.overview}
        </p>
      </article>

      <article className="mt-16 grid grid-cols-1 sm:grid-cols-12 gap-8">
        <div className="sm:col-span-3">
          <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Challenge
          </div>
        </div>
        <p className="sm:col-span-9 text-neutral-700 leading-relaxed">
          {project.challenge}
        </p>
      </article>

      <article className="mt-16 grid grid-cols-1 sm:grid-cols-12 gap-8">
        <div className="sm:col-span-3">
          <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Approach
          </div>
        </div>
        <p className="sm:col-span-9 text-neutral-700 leading-relaxed">
          {project.approach}
        </p>
      </article>

      {/* Gallery */}
      {!project.media && (
        <section className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {project.gallery.map((g, i) => (
            <div
              key={i}
              className={classNames(
                "aspect-[4/5] rounded-md bg-gradient-to-br",
                g
              )}
            />
          ))}
        </section>
      )}

      {/* Media Section */}
      {project.media && (
        <section className="mt-16">
          <div className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-8">
            {project.media.type === "pdfs"
              ? "Research Reports"
              : project.media.type === "figures"
              ? "Figures"
              : "Project Documentation"}
          </div>

          {project.media.type === "figures" && (
            <div className="space-y-10">
              {project.media.files.map((f, i) => (
                <figure key={i}>
                  <img
                    src={f.src}
                    alt={f.caption}
                    className="w-full max-h-[640px] object-contain rounded-md border border-neutral-200 bg-white"
                  />
                  <figcaption className="mt-3 text-sm text-neutral-500">
                    {f.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {project.media.type === "images" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.media.files.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Project visual ${i + 1}`}
                  className="w-full rounded-md object-cover aspect-[4/5]"
                />
              ))}
            </div>
          )}

          {project.media.type === "mixed" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.media.items.map((item, i) => (
                  <div key={i} className="rounded-md overflow-hidden bg-neutral-100">
                    {item.type === "video" && (
                      <video
                        controls
                        muted
                        autoPlay
                        loop
                        playsInline
                        preload="metadata"
                        className="w-full aspect-video object-contain bg-black"
                      >
                        <source src={item.src} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    )}
                    {item.type === "image" && (
                      <img
                        src={item.src}
                        alt={item.label}
                        className="w-full h-full object-cover aspect-video"
                      />
                    )}
                    {item.label && (
                      <div className="p-3 text-xs text-neutral-600 bg-neutral-50">
                        {item.label}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {project.media.pdfs && (
                <div className="mt-8 space-y-6">
                  <div className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-4">Research Reports</div>
                  {project.media.pdfs.map((file, i) => (
                    <PdfViewer key={i} name={file.name} src={file.src} />
                  ))}
                </div>
              )}
            </>
          )}

          {project.media.type === "pdfs" && (
            <div className="space-y-6">
              {project.media.files.map((file, i) => (
                <PdfViewer key={i} name={file.name} src={file.src} />
              ))}
            </div>
          )}

          {project.media.type === "pr-reports" && (
            <div className="space-y-16">
              {project.media.reports.map((report, ri) => (
                <div key={ri}>
                  <h3 className="font-serif text-xl text-neutral-900 mb-8">{report.name}</h3>

                  {/* GIF sections */}
                  {report.sections.map((section, si) => (
                    <div key={si} className="mb-10">
                      <div className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-4">
                        {section.label}
                      </div>
                      {section.gifs.length === 1 ? (
                        <figure className="max-w-sm mx-auto">
                          <div className="rounded-md overflow-hidden bg-neutral-100 border border-neutral-200">
                            <img
                              src={section.gifs[0].src}
                              alt={section.gifs[0].label}
                              className="w-full object-contain [image-rendering:pixelated]"
                            />
                          </div>
                          <figcaption className="mt-2 text-center text-xs text-neutral-500">
                            {section.gifs[0].label}
                          </figcaption>
                        </figure>
                      ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {section.gifs.map((gif, gi) => (
                          <div key={gi} className="rounded-md overflow-hidden bg-neutral-100 border border-neutral-200">
                            <img
                              src={gif.src}
                              alt={gif.label}
                              className="w-full object-contain"
                            />
                            <div className="px-3 py-2 text-xs text-neutral-500 bg-neutral-50">
                              {gif.label}
                            </div>
                          </div>
                        ))}
                      </div>
                      )}
                    </div>
                  ))}

                  {/* Report PDF */}
                  <PdfViewer name={report.pdf.name} src={report.pdf.src} />
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <article className="mt-16 grid grid-cols-1 sm:grid-cols-12 gap-8">
        <div className="sm:col-span-3">
          <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Outcome
          </div>
        </div>
        <p className="sm:col-span-9 text-neutral-700 leading-relaxed">
          {project.outcome}
        </p>
      </article>

      {/* Stack */}
      <section className="mt-16 border-t border-neutral-200 pt-10">
        <div className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-4">
          Stack
        </div>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="text-sm text-neutral-700 border border-neutral-200 rounded-full px-3 py-1"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Next */}
      <section className="mt-20 border-t border-neutral-200 pt-10">
        <button
          onClick={() => go({ page: "project", id: next.id })}
          className="group w-full flex items-center justify-between text-left"
        >
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Next project
            </div>
            <div className="mt-2 font-serif text-2xl sm:text-3xl text-neutral-900 group-hover:text-neutral-600 transition">
              {next.title}
            </div>
          </div>
          <ArrowRight className="w-6 h-6 text-neutral-400 group-hover:text-neutral-900 group-hover:translate-x-1 transition" />
        </button>
      </section>
    </main>
  );
}

function ResearchList() {
  return (
    <ul className="divide-y divide-neutral-200">
      {profile.research.map((r) => (
        <li key={r.title} className="py-5 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
          <div className="sm:col-span-8">
            {r.href ? (
              <a
                href={r.href}
                target="_blank"
                rel="noreferrer"
                className="group font-serif text-lg text-neutral-900 leading-snug hover:text-neutral-600 transition"
              >
                {r.title}
                <ArrowUpRight className="inline w-4 h-4 ml-1 -mt-0.5 text-neutral-400 group-hover:text-neutral-900 transition" />
              </a>
            ) : (
              <span className="font-serif text-lg text-neutral-900 leading-snug">{r.title}</span>
            )}
            <div className="mt-1 text-sm text-neutral-500">{r.role}</div>
          </div>
          <div className="sm:col-span-4 sm:text-right text-sm text-neutral-500">{r.venue}</div>
        </li>
      ))}
    </ul>
  );
}

function Meta({ label, value }) {
  return (
    <div>
      <div className="text-xs text-neutral-400 uppercase tracking-wider mb-1">
        {label}
      </div>
      <div className="text-neutral-900">{value}</div>
    </div>
  );
}

/**
 * PDF as a clean document card. Inline <embed>/<object> PDFs render as a blank
 * box on any browser/device without a built-in PDF plugin (common on mobile and
 * locked-down desktops) and force-download large files on page load. This card
 * always renders, loads instantly, and gives clear Open / Download actions.
 */
function PdfViewer({ name, src }) {
  return (
    <div className="border border-neutral-200 rounded-lg bg-neutral-50 p-5 flex items-center gap-4">
      <div className="shrink-0 w-12 h-12 rounded-md bg-neutral-900 text-white flex items-center justify-center">
        <FileText className="w-6 h-6" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium text-neutral-900 truncate">{name}</div>
        <div className="text-xs text-neutral-500 mt-0.5">PDF document</div>
      </div>
      <div className="shrink-0 flex items-center gap-2">
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-900 text-white text-xs hover:bg-neutral-700 transition whitespace-nowrap"
        >
          Open <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        <a
          href={src}
          download
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-300 text-neutral-900 text-xs hover:border-neutral-900 transition whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Download</span>
        </a>
      </div>
    </div>
  );
}

/* ----------------------------------- About --------------------------------- */

function About() {
  return (
    <main className="max-w-5xl mx-auto px-6 sm:px-10 pb-24">
      <section className="pt-24 sm:pt-32 pb-12 border-b border-neutral-200">
        <div className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-6">
          About
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-start">
          <div className="sm:col-span-5 flex justify-center sm:justify-start">
            <div className="relative w-full max-w-xs">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/30 to-emerald-100/30 rounded-3xl blur-3xl opacity-50 -z-10"></div>
              <div className="relative bg-white rounded-3xl overflow-hidden border border-neutral-200/60 shadow-2xl hover:shadow-3xl transition-shadow duration-300 p-1">
                <img
                  src="/IMG_9036.JPG"
                  alt="Edward Wang"
                  className="w-full aspect-square object-cover rounded-3xl"
                />
              </div>
            </div>
          </div>
          <div className="sm:col-span-7">
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.05] tracking-tight text-neutral-900 max-w-3xl">
              I'm {profile.name}. I work on robots — from perception to control.
            </h1>
            <div className="mt-8 space-y-5 text-base sm:text-lg text-neutral-700 leading-relaxed">
              {profile.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 border-b border-neutral-200">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8">
          <div className="sm:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Education
            </div>
          </div>
          <ul className="sm:col-span-9 space-y-8">
            {profile.education.map((e) => (
              <li key={e.org + e.year} className="grid grid-cols-12 gap-4">
                <div className="col-span-12 sm:col-span-4 text-sm text-neutral-500 tabular-nums">
                  {e.year}
                </div>
                <div className="col-span-12 sm:col-span-8">
                  <div className="font-serif text-lg text-neutral-900">
                    {e.org}
                  </div>
                  <p className="mt-1 text-neutral-600">{e.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Experience */}
      <section className="py-16 border-b border-neutral-200">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8">
          <div className="sm:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Experience
            </div>
          </div>
          <ul className="sm:col-span-9 space-y-8">
            {profile.experience.map((e) => (
              <li key={e.role + e.org} className="grid grid-cols-12 gap-4">
                <div className="col-span-12 sm:col-span-4 text-sm text-neutral-500 tabular-nums">
                  {e.year}
                </div>
                <div className="col-span-12 sm:col-span-8">
                  <div className="font-serif text-xl text-neutral-900">
                    {e.role}
                  </div>
                  <div className="mt-0.5 text-neutral-500">
                    {e.href ? (
                      <a
                        href={e.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-neutral-900 transition"
                      >
                        {e.org} <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      e.org
                    )}
                  </div>
                  <ul className="mt-3 space-y-2 text-neutral-600 leading-relaxed list-disc pl-5 marker:text-neutral-300">
                    {e.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Research */}
      <section className="py-16 border-b border-neutral-200">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8">
          <div className="sm:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Research
            </div>
          </div>
          <div className="sm:col-span-9">
            <ResearchList />
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 border-b border-neutral-200">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8">
          <div className="sm:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Leadership
            </div>
          </div>
          <ul className="sm:col-span-9 space-y-6">
            {profile.leadership.map((l) => (
              <li key={l.org}>
                <div className="font-serif text-xl text-neutral-900">{l.role}</div>
                <div className="mt-0.5 text-neutral-500">{l.org}</div>
                <p className="mt-2 text-neutral-600 leading-relaxed">{l.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 border-b border-neutral-200">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8">
          <div className="sm:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Skills
            </div>
          </div>
          <div className="sm:col-span-9 space-y-6">
            {Object.entries(profile.skills).map(([group, items]) => (
              <div key={group}>
                <div className="text-sm text-neutral-500 mb-2">{group}</div>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="text-sm text-neutral-700 border border-neutral-200 rounded-full px-3 py-1"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coursework */}
      <section className="py-16 border-b border-neutral-200">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8">
          <div className="sm:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Relevant coursework
            </div>
          </div>
          <div className="sm:col-span-9 space-y-5">
            {Object.entries(profile.coursework).map(([group, list]) => (
              <div key={group}>
                <div className="text-sm text-neutral-500 mb-1">{group}</div>
                <p className="text-neutral-700 leading-relaxed">{list}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages */}
      <section className="py-16 border-b border-neutral-200">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8">
          <div className="sm:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Languages
            </div>
          </div>
          <ul className="sm:col-span-9 space-y-2">
            {profile.languages.map((l) => (
              <li key={l.name} className="flex items-baseline gap-3">
                <span className="font-serif text-lg text-neutral-900">
                  {l.name}
                </span>
                <span className="text-sm text-neutral-500">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8">
          <div className="sm:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Contact
            </div>
          </div>
          <div className="sm:col-span-9">
            <h3 className="font-serif text-2xl text-neutral-900">
              Easiest by email — happy to chat about robotics, controls, or
              research collaborations.
            </h3>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-neutral-900 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900 transition"
              >
                <Mail className="w-4 h-4" />
                {profile.email}
              </a>
              <span className="inline-flex items-center gap-2 text-neutral-500 text-sm">
                <Phone className="w-4 h-4" />
                {profile.phone}
              </span>
            </div>
            <div className="mt-8 flex gap-4">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 transition"
                >
                  <s.icon className="w-4 h-4" />
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* --------------------------------- Footer --------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-neutral-200">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
        <div>
          © {new Date().getFullYear()} {profile.name}. Built with care.
        </div>
        <div className="flex items-center gap-4">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="hover:text-neutral-900 transition"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------- Root ---------------------------------- */

export default function Portfolio() {
  const [view, setView] = useState({ page: "home" });

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased">
      <Nav view={view} go={setView} />
      {view.page === "home" && <Home go={setView} />}
      {view.page === "project" && (
        <ProjectDetail id={view.id} go={setView} />
      )}
      {view.page === "about" && <About />}
      <Footer />
    </div>
  );
}
