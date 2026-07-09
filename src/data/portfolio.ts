export const profile = {
  name: "Ryan Erickson",
  title: "Computer Science Student & Embedded Software Engineer",
  location: "Prior Lake, MN",
  summary:
    "CS student at Purdue University (Systems Software track) focused on embedded systems, firmware, and robotics. Interned twice at Rockwell Automation building firmware for industrial motor controllers, and co-founded a robotics startup building low-cost robotic arms.",
  email: "ericks65@purdue.edu",
  phone: "612-860-5585",
  links: {
    github: "https://github.com/RyanErickson680",
    linkedin: "https://linkedin.com/in/ryanerickson680",
    site: "https://ryanerickson.cv",
  },
  resumeUrl: "/resume/Ryan-Erickson-Resume.pdf",
  tagline: "building firmware and control systems for machines that move",
  eyebrow: "Embedded Software / Robotics",
  stats: [
    { label: "Status", value: "Purdue CS '26" },
    { label: "Location", value: "Prior Lake, MN" },
    { label: "Focus", value: "Firmware · Robotics" },
    { label: "Track", value: "Systems Software" },
  ],
};

export const experience = [
  {
    company: "Rockwell Automation",
    role: "Embedded Software Engineer Intern",
    location: "Chelmsford, MA",
    period: "May 2026 – August 2026",
    bullets: [
      "Developed enhancements to an internal firmware debugging utility for MagneMotion industrial motor systems, expanding symbol mapping capabilities and improving developer diagnostics",
      "Implemented 32-bit address support within the embedded datastream framework, enabling compatibility with larger firmware memory spaces",
      "Investigated and resolved low-level firmware issues, including memory corruption defects, through root-cause analysis and debugging",
    ],
  },
  {
    company: "Rockwell Automation",
    role: "Embedded Software Engineer Intern",
    location: "Eden Prairie, MN",
    period: "May 2025 – August 2025",
    bullets: [
      "Collaborated with a team of engineers to develop and refine firmware for industrial motor controllers",
      "Integrated a debugging and logging utility to capture function calls and interrupt activity in virtual address space tasks",
      "Diagnosed and corrected boot process defects that had previously caused controller failures in the field",
      "Implemented a network communication optimization increasing data transfer speed by 10x",
    ],
  },
  {
    company: "Loon Industries Robotics",
    role: "Co-Founder",
    location: "Remote",
    period: "August 2025 – Present",
    bullets: [
      "Co-founded a consumer robotics company providing low-cost, high-performance robotic arms for students, hobbyists, and researchers",
      "Designed and built the motion control system for two prototype 5-DOF arms, integrating encoders, motors, drivers, and MCU for closed-loop control",
      "Built multiple iterations of firmware to manage low-level motor control and high-level motion planning, including bare-metal and FreeRTOS-based systems",
    ],
  },
  {
    company: "Hack the Future Purdue",
    role: "Full-Stack Developer / Technical Director",
    location: "West Lafayette, IN",
    period: "September 2023 – Present",
    bullets: [
      "Oversee planning, development, and cloud hosting of 10 web-based applications a year for nonprofit organizations",
      "Built scheduling software for a local YWCA organization using the MERN stack",
      "Taught recurring workshops on full-stack development to over 100 students",
    ],
  },
  {
    company: "Autonomous Robotics Club",
    role: "Vision Systems and Controls Developer",
    location: "Purdue University",
    period: "September 2024 – May 2025",
    bullets: [
      "Developed LiDAR-based perception and navigation software for an experimental quadruped-to-drone robotics platform",
      "Designed ROS2 software integrating controls, sensors, and autonomous navigation",
      "Integrated environmental detection into a Gazebo simulation for prototyping",
    ],
  },
];

export const projects = [
  {
    name: "Adaptive Robotic Arm",
    period: "August – December 2025",
    stack: ["Embedded C/C++", "Motor Control"],
    description:
      "Multi-joint robotic arm capable of precise, programmable movement. Embedded control software drives stepper motors through microcontroller interfaces, with inverse kinematics for accurate end-effector positioning and motor current feedback for responsive position holding.",
    links: {},
  },
  {
    name: "Loon Industries Robotic Arms",
    period: "August 2025 – Present",
    stack: ["Motion Control", "FreeRTOS", "Sensor Integration"],
    description:
      "Two prototype 5-DOF robotic arms with closed-loop motion control, integrating encoders, motors, and drivers. Firmware built in both bare-metal and FreeRTOS-based iterations for low-level control and high-level motion planning.",
    links: {},
  },
  {
    name: "YWCA Scheduling Platform",
    period: "2023 – Present",
    stack: ["MERN", "React", "MongoDB", "Express"],
    description:
      "Scheduling software built for a local YWCA nonprofit, connecting a React frontend to a MongoDB/Express backend for persistent scheduling data. Built as part of Hack the Future Purdue.",
    links: {},
  },
  {
    name: "Quadruped-to-Drone Perception",
    period: "September 2024 – May 2025",
    stack: ["ROS2", "LiDAR", "Gazebo"],
    description:
      "LiDAR-based perception and navigation software for an experimental quadruped-to-drone robotics platform, with ROS2 integration for controls, sensors, and autonomous navigation.",
    links: {},
  },
];

export const skills = {
  Languages: ["C", "C++", "Python", "Java", "HTML/CSS", "JavaScript", "R", "x86-64 Assembly"],
  "Developer Tools": ["Git/GitHub", "VS Code", "Vim", "IntelliJ", "Agile", "Jira"],
  Other: [
    "OpenCV",
    "MERN",
    "Arduino",
    "Raspberry Pi",
    "UNIX",
    "Linux",
    "ROS/ROS2",
    "3D Design",
    "AWS",
    "RTOS",
    "TensorFlow",
    "Sensor Integration",
    "Motion Control",
    "Embedded Systems",
  ],
};

export const education = {
  school: "Purdue University",
  degree: "Bachelor of Science in Computer Science (In progress) — Systems Software Track",
  gpa: "3.63",
  location: "West Lafayette, IN",
  period: "September 2023 – December 2026",
  coursework: [
    "Data Structures and Algorithms",
    "Intro to Robotics",
    "Programming in C",
    "Embedded Systems",
    "Operating Systems",
    "Systems Programming",
    "Computer Networks",
  ],
};
