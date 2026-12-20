export const domains = [
  {
    "slug": "mechanical-systems",
    "title": "Mechanical systems",
    "icon": "⚙",
    "tags": "CAD · mechanisms · manufacturing",
    "desc": "Design the structures, motion and mechanisms that make machines move.",
    "intro": "Mechanical engineering gives mechatronic systems their physical form. Explore how components are designed, analysed, manufactured and assembled into machines that move reliably.",
    "topics": [
      "Engineering drawing & GD&T",
      "Engineering mechanics",
      "Machine design",
      "Mechanisms and linkages",
      "CAD modelling",
      "CAM and manufacturing",
      "Materials science",
      "Thermal systems"
    ],
    "beginner": [
      "Engineering drawing fundamentals",
      "Statics and dynamics",
      "Introductory CAD modelling"
    ],
    "intermediate": [
      "Mechanism design and motion analysis",
      "Machine elements and material selection",
      "Tolerance and fit"
    ],
    "advanced": [
      "Finite element analysis (FEA)",
      "Design optimisation",
      "Advanced kinematics and product development"
    ],
    "projects": [
      "Design a four-bar linkage",
      "Model a gearbox in CAD",
      "Build a desktop pick-and-place mechanism"
    ],
    "related": [
      "Robotics",
      "Manufacturing & prototyping",
      "Simulation & digital twins"
    ]
  },
  {
    "slug": "electronics",
    "title": "Electronics",
    "icon": "⌁",
    "tags": "Analog · digital · PCB design",
    "desc": "Understand circuits, signals, power and the hardware behind intelligent devices.",
    "intro": "Electronics connects sensors, processors, actuators and power. Learn to design, analyse and troubleshoot the circuits that make mechatronic products possible.",
    "topics": [
      "Circuit theory",
      "Analog electronics",
      "Digital electronics",
      "Op-amps and filters",
      "Power electronics",
      "PCB design",
      "Signal conditioning",
      "Communication interfaces"
    ],
    "beginner": [
      "Voltage, current and resistance",
      "Series and parallel circuits",
      "Diodes and transistors"
    ],
    "intermediate": [
      "Amplifiers and filters",
      "Logic circuits",
      "PCB schematic and layout"
    ],
    "advanced": [
      "Motor drive electronics",
      "Switch-mode power supplies",
      "EMI/EMC and hardware validation"
    ],
    "projects": [
      "Build a regulated power supply",
      "Design a sensor signal-conditioning circuit",
      "Create a custom PCB"
    ],
    "related": [
      "Embedded systems",
      "Sensors & instrumentation",
      "Control & automation"
    ]
  },
  {
    "slug": "embedded-systems",
    "title": "Embedded systems",
    "icon": "▦",
    "tags": "Arduino · ESP32 · STM32",
    "desc": "Bring hardware to life with microcontrollers, firmware and connected devices.",
    "intro": "Embedded systems are the computing core inside machines. Learn how firmware interacts with hardware, reads sensors, controls actuators and communicates with other devices.",
    "topics": [
      "Microcontroller architecture",
      "Arduino",
      "ESP32",
      "STM32",
      "C and C++ firmware",
      "Timers and interrupts",
      "UART, SPI and I²C",
      "RTOS fundamentals"
    ],
    "beginner": [
      "Digital input and output",
      "Reading sensors",
      "Microcontroller programming basics"
    ],
    "intermediate": [
      "PWM and motor control",
      "Serial communication protocols",
      "Interrupt-driven firmware"
    ],
    "advanced": [
      "Real-time operating systems",
      "Low-power embedded design",
      "Firmware architecture and debugging"
    ],
    "projects": [
      "Build a sensor data logger",
      "Control a motor with PWM",
      "Create a Wi-Fi enabled monitoring node"
    ],
    "related": [
      "Electronics",
      "Programming & AI",
      "Sensors & instrumentation"
    ]
  },
  {
    "slug": "robotics",
    "title": "Robotics",
    "icon": "◎",
    "tags": "Kinematics · ROS · motion",
    "desc": "Explore robot arms, mobile robots, navigation and intelligent machines.",
    "intro": "Robotics combines mechanics, electronics, control and software into systems that sense and act. Start with robot structure and motion, then progress towards perception and autonomy.",
    "topics": [
      "Robot types and architectures",
      "Forward kinematics",
      "Inverse kinematics",
      "Robot dynamics",
      "Trajectory planning",
      "Mobile robotics",
      "ROS and ROS 2",
      "Computer vision and perception"
    ],
    "beginner": [
      "Robot components and coordinate frames",
      "Degrees of freedom",
      "Basic sensors and actuators"
    ],
    "intermediate": [
      "Forward and inverse kinematics",
      "Motion planning",
      "ROS 2 nodes and topics"
    ],
    "advanced": [
      "Robot dynamics and control",
      "SLAM and navigation",
      "Manipulation and perception"
    ],
    "projects": [
      "Build a 2-DOF robotic arm",
      "Create a line-following robot",
      "Simulate a mobile robot in ROS 2"
    ],
    "related": [
      "Mechanical systems",
      "Embedded systems",
      "Control & automation",
      "Programming & AI"
    ]
  },
  {
    "slug": "control-automation",
    "title": "Control & automation",
    "icon": "∿",
    "tags": "PID · PLC · SCADA",
    "desc": "Model, control and automate dynamic systems with confidence.",
    "intro": "Control engineering makes machines behave predictably. Study system models, feedback, stability and industrial automation from first principles to practical applications.",
    "topics": [
      "System modelling",
      "Transfer functions",
      "Time response",
      "Stability analysis",
      "PID control",
      "PLC programming",
      "SCADA and HMI",
      "Industrial communication"
    ],
    "beginner": [
      "Open-loop and closed-loop systems",
      "Feedback fundamentals",
      "Block diagrams"
    ],
    "intermediate": [
      "Transfer functions and response",
      "PID tuning",
      "PLC ladder logic"
    ],
    "advanced": [
      "State-space control",
      "Digital control systems",
      "Industrial automation architecture"
    ],
    "projects": [
      "Tune a simulated PID controller",
      "Build a tank-level control demo",
      "Create a PLC traffic-light sequence"
    ],
    "related": [
      "Electronics",
      "Embedded systems",
      "Simulation & digital twins"
    ]
  },
  {
    "slug": "programming-ai",
    "title": "Programming & AI",
    "icon": "⌘",
    "tags": "C++ · Python · computer vision",
    "desc": "Build the software and intelligence that connect machines to decisions.",
    "intro": "Software turns measurements and models into useful behaviour. Learn programming foundations and explore algorithms, data, machine learning and computer vision for intelligent machines.",
    "topics": [
      "Python programming",
      "C and C++",
      "Data structures",
      "Algorithms",
      "Numerical computing",
      "Machine learning",
      "Computer vision",
      "Edge AI"
    ],
    "beginner": [
      "Programming logic and variables",
      "Python fundamentals",
      "Functions and data structures"
    ],
    "intermediate": [
      "Object-oriented programming",
      "Numerical analysis",
      "Image processing"
    ],
    "advanced": [
      "Machine learning workflows",
      "Deep learning for vision",
      "Deploying models on edge devices"
    ],
    "projects": [
      "Write a sensor-data visualiser",
      "Build a colour-tracking vision demo",
      "Classify objects with a small vision model"
    ],
    "related": [
      "Robotics",
      "Embedded systems",
      "Simulation & digital twins"
    ]
  },
  {
    "slug": "sensors-instrumentation",
    "title": "Sensors & instrumentation",
    "icon": "◈",
    "tags": "Measurement · actuators · signals",
    "desc": "Give machines the ability to sense, measure and respond to the world.",
    "intro": "A machine can only respond well when it can measure the world. Explore sensing principles, measurement quality, signal conditioning, calibration and actuation.",
    "topics": [
      "Sensor fundamentals",
      "Temperature and pressure sensors",
      "Position and speed sensing",
      "Encoders and IMUs",
      "Load cells and strain gauges",
      "Signal conditioning",
      "Data acquisition",
      "Calibration and uncertainty"
    ],
    "beginner": [
      "Measurement units and accuracy",
      "Digital and analog sensors",
      "Reading sensor datasheets"
    ],
    "intermediate": [
      "Filtering and signal conditioning",
      "Encoder and IMU integration",
      "Calibration techniques"
    ],
    "advanced": [
      "Sensor fusion",
      "Measurement uncertainty analysis",
      "Industrial instrumentation systems"
    ],
    "projects": [
      "Build a temperature monitor",
      "Measure motor speed with an encoder",
      "Create an IMU-based orientation display"
    ],
    "related": [
      "Electronics",
      "Embedded systems",
      "Control & automation"
    ]
  },
  {
    "slug": "simulation-digital-twins",
    "title": "Simulation & digital twins",
    "icon": "⬡",
    "tags": "MATLAB · Simulink · Gazebo",
    "desc": "Test ideas virtually, visualize behaviour and learn before you build.",
    "intro": "Simulation lets engineers explore behaviour before committing to hardware. Build mathematical models, simulate mechanisms and control systems, and connect virtual models with real machines.",
    "topics": [
      "Engineering mathematics for simulation",
      "MATLAB fundamentals",
      "Simulink modelling",
      "Multibody dynamics",
      "Circuit simulation",
      "Finite element analysis",
      "Gazebo and robot simulation",
      "Digital twin concepts"
    ],
    "beginner": [
      "Modelling simple physical systems",
      "Plotting and interpreting data",
      "Simulation workflow basics"
    ],
    "intermediate": [
      "Simulink block diagrams",
      "Mechanical motion simulation",
      "Circuit and system co-simulation"
    ],
    "advanced": [
      "Model validation",
      "Real-time simulation",
      "Digital twin architecture"
    ],
    "projects": [
      "Simulate a mass-spring-damper system",
      "Model a DC motor response",
      "Create a simple robot simulation"
    ],
    "related": [
      "Mechanical systems",
      "Control & automation",
      "Robotics"
    ]
  },
  {
    "slug": "manufacturing-prototyping",
    "title": "Manufacturing & prototyping",
    "icon": "✣",
    "tags": "3D printing · CNC · fabrication",
    "desc": "Turn concepts into physical prototypes and practical engineering solutions.",
    "intro": "Manufacturing bridges digital design and physical products. Explore processes, design for manufacturing, additive fabrication, CNC machining and iterative prototyping.",
    "topics": [
      "Manufacturing processes",
      "3D printing",
      "CNC machining",
      "Laser cutting",
      "Design for manufacturing",
      "Metrology and inspection",
      "Assembly and fastening",
      "Rapid prototyping"
    ],
    "beginner": [
      "Workshop and manufacturing safety",
      "3D printing fundamentals",
      "Reading manufacturing drawings"
    ],
    "intermediate": [
      "FDM design guidelines",
      "CNC toolpaths",
      "Design for assembly"
    ],
    "advanced": [
      "Process planning and optimisation",
      "Precision metrology",
      "Prototype testing and iteration"
    ],
    "projects": [
      "3D print a sensor enclosure",
      "Design and fabricate a motor mount",
      "Build a small CNC plotter"
    ],
    "related": [
      "Mechanical systems",
      "Electronics",
      "Robotics"
    ]
  }
] as const;

export type Domain = (typeof domains)[number];
