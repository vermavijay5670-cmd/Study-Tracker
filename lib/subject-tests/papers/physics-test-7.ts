import type { TestPaper } from "../types";

/**
 * NEET UG Physics (Class 11 + 12 combined) - Test 7, 60 MCQs.
 * Built on the question patterns that NEET has repeated most often over the years
 * (modern physics, current electricity, optics, EMI/AC, electrostatics, SHM, thermodynamics,
 * rotation, gravitation and so on). The questions follow these patterns with fresh numbers
 * and wording, and are not copies of past papers.
 * Register it in ../index.ts. Scoring: +4 correct, -1 wrong, 0 not attempted.
 * Constants used: g = 10 m/s², k = 9 × 10⁹ N m²/C², e = 1.6 × 10⁻¹⁹ C, h = 6.6 × 10⁻³⁴ J s,
 * c = 3 × 10⁸ m/s, μ₀ = 4π × 10⁻⁷ T m/A, R_H = 1.1 × 10⁷ m⁻¹.
 */
const paper: TestPaper = {
  id: "physics-test-7",
  title: "Physics (Class 11 + 12) - Test 7 (PYQ Pattern)",
  durationMinutes: 60,
  questions: [
    // ---------- Units & Dimensions ----------
    {
      id: "q1",
      question: "The dimensional formula of ε₀E², where ε₀ is the permittivity of free space and E is the electric field, is",
      options: ["[MLT⁻²]", "[ML²T⁻²]", "[ML⁻¹T⁻¹]", "[ML⁻¹T⁻²]"],
      correctIndex: 3,
      explanation: "½ε₀E² is the energy density (energy per unit volume), so its dimensions are [ML²T⁻²]/[L³] = [ML⁻¹T⁻²]. (A) is force. (B) is energy. (C) is the dimension of the coefficient of viscosity.",
      difficulty: "medium",
    },
    {
      id: "q2",
      question: "The quantity L/R, where L is the inductance and R the resistance, has the dimensions of",
      options: ["time", "frequency", "energy", "a dimensionless quantity"],
      correctIndex: 0,
      explanation: "The time constant of an LR circuit is τ = L/R, so L/R has the dimension of time [T]. (B) is 1/time, which is R/L. (C) and (D) are not the dimensions of L/R.",
      difficulty: "easy",
    },

    // ---------- Kinematics ----------
    {
      id: "q3",
      question: "A car starts from rest and accelerates at 2 m/s² for 5 s. It then moves at a constant speed for 10 s and is brought to rest by a uniform retardation of 5 m/s². The total distance covered is",
      options: ["125 m", "135 m", "145 m", "110 m"],
      correctIndex: 1,
      explanation: "The speed reached is 10 m/s. Distances: ½ × 2 × 25 = 25 m, then 10 × 10 = 100 m, then v²/2a = 100/10 = 10 m, so the total is 135 m. (A), (C) and (D) leave out or miscount one of the stages.",
      difficulty: "medium",
    },
    {
      id: "q4",
      question: "A body falls freely from rest. The ratio of the distances covered in the first, second and third seconds is",
      options: ["1 : 2 : 3", "1 : 4 : 9", "1 : 3 : 5", "1 : 2 : 4"],
      correctIndex: 2,
      explanation: "The distance in the nth second is ½g(2n − 1), so the ratio is 1 : 3 : 5. (B) is the ratio of the total distances in 1 s, 2 s and 3 s. (A) and (D) are wrong.",
      difficulty: "easy",
    },
    {
      id: "q5",
      question: "A particle moves on a circle with a speed that is increasing. At some instant, its tangential acceleration is 3 m/s² and its centripetal acceleration is 4 m/s². The magnitude of its total acceleration is",
      options: ["7 m/s²", "1 m/s²", "5 m/s²", "3.5 m/s²"],
      correctIndex: 2,
      explanation: "The two components are perpendicular, so a = √(3² + 4²) = 5 m/s². (A) adds them as scalars. (B) subtracts them. (D) is their mean.",
      difficulty: "easy",
    },

    // ---------- Laws of Motion ----------
    {
      id: "q6",
      question: "The cable of a lift breaks, and the lift falls freely. The apparent weight of a man standing in it is",
      options: ["mg", "zero", "2mg", "mg/2"],
      correctIndex: 1,
      explanation: "The lift and the man both have an acceleration g downward, so the normal reaction is N = m(g − g) = 0, and the apparent weight is zero. (A) is the value at rest. (C) is for an upward acceleration of g. (D) is for an acceleration of g/2.",
      difficulty: "easy",
    },
    {
      id: "q7",
      question: "A force F = 4t (in newtons, t in seconds) acts on a body of mass 2 kg initially at rest. Its velocity at t = 3 s is",
      options: ["3 m/s", "6 m/s", "18 m/s", "9 m/s"],
      correctIndex: 3,
      explanation: "a = F/m = 2t, so v = ∫2t dt = t² = 9 m/s at t = 3 s. (A) and (B) come from using the wrong integral. (C) is F(3) × t/m = 18, which wrongly treats the force as constant.",
      difficulty: "medium",
    },

    // ---------- Work, Energy & Power ----------
    {
      id: "q8",
      question: "A ball is thrown vertically upward with an initial kinetic energy K. Neglecting air resistance, its kinetic energy when it is at half of its maximum height is",
      options: ["K/2", "K/4", "K/√2", "K"],
      correctIndex: 0,
      explanation: "By energy conservation, the potential energy gained at half the maximum height is K/2, so the kinetic energy left is K − K/2 = K/2. (B) and (C) are wrong. (D) is the value at the point of projection.",
      difficulty: "easy",
    },
    {
      id: "q9",
      question: "A block of mass 2 kg moving at 4 m/s on a smooth surface strikes a spring of spring constant 800 N/m. The maximum compression of the spring is",
      options: ["0.1 m", "0.2 m", "0.4 m", "2 m"],
      correctIndex: 1,
      explanation: "By energy conservation, ½mv² = ½kx², so x = v√(m/k) = 4 × √(2/800) = 4 × 0.05 = 0.2 m. (A) and (C) are half and double of that. (D) is wrong.",
      difficulty: "medium",
    },

    // ---------- Rotational Motion ----------
    {
      id: "q10",
      question: "The moment of inertia of a thin uniform ring of mass M and radius R about a diameter is",
      options: ["MR²", "2MR²", "3MR²/2", "MR²/2"],
      correctIndex: 3,
      explanation: "By the perpendicular axis theorem, I_z = I_x + I_y gives MR² = 2I_d, so I_d = MR²/2. (A) is about the central axis. (B) is about a tangent perpendicular to the plane. (C) is about a tangent in the plane.",
      difficulty: "easy",
    },
    {
      id: "q11",
      question: "A disc of moment of inertia 2 kg m² rotates at 6 rad/s about its axis. A second disc of moment of inertia 1 kg m², initially at rest, is dropped coaxially on it, and they rotate together. The common angular speed is",
      options: ["4 rad/s", "3 rad/s", "2 rad/s", "6 rad/s"],
      correctIndex: 0,
      explanation: "Angular momentum is conserved, so 2 × 6 = (2 + 1)ω, which gives ω = 4 rad/s. (B) and (C) would need a larger moment of inertia. (D) is the initial speed.",
      difficulty: "easy",
    },
    {
      id: "q12",
      question: "A solid cylinder rolls down an inclined plane of angle 30° without slipping. Its acceleration down the incline is",
      options: ["g/6", "g/2", "g/3", "2g/3"],
      correctIndex: 2,
      explanation: "For a solid cylinder, a = g sin θ/(1 + ½) = (2/3)g sin 30° = g/3. (B) is the value for a frictionless slide. (A) and (D) are wrong.",
      difficulty: "medium",
    },

    // ---------- Gravitation ----------
    {
      id: "q13",
      question: "At what height h above the Earth's surface (radius R) is the acceleration due to gravity half of its value at the surface?",
      options: ["(√2 − 1)R", "R/2", "(√2 + 1)R", "R/√2"],
      correctIndex: 0,
      explanation: "g' = g R²/(R + h)² = g/2 gives (R + h) = √2R, so h = (√2 − 1)R. (B) would give g' = 4g/9. (C) and (D) are wrong.",
      difficulty: "medium",
    },
    {
      id: "q14",
      question: "For a satellite in a circular orbit, the ratio of its kinetic energy to its potential energy is",
      options: ["1 : 1", "2 : −1", "−1 : 2", "1 : −2"],
      correctIndex: 3,
      explanation: "KE = GMm/2r and PE = −GMm/r, so KE : PE = 1 : −2, and the total energy is −GMm/2r. (A) and (B) are wrong. (C) is the inverse of the ratio, with the sign misplaced.",
      difficulty: "easy",
    },
    {
      id: "q15",
      question: "Two planets move in circular orbits around the Sun with radii in the ratio 1 : 4. The ratio of their orbital speeds is",
      options: ["1 : 2", "4 : 1", "2 : 1", "1 : 4"],
      correctIndex: 2,
      explanation: "v = √(GM/r), so v ∝ 1/√r, and the ratio is √4 : 1 = 2 : 1, with the inner planet faster. (A) is inverted. (B) and (D) take v ∝ 1/r.",
      difficulty: "easy",
    },

    // ---------- Properties of Matter ----------
    {
      id: "q16",
      question: "A steel rod (Young's modulus 2 × 10¹¹ Pa, α = 10⁻⁵ /°C) is clamped rigidly between two walls and heated through 10 °C. The thermal stress developed is",
      options: ["2 × 10⁵ Pa", "2 × 10⁷ Pa", "2 × 10⁶ Pa", "2 × 10⁹ Pa"],
      correctIndex: 1,
      explanation: "Stress = YαΔT = 2 × 10¹¹ × 10⁻⁵ × 10 = 2 × 10⁷ Pa. (A), (C) and (D) are off by powers of ten.",
      difficulty: "medium",
    },
    {
      id: "q17",
      question: "The work done in blowing a soap bubble of radius R from a soap solution of surface tension T is",
      options: ["4πR²T", "2πR²T", "8πR²T", "16πR²T"],
      correctIndex: 2,
      explanation: "A bubble has two surfaces, so W = T × ΔA = T × 2 × 4πR² = 8πR²T. (A) is for a drop with one surface. (B) and (D) are wrong.",
      difficulty: "easy",
    },
    {
      id: "q18",
      question: "A liquid flows through a horizontal tube in streamline motion. If the radius of the tube is doubled (same pressure difference and length), the rate of flow becomes",
      options: ["8 times", "16 times", "4 times", "2 times"],
      correctIndex: 1,
      explanation: "By Poiseuille's formula, the rate of flow V ∝ r⁴, so doubling r gives 16 times. (A), (C) and (D) take V ∝ r³, r² and r.",
      difficulty: "easy",
    },

    // ---------- Thermal Properties & Thermodynamics ----------
    {
      id: "q19",
      question: "Two spheres A and B of radii in the ratio 1 : 2 are at the same temperature and are black bodies. The ratio of the powers they radiate is",
      options: ["1 : 4", "1 : 2", "1 : 8", "1 : 16"],
      correctIndex: 0,
      explanation: "P = σAT⁴, so for the same T, P ∝ r², and the ratio is 1 : 4. (B) takes P ∝ r. (C) takes P ∝ r³. (D) takes P ∝ r⁴.",
      difficulty: "easy",
    },
    {
      id: "q20",
      question: "A diatomic ideal gas (with rotation but no vibration) is heated at constant pressure. The fraction of the heat supplied that is used for doing work is",
      options: ["5/7", "2/5", "3/7", "2/7"],
      correctIndex: 3,
      explanation: "W/Q = RΔT/(CpΔT) = R/Cp = R/(7R/2) = 2/7. (A) is the fraction that raises the internal energy. (B) and (C) are wrong.",
      difficulty: "medium",
    },
    {
      id: "q21",
      question: "A Carnot engine has an efficiency of 1/6. When the temperature of its sink is reduced by 62 °C, its efficiency doubles. The temperatures of the source and the sink are respectively",
      options: ["400 K and 333 K", "372 K and 310 K", "300 K and 250 K", "310 K and 372 K"],
      correctIndex: 1,
      explanation: "η = 1 − T₂/T₁ = 1/6 gives T₂ = 5T₁/6. With the sink lowered by 62 K, 1 − (T₂ − 62)/T₁ = 1/3, so T₂ − 62 = 2T₁/3. Then 5T₁/6 − 2T₁/3 = 62 gives T₁ = 372 K and T₂ = 310 K. (A), (C) and (D) do not satisfy both the efficiencies.",
      difficulty: "hard",
    },
    {
      id: "q22",
      question: "On a P–V diagram, the ratio of the slope of an adiabatic curve to the slope of an isothermal curve at the same point is",
      options: ["1", "1/γ", "γ", "γ − 1"],
      correctIndex: 2,
      explanation: "For an isothermal, dP/dV = −P/V, and for an adiabatic, dP/dV = −γP/V, so the ratio is γ. This is why an adiabatic curve is steeper. (A), (B) and (D) are wrong.",
      difficulty: "medium",
    },

    // ---------- Kinetic Theory ----------
    {
      id: "q23",
      question: "The ratio of the rms speeds of hydrogen (molar mass 2) and oxygen (molar mass 32) molecules at the same temperature is",
      options: ["4 : 1", "1 : 4", "16 : 1", "1 : 16"],
      correctIndex: 0,
      explanation: "v_rms ∝ 1/√M, so the ratio is √(32/2) = 4, so hydrogen is 4 times faster. (B) is inverted. (C) and (D) forget the square root.",
      difficulty: "easy",
    },
    {
      id: "q24",
      question: "The total internal energy of 2 moles of a diatomic ideal gas (without vibration) at temperature T is",
      options: ["3RT", "5RT", "7RT", "10RT"],
      correctIndex: 1,
      explanation: "A diatomic gas has f = 5, so U = n(f/2)RT = 2 × (5/2)RT = 5RT. (A) is for 2 moles of a monoatomic gas. (C) uses f = 7. (D) is the value for n = 4.",
      difficulty: "easy",
    },

    // ---------- Oscillations & Waves ----------
    {
      id: "q25",
      question: "A mass m is attached to two identical springs, each of spring constant k, connected in parallel. The time period of oscillation is",
      options: ["2π√(2m/k)", "2π√(m/k)", "π√(m/k)", "2π√(m/2k)"],
      correctIndex: 3,
      explanation: "In parallel, k_eff = 2k, so T = 2π√(m/2k). (A) is for two springs in series, where k_eff = k/2. (B) is for one spring. (C) is wrong.",
      difficulty: "easy",
    },
    {
      id: "q26",
      question: "A particle in SHM has amplitude A. At what displacement is its kinetic energy equal to its potential energy?",
      options: ["A/√2", "A/2", "A/4", "A/√3"],
      correctIndex: 0,
      explanation: "With KE = PE, each is half of the total, so ½kx² = ½ × ½kA², which gives x = A/√2. (B), (C) and (D) do not give equal energies.",
      difficulty: "easy",
    },
    {
      id: "q27",
      question: "The acceleration due to gravity on the Moon is one-sixth of that on the Earth. A simple pendulum has a time period T on the Earth. On the Moon its time period is",
      options: ["T/√6", "6T", "√6 T", "T/6"],
      correctIndex: 2,
      explanation: "T = 2π√(l/g), so T ∝ 1/√g, and for g/6 the period is √6 T. (A) is the opposite. (B) and (D) forget the square root.",
      difficulty: "easy",
    },
    {
      id: "q28",
      question: "A string fixed at both ends vibrates with a fundamental frequency of 100 Hz. If its length is doubled and its tension is made four times (same linear density), the new fundamental frequency is",
      options: ["50 Hz", "200 Hz", "400 Hz", "100 Hz"],
      correctIndex: 3,
      explanation: "f = (1/2L)√(T/μ). Doubling L halves f, and quadrupling T doubles it, so the two effects cancel and f stays 100 Hz. (A), (B) and (C) account for only one of the changes.",
      difficulty: "medium",
    },
    {
      id: "q29",
      question: "A source emits sound of frequency 1000 Hz. An observer moves directly away from the stationary source at 34 m/s. The speed of sound is 340 m/s. The frequency heard is",
      options: ["1100 Hz", "900 Hz", "966 Hz", "1000 Hz"],
      correctIndex: 1,
      explanation: "f' = f(v − v₀)/v = 1000 × 306/340 = 900 Hz. (A) is for an observer approaching the source. (C) is the result for a moving source. (D) ignores the motion.",
      difficulty: "medium",
    },

    // ---------- EM Waves ----------
    {
      id: "q30",
      question: "The dimensional formula of μ₀ε₀, the product of the permeability and the permittivity of free space, is",
      options: ["[L²T⁻²]", "[LT⁻¹]", "[L⁻²T²]", "[L⁻¹T]"],
      correctIndex: 2,
      explanation: "The speed of light is c = 1/√(μ₀ε₀), so μ₀ε₀ = 1/c², with dimensions [L⁻²T²]. (A) is c². (B) is c. (D) is 1/c.",
      difficulty: "medium",
    },

    // ---------- Electrostatics ----------
    {
      id: "q31",
      question: "Four equal positive point charges are placed at the corners of a square. At the centre of the square,",
      options: ["E = 0 but V ≠ 0", "E ≠ 0 but V = 0", "E = 0 and V = 0", "E ≠ 0 and V ≠ 0"],
      correctIndex: 0,
      explanation: "The fields of the opposite pairs cancel by symmetry, so E = 0, but the potentials are scalars and all of them are positive, so V ≠ 0. (B) would need charges of both signs. (C) and (D) are wrong.",
      difficulty: "easy",
    },
    {
      id: "q32",
      question: "A parallel plate capacitor has capacitance C in air. A dielectric slab of constant K = 2 and thickness d/2 (half the plate separation) is inserted. The new capacitance is",
      options: ["C/2", "3C/2", "2C", "4C/3"],
      correctIndex: 3,
      explanation: "C' = ε₀A/[d/2 + (d/2)/K] = ε₀A/(d/2 + d/4) = ε₀A/(3d/4) = 4C/3. (C) is for a slab filling the whole gap. (A) and (B) are wrong.",
      difficulty: "medium",
    },
    {
      id: "q33",
      question: "A conducting sphere of radius R carries a charge Q. The electric potential at its centre is",
      options: ["zero", "kQ/2R", "kQ/R", "infinite"],
      correctIndex: 2,
      explanation: "Inside a conductor, the field is zero, so the potential is constant and equal to the surface value, kQ/R. (A) is the field inside, not the potential. (B) and (D) are wrong.",
      difficulty: "easy",
    },
    {
      id: "q34",
      question: "Capacitors of 3 µF and 6 µF are connected in series across a 9 V battery. The potential difference across the 3 µF capacitor is",
      options: ["3 V", "6 V", "4.5 V", "9 V"],
      correctIndex: 1,
      explanation: "C_eq = 2 µF, so the charge is Q = 2 × 9 = 18 µC on each, and V = Q/C = 18/3 = 6 V across the 3 µF capacitor. (A) is the voltage across the 6 µF capacitor. (C) assumes an equal split. (D) is the battery voltage.",
      difficulty: "medium",
    },

    // ---------- Current Electricity ----------
    {
      id: "q35",
      question: "A wire of resistance R is cut into three equal parts, and the three parts are connected in parallel. The equivalent resistance is",
      options: ["R/9", "R/3", "3R", "9R"],
      correctIndex: 0,
      explanation: "Each part has R/3, and three of them in parallel give (R/3)/3 = R/9. (B) is the resistance of one part. (C) and (D) are larger than R, which is not possible for a parallel combination.",
      difficulty: "easy",
    },
    {
      id: "q36",
      question: "A potentiometer wire is 10 m long and is connected to a driver cell of emf 2 V (the rest of the circuit having negligible resistance). A cell is balanced at 6 m from one end. The emf of the cell is",
      options: ["0.8 V", "1.0 V", "1.2 V", "1.5 V"],
      correctIndex: 2,
      explanation: "The potential gradient is 2/10 = 0.2 V/m, so the emf is 0.2 × 6 = 1.2 V. (A), (B) and (D) do not correspond to a 6 m balance length.",
      difficulty: "medium",
    },
    {
      id: "q37",
      question: "A cell gives a current of 1 A when connected to a 4 Ω resistor, and 0.5 A when connected to a 9 Ω resistor. Its emf and internal resistance are",
      options: ["E = 4 V, r = 1 Ω", "E = 5 V, r = 2 Ω", "E = 6 V, r = 1 Ω", "E = 5 V, r = 1 Ω"],
      correctIndex: 3,
      explanation: "From E = I(R + r), 1(4 + r) = 0.5(9 + r), so 4 + r = 4.5 + 0.5r, which gives r = 1 Ω and E = 5 V. (A), (B) and (C) fail one of the two conditions.",
      difficulty: "medium",
    },
    {
      id: "q38",
      question: "The resistance of a wire at 20 °C is 10 Ω. If its temperature coefficient of resistance is 0.004 /°C, its resistance at 70 °C is",
      options: ["12 Ω", "11 Ω", "14 Ω", "15 Ω"],
      correctIndex: 0,
      explanation: "R = R₀(1 + αΔT) = 10(1 + 0.004 × 50) = 12 Ω. (B) uses ΔT = 25 °C. (C) and (D) are larger than the formula gives.",
      difficulty: "easy",
    },

    // ---------- Magnetism ----------
    {
      id: "q39",
      question: "The magnetic field at the centre of a semicircular wire of radius R carrying a current I is",
      options: ["μ₀I/2R", "μ₀I/4R", "μ₀I/R", "μ₀I/8R"],
      correctIndex: 1,
      explanation: "A full circle gives μ₀I/2R at the centre, and a semicircle gives half of this, μ₀I/4R. (A) is for the full circle. (C) and (D) are wrong.",
      difficulty: "easy",
    },
    {
      id: "q40",
      question: "The magnetic field outside an ideal toroid, in the region of empty space around it, is",
      options: ["μ₀NI/2πr", "μ₀nI", "infinite", "zero"],
      correctIndex: 3,
      explanation: "By Ampere's law, a circular loop outside the toroid encloses a net current of zero (the currents going in and out cancel), so B = 0. (A) is the field inside. (B) is the field inside a long solenoid. (C) is not possible.",
      difficulty: "medium",
    },
    {
      id: "q41",
      question: "At a place, the total intensity of the Earth's magnetic field is 0.4 G and the angle of dip is 60°. The horizontal component is",
      options: ["0.4 G", "0.8 G", "0.2 G", "0.346 G"],
      correctIndex: 2,
      explanation: "B_H = B cos δ = 0.4 × cos 60° = 0.2 G. (A) is the total field. (D) is B sin δ, the vertical component. (B) is wrong.",
      difficulty: "easy",
    },

    // ---------- EMI & AC ----------
    {
      id: "q42",
      question: "A long solenoid has 1000 turns, a cross-sectional area of 10⁻⁴ m² and a length of 0.5 m. Its self-inductance is approximately",
      options: ["0.25 mH", "2.5 mH", "25 mH", "0.025 mH"],
      correctIndex: 0,
      explanation: "L = μ₀N²A/l = (4π × 10⁻⁷ × 10⁶ × 10⁻⁴)/0.5 ≈ 2.5 × 10⁻⁴ H = 0.25 mH. (B), (C) and (D) are off by powers of ten.",
      difficulty: "medium",
    },
    {
      id: "q43",
      question: "A square loop of side 10 cm is pulled out of a region of uniform magnetic field of 1 T at a constant speed of 2 m/s, with the side perpendicular to the velocity. The emf induced while the loop is leaving the field is",
      options: ["0.02 V", "2 V", "20 V", "0.2 V"],
      correctIndex: 3,
      explanation: "The motional emf is e = Blv = 1 × 0.1 × 2 = 0.2 V. (A), (B) and (C) are off by powers of ten, usually from forgetting to convert 10 cm to m.",
      difficulty: "easy",
    },
    {
      id: "q44",
      question: "A series LCR circuit with R = 50 Ω is connected to a 100 V ac source whose frequency is equal to the resonant frequency. The rms current is",
      options: ["1 A", "2 A", "4 A", "0.5 A"],
      correctIndex: 1,
      explanation: "At resonance, Z = R, so I = V/R = 100/50 = 2 A. (A), (C) and (D) do not use Z = R.",
      difficulty: "easy",
    },
    {
      id: "q45",
      question: "An ideal step-down transformer converts 2200 V to 220 V. The secondary current is 10 A. The primary current is",
      options: ["0.1 A", "1 A", "10 A", "100 A"],
      correctIndex: 1,
      explanation: "For an ideal transformer, V_pI_p = V_sI_s, so I_p = (220 × 10)/2200 = 1 A. (A) is off by a factor of 10. (C) is the secondary current. (D) is wrong.",
      difficulty: "easy",
    },
    {
      id: "q46",
      question: "For an alternating current i = I₀ sin ωt, the mean (average) value over a half cycle is",
      options: ["2I₀/π", "I₀/2", "I₀/√2", "I₀/π"],
      correctIndex: 0,
      explanation: "The average over a half cycle is (2/T)∫₀^(T/2) I₀ sin ωt dt = 2I₀/π ≈ 0.637 I₀. (C) is the rms value. (B) and (D) are wrong. The average over a full cycle would be zero.",
      difficulty: "medium",
    },

    // ---------- Optics ----------
    {
      id: "q47",
      question: "An equiconvex lens made of glass of refractive index 1.5 has radii of curvature of 20 cm for each surface. Its focal length in air is",
      options: ["10 cm", "40 cm", "20 cm", "30 cm"],
      correctIndex: 2,
      explanation: "From the lens maker's formula, 1/f = (1.5 − 1)(1/20 + 1/20) = 0.5 × 0.1 = 1/20, so f = 20 cm. (A) and (B) are half and double. (D) is wrong.",
      difficulty: "easy",
    },
    {
      id: "q48",
      question: "A plane mirror is rotated through 15° about an axis in its plane, while the incident ray is fixed. The reflected ray rotates through",
      options: ["7.5°", "15°", "60°", "30°"],
      correctIndex: 3,
      explanation: "When a mirror turns by θ, the reflected ray turns by 2θ, so 2 × 15° = 30°. (A) is half. (B) is the rotation of the mirror itself, not of the ray. (C) is wrong.",
      difficulty: "easy",
    },
    {
      id: "q49",
      question: "In Young's double slit experiment, the distance between the slits is halved and the distance of the screen from the slits is doubled. The fringe width becomes",
      options: ["2 times", "8 times", "4 times", "unchanged"],
      correctIndex: 2,
      explanation: "β = λD/d, so with D doubled and d halved, β becomes 2 × 2 = 4 times. (A) accounts for only one change. (B) and (D) are wrong.",
      difficulty: "easy",
    },
    {
      id: "q50",
      question: "In single slit diffraction, the width of the slit is doubled. The width of the central maximum",
      options: ["halves", "doubles", "remains unchanged", "becomes four times"],
      correctIndex: 0,
      explanation: "The width of the central maximum is 2λD/a, which is inversely proportional to the slit width, so doubling a halves the width. (B) and (D) are the opposite. (C) ignores the dependence on a.",
      difficulty: "easy",
    },
    {
      id: "q51",
      question: "Unpolarised light of intensity I₀ passes through two polaroids whose pass axes are at 45° to each other. The intensity of the light emerging from the second polaroid is",
      options: ["I₀/2", "I₀/4", "I₀/8", "I₀/√2"],
      correctIndex: 1,
      explanation: "The first polaroid gives I₀/2, and by Malus's law the second gives (I₀/2)cos²45° = I₀/4. (A) is the intensity after the first polaroid. (C) and (D) are wrong.",
      difficulty: "medium",
    },

    // ---------- Dual Nature, Atoms & Nuclei ----------
    {
      id: "q52",
      question: "Light of wavelength 4140 Å (photon energy 3 eV) falls on a metal of work function 2 eV. The stopping potential is",
      options: ["0.5 V", "2 V", "3 V", "1 V"],
      correctIndex: 3,
      explanation: "eV₀ = hν − φ = 3 − 2 = 1 eV, so V₀ = 1 V. (A) is wrong. (B) is the work function. (C) is the photon energy.",
      difficulty: "easy",
    },
    {
      id: "q53",
      question: "A proton and an α-particle have the same kinetic energy. The ratio of their de Broglie wavelengths (λ_p : λ_α) is",
      options: ["1 : 2", "2 : 1", "1 : 4", "4 : 1"],
      correctIndex: 1,
      explanation: "For the same kinetic energy, λ = h/√(2mK) ∝ 1/√m. With m_α = 4m_p, λ_p/λ_α = √4 = 2, so 2 : 1. (A) is inverted. (C) and (D) forget the square root.",
      difficulty: "medium",
    },
    {
      id: "q54",
      question: "Using R = 1.1 × 10⁷ m⁻¹, the shortest wavelength in the Balmer series of hydrogen is approximately",
      options: ["656 nm", "121 nm", "364 nm", "91 nm"],
      correctIndex: 2,
      explanation: "The series limit has n₂ → ∞, so 1/λ = R/2² and λ = 4/R = 4/(1.1 × 10⁷) ≈ 364 nm. (A) is the longest wavelength of the series (Hα). (B) is the longest wavelength of the Lyman series. (D) is the Lyman series limit.",
      difficulty: "medium",
    },
    {
      id: "q55",
      question: "In Bohr's model of hydrogen, the ratio of the frequency of revolution of the electron in the n = 2 orbit to that in the n = 1 orbit is",
      options: ["1/8", "1/4", "1/2", "1/16"],
      correctIndex: 0,
      explanation: "The frequency of revolution f ∝ 1/n³, so the ratio is 1/2³ = 1/8. (B) takes f ∝ 1/n². (C) takes f ∝ 1/n. (D) takes f ∝ 1/n⁴.",
      difficulty: "medium",
    },
    {
      id: "q56",
      question: "A radioactive sample contains 10²⁰ nuclei with a decay constant of 10⁻⁶ s⁻¹. Its activity is",
      options: ["10²⁶ Bq", "10⁶ Bq", "10⁻¹⁴ Bq", "10¹⁴ Bq"],
      correctIndex: 3,
      explanation: "A = λN = 10⁻⁶ × 10²⁰ = 10¹⁴ Bq. (A) multiplies the exponents wrongly. (B) and (C) are wrong.",
      difficulty: "easy",
    },
    {
      id: "q57",
      question: "In a nuclear reactor, the function of the moderator is",
      options: [
        "to absorb the neutrons",
        "to increase the energy of the neutrons",
        "to slow down the fast neutrons",
        "to cool the core",
      ],
      correctIndex: 2,
      explanation: "A moderator, such as heavy water or graphite, slows the fast neutrons to thermal energies, so that they can cause further fission of U-235. (A) is the job of the control rods. (B) is the opposite. (D) is the job of the coolant.",
      difficulty: "easy",
    },

    // ---------- Semiconductor Electronics ----------
    {
      id: "q58",
      question: "If both the inputs of a NAND gate are joined together, the gate behaves as a",
      options: ["NOT gate", "OR gate", "AND gate", "NOR gate"],
      correctIndex: 0,
      explanation: "With A = B, the output is (A · A)‾ = Ā, which is a NOT gate. (B), (C) and (D) need two independent inputs.",
      difficulty: "easy",
    },
    {
      id: "q59",
      question: "An ideal diode is connected in forward bias in series with a 100 Ω resistor and a 5 V battery. The current in the circuit is",
      options: ["5 mA", "50 mA", "0.5 A", "0.05 mA"],
      correctIndex: 1,
      explanation: "An ideal forward-biased diode has zero resistance, so I = 5/100 = 0.05 A = 50 mA. (A) and (D) are off by powers of ten. (C) is a factor of 10 too large.",
      difficulty: "easy",
    },
    {
      id: "q60",
      question: "In a transistor, the collector current is 5 mA and the base current is 0.1 mA. The current gain α of the common-base configuration is approximately",
      options: ["0.5", "1.02", "1.0", "0.98"],
      correctIndex: 3,
      explanation: "I_E = I_B + I_C = 5.1 mA, so α = I_C/I_E = 5/5.1 ≈ 0.98. (B) is I_E/I_C. (C) would need I_B = 0. (A) is wrong.",
      difficulty: "medium",
    },
  ],
};

export default paper;