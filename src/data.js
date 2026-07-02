import HeroImage from "/assets/sofian-hero.jpeg";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/cpp.png";
import Tools4 from "/assets/tools/python2.png";
import Tools5 from "/assets/tools/kicad.png";
import Tools6 from "/assets/tools/webots.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/ros2.jpg";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/FreeCAD.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "C++",
    ket: "Programming Language",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Python",
    ket: "Programming Language",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "KiCad",
    ket: "EDA Software",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Webots",
    ket: "Robot Simulation",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "ROS2",
    ket: "Robot Operating System",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Canva",
    ket: "Design App",
    dad: "1000",
  },

  {
    id: 11,
    gambar: Tools11,
    nama: "FreeCAD",
    ket: "Mechanical CAD Design",
    dad: "1100",
  },
];

import Proyek1 from "/assets/proyek/proyek1.png";
import Proyek2 from "/assets/proyek/proyek2.png";
import Proyek3 from "/assets/proyek/proyek3.png";
import Proyek4 from "/assets/proyek/proyek4.jpeg";
import Proyek5 from "/assets/proyek/proyek5.png";
import Proyek6 from "/assets/proyek/proyek6.png";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "AMR_Robot-Trash-Collector-Simple-PCB",
    desk: "a prototype for an autonomous trash collection robot designed to streamline waste pickup in public spaces and improve environmental cleanliness",
    tools: ["KiCad", "C++", "FreeCAD"],
    link: "https://github.com/Lukikato101/AMR_Robot-Trash-Collector-Simple-PCB",
    dad: "200",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "WeversAI - Web Company Profile",
    desk: "WeversAI is a web-based company AI Integrated  profile that showcases the company's services, team, and portfolio. It is designed to provide an engaging and informative experience for visitors.",
    tools: ["Loveable", "ReactJS", "AI Developer"],
    link: "https://github.com/Lukikato101/WeversAI",
    dad: "300",
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Pymverse Drone Computer Vision",
    desk: "computer vision drone simulation project that combines PySimverse, OpenCV, and MediaPipe to perform autonomous flight missions such as line following, gesture control, color detection, and pose-based interaction.",
    tools: ["Python", "OpenCV", "MediaPipe"],
    link: "https://github.com/Lukikato101/SimVision-Drone",
    dad: "400",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "IoT Auto Watering System with Arduino and ESP8266 Blynk Monitoring-",
    desk: "An IoT-based automatic plant watering system using Arduino for control and ESP8266 for real-time monitoring via Blynk. The system detects soil moisture and automatically activates a water pump while sending live data to a mobile dashboard.",
    tools: ["ReactJS", "FastAPI", "Postgresql", "Arduino UNO", "ESP8266"],
    link: "https://github.com/Lukikato101/IoT-Auto-Watering-System-with-Arduino-and-ESP8266-Blynk-Monitoring-",
    dad: "500",
  },
  {
    id: 5,
    gambar: Proyek5,
    nama: "ESP32-Multi-Protocol-Embedded-Board",
    desk: "A compact embedded hardware project built around ESP32, designed for flexible wireless and expandable applications.",
    tools: ["KIcad","PCB & Schematic Design"],
    link: "https://github.com/Lukikato101/ESP32-Multi-Protocol-Embedded-Board",
    dad: "600",
  },
  {
    id: 6,
    gambar: Proyek6,
    nama: "line-follower-robot-arduino",
    desk: "About Embedded robotics project featuring Arduino-based motor control, five-sensor line tracking, proportional steering, recovery logic, hardware documentation, and Webots simulation.",
    tools: ["Arduino", "Webots", "C++"],
    link: "https://github.com/Lukikato101/line-follower-robot-arduino",
    dad: "700",
  },
];

// Additional portfolio data: main project (coming soon), education, certifications, skills
import ProyekComing from "/assets/proyek/proyek1.png";

export const listProyekExtra = [
  {
    id: 7,
    gambar: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    nama: "AstraForge AMR — Smart Warehouse Companion",
    desk: "Coming Soon — an autonomous mobile robot concept for warehouse automation, designed to move with precision and support modern logistics workflows.",
    tools: ["ROS2", "C++", "Webots"],
    link: "",
    status: "Coming Soon",
    featured: true,
    featuredImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    dad: "800",
  },
];

export const listEducation = [
  {
    id: 1,
    level: "SD",
    school: "SD NEGERI 3 BATANG",
    period: "2015 - 2021",
  },
  {
    id: 2,
    level: "SMP",
    school: "SMP NEGERI 3 BATANG",
    period: "2021 - 2024",
  },
  {
    id: 3,
    level: "SMK",
    school: "SMK NEGERI 1 BATANG",
    period: "2024 - Present",
    note: "Currently enrolled",
  },
];

export const listCertifications = [
  {
    id: 1,
    title: "English C1 (Busuu)",
    issuer: "Busuu",
    note: "Certificate file available in public/assets/certifications/ or view on LinkedIn",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=640&q=80",
    file: "/assets/certifications/whatsapp-cert.jpeg",
    linkedIn: "https://www.linkedin.com/in/sofian-hidayat-a8052b282?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: 2,
    title: "Japanese B2 (Busuu)",
    issuer: "Busuu",
    note: "Certificate file available in public/assets/certifications/ or view on LinkedIn",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=640&q=80",
    file: "/assets/certifications/mimo-certificates-125.pdf",
    linkedIn: "https://www.linkedin.com/in/sofian-hidayat-a8052b282?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
];

export const skills = {
  languages: [
    {
      id: 1,
      name: "English",
      passive: "Strong",
      active: "Conversational",
    },
    {
      id: 2,
      name: "Indonesian",
      level: "Native",
      notes: "Full professional fluency and everyday communication",
    },
    {
      id: 3,
      name: "Japanese",
      level: "JLPT N3",
      notes: "See certifications for Busuu placements and uploaded certificate files",
    },
  ],
  technical: [
    "ROS2",
    "C++",
    "Python",
    "React",
    "Webots",
    "KiCad",
  ],
};
