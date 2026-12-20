export const knowledgeDomains = [
  {
    "slug": "mechanical-engineering",
    "title": "Mechanical Engineering",
    "icon": "⚙",
    "tags": "Mechanics · Materials · Design",
    "desc": "Understand forces, motion, materials, machines and the principles behind mechanical systems.",
    "topics": [
      "Engineering mechanics",
      "Materials science",
      "Thermodynamics",
      "Fluid mechanics",
      "Machine design",
      "Manufacturing processes"
    ]
  },
  {
    "slug": "electronics",
    "title": "Electronics",
    "icon": "⌁",
    "tags": "Circuits · Devices · Signals",
    "desc": "Explore the circuits, components and electronic systems that power intelligent devices.",
    "topics": [
      "Electrical quantities",
      "Circuit analysis",
      "Semiconductor devices",
      "Analog electronics",
      "Digital electronics",
      "Power electronics"
    ]
  },
  {
    "slug": "electrical-engineering",
    "title": "Electrical Engineering",
    "icon": "ϟ",
    "tags": "Machines · Power · Energy",
    "desc": "Study electrical machines, power conversion, electrical networks and energy systems.",
    "topics": [
      "Electrical circuits",
      "Transformers",
      "Electrical machines",
      "Power systems",
      "Power electronics",
      "Electrical protection"
    ]
  },
  {
    "slug": "computer-science",
    "title": "Computer Science",
    "icon": "⌘",
    "tags": "Programming · Algorithms · Systems",
    "desc": "Build computational foundations through programming, algorithms, data and computer systems.",
    "topics": [
      "Programming fundamentals",
      "Data structures",
      "Algorithms",
      "Operating systems",
      "Databases",
      "Computer networks"
    ]
  },
  {
    "slug": "robotics",
    "title": "Robotics",
    "icon": "◎",
    "tags": "Kinematics · Perception · Autonomy",
    "desc": "Connect mechanics, electronics and software to create machines that sense and act.",
    "topics": [
      "Robot architectures",
      "Kinematics",
      "Robot dynamics",
      "Sensors and actuators",
      "Motion planning",
      "Autonomous robotics"
    ]
  },
  {
    "slug": "automation",
    "title": "Automation",
    "icon": "∿",
    "tags": "PLC · SCADA · Manufacturing",
    "desc": "Understand industrial control, instrumentation and automated production systems.",
    "topics": [
      "Industrial instrumentation",
      "PLC programming",
      "HMI and SCADA",
      "Industrial networks",
      "Process control",
      "Smart manufacturing"
    ]
  },
  {
    "slug": "artificial-intelligence",
    "title": "Artificial Intelligence",
    "icon": "✳",
    "tags": "Machine Learning · Vision · Agents",
    "desc": "Explore methods that enable machines and software to learn, reason and interpret data.",
    "topics": [
      "AI foundations",
      "Machine learning",
      "Neural networks",
      "Deep learning",
      "Computer vision",
      "Intelligent agents"
    ]
  },
  {
    "slug": "control-systems",
    "title": "Control Systems",
    "icon": "◉",
    "tags": "Modelling · Feedback · Stability",
    "desc": "Model dynamic systems and design feedback strategies for predictable behaviour.",
    "topics": [
      "System modelling",
      "Transfer functions",
      "Time response",
      "Stability",
      "PID control",
      "State-space methods"
    ]
  },
  {
    "slug": "internet-of-things",
    "title": "Internet of Things (IoT)",
    "icon": "◌",
    "tags": "Connected Devices · Edge · Cloud",
    "desc": "Learn how connected sensors, embedded devices and networked services exchange useful data.",
    "topics": [
      "IoT architectures",
      "Sensors and edge devices",
      "Connectivity protocols",
      "Messaging and APIs",
      "Cloud and edge computing",
      "IoT security"
    ]
  }
] as const;

export const foundationLibraries = [
  {
    "slug": "mathematics-for-engineering",
    "title": "Mathematics for Engineering",
    "icon": "∑",
    "tags": "Algebra · Calculus · Linear Algebra",
    "desc": "The mathematical language used to model, analyse and design engineering systems.",
    "topics": [
      "Algebra and functions",
      "Trigonometry",
      "Vectors",
      "Differential and integral calculus",
      "Matrices and linear algebra",
      "Differential equations and statistics"
    ]
  },
  {
    "slug": "physics-for-engineering",
    "title": "Physics for Engineering",
    "icon": "◈",
    "tags": "Mechanics · Energy · Fields",
    "desc": "Physical principles that explain the behaviour of matter, energy, motion and fields.",
    "topics": [
      "Units and measurement",
      "Motion and forces",
      "Work and energy",
      "Waves and oscillations",
      "Electricity and magnetism",
      "Thermal physics"
    ]
  },
  {
    "slug": "programming-and-computational-thinking",
    "title": "Programming and Computational Thinking",
    "icon": "⌘",
    "tags": "Logic · Algorithms · Code",
    "desc": "Core computational ideas for expressing problems and building reliable software.",
    "topics": [
      "Problem decomposition",
      "Logic and flowcharts",
      "Variables and data types",
      "Control flow and functions",
      "Algorithms and data structures",
      "Testing and debugging"
    ]
  },
  {
    "slug": "electronics-and-digital-technology",
    "title": "Electronics and Digital Technology",
    "icon": "⌁",
    "tags": "Circuits · Logic · Components",
    "desc": "Shared electronic principles behind sensing, computing, communication and control.",
    "topics": [
      "Voltage, current and resistance",
      "Circuit laws",
      "Passive components",
      "Diodes and transistors",
      "Digital logic",
      "Signals and interfaces"
    ]
  },
  {
    "slug": "computer-systems-and-networks",
    "title": "Computer Systems and Networks",
    "icon": "▦",
    "tags": "Architecture · OS · Networks",
    "desc": "How computing devices execute programs, store information and communicate.",
    "topics": [
      "Computer architecture",
      "Memory and storage",
      "Operating systems",
      "Network fundamentals",
      "Internet protocols",
      "Cybersecurity foundations"
    ]
  },
  {
    "slug": "engineering-design-and-research",
    "title": "Engineering Design and Research",
    "icon": "✣",
    "tags": "Design · Testing · Research",
    "desc": "Methods for framing problems, developing solutions and producing trustworthy engineering evidence.",
    "topics": [
      "Engineering design process",
      "Requirements and specifications",
      "Modelling and prototyping",
      "Experiment design",
      "Data analysis and validation",
      "Technical communication and ethics"
    ]
  }
] as const;

export type KnowledgeCollection = (typeof knowledgeDomains)[number] | (typeof foundationLibraries)[number];
