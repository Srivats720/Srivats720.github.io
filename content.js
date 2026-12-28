/* ==========================================================================
   YOUR CONTENT LIVES HERE. This is the only file you need to edit.
   - To add a project: copy one { ... } block in `projects`, paste it at the top
     of the list, and change the text. Add `selected: true` to show it under
     "Selected projects"; leave it out for "Other projects". On-going ones sort first.
   - To add an experience: same idea, in `experience`.
   - status: "ongoing" or "completed"  (ongoing shows a pulsing badge)
   - Optional per project: `progress` (checklist), `links` (buttons), `diagram: "systolic"`.
   - Save, refresh the page. No build step.
   ========================================================================== */

window.SITE = {
  name: "Srivatsav Sundaresan",
  tagline: "Honors ECE student at Oregon State, working on chip design from transistors to RTL.",
  intro:
    "I'm an Honors ECE student at Oregon State, and I like working on both sides of the board. On the chip side, I design CMOS circuits and layouts in Cadence, and write RTL in SystemVerilog. On the board side, I design PCBs in KiCad and write firmware for embedded systems like ESP32. I'm looking for 2027 internships in VLSI, digital design, and validation.",
  focus: ["VLSI", "Digital design", "CMOS layout", "PCB design", "Embedded systems", "Semiconductor processing", "Validation"],
  location: "Corvallis, OR",
  graduation: "Expected June 2028",
  contact: {
    email: "srivatsav.sr2@gmail.com",
    linkedin: "https://linkedin.com/in/srivatsavs",
    github: "https://github.com/Srivats720",
    resume: "resume.pdf" // e.g. "resume.pdf" after you drop the file next to index.html. Empty hides the button.
  },

  education: [
    {
      school: "Oregon State University",
      degree: "Honors B.S. in Electrical and Computer Engineering, Minor in Computer Science",
      dates: "2024 – Expected June 2028",
      highlight: "Accelerated master's program",
      note: "Energy-Efficient VLSI · Semiconductor Processing · Digital Logic Design (FPGA) · Electronics 1 and 2 · Foundations of DSP · Computer Organization"
    }
  ],

  /* ---------- PROJECTS (newest first) ---------- */
  projects: [
    {
      title: "Tensor Processing Unit (RTL to GDSII)",
      selected: true,
      status: "ongoing",
      dates: "Dec 2026 – Present",
      summary:
        "Building a small TPU-style matrix engine from scratch: an 8-bit multiply-accumulate processing element, then a systolic array, taken through simulation toward place and route.",
      bullets: [
        "Worked through the ML math and TPU architecture first, then drew block and flow diagrams before writing any RTL.",
        "Writing the SystemVerilog myself: a signed 8×8 multiplier, an 8-bit register with load and synchronous reset, a multiply-accumulate unit with a 32-bit sum register, and a complete processing element, each with a self-checking testbench.",
        "Simulating with Cadence Xcelium."
      ],
      progress: [
        { label: "ML math", done: true },
        { label: "Architecture", done: true },
        { label: "Block diagrams", done: true },
        { label: "PE: mul8, reg8, MAC", done: true },
        { label: "Systolic array", done: false },
        { label: "Synthesis, place and route", done: false }
      ],
      tags: ["SystemVerilog", "Cadence Xcelium", "Systolic array", "Computer architecture"],
      diagram: "systolic",
      links: []
    },
    {
      title: "4-Bit ALU in 0.18 µm CMOS",
      page: "alu.html",
      selected: true,
      status: "completed",
      dates: "Fall 2026",
      summary:
        "A hierarchical 4-bit ALU designed at the transistor level in Cadence Virtuoso for ECE 471/571 Energy-Efficient VLSI, with full layout and verification.",
      bullets: [
        "Static CMOS design with add, subtract, 4-bit multiply, AND, OR, XOR, and pass operations selected by a 3-bit opcode, plus overflow detection.",
        "Completed layout and routing, then fixed DRC and LVS errors.",
        "Measured propagation delays in Spectre: full adder about 102 ps (carry) and 163 ps (sum) at 5 fF; flip-flop clock-to-Q about 190 ps (rise) and 206 ps (fall) at 50 fF."
      ],
      tags: ["Cadence Virtuoso", "Spectre", "Static CMOS", "DRC/LVS", "Timing analysis"],
      links: []
    },
    {
      title: "MOSFET and MOS Capacitor Fabrication",
      page: "fab.html",
      selected: true,
      status: "completed",
      dates: "Sep 2026 – Dec 2026",
      summary: "Fabricated devices in the OSU cleanroom and measured them.",
      bullets: [
        "Fabricated MOSFETs and MOS capacitors in the cleanroom, with the emphasis on MOSFETs.",
        "Characterized the capacitors with C-V sweeps and the MOSFETs with I-V sweeps on a probe station."
      ],
      tags: ["Cleanroom", "Semiconductor processing", "Device testing"],
      links: []
    },
    {
      title: "Senior Capstone: GPS-Based Autonomous Guidance",
      page: "capstone.html",
      status: "ongoing",
      dates: "2026 – 2027",
      summary:
        "Team project building a GPS-guided autonomous platform for a low-speed electric vehicle using RTK-GNSS positioning.",
      bullets: [
        "Worked on the 4-layer RTK base station PCB and the rover PCB (in progress).",
        "On the GPS team, covering GNSS positioning and how it integrates into the vehicle."
      ],
      tags: ["RTK-GNSS", "KiCad", "PCB design", "RF"],
      links: []
    },
    {
      title: "Custom 16-Bit CPU",
      selected: true,
      status: "completed",
      dates: "Mar 2025 – May 2025",
      summary: "A 16-bit Harvard CPU for a custom instruction set, written in SystemVerilog and run on an FPGA.",
      bullets: [
        "Designed the program counter, instruction register, accumulator, ALU, and an FSM control unit.",
        "Tested and debugged on FPGA, with 95% of instructions working."
      ],
      tags: ["SystemVerilog", "FPGA", "Computer architecture"],
      links: []
    },
    {
      title: "Two-Axis SCARA Robotic Arm",
      status: "completed",
      dates: "Apr 2026 – Jun 2026",
      summary: "A drawing arm on a custom KiCad PCB with an ESP32.",
      bullets: [
        "NEMA-17 steppers, TMC2209 drivers, and a physical E-stop; tested and debugged the hardware and firmware together.",
        "Low-latency C++ firmware for motor control and a Python GUI that converts freehand drawings to G-code."
      ],
      tags: ["ESP32", "C++", "Python", "KiCad"],
      links: []
    },
    {
      title: "Custom ESP32-S3 Dev Board",
      page: "devboard.html",
      status: "completed",
      dates: "Jul 2026 – Aug 2026",
      summary: "A development board designed from schematic to layout in KiCad.",
      bullets: [
        "USB-C power, LDO regulation, boot and reset circuitry, and GPIO breakout; tested and validated the board."
      ],
      tags: ["KiCad", "PCB design", "ESP32-S3"],
      links: []
    }
  ],

  /* ---------- EXPERIENCE (newest first) ----------
     type: "Employment" or "Research" shows as a label.
     Use `bullets` for a simple entry, or `subroles` (title + bullets) to group several courses under one job. */
  experience: [
    {
      role: "Undergraduate Learning Assistant",
      org: "OSU College of Engineering",
      type: "Employment",
      dates: "Jan 2025 – Present",
      subroles: [
        {
          title: "Junior Design 2 (current)",
          bullets: [
            "Debug 100+ circuit and PCB faults across 45+ students per lab section.",
            "Review student KiCad designs and physical design for the Two-Axis SCARA Robotic Arm project, the oscilloscope project, and the timer counter project."
          ]
        },
        {
          title: "Electrical Fundamentals 1 and 2",
          bullets: [
            "Lead two weekly 110-minute labs for 25 students, teaching fundamental DC and AC circuits."
          ]
        },
        {
          title: "Data Structures and Algorithms",
          bullets: [
            "Lead weekly labs teaching fundamental data structures in computer science."
          ]
        }
      ]
    },
    {
      role: "Summer Orientation Leader",
      org: "OSU New Student Onboarding",
      type: "Employment",
      dates: "Summer 2026",
      bullets: [
        "Led incoming students through their first days at OSU as a member of the new student onboarding team.",
        "Took responsibility for the group's experience: welcoming students, answering questions, and keeping them on schedule and connected to campus resources.",
        "Worked with the rest of the onboarding team to run orientation sessions smoothly and make new students feel they belong.",
        "Built leadership, public speaking, and teamwork skills by guiding people through an unfamiliar, high-stakes transition."
      ]
    },
    {
      role: "Undergraduate Research Assistant",
      org: "Sensors and Integrated Microelectronics Lab",
      type: "Research",
      dates: "May 2026 – Present",
      bullets: [
        "Wrote MATLAB and Python signal processing code to analyze an impedance-based cell cytometry device and pull detection events out of noisy data.",
        "Validated device performance with styrofoam beads that simulate cells, analyzing results across test runs."
      ]
    },
    {
      role: "Undergraduate Research Assistant",
      org: "Advanced Manufacturing and Photonics Lab",
      type: "Research",
      dates: "Mar 2025 – Present",
      bullets: [
        "Developed flexible photodetectors in a three-person team, from CAD modeling through IDS Aerosol Jet Printing to electrical and optical testing.",
        "Traced fabrication errors to their causes and troubleshot the printer hardware independently."
      ]
    }
  ],

  /* ---------- SKILLS ---------- */
  skills: [
    { group: "Languages and software", items: ["Python", "C", "C++", "MATLAB", "SystemVerilog", "AVR Assembly", "Linux", "Git", "GitHub", "MySQL", "MongoDB", "React", "Flask"] },
    { group: "Chip design and EDA", items: ["Cadence Virtuoso", "Spectre", "Calibre DRC/LVS", "Cadence Xcelium", "FPGA", "Schematic capture", "PCB design (KiCad)"] },
    { group: "Hardware and test", items: ["Oscilloscope", "Hardware debugging and validation", "Electronic circuit design", "DC/AC analysis", "Soldering", "Printed electronics", "Semiconductor manufacturing (MOS capacitors, MOSFETs)", "Four-point probe"] },
    { group: "Soft skills", items: ["Teaching", "Leadership", "Research", "Teamwork", "Training", "Time management"] }
  ]
};
