export const profile = {
  name: "Edward Wang",
  initials: "EW",
  role: "Robotics, Agentic AI & AI for Science",
  location: "San Diego, CA · M.S. ECE at UC San Diego · Graduating June 2027",
  positioning: "Robotics · Agentic AI · AI for Science",
  tagline: "I build intelligent systems that carry intent into reliable execution.",
  aboutHeading:
    "I'm Edward Wang. I work across robotics, Agentic AI, and AI for Science.",
  heroCopy:
    "Working across humanoid planning, agentic scientific workflows, perception and real hardware—where reliability, traceability and human oversight matter.",
  bio: [
    "I'm an M.S. student in Electrical and Computer Engineering at UC San Diego, focused on Intelligent Systems, Robotics & Control, and I expect to graduate in June 2027. I completed my B.S. in Computer Engineering at UCSD in June 2026.",
    "My work spans humanoid planning in simulation, agentic scientific workflows, perception and control, and the long tail of failures that appear when software meets physical systems—calibration, latency, drift, execution mismatch, and traceability.",
    "I care about systems that are reliable enough to inspect, adapt, and hand to another person.",
  ],
  email: "wanghanqing66@gmail.com",
  phone: "+1 (650) 537-7182",
  portrait: {
    src: "/IMG_9036.JPG",
    alt: "Portrait of Edward Wang",
    width: 1080,
    height: 1080,
  },
  socials: [
    {
      kind: "link",
      label: "GitHub",
      href: "https://github.com/Edwardwang66",
      icon: "github",
    },
    {
      kind: "link",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/edwardwang123/",
      icon: "linkedin",
    },
    {
      kind: "link",
      label: "Scholar",
      href: "https://scholar.google.com/citations?user=DbwFu9EAAAAJ&hl=en",
      icon: "scholar",
    },
    {
      kind: "link",
      label: "Email",
      href: "mailto:wanghanqing66@gmail.com",
      icon: "mail",
    },
    {
      kind: "link",
      label: "Instagram",
      href: "https://www.instagram.com/edwardwang15/",
      icon: "instagram",
    },
    {
      kind: "profile-card",
      label: "Douyin",
      icon: "douyin",
      displayName: "@Edward",
      accountId: "891461075",
      image: {
        src: "/social/douyin-profile.jpg",
        alt: "Edward's Douyin profile card",
        width: 1125,
        height: 1680,
      },
    },
    {
      kind: "profile-card",
      label: "RedNote",
      icon: "rednote",
      displayName: "Edward",
      accountId: "943036106",
      image: {
        src: "/social/rednote-profile.jpg",
        alt: "Edward's RedNote profile card",
        width: 987,
        height: 1347,
      },
    },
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
  ],
  experience: [
    {
      year: "Jul 2026 — Aug 2026",
      role: "Agentic AI Engineer Intern · AI for Science",
      org: "Bioyond Robotics",
      location: "Pudong, Shanghai, China · On-site",
      website: "https://www.bioyond.com/en/",
      featured: true,
      headline:
        "An agentic experiment planner that turns open-ended research goals into robot actions, checked in an NVIDIA digital twin.",
      note:
        "Built a conversational experiment planner with DeepSeek Flash in a Python/FastAPI and React prototype that asks follow-up questions to turn open-ended goals into reviewable experimental steps. Used a lab knowledge base to fill gaps in written procedures, translated approved steps into executable robot actions in JSON/YAML, and verified their order in an NVIDIA digital twin.",
    },
    {
      year: "Oct 2024 — May 2026",
      role: "Undergraduate Researcher",
      org: "Liangfang Zhang's Lab, UC San Diego",
      website: "https://zhanggroup.ucsd.edu/",
      note: "Maintained cell cultures for drug-delivery experiments, and developed a research interest in whether machine learning could help identify carrier coatings that speed drug transport in the body.",
    },
    {
      year: "Jun 2024 — Aug 2024",
      role: "Engineering Intern",
      org: "c12.ai",
      location: "Pudong, Shanghai, China",
      website: "https://www.c12.ai/en",
      featured: true,
      headline:
        "Vision that reads liquid volumes off real test tubes, and camera-to-arm calibration for AprilTag pick-and-place.",
      note:
        "Wrote Python/OpenCV code to estimate liquid volume from the liquid surface and two visible graduation marks, tested it on site with partly obscured tubes and worn markings alongside a depth-based method, and calibrated wrist-mounted and overhead cameras to the arm for AprilTag-guided bottle pickup and placement on the physical robot.",
    },
  ],
  scholar: "https://scholar.google.com/citations?user=DbwFu9EAAAAJ&hl=en",
  research: [
    {
      title: "Bacterial Membrane Coating Potentiates Lipid Nanoparticles for mRNA Delivery",
      role: "Co-author",
      venue: "Nano Letters · 2025",
      href: "https://doi.org/10.1021/acs.nanolett.5c04371",
      published: true,
    },
    {
      title: "Medical Image Segmentation Is Now Just Another Coding Task",
      role: "Co-author",
      venue: "CVPR 2027 submission",
      href: "https://arxiv.org/abs/2611.31673",
    },
    {
      title: "PAVER: Turning Multi-LLM Agreement into Higher-Yield Biomedical Review Queues",
      role: "Co-author",
      venue: "ACL Rolling Review · October 2026 submission",
    },
  ],
  leadership: [
    {
      org: "Chinese Engineering Society, UC San Diego",
      role: "President",
      note: "Led five departments with 70 active members and coordinated technical workshops and research talks with faculty and industry partners.",
    },
  ],
  skills: {
    "Agentic AI & Workflow Systems": [
      "DeepSeek Flash integration",
      "Knowledge-base lookup",
      "JSON / YAML workflow generation",
      "Planning and orchestration",
      "Validation and feedback loops",
    ],
    "Robotics & Controls": [
      "ROS / ROS2",
      "MuJoCo",
      "Isaac Sim",
      "Gazebo",
      "Motion planning",
      "Robotic arm control",
      "State estimation",
      "Sensor fusion",
    ],
    "Machine Learning": [
      "PyTorch",
      "TorchScript inference",
      "Offline model evaluation",
      "Paired statistical tests",
      "NumPy",
    ],
    Perception: ["OpenCV", "Depth sensing", "Camera calibration", "AprilTag localization"],
    "Software Engineering": ["Python", "C / C++", "MATLAB", "FastAPI", "React", "Linux", "Git"],
    "Hardware & Embedded": [
      "FPGA / SystemVerilog",
      "Digital logic design",
      "Computer architecture",
    ],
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

const projectRecords = [
  {
    id: "easy-a-radar",
    year: "Jul 2026 — Present",
    status: "Live product",
    title: "Easy-A Radar",
    role: "Product design, data integration, and front-end engineering",
    tags: ["Course intelligence", "Scheduling", "Academic planning"],
    summary:
      "A UCSD course-intelligence and planning tool that connects historical outcomes, current instructors, schedules, and degree requirements.",
    context: "Independent product · UC San Diego",
    overview:
      "A live student tool for turning fragmented course, instructor, schedule, and degree information into one practical planning workflow.",
    challenge:
      "Students have to compare historical grade outcomes, instructors, current offerings, time conflicts, and program requirements across disconnected sources.",
    approach:
      "Built a static, data-backed interface with current-term instructor mapping, ranking and filtering, schedule construction, conflict detection, calendar export, campus context, and degree-planning views.",
    outcome:
      "A usable planning surface for course discovery through schedule and degree decisions, with clear boundaries around official academic advice.",
    storySections: [
      {
        label: "Overview",
        body:
          "Easy-A Radar brings course history, current teaching information, scheduling, and degree planning into one live student tool.",
      },
      {
        label: "Problem",
        body:
          "UCSD students otherwise compare grade distributions, instructor history, live offerings, time conflicts, and program requirements across multiple systems.",
      },
      {
        label: "System",
        body:
          "The product combines a static HTML/CSS/JavaScript interface with structured datasets, current-term instructor mapping, and local planning workflows.",
      },
      {
        label: "What shipped",
        body:
          "Course ranking, professor context, current-term filters, schedule building, conflict detection, calendar and ICS export, campus map, undergraduate requirements, and graduate degree planning.",
      },
      {
        label: "Reliability and limits",
        body:
          "The interface uses real 2015–2026 course-grade distributions and RateMyProfessors context, but it is not an official UCSD system. Current offerings and academic requirements must be confirmed with UCSD and an advisor.",
      },
    ],
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Structured JSON",
      "Vercel Functions",
      "Collection/processing scripts",
    ],
    links: [
      { label: "Live Site", href: "https://easy-a-radar.vercel.app/" },
      {
        label: "GitHub",
        href: "https://github.com/Edwardwang66/ucsd-easy-a-radar",
      },
    ],
    homeEvidence: {
      kind: "image",
      src: "/products/easy-a-radar.png",
      alt: "Easy-A Radar course-ranking and planning interface",
      caption:
        "Course rankings, current instructors, schedule tools, and degree planning in one live UCSD workflow.",
      heading: "From fragmented course data to an actionable student workflow.",
      width: 1440,
      height: 1000,
      role: "live-product",
      fit: "cover",
      position: "center top",
    },
    leadEvidence: {
      kind: "image",
      src: "/products/easy-a-radar.png",
      alt: "Easy-A Radar course-ranking and planning interface",
      caption:
        "The live product surface combines ranking, filtering, schedule, and degree-planning entry points.",
      width: 1440,
      height: 1000,
      role: "live-product",
      fit: "contain",
      position: "center top",
    },
    selectedEvidence: [],
    moreEvidence: [],
  },
  {
    id: "stock-research-dashboard",
    year: "Jun 2026 — Present",
    status: "Live product",
    title: "Multi-Market Stock Research Dashboard",
    role: "Full-stack product engineering and research automation",
    tags: ["Market data", "Research tooling", "Automation"],
    summary:
      "A personal multi-market research workbench for monitoring, analysis, tracking, and durable research records.",
    context: "Independent product · Personal research infrastructure",
    overview:
      "One research surface for US, Hong Kong, A-share, crypto, and index monitoring.",
    challenge:
      "Market data, technical context, watchlists, alerts, paper positions, and research notes otherwise live in disconnected tools.",
    approach:
      "Combined a Next.js interface with quote and OHLCV adapters, optional FastAPI services, Git-backed feeds, and Python research automation.",
    outcome:
      "A self-hostable research workbench that centralizes monitoring and analysis without presenting itself as a brokerage or execution system.",
    storySections: [
      {
        label: "Overview",
        body:
          "The dashboard provides one research surface for US, Hong Kong, A-share, crypto, and index monitoring.",
      },
      {
        label: "Problem",
        body:
          "Quotes, technical context, watchlists, alerts, paper positions, intelligence views, and research notes otherwise live in disconnected tools.",
      },
      {
        label: "System",
        body:
          "A Next.js interface works with quote and OHLCV adapters, optional FastAPI services, Git-backed feeds, and Python research automation.",
      },
      {
        label: "What shipped",
        body:
          "Multi-market dashboards, technical panels, screener, tracker, watchlist, alerts, paper portfolio, intelligence views, reports, and automated data-refresh paths.",
      },
      {
        label: "Reliability and limits",
        body:
          "Public providers can delay, throttle, or fail. The product does not execute trades, does not provide multi-user authentication, and is not investment advice.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "lightweight-charts",
      "Optional FastAPI",
      "Python",
    ],
    links: [
      {
        label: "Live Site",
        href: "https://stock-analysis-ten-phi.vercel.app/",
      },
      {
        label: "GitHub",
        href: "https://github.com/Edwardwang66/stock-analysis",
      },
    ],
    homeEvidence: {
      kind: "image",
      src: "/products/stock-research-dashboard.png",
      alt: "Multi-market stock research dashboard interface",
      caption:
        "Multi-market monitoring, technical context, and research tools in one dashboard.",
      heading: "A personal research workbench across markets and data sources.",
      width: 1440,
      height: 1000,
      role: "live-product",
      fit: "cover",
      position: "center top",
    },
    leadEvidence: {
      kind: "image",
      src: "/products/stock-research-dashboard.png",
      alt: "Multi-market stock research dashboard interface",
      caption:
        "The live workbench joins market monitoring, analysis, tracking, and research records.",
      width: 1440,
      height: 1000,
      role: "live-product",
      fit: "contain",
      position: "center top",
    },
    selectedEvidence: [],
    moreEvidence: [],
  },
  {
    id: "g1-door-push",
    year: "Fall 2026",
    title: "Closed-Loop Door Opening for a Unitree G1 Humanoid",
    role: "Course project · Planning, learning & evaluation",
    tags: ["Humanoid", "MuJoCo", "Closed-loop planning"],
    summary:
      "A simulated Unitree G1 walks to a cabinet, pushes the door open and lets go. Changing the actions—rather than checking each one in a simulator preview—raised held-out success from 49% to 94%.",
    context: "UC San Diego · ECE 276C · Simulation",
    overview:
      "A planner can check each action before running it, or the actions themselves can be changed so they fail less often. I built both around a frozen AMO locomotion controller in MuJoCo and compared them on 300 environments neither method had seen.",
    challenge:
      "The baseline—A* to a stance, inverse kinematics for the hand, PD control and a scripted push—completed 148 of 300 tasks and collided on 144. A forward-dynamics preview removes collisions when its model is exact, but an unmodeled 5 N push on the pelvis erases that advantage.",
    approach:
      "Designed a closed-loop planner that uses the simulated robot pose, door angle and contact feedback after each action to select the next move. Bypassed a fixed-height command in the default runtime by calling AMO inference directly at 50 Hz—a 0.65 m crouch command produced a measured pelvis height of 0.654 m. A learned model selects door-push parameters from candidate settings; adding wrist pitch as a fourth parameter raised successes from 96 to 115 across the same 150 held-out tasks. Two diagnosed rules steer the walk to the door normal and shift the stance away from side obstacles.",
    outcome:
      "On the same 300 held-out environments, the final system completed 281 tasks (vs. 148) with 15 collisions (vs. 144), and 211 vs. 74 under an unknown 5 N push. Hypotheses, seeds and code were frozen beforehand; all four primary comparisons hold after Holm correction (p < .001).",
    stack: ["Python", "MuJoCo", "TorchScript", "AMO controller", "A* / IK", "Paired statistical tests"],
    links: [
      { label: "Project page", href: "https://edwardwang66.github.io/g1-door-push/" },
    ],
    homeEvidence: {
      kind: "image",
      src: "/projects/g1-door-push/teaser-poster.jpg",
      alt: "Simulated Unitree G1 beside a cabinet: the baseline collides while the final system holds the door open",
      caption:
        "The same held-out environment: the baseline collides; the final system holds the door at 27°.",
      heading: "Changing the actions beat checking them: 148 → 281 of 300 held-out tasks.",
      width: 1284,
      height: 720,
      role: "landscape",
      fit: "cover",
    },
    leadEvidence: {
      kind: "video",
      src: "/projects/g1-door-push/teaser.mp4",
      poster: "/projects/g1-door-push/teaser-poster.jpg",
      caption:
        "One held-out environment replayed at four times real speed. Left: the baseline collides and the run stops. Right: the final system opens the door and it stays open.",
      width: 1284,
      height: 720,
      role: "landscape",
    },
    selectedEvidence: [
      {
        kind: "image",
        src: "/projects/g1-door-push/system.png",
        alt: "Planner loop diagram with navigation, manipulation, an optional check, and walk and push primitives",
        caption: "The planner loop, the three changes to the actions, and where a check attaches.",
        width: 1050,
        height: 821,
        role: "technical",
      },
    ],
    moreEvidence: [],
  },
  {
    id: "planner-rsi-g1",
    year: "Fall 2026",
    title: "Recursive Self-Improvement for Humanoid Navigation Planning",
    role: "Course project · Self-improving planners & evaluation",
    tags: ["Humanoid", "Isaac Sim", "Self-improvement"],
    summary:
      "Can an improver that revises its own procedure build better planners for a simulated Unitree G1? Three designs, a strict test fixed in advance, and a measured negative result.",
    context: "UC San Diego · ECE 285 · Isaac Sim",
    overview:
      "I built three designs in which an improver revises its own procedure for modifying a humanoid robot's planner, in procedurally generated worlds with a Unitree G1 and a frozen locomotion policy in Isaac Sim.",
    challenge:
      "A system that gets better over time may be improving itself recursively—or only accumulating data, searching more, or being engineered. The test, fixed before any experiment, required the revised improver's planner to beat the original improver and a hand-written baseline on new worlds, at equal memory and compute budgets.",
    approach:
      "Compared three self-revising methods—ordering planner configurations, learning feedback rules from logged choices, and choosing which motion options to calibrate—with the original planner improver. Built an offline evaluator from 2,428 simulated executions; on 80 validation outcomes it matched the simulator's ranking of four planners and achieved a Brier score of 0.154 versus 0.250 for the nominal model.",
    outcome:
      "None of the three methods met the preset test against both the original improver and the hand-written baseline. Two adaptations held up on fresh worlds—two hand-written feedback rules raised success from 13 to 16 of 20—and the report measures why a recursive gain stays below what this setup can detect.",
    stack: ["Python", "Isaac Sim", "Isaac Lab", "Unitree G1", "Offline evaluation", "Sign tests"],
    links: [
      { label: "Project page", href: "https://edwardwang66.github.io/planner-rsi-g1/" },
    ],
    homeEvidence: {
      kind: "image",
      src: "/projects/planner-rsi-g1/arena.png",
      alt: "Unitree G1 humanoids following measured paths between obstacles toward green goal regions",
      caption: "Logged G1 attempts in a procedurally generated world; green marks the goal regions.",
      heading: "A test of recursive self-improvement that was allowed to fail.",
      width: 1500,
      height: 806,
      role: "landscape",
      fit: "cover",
    },
    leadEvidence: {
      kind: "image",
      src: "/projects/planner-rsi-g1/arena.png",
      alt: "Unitree G1 humanoids following measured paths between obstacles toward green goal regions",
      caption:
        "The testbed: a Unitree G1 in Isaac Sim with a frozen locomotion policy. Blue: measured path; red crosses: selections that stalled.",
      width: 1500,
      height: 806,
      role: "landscape",
      fit: "contain",
    },
    selectedEvidence: [
      {
        kind: "image",
        src: "/projects/planner-rsi-g1/method_loop.png",
        alt: "Diagram of the self-improvement loop: ledger, build, program, planner, revision, successor, controls and gate",
        caption:
          "The loop under test: what a generation builds, how it produces its successor, and the fixed controls and gate.",
        width: 1380,
        height: 860,
        role: "technical",
      },
    ],
    moreEvidence: [],
  },
  {
    id: "off-road-vehicle",
    no: "01",
    year: "2025",
    title: "1/5 Scale Autonomous Off-Road Vehicle",
    role: "Autonomy stack · Sensing, planning & control",
    tags: ["Autonomous vehicles", "ROS", "Perception"],
    summary:
      "Full autonomy stack for a 1/5 scale off-road vehicle — onboard compute, camera perception, GNSS, and actuation — built and tested end-to-end at UCSD.",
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
    homeEvidence: {
      kind: "image",
      src: "/ece191/2.png",
      alt: "Autonomous off-road vehicle during camera, GNSS, and actuation integration",
      caption: "Hardware integration for repeatable path following on recorded outdoor routes.",
      heading: "Perception, GNSS and actuation working as one loop.",
      width: 1086,
      height: 764,
      role: "landscape",
      fit: "cover",
    },
    leadEvidence: {
      kind: "image",
      src: "/ece191/2.png",
      alt: "Autonomous off-road vehicle during hardware integration",
      caption: "Camera, GNSS, onboard compute, and actuation integrated on the field platform.",
      width: 1086,
      height: 764,
      role: "landscape",
      fit: "contain",
    },
    selectedEvidence: [
      {
        kind: "image",
        src: "/ece191/1.png",
        alt: "Completed autonomous off-road vehicle with LiDAR and onboard enclosure",
        caption: "Completed platform with LiDAR and the onboard compute enclosure.",
        width: 804,
        height: 482,
        role: "landscape",
      },
      {
        kind: "image",
        src: "/ece191/3.png",
        alt: "Camera calibration feature tracks on a checkerboard display",
        caption: "Camera calibration and feature-track validation before field testing.",
        width: 954,
        height: 702,
        role: "technical",
      },
      {
        kind: "image",
        src: "/ece191/4.png",
        alt: "LiDAR point-cloud visualization captured from the vehicle",
        caption: "LiDAR point-cloud evidence captured from the moving platform.",
        width: 548,
        height: 326,
        role: "technical",
      },
    ],
    moreEvidence: [],
  },
  {
    id: "lab-robotic-arm",
    no: "02",
    year: "2024",
    title: "Vision-Guided Robotic Arm for Automated Lab Operations",
    role: "Engineering Intern · Vision & robot-arm integration",
    tags: ["Robotic arm", "Computer vision", "ROS"],
    summary:
      "Python/OpenCV liquid-volume estimation from test-tube graduation marks, and camera-to-arm calibration for AprilTag-guided pick-and-place on a physical robot at c12.ai.",
    context: "c12.ai · Pudong, Shanghai · Summer 2024",
    overview:
      "Summer internship on vision for a lab-automation robot arm: reading liquid volumes from test tubes, and getting the arm to pick up and place bottles at specified locations.",
    challenge:
      "Real tubes are partly obscured and their markings are worn, so a reading that works on clean images can fail on site. Pick-and-place needs a wrist-mounted and an overhead camera that both agree with the arm's frame.",
    approach:
      "Wrote Python/OpenCV code that estimates volume in milliliters from the liquid surface position and two visible graduation marks, and separately tested a depth-based method that selects a tube mask by estimated length. Calibrated the wrist-mounted and overhead cameras to the arm and tested AprilTag-guided bottle pickup and placement; vision and ROS control ran on a single workstation.",
    outcome:
      "Tested volume readings on site with live images of partly obscured tubes and worn markings, and ran AprilTag-guided pickup and placement at specified locations on the physical robot.",
    stack: ["Python", "OpenCV", "ROS", "AprilTag", "Camera calibration", "Depth sensing"],
    links: [],
    homeEvidence: {
      kind: "image",
      src: "/c12.ai/1-optimized.jpg",
      alt: "Robotic arms arranged around the automated laboratory workcell",
      caption: "Liquid-volume vision and camera-to-arm calibration in a physical lab workflow.",
      heading: "Vision translated into reliable arm motion.",
      width: 900,
      height: 1600,
      role: "portrait",
      fit: "cover",
      position: "center 22%",
    },
    leadEvidence: {
      kind: "image",
      src: "/c12.ai/1-optimized.jpg",
      alt: "Automated laboratory workcell with multiple robotic arms",
      caption: "The physical workcell used for perception-to-motion integration.",
      width: 900,
      height: 1600,
      role: "portrait",
      fit: "cover",
      position: "center 20%",
    },
    selectedEvidence: [
      {
        kind: "video",
        src: "/c12.ai/IMG_1671.mp4",
        poster: "/c12.ai/1-optimized.jpg",
        caption: "Automated laboratory operation executed in the physical workcell.",
        width: 854,
        height: 480,
        role: "landscape",
      },
      {
        kind: "video",
        src: "/c12.ai/IMG_1672.mp4",
        poster: "/c12.ai/1-optimized.jpg",
        caption: "Robotic-arm execution in the physical laboratory workcell.",
        width: 854,
        height: 480,
        role: "landscape",
      },
    ],
    moreEvidence: [],
  },
  {
    id: "state-estimation",
    no: "03",
    year: "Winter 2026",
    title: "Sensing & Estimation in Robotics",
    role: "Course sequence · Orientation, LiDAR SLAM & visual-inertial SLAM",
    tags: ["State estimation", "SLAM", "Sensor fusion"],
    summary:
      "A three-project estimation sequence spanning IMU orientation tracking, LiDAR mapping, and stereo visual-inertial SLAM.",
    context: "UC San Diego · ECE 276A · Winter 2026",
    overview:
      "Three increasingly complete estimation systems: quaternion-based orientation tracking with panorama reconstruction, 2-D LiDAR SLAM with scan-to-submap ICP and pose-graph optimization, and stereo visual-inertial SLAM with an extended Kalman filter.",
    challenge:
      "Recover a consistent trajectory and map from sensors that each carry bias, noise and drift, while keeping the optimization and filtering numerically stable across long sequences.",
    approach:
      "PR1 optimized quaternion orientation estimates from IMU measurements and projected camera frames into panoramas. PR2 fused encoders, IMU, LiDAR and RGB-D data through scan-to-submap ICP, occupancy mapping, loop closure and pose-graph optimization. PR3 combined SE(3) IMU prediction with stereo landmark updates in an EKF, using gating and covariance regularization for stability.",
    outcome:
      "Working orientation, mapping and visual-inertial pipelines across the course sequence, with direct comparisons against reference trajectories and reconstructed maps.",
    stack: ["Python", "NumPy", "PyTorch", "ICP", "Pose-graph optimization", "EKF"],
    links: [],
    homeEvidence: {
      kind: "image",
      src: "/ece276a/1.png",
      alt: "State-estimation trajectory and comparison plots",
      caption: "Orientation tracking, LiDAR mapping, and visual-inertial SLAM across the WI26 sequence.",
      heading: "Three estimation systems, from inertial orientation to visual-inertial SLAM.",
      width: 1866,
      height: 2266,
      role: "technical",
      fit: "contain",
    },
    leadEvidence: {
      kind: "image",
      src: "/ece276a/1.png",
      alt: "Comparison plots for state-estimation experiments",
      caption: "Representative trajectory and mapping results across the WI26 course sequence.",
      width: 1866,
      height: 2266,
      role: "technical",
      fit: "contain",
    },
    selectedEvidence: [
      {
        kind: "gif",
        src: "/ece276a/gifs/pr1-orientation.gif",
        poster: "/ece276a/posters/pr1-orientation.png",
        alt: "IMU body orientation beside estimated and VICON roll, pitch, and yaw traces",
        caption:
          "PR1 · Quaternion orientation propagation from calibrated IMU angular velocity, compared against VICON.",
        width: 960,
        height: 540,
        role: "technical",
      },
      {
        kind: "gif",
        src: "/ece276a/gifs/pr2-lidar-slam.gif",
        poster: "/ece276a/posters/pr2-lidar-slam.png",
        alt: "Occupancy-grid construction with corrected LiDAR SLAM trajectory and robot pose",
        caption:
          "PR2 · Submap ICP trajectory correction while sampled LiDAR scans build the occupancy grid.",
        width: 960,
        height: 540,
        role: "technical",
      },
      {
        kind: "gif",
        src: "/ece276a/gifs/pr3-visual-inertial-slam.gif",
        poster: "/ece276a/posters/pr3-visual-inertial-slam.png",
        alt: "Visual-inertial SLAM trajectory, IMU-only comparison, and mapped landmarks",
        caption:
          "PR3 · Visual–inertial trajectory and mapped landmarks revealed against the IMU-only baseline.",
        width: 960,
        height: 540,
        role: "technical",
      },
    ],
    moreEvidence: [],
  },
  {
    id: "drug-delivery-ml",
    no: "04",
    year: "Oct 2024 — May 2026",
    title: "Drug-Delivery Research in the Zhang Lab",
    role: "Undergraduate Researcher",
    tags: ["Nanomedicine", "Wet lab", "Drug delivery"],
    summary:
      "Undergraduate research supporting drug-delivery experiments in Liangfang Zhang's nanomedicine lab at UC San Diego.",
    context: "Liangfang Zhang's Lab · UC San Diego",
    overview:
      "Undergraduate research in a lab that develops biomimetic nanoparticles for drug delivery.",
    challenge:
      "Drug-delivery experiments depend on healthy, consistent cell cultures, and every round of validation runs through slow wet-lab work.",
    approach:
      "Maintained cell cultures for the lab's drug-delivery experiments, working alongside PhD researchers on their experimental workflows.",
    outcome:
      "Co-authored a 2025 Nano Letters paper from the lab on bacterial-membrane-coated lipid nanoparticles for mRNA delivery, and developed a research interest in whether machine learning could help identify carrier coatings that speed drug transport in the body.",
    stack: ["Cell culture", "Experimental workflows"],
    links: [{ label: "Zhang Lab", href: "https://zhanggroup.ucsd.edu/" }],
    homeEvidence: null,
    leadEvidence: null,
    selectedEvidence: [],
    moreEvidence: [],
  },
  {
    id: "planning-control",
    no: "05",
    year: "Spring 2026",
    title: "Dynamic Programming & 3D Motion Planning",
    role: "Course sequence · Discrete and geometric planning",
    tags: ["Dynamic programming", "Weighted A*", "Motion planning"],
    summary:
      "Two planning systems: weighted-cost Door-Key navigation with Dijkstra, followed by collision-free 3-D planning and dynamic replanning with Weighted A*.",
    context: "UC San Diego · ECE 276B · Spring 2026",
    overview:
      "PR1 modeled Door-Key navigation as a finite weighted state graph. PR2 moved into continuous 3-D workspaces, planning around axis-aligned obstacles toward static and moving goals.",
    challenge:
      "Represent task state precisely enough to guarantee valid Door-Key actions, then make 3-D search fast enough for repeated replanning without allowing shortcut segments to pass through obstacles.",
    approach:
      "PR1 used Dijkstra on states encoding position, orientation, key possession and door state, with weighted costs for turning, moving, pickup and unlock actions. PR2 combined slab-based segment/AABB collision checks, an implicit 26-connected grid, Weighted A*, greedy line-of-sight shortcutting and replanning for dynamic goals.",
    outcome:
      "Solved 7/7 known and 36/36 random Door-Key maps, then produced collision-verified paths in all seven 3-D environments. Dynamic-goal replanning remained within 6.4 ms on E6 and 46.6 ms on E7 in the reported runs.",
    stack: ["Python", "NumPy", "Dijkstra", "Weighted A*", "AABB collision", "Replanning"],
    links: [],
    homeEvidence: {
      kind: "image",
      src: "/ece276b/pr1/doorkey-poster.png",
      alt: "DoorKey grid environment used for discrete planning",
      caption: "Weighted-cost Door-Key planning, previewed without automatic playback.",
      heading: "From a finite task graph to collision-free 3-D paths.",
      width: 256,
      height: 256,
      role: "low-resolution",
      fit: "contain",
    },
    leadEvidence: {
      kind: "gif",
      src: "/ece276b/pr2/gifs/E4_Single_Cube.gif",
      poster: "/ece276b/pr2/posters/E4_Single_Cube.png",
      alt: "Weighted A star path through the Single Cube environment",
      caption: "Weighted A* plans and shortcuts a collision-free path through the Single Cube environment.",
      width: 600,
      height: 500,
      displayWidth: 520,
      role: "low-resolution",
    },
    selectedEvidence: [
      {
        kind: "gif",
        src: "/ece276b/pr1/gif/partA/doorkey-5x5-normal.gif",
        poster: "/ece276b/pr1/doorkey-poster.png",
        alt: "Dijkstra plan solving a 5 by 5 DoorKey map",
        caption: "Dijkstra executes a minimum-cost action sequence on a known 5×5 Door-Key map.",
        width: 160,
        height: 160,
        role: "low-resolution",
      },
      {
        kind: "gif",
        src: "/ece276b/pr2/gifs/E2_Maze.gif",
        poster: "/ece276b/pr2/posters/E2_Maze.png",
        alt: "Weighted A star path through the Maze environment",
        caption: "The planner resolves the Maze environment with collision-checked segments.",
        width: 600,
        height: 500,
        displayWidth: 520,
        role: "low-resolution",
      },
      {
        kind: "gif",
        src: "/ece276b/pr2/gifs/E6_Window.gif",
        poster: "/ece276b/pr2/posters/E6_Window.png",
        alt: "Dynamic replanning through the Window environment",
        caption: "Repeated Weighted A* replanning tracks a moving goal through the Window environment.",
        width: 600,
        height: 500,
        displayWidth: 520,
        role: "low-resolution",
      },
    ],
    moreEvidence: [
      {
        kind: "gif",
        src: "/ece276b/pr1/gif/partA/doorkey.gif",
        poster: "/ece276b/pr1/doorkey-poster.png",
        alt: "DoorKey planning overview",
        caption: "A compact overview of the weighted Door-Key navigation task.",
        width: 256,
        height: 256,
        role: "low-resolution",
        group: "PR1 — Dynamic programming",
      },
      {
        kind: "gif",
        src: "/ece276b/pr1/gif/partA/doorkey-6x6-shortcut.gif",
        poster: "/ece276b/pr1/doorkey-poster.png",
        alt: "Dijkstra plan on a 6 by 6 DoorKey shortcut map",
        caption: "A minimum-cost route on the 6×6 shortcut configuration.",
        width: 192,
        height: 192,
        role: "low-resolution",
        group: "PR1 — Dynamic programming",
      },
      {
        kind: "gif",
        src: "/ece276b/pr1/gif/partB/DoorKey-10x10-15.gif",
        poster: "/ece276b/pr1/doorkey-poster.png",
        alt: "Dijkstra plan on a random 10 by 10 DoorKey map",
        caption: "One of the 36 successful random 10×10 Door-Key evaluations.",
        width: 320,
        height: 320,
        role: "low-resolution",
        group: "PR1 — Dynamic programming",
      },
      {
        kind: "gif",
        src: "/ece276b/pr2/gifs/E3_Monza.gif",
        poster: "/ece276b/pr2/posters/E3_Monza.png",
        alt: "Weighted A star path through the Monza environment",
        caption: "Weighted A* and line-of-sight shortcutting through the Monza geometry.",
        width: 600,
        height: 500,
        displayWidth: 520,
        role: "low-resolution",
        group: "PR2 — 3-D motion planning",
      },
      {
        kind: "gif",
        src: "/ece276b/pr2/gifs/E5_Tower.gif",
        poster: "/ece276b/pr2/posters/E5_Tower.png",
        alt: "Weighted A star path through the Tower environment",
        caption: "A collision-verified path around the Tower environment obstacles.",
        width: 600,
        height: 500,
        displayWidth: 520,
        role: "low-resolution",
        group: "PR2 — 3-D motion planning",
      },
      {
        kind: "gif",
        src: "/ece276b/pr2/gifs/E7_Room.gif",
        poster: "/ece276b/pr2/posters/E7_Room.png",
        alt: "Dynamic replanning through the Room environment",
        caption: "Dynamic replanning toward a moving goal in the Room environment.",
        width: 600,
        height: 500,
        displayWidth: 520,
        role: "low-resolution",
        group: "PR2 — 3-D motion planning",
      },
    ],
  },
  {
    id: "embedded-digital",
    no: "06",
    year: "2024 — 2025",
    title: "Embedded & Digital Control Systems",
    role: "Course projects · Hardware design",
    tags: ["SystemVerilog", "FPGA", "Embedded"],
    summary:
      "Hardware-oriented systems in SystemVerilog — FSMs, datapaths, memory modules, and verification — the low-level layer underneath every robot I work on.",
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
    homeEvidence: null,
    leadEvidence: null,
    selectedEvidence: [],
    moreEvidence: [],
  },
];

const projectOrder = [
  "easy-a-radar",
  "stock-research-dashboard",
  "g1-door-push",
  "planner-rsi-g1",
  "lab-robotic-arm",
  "planning-control",
  "state-estimation",
  "off-road-vehicle",
  "drug-delivery-ml",
  "embedded-digital",
];

export const wallFilters = [
  { id: "all", label: "All work" },
  { id: "humanoids", label: "Humanoids & planning" },
  { id: "perception", label: "Perception & hardware" },
  { id: "products", label: "Live products" },
];

// Home work-wall cards: one key number and one line per project, plus the
// media that plays on hover. Full write-ups stay on each project page.
const wallCards = {
  "easy-a-radar": {
    groups: ["products"],
    span: 2,
    blurb: "Grade history, instructors, schedules and degree requirements in one UCSD planning tool.",
    metric: { value: "Live", label: "UCSD course-planning tool" },
    media: { kind: "image", src: "/products/easy-a-radar.png", position: "center top" },
  },
  "stock-research-dashboard": {
    groups: ["products"],
    blurb: "A self-hosted research workbench for monitoring, analysis and notes.",
    metric: { value: "5", label: "markets in one dashboard" },
    media: { kind: "image", src: "/products/stock-research-dashboard.png", position: "left top" },
  },
  "g1-door-push": {
    groups: ["humanoids"],
    span: 2,
    blurb: "A Unitree G1 walks to a cabinet and pushes the door open. Changing the actions beat checking them.",
    metric: { value: "49% → 94%", label: "success on 300 held-out environments" },
    media: {
      kind: "video",
      src: "/projects/g1-door-push/teaser.mp4",
      poster: "/projects/g1-door-push/teaser-poster.jpg",
    },
  },
  "planner-rsi-g1": {
    groups: ["humanoids"],
    blurb: "Can a planner's improver improve itself? A strict test, three designs, an honest answer.",
    metric: { value: "2,428", label: "simulated runs behind the evaluator" },
    media: { kind: "image", src: "/projects/planner-rsi-g1/arena.png", position: "60% center" },
  },
  "lab-robotic-arm": {
    groups: ["perception"],
    blurb: "Reading liquid volumes off real test tubes and guiding a lab arm with AprilTags.",
    metric: { value: "Real arm", label: "vision + calibrated pick-and-place" },
    media: {
      kind: "video",
      src: "/c12.ai/IMG_1671.mp4",
      poster: "/c12.ai/IMG_1671-poster.jpg",
    },
  },
  "planning-control": {
    groups: ["humanoids"],
    blurb: "Dijkstra on Door-Key task graphs, then Weighted A* through 3-D obstacle courses.",
    metric: { value: "36 / 36", label: "random Door-Key maps solved" },
    media: {
      kind: "gif",
      src: "/ece276b/pr2/gifs/E4_Single_Cube.gif",
      poster: "/ece276b/pr2/posters/E4_Single_Cube.png",
    },
  },
  "state-estimation": {
    groups: ["perception"],
    blurb: "IMU orientation, LiDAR SLAM, then stereo visual-inertial SLAM with an EKF.",
    metric: { value: "3", label: "estimation systems, IMU to VI-SLAM" },
    media: {
      kind: "gif",
      src: "/ece276a/gifs/pr2-lidar-slam.gif",
      poster: "/ece276a/posters/pr2-lidar-slam.png",
    },
  },
  "off-road-vehicle": {
    groups: ["perception"],
    blurb: "Camera, GNSS and actuation brought up as one loop on a field vehicle.",
    metric: { value: "1/5 scale", label: "autonomy stack tested outdoors" },
    media: { kind: "image", src: "/ece191/1.png", position: "center" },
  },
  "drug-delivery-ml": {
    groups: [],
    blurb: "Cell-culture work behind the lab's drug-delivery experiments.",
    metric: { value: "Nano Letters", label: "2025 co-author · mRNA delivery" },
    media: null,
  },
  "embedded-digital": {
    groups: ["perception"],
    blurb: "FSMs, datapaths and memory in SystemVerilog, verified down to the waveform.",
    metric: { value: "RTL", label: "the layer under every robot" },
    media: null,
  },
};

export const projects = projectOrder.map((id, index) => ({
  ...projectRecords.find((project) => project.id === id),
  no: String(index + 1).padStart(2, "0"),
  wall: wallCards[id],
}));
