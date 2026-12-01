import type { TestPaper } from "../types";

/**
 * NEET UG Physics (Class 11 + 12 combined) - Test 8, 60 MCQs.
 * Built on the question patterns that NEET has repeated most often over the years.
 * The questions follow these patterns with fresh numbers and wording, and are not copies of
 * past papers.
 * Register it in ../index.ts. Scoring: +4 correct, -1 wrong, 0 not attempted.
 * Constants used: g = 10 m/s², R = 8.3 J/mol K, e = 1.6 × 10⁻¹⁹ C, h = 6.6 × 10⁻³⁴ J s,
 * c = 3 × 10⁸ m/s, R_H = 1.1 × 10⁷ m⁻¹, m_p = 1.67 × 10⁻²⁷ kg.
 */
const paper: TestPaper = {
  id: "physics-test-8",
  title: "Physics (Class 11 + 12) - Test 8 (PYQ Pattern)",
  durationMinutes: 60,
  questions: [
    // ---------- Units, Dimensions & Errors ----------
    {
      id: "q1",
      question: "The dimensional formula of gravitational potential is",
      options: ["[L²T⁻²]", "[LT⁻²]", "[ML²T⁻²]", "[MLT⁻¹]"],
      correctIndex: 0,
      explanation: "Gravitational potential is the work done per unit mass, so V = [ML²T⁻²]/[M] = [L²T⁻²]. (B) is acceleration. (C) is energy. (D) is momentum.",
      difficulty: "easy",
    },
    {
      id: "q2",
      question: "A physical quantity is given by P = a³b²/(c√d). The percentage errors in a, b, c and d are 1%, 2%, 3% and 4% respectively. The maximum percentage error in P is",
      options: ["10%", "14%", "12%", "8%"],
      correctIndex: 2,
      explanation: "ΔP/P = 3(1) + 2(2) + 3 + ½(4) = 3 + 4 + 3 + 2 = 12%. (A) and (D) leave out one of the terms. (B) takes the power of d as 1 instead of ½ in the last term.",
      difficulty: "medium",
    },

    // ---------- Kinematics ----------
    {
      id: "q3",
      question: "The position of a particle moving along a straight line is x = t³ − 6t² + 9t (SI units). The particle is momentarily at rest at",
      options: ["t = 0 and 3 s", "t = 1 s and 2 s", "t = 2 s and 3 s", "t = 1 s and 3 s"],
      correctIndex: 3,
      explanation: "v = dx/dt = 3t² − 12t + 9 = 3(t − 1)(t − 3), which is zero at t = 1 s and t = 3 s. (A), (B) and (C) include times at which v ≠ 0.",
      difficulty: "medium",
    },
    {
      id: "q4",
      question: "Two projectiles are launched with the same speed at angles θ and (90° − θ) to the horizontal. The ratio of their maximum heights is",
      options: ["1 : 1", "tan²θ : 1", "sin θ : cos θ", "cot θ : 1"],
      correctIndex: 1,
      explanation: "H ∝ sin²(launch angle), so H₁/H₂ = sin²θ/sin²(90° − θ) = sin²θ/cos²θ = tan²θ. (A) is the ratio of the ranges. (C) and (D) forget the squares.",
      difficulty: "medium",
    },
    {
      id: "q5",
      question: "A boat with a speed of 5 m/s in still water is to cross a river 200 m wide flowing at 3 m/s, along the shortest path (straight across). The time taken is",
      options: ["50 s", "40 s", "25 s", "60 s"],
      correctIndex: 0,
      explanation: "To go straight across, the boat is aimed upstream so that the crossing speed is √(5² − 3²) = 4 m/s, and the time is 200/4 = 50 s. (B) uses a speed of 5 m/s. (C) and (D) are wrong.",
      difficulty: "medium",
    },

    // ---------- Laws of Motion ----------
    {
      id: "q6",
      question: "A 4 kg block on a smooth horizontal table is connected by a light string over a frictionless pulley at the edge to a 1 kg block hanging vertically. The acceleration of the system is",
      options: ["1 m/s²", "2.5 m/s²", "4 m/s²", "2 m/s²"],
      correctIndex: 3,
      explanation: "a = m₂g/(m₁ + m₂) = (1 × 10)/(4 + 1) = 2 m/s². (A) and (B) are wrong. (C) would be the case if the mass on the table were 1.5 kg.",
      difficulty: "easy",
    },
    {
      id: "q7",
      question: "A machine gun fires 10 bullets per second, each of mass 20 g, with a speed of 500 m/s. The average force that the gun exerts on the person holding it is",
      options: ["50 N", "100 N", "200 N", "10 N"],
      correctIndex: 1,
      explanation: "The force is the rate of change of momentum: F = n m v = 10 × 0.02 × 500 = 100 N. (A) and (C) are half and double. (D) is wrong.",
      difficulty: "easy",
    },

    // ---------- Work, Energy & Power ----------
    {
      id: "q8",
      question: "A 1 kg body is dropped from a height of 10 m. Its kinetic energy when it is 4 m above the ground is",
      options: ["40 J", "100 J", "60 J", "30 J"],
      correctIndex: 2,
      explanation: "The body has fallen 6 m, so KE = mgΔh = 1 × 10 × 6 = 60 J. (A) is the potential energy at that point. (B) is the total energy. (D) is wrong.",
      difficulty: "easy",
    },
    {
      id: "q9",
      question: "A variable force F = 3x² N acts on a particle as it moves from x = 0 to x = 2 m. The work done is",
      options: ["6 J", "12 J", "8 J", "24 J"],
      correctIndex: 2,
      explanation: "W = ∫F dx = ∫₀² 3x² dx = [x³]₀² = 8 J. (A) and (B) come from using F at x = 2 times the distance or similar slips. (D) is wrong.",
      difficulty: "easy",
    },

    // ---------- Rotational Motion ----------
    {
      id: "q10",
      question: "The moment of inertia of a solid sphere of mass M and radius R about a tangent to its surface is",
      options: ["7MR²/5", "2MR²/5", "MR²", "3MR²/2"],
      correctIndex: 0,
      explanation: "By the parallel axis theorem, I = (2/5)MR² + MR² = 7MR²/5. (B) is the value about a diameter. (C) and (D) are for other bodies (a ring, and a disc about a tangent).",
      difficulty: "easy",
    },
    {
      id: "q11",
      question: "A tangential force of 10 N acts at the rim of a disc of radius 0.2 m and moment of inertia 0.1 kg m². The angular acceleration is",
      options: ["10 rad/s²", "20 rad/s²", "2 rad/s²", "40 rad/s²"],
      correctIndex: 1,
      explanation: "τ = FR = 10 × 0.2 = 2 N m, so α = τ/I = 2/0.1 = 20 rad/s². (A) divides F by I. (C) is the torque. (D) is wrong.",
      difficulty: "easy",
    },
    {
      id: "q12",
      question: "A ring rolls without slipping on a horizontal surface. The ratio of its translational kinetic energy to its rotational kinetic energy is",
      options: ["1 : 2", "2 : 1", "2 : 3", "1 : 1"],
      correctIndex: 3,
      explanation: "For a ring, I = MR² and v = ωR, so KE_rot = ½MR²ω² = ½Mv², which equals KE_trans. The ratio is 1 : 1. (A) is for a disc, with the inverse. (B) is for a disc. (C) is wrong.",
      difficulty: "medium",
    },

    // ---------- Gravitation ----------
    {
      id: "q13",
      question: "The time period of a satellite revolving very close to the surface of a planet depends only on",
      options: ["the mass of the planet", "the radius of the planet", "the mean density of the planet", "none of these quantities"],
      correctIndex: 2,
      explanation: "T = 2π√(R³/GM), and with M = (4/3)πR³ρ this becomes T = √(3π/Gρ), which depends only on the density. (A) and (B) are not enough alone. (D) is wrong.",
      difficulty: "medium",
    },
    {
      id: "q14",
      question: "A body weighs 72 N on the surface of the Earth. Its weight at a height equal to half the radius of the Earth above the surface is",
      options: ["24 N", "32 N", "36 N", "48 N"],
      correctIndex: 1,
      explanation: "g' = g(R/(R + R/2))² = g(2/3)² = 4g/9, so the weight is 72 × 4/9 = 32 N. (A) is 72/3. (C) is half. (D) is 2/3 of the weight, from forgetting to square.",
      difficulty: "medium",
    },
    {
      id: "q15",
      question: "The gravitational potential at the surface of the Earth is approximately (g = 10 m/s², R = 6.4 × 10⁶ m)",
      options: ["−6.4 × 10⁷ J/kg", "−6.4 × 10⁶ J/kg", "+6.4 × 10⁷ J/kg", "−3.2 × 10⁷ J/kg"],
      correctIndex: 0,
      explanation: "V = −GM/R = −gR = −10 × 6.4 × 10⁶ = −6.4 × 10⁷ J/kg. (B) is off by a factor of 10. (C) has the wrong sign. (D) is half, which is −gR/2.",
      difficulty: "easy",
    },

    // ---------- Properties of Matter ----------
    {
      id: "q16",
      question: "A steel wire of length 2 m and cross-sectional area 10⁻⁶ m² has a Young's modulus of 2 × 10¹¹ N/m². The force constant of the wire is",
      options: ["10³ N/m", "10⁴ N/m", "10⁶ N/m", "10⁵ N/m"],
      correctIndex: 3,
      explanation: "From F = (YA/L)Δl, k = YA/L = (2 × 10¹¹ × 10⁻⁶)/2 = 10⁵ N/m. (A), (B) and (C) are off by powers of ten.",
      difficulty: "medium",
    },
    {
      id: "q17",
      question: "A tank of height H is full of water, and a small hole is made in its side at a depth h below the water surface. The horizontal range of the water jet on the ground is maximum when",
      options: ["h = H/4", "h = H/2", "h = 3H/4", "h = H"],
      correctIndex: 1,
      explanation: "The range is x = 2√(h(H − h)), and h(H − h) is maximum at h = H/2. (A) and (C) give a smaller range, and they give the same range for each other. (D) gives zero range.",
      difficulty: "medium",
    },
    {
      id: "q18",
      question: "A solid block of volume 100 cm³ and density 2.5 g/cm³ is weighed while fully immersed in water. Its apparent weight is",
      options: ["1.5 N", "2.5 N", "1 N", "0.5 N"],
      correctIndex: 0,
      explanation: "The true weight is 250 g × 10 = 2.5 N, and the buoyant force is the weight of 100 cm³ of water = 1 N, so the apparent weight is 1.5 N. (B) is the weight in air. (C) is the buoyant force. (D) is wrong.",
      difficulty: "medium",
    },

    // ---------- Thermal Properties & Thermodynamics ----------
    {
      id: "q19",
      question: "A layer of ice 1 cm thick forms on a lake in 1 hour. Assuming that the conditions remain the same, the additional time taken for the thickness to grow from 1 cm to 2 cm is",
      options: ["1 h", "2 h", "4 h", "3 h"],
      correctIndex: 3,
      explanation: "The time to form a thickness x is proportional to x², so 2 cm needs 4 h in total, and the additional time after the first 1 h is 3 h. (A) and (B) assume that t ∝ x or similar. (C) is the total time.",
      difficulty: "hard",
    },
    {
      id: "q20",
      question: "A cyclic process of an ideal gas is a triangle on the P–V diagram, with a base of 2 × 10⁻³ m³ (volume axis) and a height of 4 × 10⁵ Pa (pressure axis). The work done in one cycle is",
      options: ["200 J", "800 J", "400 J", "1600 J"],
      correctIndex: 2,
      explanation: "The work done in a cycle is the enclosed area = ½ × 2 × 10⁻³ × 4 × 10⁵ = 400 J. (A) is half of it. (B) is the area of the rectangle. (D) is wrong.",
      difficulty: "easy",
    },
    {
      id: "q21",
      question: "For a gas with γ = 1.4, the molar specific heat at constant volume is",
      options: ["1.5R", "2.5R", "3.5R", "R"],
      correctIndex: 1,
      explanation: "Cv = R/(γ − 1) = R/0.4 = 2.5R. (A) is for a monoatomic gas, with γ = 5/3. (C) is Cp for this gas. (D) is the value of Cp − Cv.",
      difficulty: "easy",
    },
    {
      id: "q22",
      question: "The heat required to raise the temperature of one mole of a monoatomic ideal gas from 300 K to 400 K at constant volume is (R = 8.3 J/mol K)",
      options: ["1245 J", "830 J", "2075 J", "415 J"],
      correctIndex: 0,
      explanation: "Q = nCvΔT = 1 × (3/2)(8.3)(100) = 1245 J. (B) is RΔT. (C) is for a constant pressure process, (5/2)RΔT. (D) is wrong.",
      difficulty: "easy",
    },

    // ---------- Kinetic Theory ----------
    {
      id: "q23",
      question: "At the same temperature, the average translational kinetic energy of a helium molecule compared with that of an oxygen molecule is",
      options: ["greater", "less", "the same", "zero"],
      correctIndex: 2,
      explanation: "The average translational KE per molecule is (3/2)kT, which depends only on the temperature and not on the mass. (A) and (B) confuse energy with speed, since helium is faster. (D) is wrong.",
      difficulty: "easy",
    },
    {
      id: "q24",
      question: "The rms speed of hydrogen molecules at 27 °C equals the rms speed of oxygen molecules at a temperature of (molar masses: H₂ = 2, O₂ = 32)",
      options: ["300 K", "1200 K", "2400 K", "4800 K"],
      correctIndex: 3,
      explanation: "v_rms ∝ √(T/M), so T_O/M_O = T_H/M_H gives T_O = 300 × 32/2 = 4800 K. (A) would be for equal masses. (B) and (C) forget part of the ratio.",
      difficulty: "medium",
    },

    // ---------- Oscillations & Waves ----------
    {
      id: "q25",
      question: "In simple harmonic motion, the phase difference between the displacement and the acceleration is",
      options: ["π", "π/2", "0", "π/4"],
      correctIndex: 0,
      explanation: "a = −ω²x, so the acceleration is always opposite to the displacement, a phase difference of π. (B) is the phase difference between the displacement and the velocity. (C) and (D) are wrong.",
      difficulty: "easy",
    },
    {
      id: "q26",
      question: "A mass hung from a vertical spring stretches it by 10 cm at equilibrium. If the mass is set into small vertical oscillations, the time period is approximately (g = 10 m/s²)",
      options: ["0.314 s", "1.256 s", "0.1 s", "0.628 s"],
      correctIndex: 3,
      explanation: "T = 2π√(m/k) = 2π√(x/g) = 2π√(0.1/10) = 2π × 0.1 ≈ 0.628 s. (A) is half. (B) is double. (C) is √(x/g), without the factor 2π.",
      difficulty: "medium",
    },
    {
      id: "q27",
      question: "A simple pendulum has a time period of 2 s at a place where g = π² m/s². Its length is",
      options: ["0.5 m", "2 m", "1 m", "4 m"],
      correctIndex: 2,
      explanation: "From T = 2π√(l/g), l = gT²/4π² = π² × 4/(4π²) = 1 m. (A), (B) and (D) are wrong values.",
      difficulty: "easy",
    },
    {
      id: "q28",
      question: "A travelling wave is given by y = 0.02 sin[2π(10t − x/2)] in SI units. The speed of the wave is",
      options: ["10 m/s", "20 m/s", "5 m/s", "40 m/s"],
      correctIndex: 1,
      explanation: "Here ω = 20π and k = π, so v = ω/k = 20 m/s. Equivalently, f = 10 Hz and λ = 2 m. (A) is the frequency. (C) and (D) are wrong.",
      difficulty: "easy",
    },
    {
      id: "q29",
      question: "A closed organ pipe has a fundamental frequency f. An open organ pipe of the same length has a fundamental frequency of",
      options: ["f/2", "f", "3f/2", "2f"],
      correctIndex: 3,
      explanation: "The closed pipe has f = v/4L, and the open pipe has v/2L = 2f. (A) is the inverse. (B) ignores the end condition. (C) is wrong.",
      difficulty: "easy",
    },

    // ---------- EM Waves ----------
    {
      id: "q30",
      question: "Which of the following radiations is used to sterilise water and surgical instruments?",
      options: ["Infrared rays", "Ultraviolet rays", "Microwaves", "Radio waves"],
      correctIndex: 1,
      explanation: "Ultraviolet radiation damages the DNA of microorganisms and kills them, and so it is used in water purifiers and for sterilisation. (A) is used for heating and remote controls. (C) is used in ovens and radar. (D) is used in communication.",
      difficulty: "easy",
    },

    // ---------- Electrostatics ----------
    {
      id: "q31",
      question: "A hemispherical surface of radius R is placed in a uniform electric field E, with the axis of the hemisphere parallel to the field. The electric flux through the curved surface is",
      options: ["πR²E", "2πR²E", "zero", "4πR²E"],
      correctIndex: 0,
      explanation: "No charge is enclosed by the closed surface (curved part + flat base), so the flux through the curved part equals that through the flat circular base, which is πR²E in magnitude. (B) and (D) use the area of the curved surface. (C) is the total over the closed surface.",
      difficulty: "medium",
    },
    {
      id: "q32",
      question: "An electron is accelerated from rest through a potential difference of 100 V. The kinetic energy it gains is",
      options: ["1.6 × 10⁻¹⁹ J", "1.6 × 10⁻²¹ J", "1.6 × 10⁻¹⁷ J", "1.6 × 10⁻¹⁵ J"],
      correctIndex: 2,
      explanation: "KE = eV = 100 eV = 100 × 1.6 × 10⁻¹⁹ = 1.6 × 10⁻¹⁷ J. (A) is the energy for 1 V. (B) and (D) are off by powers of ten.",
      difficulty: "easy",
    },
    {
      id: "q33",
      question: "A charged capacitor is connected in parallel to an identical uncharged capacitor. The total energy stored in the two capacitors, compared with the initial energy, is",
      options: ["the same", "half", "one-fourth", "double"],
      correctIndex: 1,
      explanation: "The charge Q is shared equally, so each capacitor holds Q/2, and the total energy is 2 × (Q/2)²/(2C) = Q²/4C, which is half of the initial Q²/2C. The rest is lost as heat and radiation during the sharing. (A) ignores this loss. (C) and (D) are wrong.",
      difficulty: "medium",
    },
    {
      id: "q34",
      question: "Two point charges +4q and +q are placed a distance l apart. The point on the line joining them at which the electric field is zero is",
      options: ["at 2l/3 from the +4q charge", "at l/3 from the +4q charge", "at l/2 from the +4q charge", "at 2l/5 from the +q charge"],
      correctIndex: 0,
      explanation: "Setting 4q/x² = q/(l − x)² gives 2(l − x) = x, so x = 2l/3 from the +4q charge, and the point is closer to the smaller charge. (B) is the position of the point from the larger charge, but reversed. (C) is for equal charges. (D) is wrong.",
      difficulty: "medium",
    },

    // ---------- Current Electricity ----------
    {
      id: "q35",
      question: "Two cells, of emf 6 V and 4 V and internal resistance 1 Ω each, are connected in opposition (positive to positive) through an external resistance of 2 Ω. The current in the circuit is",
      options: ["5 A", "1 A", "2 A", "0.5 A"],
      correctIndex: 3,
      explanation: "The net emf is 6 − 4 = 2 V, and the total resistance is 2 + 1 + 1 = 4 Ω, so I = 0.5 A. (A) adds the emfs. (B) and (C) use the wrong resistance.",
      difficulty: "medium",
    },
    {
      id: "q36",
      question: "A heater is rated 1000 W at 200 V. If it is operated at 100 V, the power consumed is (assuming that the resistance is constant)",
      options: ["500 W", "125 W", "250 W", "1000 W"],
      correctIndex: 2,
      explanation: "P = V²/R, so halving the voltage makes the power one-fourth, 250 W. (A) takes P ∝ V. (B) takes P ∝ V³. (D) ignores the change.",
      difficulty: "easy",
    },
    {
      id: "q37",
      question: "In a Wheatstone bridge, each of the four arms has a resistance of 10 Ω, and a 100 Ω galvanometer is connected across the middle. The equivalent resistance between the battery terminals is",
      options: ["5 Ω", "20 Ω", "40 Ω", "10 Ω"],
      correctIndex: 3,
      explanation: "The bridge is balanced, so no current flows through the galvanometer, and the circuit is two branches of 20 Ω in parallel, which gives 10 Ω. (A) and (B) miscount the branches. (C) is the total of the four arms.",
      difficulty: "medium",
    },
    {
      id: "q38",
      question: "The current through a conductor varies as I = 2t (in amperes, t in seconds). The charge that flows through it in the first 3 s is",
      options: ["9 C", "6 C", "18 C", "3 C"],
      correctIndex: 0,
      explanation: "Q = ∫I dt = ∫₀³ 2t dt = t² evaluated from 0 to 3 = 9 C. (B) is I at t = 3 s. (C) is wrong. (D) is the time itself.",
      difficulty: "easy",
    },

    // ---------- Magnetism ----------
    {
      id: "q39",
      question: "The cyclotron frequency of a proton in a magnetic field of 1 T is approximately (m_p = 1.67 × 10⁻²⁷ kg)",
      options: ["1.5 × 10⁵ Hz", "1.5 × 10⁶ Hz", "1.5 × 10⁷ Hz", "1.5 × 10⁸ Hz"],
      correctIndex: 2,
      explanation: "f = qB/2πm = (1.6 × 10⁻¹⁹ × 1)/(2π × 1.67 × 10⁻²⁷) ≈ 1.5 × 10⁷ Hz. (A), (B) and (D) are off by powers of ten.",
      difficulty: "medium",
    },
    {
      id: "q40",
      question: "A bar magnet of magnetic moment 2 A m² is placed at 30° to a uniform magnetic field of 0.5 T. The torque on it is",
      options: ["1 N m", "0.5 N m", "0.25 N m", "2 N m"],
      correctIndex: 1,
      explanation: "τ = mB sin θ = 2 × 0.5 × ½ = 0.5 N m. (A) takes sin θ = 1. (C) is half the correct value. (D) forgets B.",
      difficulty: "easy",
    },
    {
      id: "q41",
      question: "Two long parallel wires carry currents in the same direction. The magnetic force between them is",
      options: ["repulsive", "zero", "a torque only", "attractive"],
      correctIndex: 3,
      explanation: "Each wire is in the field of the other, and for currents in the same direction, the force on each points towards the other wire, so they attract. (A) is for opposite currents. (B) and (C) are wrong.",
      difficulty: "easy",
    },

    // ---------- EMI & AC ----------
    {
      id: "q42",
      question: "The magnetic flux through a coil varies as Φ = 5t² + 3t + 1 (in Wb, t in s). The magnitude of the induced emf at t = 2 s is",
      options: ["20 V", "23 V", "25 V", "13 V"],
      correctIndex: 1,
      explanation: "e = dΦ/dt = 10t + 3, so at t = 2 s, e = 23 V. (A) forgets the 3t term. (C) and (D) are wrong.",
      difficulty: "easy",
    },
    {
      id: "q43",
      question: "A coil of inductance 2 H and resistance 4 Ω is connected in series to a battery. The time constant of the circuit is",
      options: ["0.5 s", "2 s", "8 s", "0.25 s"],
      correctIndex: 0,
      explanation: "τ = L/R = 2/4 = 0.5 s. (B) is the inverse, R/L = 2. (C) is L × R. (D) is wrong.",
      difficulty: "easy",
    },
    {
      id: "q44",
      question: "The inductive reactance of a 0.1 H inductor at a frequency of 50 Hz is approximately",
      options: ["3.14 Ω", "15.7 Ω", "31.4 Ω", "314 Ω"],
      correctIndex: 2,
      explanation: "X_L = 2πfL = 2π × 50 × 0.1 ≈ 31.4 Ω. (A) and (D) are off by powers of ten. (B) is half of the correct value.",
      difficulty: "easy",
    },
    {
      id: "q45",
      question: "A series LCR circuit with R = 50 Ω is connected to a 100 V (rms) source at the resonant frequency. The average power dissipated is",
      options: ["100 W", "400 W", "200 W", "50 W"],
      correctIndex: 2,
      explanation: "At resonance, Z = R, so P = V²/R = 10000/50 = 200 W. (A) and (D) are wrong. (B) is double the value.",
      difficulty: "easy",
    },
    {
      id: "q46",
      question: "An alternating current of frequency 50 Hz starts from zero. The time taken to reach its peak value for the first time is",
      options: ["2.5 ms", "5 ms", "10 ms", "20 ms"],
      correctIndex: 1,
      explanation: "T = 1/50 = 20 ms, and the current reaches the peak after a quarter period, T/4 = 5 ms. (A) is T/8. (C) is T/2, where the current is zero again. (D) is a full period.",
      difficulty: "easy",
    },

    // ---------- Optics ----------
    {
      id: "q47",
      question: "A glass sphere (refractive index 1.5) of radius 10 cm is placed in air. A parallel beam of light is incident on it. The image after refraction at the first surface is formed at a distance of",
      options: ["30 cm", "15 cm", "20 cm", "45 cm"],
      correctIndex: 0,
      explanation: "For a spherical surface, n₂/v − n₁/u = (n₂ − n₁)/R with u = ∞ gives 1.5/v = 0.5/10, so v = 30 cm from the first surface. (A) is the image without the second surface. (B), (C) and (D) are wrong.",
      difficulty: "medium",
    },
    {
      id: "q48",
      question: "A ray goes from glass (refractive index 1.5) to water (refractive index 4/3). The sine of the critical angle is",
      options: ["2/3", "3/4", "1/√2", "8/9"],
      correctIndex: 3,
      explanation: "sin C = n₂/n₁ = (4/3)/(3/2) = 8/9. (A) is the value for the glass–air boundary. (B) is 1/n of water. (C) is for n = √2.",
      difficulty: "medium",
    },
    {
      id: "q49",
      question: "To increase the resolving power of a microscope, one should use light of",
      options: ["a shorter wavelength", "a longer wavelength", "a higher intensity", "a lower intensity"],
      correctIndex: 0,
      explanation: "The resolving power is 2n sin θ/1.22λ, so a shorter wavelength resolves finer details. (B) lowers it. (C) and (D) affect only the brightness.",
      difficulty: "easy",
    },
    {
      id: "q50",
      question: "A thin convex lens of focal length f is cut into two halves along a plane containing its principal axis. The focal length of each half is",
      options: ["f/2", "2f", "f", "4f"],
      correctIndex: 2,
      explanation: "The cut along the axis keeps the curvatures and the refractive index unchanged, so the focal length stays f (only the brightness of the image falls). (B) is for a cut perpendicular to the axis, in the case of the lens being cut into two. (A) and (D) are wrong.",
      difficulty: "medium",
    },
    {
      id: "q51",
      question: "In an interference pattern with two coherent sources of equal intensity, the intensity at a point where the path difference is λ/3 is what fraction of the maximum intensity?",
      options: ["1/2", "1/3", "3/4", "1/4"],
      correctIndex: 3,
      explanation: "φ = 2π/λ × λ/3 = 2π/3, and I = I_max cos²(φ/2) = I_max cos²(π/3) = I_max/4. (A) is for φ = π/2. (C) is for φ = π/3. (B) is wrong.",
      difficulty: "medium",
    },

    // ---------- Dual Nature, Atoms & Nuclei ----------
    {
      id: "q52",
      question: "In a photoelectric experiment, a graph of the stopping potential against the frequency of the incident light is a straight line. Its slope is",
      options: ["6.6 × 10⁻³⁴ V s", "4.1 × 10⁻¹⁵ V s", "1.6 × 10⁻¹⁹ V s", "3 × 10⁸ V s"],
      correctIndex: 1,
      explanation: "eV₀ = hν − φ, so V₀ = (h/e)ν − φ/e, and the slope is h/e = (6.6 × 10⁻³⁴)/(1.6 × 10⁻¹⁹) ≈ 4.1 × 10⁻¹⁵ V s. (A) is h, which is the slope of the K_max graph. (C) is e. (D) is c.",
      difficulty: "medium",
    },
    {
      id: "q53",
      question: "The accelerating potential of an electron beam is increased to four times its value. The de Broglie wavelength of the electrons",
      options: ["doubles", "halves", "becomes four times", "becomes one-fourth"],
      correctIndex: 1,
      explanation: "λ = 12.27/√V Å, so λ ∝ 1/√V, and 4V gives half the wavelength. (A) and (C) are in the wrong direction. (D) takes λ ∝ 1/V.",
      difficulty: "easy",
    },
    {
      id: "q54",
      question: "Using R = 1.1 × 10⁷ m⁻¹, the longest wavelength in the Paschen series of hydrogen is approximately",
      options: ["0.82 µm", "1.09 µm", "1.45 µm", "1.87 µm"],
      correctIndex: 3,
      explanation: "The longest wavelength is for n = 4 → 3: 1/λ = R(1/9 − 1/16) = 7R/144, so λ = 144/(7 × 1.1 × 10⁷) ≈ 1.87 µm. (A) is close to the series limit, 9/R. (B) is the 5 → 3 line. (C) is the 6 → 3 line, or similar.",
      difficulty: "hard",
    },
    {
      id: "q55",
      question: "A ²³⁸₉₂U nucleus finally changes into ²⁰⁶₈₂Pb through a series of α and β⁻ decays. The numbers of α and β⁻ particles emitted are",
      options: ["6 α and 8 β", "8 α and 8 β", "8 α and 6 β", "6 α and 6 β"],
      correctIndex: 2,
      explanation: "The mass number falls by 32, so there are 32/4 = 8 α particles. These reduce Z by 16, giving 76, and to reach 82, 6 β⁻ particles are needed. (A), (B) and (D) do not satisfy both the conditions.",
      difficulty: "medium",
    },
    {
      id: "q56",
      question: "Two radioactive samples A and B have half-lives T and 2T and initially the same number of nuclei. After a time 4T, the ratio of the numbers of undecayed nuclei N_A : N_B is",
      options: ["1 : 4", "1 : 2", "4 : 1", "1 : 16"],
      correctIndex: 0,
      explanation: "After 4T, A has undergone 4 half-lives, so N_A = N₀/16, and B has undergone 2, so N_B = N₀/4. The ratio is 1/16 : 1/4 = 1 : 4. (B) and (D) are wrong. (C) is inverted.",
      difficulty: "medium",
    },
    {
      id: "q57",
      question: "The radius of a nucleus of mass number 27 is, using R = 1.2 A^(1/3) fm, approximately",
      options: ["2.4 fm", "3.6 fm", "4.8 fm", "1.2 fm"],
      correctIndex: 1,
      explanation: "R = 1.2 × 27^(1/3) = 1.2 × 3 = 3.6 fm. (A) takes the cube root as 2. (C) takes it as 4. (D) is R₀ itself.",
      difficulty: "easy",
    },

    // ---------- Semiconductor Electronics ----------
    {
      id: "q58",
      question: "An LED is made from a semiconductor with a band gap of 2.4 eV. The wavelength of the light it emits is approximately",
      options: ["310 nm", "1240 nm", "413 nm", "517 nm"],
      correctIndex: 3,
      explanation: "λ = 1240/E (nm, with E in eV) = 1240/2.4 ≈ 517 nm, which is green light. (A) is for E = 4 eV. (B) is for E = 1 eV. (C) is for E = 3 eV.",
      difficulty: "easy",
    },
    {
      id: "q59",
      question: "The output of the logic expression Y = A·B + A·B̄ is equal to",
      options: ["B", "A + B", "A", "1"],
      correctIndex: 2,
      explanation: "Y = A(B + B̄) = A · 1 = A. (A) and (B) do not follow from the algebra. (D) would need A to be 1.",
      difficulty: "medium",
    },
    {
      id: "q60",
      question: "A common-emitter amplifier has a current gain β = 100, a load resistance of 4 kΩ and an input resistance of 1 kΩ. Its voltage gain is",
      options: ["400", "100", "25", "4"],
      correctIndex: 0,
      explanation: "A_v = β × R_L/R_in = 100 × 4/1 = 400. (B) is β alone. (C) and (D) invert or misuse the ratio.",
      difficulty: "medium",
    },
  ],
};

export default paper;