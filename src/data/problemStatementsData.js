export const CHALLENGE_THEMES = {
  'INN-01': {
    printNumber: '01',
    emoji: '🐂',
    bgHex: '#EA580C',
    gradient: 'linear-gradient(145deg, #F97316 0%, #EA580C 52%, #9A3412 100%)',
    orbColor: 'rgba(254, 215, 170, 0.35)',
    accentHex: '#FED7AA',
  },
  'INN-02': {
    printNumber: '02',
    emoji: '🐕',
    bgHex: '#0284C7',
    gradient: 'linear-gradient(145deg, #0EA5E9 0%, #0284C7 52%, #075985 100%)',
    orbColor: 'rgba(186, 230, 253, 0.35)',
    accentHex: '#BAE6FD',
  },
  'INN-03': {
    printNumber: '03',
    emoji: '🦴',
    bgHex: '#DB2777',
    gradient: 'linear-gradient(145deg, #EC4899 0%, #DB2777 52%, #831843 100%)',
    orbColor: 'rgba(251, 207, 232, 0.35)',
    accentHex: '#FBCFE8',
  },
  'INN-04': {
    printNumber: '04',
    emoji: '🌡️',
    bgHex: '#0D9488',
    gradient: 'linear-gradient(145deg, #14B8A6 0%, #0D9488 52%, #115E59 100%)',
    orbColor: 'rgba(153, 246, 228, 0.35)',
    accentHex: '#99F6E4',
  },
  'DIA-01': {
    printNumber: '05',
    emoji: '🔬',
    bgHex: '#4F46E5',
    gradient: 'linear-gradient(145deg, #6366F1 0%, #4F46E5 52%, #312E81 100%)',
    orbColor: 'rgba(199, 210, 254, 0.35)',
    accentHex: '#C7D2FE',
  },
  'DIA-02': {
    printNumber: '06',
    emoji: '💓',
    bgHex: '#7C3AED',
    gradient: 'linear-gradient(145deg, #8B5CF6 0%, #7C3AED 52%, #4C1D95 100%)',
    orbColor: 'rgba(221, 214, 254, 0.35)',
    accentHex: '#DDD6FE',
  },
  'DIA-03': {
    printNumber: '07',
    emoji: '🔥',
    bgHex: '#E11D48',
    gradient: 'linear-gradient(145deg, #F43F5E 0%, #E11D48 52%, #881337 100%)',
    orbColor: 'rgba(254, 205, 211, 0.35)',
    accentHex: '#FECDD3',
  },
  'DIA-04': {
    printNumber: '08',
    emoji: '🎥',
    bgHex: '#2563EB',
    gradient: 'linear-gradient(145deg, #3B82F6 0%, #2563EB 52%, #1E3A8A 100%)',
    orbColor: 'rgba(191, 219, 254, 0.35)',
    accentHex: '#BFDBFE',
  },
  'NUT-01': {
    printNumber: '09',
    emoji: '🌾',
    bgHex: '#D97706',
    gradient: 'linear-gradient(145deg, #F59E0B 0%, #D97706 52%, #78350F 100%)',
    orbColor: 'rgba(253, 230, 138, 0.35)',
    accentHex: '#FDE68A',
  },
  'NUT-02': {
    printNumber: '10',
    emoji: '📡',
    bgHex: '#9333EA',
    gradient: 'linear-gradient(145deg, #A855F7 0%, #9333EA 52%, #581C87 100%)',
    orbColor: 'rgba(233, 213, 255, 0.35)',
    accentHex: '#E9D5FF',
  },
  'NUT-03': {
    printNumber: '11',
    emoji: '📊',
    bgHex: '#0891B2',
    gradient: 'linear-gradient(145deg, #06B6D4 0%, #0891B2 52%, #164E63 100%)',
    orbColor: 'rgba(165, 243, 252, 0.35)',
    accentHex: '#A5F3FC',
  },
  'NUT-04': {
    printNumber: '12',
    emoji: '🐾',
    bgHex: '#C026D3',
    gradient: 'linear-gradient(145deg, #D946EF 0%, #C026D3 52%, #701A75 100%)',
    orbColor: 'rgba(245, 208, 254, 0.35)',
    accentHex: '#F5D0FE',
  },
  'OPEN-01': {
    printNumber: '13',
    emoji: '🎙️',
    bgHex: '#059669',
    gradient: 'linear-gradient(145deg, #10B981 0%, #059669 52%, #064E3B 100%)',
    orbColor: 'rgba(167, 243, 208, 0.35)',
    accentHex: '#A7F3D0',
  },
  'OPEN-02': {
    printNumber: '14',
    emoji: '🦌',
    bgHex: '#65A30D',
    gradient: 'linear-gradient(145deg, #84CC16 0%, #65A30D 52%, #365314 100%)',
    orbColor: 'rgba(217, 249, 157, 0.35)',
    accentHex: '#D9F99D',
  },
  'OPEN-03': {
    printNumber: '15',
    emoji: '♻️',
    bgHex: '#0F766E',
    gradient: 'linear-gradient(145deg, #14B8A6 0%, #0F766E 52%, #134E4A 100%)',
    orbColor: 'rgba(153, 246, 228, 0.35)',
    accentHex: '#99F6E4',
  },
  'OPEN-04': {
    printNumber: '16',
    emoji: '🧬',
    bgHex: '#4338CA',
    gradient: 'linear-gradient(145deg, #6366F1 0%, #4338CA 52%, #1E1B4B 100%)',
    orbColor: 'rgba(199, 210, 254, 0.35)',
    accentHex: '#C7D2FE',
  },
};

export const CATEGORIES = [
  {
    id: "innovation",
    code: "CAT-01",
    name: "Innovation & Assistive Tech",
    focus: "Affordable hardware, mechanical design, assistive devices, environmental control, embedded systems, and IoT-enabled solutions.",
    icon: "Wrench",
    color: "#00F0FF",
    badge: "bg-[#00F0FF]/15 text-[#00F0FF] border-[#00F0FF]/40"
  },
  {
    id: "diagnostics",
    code: "CAT-02",
    name: "Diagnostics & IoT",
    focus: "Non-invasive screening, computer vision, sensor fusion, signal processing, edge AI, and decision-support tools. Supporting veterinary assessment.",
    icon: "Stethoscope",
    color: "#818CF8",
    badge: "bg-[#818CF8]/15 text-[#818CF8] border-[#818CF8]/40"
  },
  {
    id: "nutrition",
    code: "CAT-03",
    name: "Nutrition & Feed Systems",
    focus: "Feed science, optimization, animal-specific rationing, computer vision, RFID, activity tracking, and cost-aware decision support.",
    icon: "Wheat",
    color: "#F59E0B",
    badge: "bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/40"
  },
  {
    id: "open",
    code: "CAT-04",
    name: "Open Category & Moonshots",
    focus: "Interdisciplinary challenges proposed by organizers or participating teams across animal health, circular bio-economy, wildlife, and breed preservation.",
    icon: "Sparkles",
    color: "#10B981",
    badge: "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40"
  }
];

export const PROBLEM_STATEMENTS = [
  // ==========================================
  // CATEGORY 1: INNOVATION
  // ==========================================
  {
    id: "INN-01",
    code: "INN-01",
    category: "innovation",
    categoryName: "Innovation",
    title: "Affordable Large-Animal Lifter",
    species: "Cows, Buffaloes, Horses (Large Animals)",
    speciesShort: "Bovine & Equine",
    trackShort: "Assistive Hardware",
    vetShort: "Nerve & Muscle Safety",
    techShort: "Mechanical CAD & FEA",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Cows, buffaloes, and horses frequently become recumbent (unable to stand) due to injury, post-calving nerve paralysis, or extreme weakness. Commercial hydraulic lifting cranes cost ₹1.5L–₹3L ($2,000+), making them inaccessible for smallholder dairy farmers and gaushalas. Prolonged recumbency causes irreversible muscle necrosis and pressure sores within 48 hours.",
    solution: "Develop a cost-effective, portable lifting aid or body harness using affordable materials (reinforced steel tubing, PVC/engineered composites, heavy-duty webbed slings, or mechanical winch/pulley systems) that enables 1–2 handlers to safely hoist and support a 400–800 kg animal with even load distribution, animal comfort, and zero abdominal trauma.",
    techFocus: [
      "Mechanical Design",
      "Stress & Load Analysis (FEA)",
      "Ergonomics & Body Slings",
      "Quick-Release Safety Locks",
      "Low-Cost Local Fabrication"
    ],
    deliverables: [
      "Working scaled mechanical model (1:3 or 1:5) or supervised proof of concept",
      "Complete CAD engineering drawings and load calculations",
      "Estimated Bill of Materials (target under ₹15,000)",
      "Veterinary safety assessment ensuring no ribcage, udder, or nerve compression"
    ],
    vetRole: "Defines anatomical load tolerances, avoids udder/diaphragm compression, and reviews pressure necrosis prevention.",
    techRole: "Designs mechanical leverage, structural joints, load distribution, and rapid locking mechanisms."
  },
  {
    id: "INN-02",
    code: "INN-02",
    category: "innovation",
    categoryName: "Innovation",
    title: "Adjustable Wheelchair for Dogs & Other Pets",
    species: "Dogs, Cats & Small Pets",
    speciesShort: "Canine & Small Pets",
    trackShort: "Pet Mobility Cart",
    vetShort: "Spine & Hip Neutrality",
    techShort: "3D Print & Modular",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Animals with mobility impairments, hind-limb paralysis, or spinal trauma need wheelchairs, but commercial carts are expensive (₹15,000–₹35,000) and come in fixed sizes. A fixed-size cart cannot adapt as young animals grow or fit the wide spectrum of body proportions (e.g. Dachshund vs. Indie vs. Labrador).",
    solution: "Create a universally adjustable, lightweight pet wheelchair cart that can be reconfigured across animal sizes. Include adjustable width, height, length, harness anchor positions, wheel camber for terrain stability, and breathable, washable pressure-relieving supports.",
    techFocus: [
      "Modular Mechanical Design",
      "Rapid Prototyping & 3D Printing",
      "Lightweight Aluminum Extrusions",
      "Biomechanics & Center-of-Mass",
      "Adjustable Camber Wheels"
    ],
    deliverables: [
      "Functional or scaled physical prototype demonstrating 3-axis adjustability",
      "Adjustment mechanism demonstration across multiple breed sizes",
      "Fit-range documentation and ergonomic harness rationale",
      "Target bill of materials under ₹2,500–₹3,500"
    ],
    vetRole: "Validates spinal neutrality, hip socket angle, and soft-tissue anti-chafing strap placement.",
    techRole: "Develops modular slide brackets, quick-lock pins, lightweight chassis, and durable all-terrain wheels."
  },
  {
    id: "INN-03",
    code: "INN-03",
    category: "innovation",
    categoryName: "Innovation",
    title: "Fracture-Support Aid for Large Animals",
    species: "Cattle, Calves, Foals, Sheep & Goats",
    speciesShort: "Cattle & Small Ruminants",
    trackShort: "Orthopedic Support",
    vetShort: "Vascular Circulation",
    techShort: "Load-Bypass Splints",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Lower-limb fractures in large animals often result in euthanasia because animals cannot bear weight safely, and conventional casts easily slip, cause pressure sores, or fail under 400 kg+ dynamic load. Conventional orthotic supports are prohibitively expensive and difficult to fit.",
    solution: "Design an external weight-unloading brace or support aid that transfers ground impact forces past the lower limb fracture site to sound proximal skeletal structures (shoulder/stifle), enabling safe, assisted ambulation during bone healing under veterinary guidance.",
    techFocus: [
      "Orthopedic Biomechanics",
      "Load-Bypass Articulation",
      "High-Strength Thermoplastics",
      "Pressure Distribution Sensing",
      "Animal Handling Safety"
    ],
    deliverables: [
      "Non-animal physical prototype or articulated mechanical limb model",
      "Force/load distribution simulation bypassing the fracture point",
      "Rapid-fitting and release mechanism concept",
      "Veterinary safety and vascular circulation considerations report"
    ],
    vetRole: "Guides skeletal alignment, tendon tension, vascular circulation, and skin ulceration risks.",
    techRole: "Calculates material yield strength, dynamic load paths, hinge mechanics, and quick-clamp fasteners."
  },
  {
    id: "INN-04",
    code: "INN-04",
    category: "innovation",
    categoryName: "Innovation",
    title: "Climate-Responsive Adjustable Animal Shelter",
    species: "Dairy Cattle, Goats, Animal Shelters",
    speciesShort: "Dairy Cattle & Shelters",
    trackShort: "Climate Control",
    vetShort: "THI Heat Comfort",
    techShort: "ESP32 & Louvers",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Sheltered animals face severe heat stress (Temperature-Humidity Index > 72) during extreme summer peaks (leading to 25–35% milk yield drop) and cold drafts with high ammonia in winter. Standard shed architecture cannot dynamically regulate indoor microclimates.",
    solution: "Develop an automated or passive climate-responsive shelter module combining automated louvers/curtains, misting/evaporative cooling, solar-powered ventilation, and ammonia/temperature/humidity IoT sensors to maintain the thermal-neutral zone autonomously.",
    techFocus: [
      "IoT Environmental Sensors (DHT22, MQ-137)",
      "Embedded Microcontroller (ESP32/Arduino)",
      "Passive Solar & Louver Actuators",
      "Evaporative Cooling Automation",
      "Low-Power Off-Grid Energy"
    ],
    deliverables: [
      "Scaled shelter model or functional benchtop simulation pod",
      "Live environmental sensor telemetry dashboard",
      "Automated actuator control logic for temperature & ammonia thresholds",
      "Empirical indoor vs. outdoor microclimate differential report"
    ],
    vetRole: "Defines species-specific Temperature-Humidity Index (THI) comfort bands and maximum permissible ammonia levels.",
    techRole: "Implements sensor-actuator firmware loops, low-power solar circuits, and mechanical louver automation."
  },

  // ==========================================
  // CATEGORY 2: DIAGNOSTICS & IOT
  // ==========================================
  {
    id: "DIA-01",
    code: "DIA-01",
    category: "diagnostics",
    categoryName: "Diagnostics & IoT",
    title: "Early Detection of Lumpy Skin Disease & Mastitis",
    species: "Dairy Cattle, Buffaloes",
    speciesShort: "Dairy Cattle & Buffalo",
    trackShort: "Edge Vision & AI",
    vetShort: "LSD & Mastitis Hallmark",
    techShort: "YOLO & Thermal Image",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Early outward signs of Lumpy Skin Disease (LSD) and subclinical bovine mastitis are easily missed by farmers in rural areas lacking prompt veterinary access or lab facilities. Subclinical mastitis causes major hidden milk losses and irreversible udder tissue damage before outward inflammation appears.",
    solution: "Build an edge-optimized computer-vision or sensor-assisted screening tool that analyzes optical smartphone photos or low-cost thermal infrared sensor feeds to flag early cutaneous nodular lesions (LSD) and localized udder hyperthermia (subclinical mastitis) in offline environments.",
    techFocus: [
      "Edge Computer Vision (YOLO/MobileNet)",
      "Thermal Infrared Image Segmentation",
      "Offline-First Mobile Architecture",
      "Uncertainty & Confidence Scoring",
      "Clinical Triage Referral Flow"
    ],
    deliverables: [
      "Working mobile or edge-device screening prototype",
      "Documented open-access or simulated training datasets",
      "Evaluation metrics (Sensitivity, Specificity, Inference Speed)",
      "Clear user interface communicating that alerts require veterinary confirmation"
    ],
    vetRole: "Supplies clinical pathology hallmarks, differential diagnosis criteria, and somatic cell count benchmarks.",
    techRole: "Trains lightweight quantized neural models, builds offline camera pipelines, and implements confidence scoring."
  },
  {
    id: "DIA-02",
    code: "DIA-02",
    category: "diagnostics",
    categoryName: "Diagnostics & IoT",
    title: "Reliable Vital-Sign Monitoring for Moving Animals",
    species: "Livestock in Transport, Post-Op Pets",
    speciesShort: "Transit Livestock & Pets",
    trackShort: "Wearable Telemetry",
    vetShort: "Cardiorespiratory Norms",
    techShort: "PPG & Sensor Fusion",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Dense animal fur coats, variable hide thickness, and continuous body movements create severe motion artifacts in optical (PPG) and acoustic sensors. This makes reliable continuous monitoring of heart rate and respiration impossible during livestock transport or pet recovery.",
    solution: "Develop a non-invasive wearable collar or harness sensor pipeline combining optical sensing with tri-axial accelerometer sensor fusion and digital filtering to isolate true cardiac and respiratory waveforms from motion artifacts in real-time.",
    techFocus: [
      "Wearable Sensor Hardware",
      "Digital Signal Processing (DSP / Wavelets)",
      "Sensor Fusion (PPG + IMU)",
      "Anomaly Detection on Time-Series Data",
      "Low-Power BLE / LoRa Telemetry"
    ],
    deliverables: [
      "Wearable sensor hardware prototype or benchtop signal-pipeline demo",
      "Live waveform display showing raw vs. motion-filtered signals",
      "Signal Quality Index (SQI) and confidence indicators",
      "Documentation of physiological estimate limits and battery runtime"
    ],
    vetRole: "Validates anatomical placement (carotid, femoral, thoracic), normal vital ranges, and distress patterns.",
    techRole: "Develops digital noise filtering algorithms, sensor fusion logic, and compact wearable telemetry."
  },
  {
    id: "DIA-03",
    code: "DIA-03",
    category: "diagnostics",
    categoryName: "Diagnostics & IoT",
    title: "Fever & Heat-Stress Alerts for Companion Animals",
    species: "Dogs & Cats (Companion Animals)",
    speciesShort: "Dogs & Cats",
    trackShort: "Thermal Monitoring",
    vetShort: "Heatstroke 41°C Triage",
    techShort: "IR Sensor & BLE Push",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Pet owners often fail to recognize early signs of fever, heat stress, or hyperthermia until life-threatening heatstroke occurs. Manual rectal temperature checks are stressful, while post-play exertion or ambient summer heat can trigger misleading false alarms.",
    solution: "Create a smart collar tag or non-contact thermal station that samples temperature-related signals alongside contextual ambient weather and activity data, alerting pet parents with clear threshold alerts before heatstroke becomes fatal.",
    techFocus: [
      "Non-Contact Infrared Thermopiles",
      "Wearable IoT Electronics",
      "Context-Aware Analytics (Activity vs Temp)",
      "Mobile Push Alert Workflows",
      "Predictive Heatstroke Warning"
    ],
    deliverables: [
      "Functional collar tag hardware or thermal-sensor station prototype",
      "Mobile dashboard showing real-time risk scores (Normal, Elevated, Emergency)",
      "Contextual thresholding algorithm that differentiates exercise from fever",
      "Veterinary first-aid and cooling guidance workflow"
    ],
    vetRole: "Establishes critical thermal thresholds (41°C/105.8°F limit) and emergency cooling protocols.",
    techRole: "Integrates ultra-low-power thermal sensors, Bluetooth sync, and context-aware classification logic."
  },
  {
    id: "DIA-04",
    code: "DIA-04",
    category: "diagnostics",
    categoryName: "Diagnostics & IoT",
    title: "Computer-Vision-Based Lameness Screening",
    species: "Dairy Cattle, Buffaloes, Horses",
    speciesShort: "Dairy Cattle & Horses",
    trackShort: "Gait Video Analytics",
    vetShort: "Locomotion 1-5 Scale",
    techShort: "Pose Estimation Keypoints",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Lameness is a leading cause of premature culling and production losses in dairy herds. Subtle gait changes, asymmetric weight-bearing, and arched-back postures are easily overlooked during manual farm observation, delaying critical hoof-trimming and treatment.",
    solution: "Build a camera-based gait analysis system installed along farm walking corridors that automatically tracks cattle walking postures, extracts skeletal keypoints (back curvature, step asymmetry, head bobbing), and flags cows exhibiting early lameness indicators for veterinary review.",
    techFocus: [
      "Computer Vision & Pose Estimation",
      "Temporal Video Gait Analysis",
      "Multi-Object Tracking (DeepSORT/ByteTrack)",
      "Edge Inference (Jetson/Pi/Local PC)",
      "Automated Farmer Triage Dashboard"
    ],
    deliverables: [
      "Working video-analysis software demo processing cattle walking footage",
      "Annotated keypoint visualization demonstrating back-arch & gait asymmetry metrics",
      "Performance summary (precision, recall, frame-rate)",
      "Farmer triage dashboard flagging high-priority cows for hoof examination"
    ],
    vetRole: "Calibrates locomotion scoring metrics (1–5 Sprecher scale) against anatomical musculoskeletal pathology.",
    techRole: "Develops pose estimation models, keypoint trajectory feature extraction, and automated video pipelines."
  },

  // ==========================================
  // CATEGORY 3: NUTRITION
  // ==========================================
  {
    id: "NUT-01",
    code: "NUT-01",
    category: "nutrition",
    categoryName: "Nutrition",
    title: "Least-Cost Livestock Ration-Balancing Calculator",
    species: "Dairy Cattle, Buffaloes, Sheep, Goats",
    speciesShort: "Dairy Cows & Buffalo",
    trackShort: "Ration Optimizer",
    vetShort: "DM, CP & Fiber Limits",
    techShort: "Linear Programming",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Feed and fodder account for 65–70% of total milk production costs. While farmers have local access to crop residues, green grasses, oil cakes, and agro-by-products, they lack tools to balance dry matter (DM), crude protein (CP), total digestible nutrients (TDN), and minerals at the lowest possible cost.",
    solution: "Develop an optimization-based calculator that formulates least-cost daily rations based on animal type, body weight, lactation stage, milk yield, fat percentage, available local feedstuffs, and market prices, while strictly satisfying ICAR/NRC nutritional constraints.",
    techFocus: [
      "Linear Programming Optimization",
      "Nutritional Constraint Modeling",
      "Offline-Capable Web/Mobile App",
      "Localized Feed Composition Database",
      "Explainable Recommendation UI"
    ],
    deliverables: [
      "Usable web or mobile application with pre-loaded regional feed datasets",
      "Interactive cost-minimization calculator with transparent nutritional assumptions",
      "Before-and-after ration cost comparison demonstrating daily farm savings",
      "Vernacular, farmer-friendly feeding output (e.g. scoops, kilograms, baskets)"
    ],
    vetRole: "Establishes physiological nutrient requirements, rumen fiber minimums, and anti-acidosis limits.",
    techRole: "Codes linear programming solvers, builds responsive offline interfaces, and manages localized feed databases."
  },
  {
    id: "NUT-02",
    code: "NUT-02",
    category: "nutrition",
    categoryName: "Nutrition",
    title: "Individualized Feeding & Feed-Dominance Control",
    species: "Group-Housed Dairy Cattle, Calves, Goats",
    speciesShort: "Group-Housed Cattle",
    trackShort: "Smart Feeder Bunk",
    vetShort: "Acidosis Prevention",
    techShort: "RFID & Motorized Flap",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "In communal barn pens, aggressive dominant cows crowd out subordinate, sick, or timid cows at the feed trough. Dominant animals over-consume concentrates (triggering rumen acidosis and bloat) while subordinate cows are undernourished, leading to erratic herd productivity.",
    solution: "Design a smart feeding station that recognizes individual animals via RFID ear-tags or facial/coat computer vision, automatically controlling a motorized feed flap to dispense the animal's exact individual ration allotment while preventing feed theft.",
    techFocus: [
      "RFID Ear-Tag Readers / Computer Vision",
      "Motorized Dispensing & Flap Actuators",
      "Embedded Control (ESP32/Arduino)",
      "Animal Identification Telemetry",
      "Anti-Pinch Mechanical Safety"
    ],
    deliverables: [
      "Physical or scaled benchtop feeding station prototype",
      "Demonstration of animal identification triggering individualized ration dispensing",
      "Individual intake logging and alert records for cows skipping meals",
      "Mechanical design ensuring animal safety and feed hopper jam-proofing"
    ],
    vetRole: "Specifies meal fractionation limits, eating speed physiology, and social behavioral dynamics.",
    techRole: "Integrates RFID/camera sensors, designs motorized dispensing mechanics, and writes controller firmware."
  },
  {
    id: "NUT-03",
    code: "NUT-03",
    category: "nutrition",
    categoryName: "Nutrition",
    title: "Early Warning for Ketosis & Energy Deficits",
    species: "High-Yielding Transition Dairy Cows",
    speciesShort: "Transition Dairy Cows",
    trackShort: "Metabolic Analytics",
    vetShort: "BHBA & Ketone Deficit",
    techShort: "Time-Series Anomaly ML",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "During early lactation post-calving, high-producing cows experience severe negative energy balance (NEB). Inability to meet energy demands triggers subclinical ketosis, leading to massive milk loss, displaced abomasum, and infertility before outward illness is noticed.",
    solution: "Develop a predictive decision-support system that synthesizes multi-source farm telemetry (rumination minutes from acoustic/accelerometer tags, daily milk yield drop, milk fat-to-protein ratio, and activity trends) to identify cows in early metabolic distress.",
    techFocus: [
      "Time-Series Anomaly Detection",
      "Multi-Stream Sensor Fusion",
      "Predictive Risk Index Modeling",
      "Automated Alert Logic",
      "Veterinary Decision Support"
    ],
    deliverables: [
      "Risk-flagging software prototype running on real or simulated lactation telemetry",
      "Dynamic risk score visualization demonstrating early lead-time detection",
      "Explanation of selected physiological indicators (e.g. fat/protein inversion)",
      "Veterinary clinical validation and intervention guideline"
    ],
    vetRole: "Defines ketone biochemistry (BHBA cutoffs), fat-protein ratio thresholds, and metabolic intervention paths.",
    techRole: "Develops time-series classification algorithms, multi-sensor data normalization, and notification APIs."
  },
  {
    id: "NUT-04",
    code: "NUT-04",
    category: "nutrition",
    categoryName: "Nutrition",
    title: "Activity-Linked Pet Nutrition & Obesity Management",
    species: "Companion Dogs & Cats",
    speciesShort: "Dogs & Cats",
    trackShort: "Pet Nutrition App",
    vetShort: "WSAVA Body Condition",
    techShort: "Calorie Math & Mobile",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Over 50% of urban companion pets suffer from obesity, leading to arthritis, diabetes, and shortened lifespans. Static pet food bag feeding charts do not account for variable daily exercise, breed metabolism, age, or neutering status.",
    solution: "Create a pet nutrition application that integrates daily physical activity data (from pet activity tags or logged walks) with owner-entered weight and body condition scores (BCS) to dynamically calibrate precise daily caloric needs and portion sizes.",
    techFocus: [
      "Wearable Activity Telemetry",
      "Metabolic Energy Requirement (MER) Math",
      "Caloric Tracking & Meal Planning",
      "Mobile App UX & Gamification",
      "Nutritional Guardrails"
    ],
    deliverables: [
      "Interactive mobile app or dashboard prototype",
      "Daily activity vs. dynamic meal portion calculation engine",
      "Sample logs showing weight trajectory and caloric adjustments",
      "Veterinary guardrails preventing unsafe rapid starvation or unbalanced home diets"
    ],
    vetRole: "Establishes WSAVA nutritional formulas, body condition scale benchmarks, and safe weight-loss rates.",
    techRole: "Builds activity synchronization, dynamic portion calculators, and intuitive mobile interfaces."
  },

  // ==========================================
  // CATEGORY 4: OPEN CATEGORY
  // ==========================================
  {
    id: "OPEN-01",
    code: "OPEN-01",
    category: "open",
    categoryName: "Open Category",
    title: "Early Respiratory Illness Detection in Shared Pens",
    species: "Calf Barns, Feedlots, Swine, Animal Shelters",
    speciesShort: "Calf Barns & Feedlots",
    trackShort: "Bio-Acoustics & Mic",
    vetShort: "Pathogenic Cough Signs",
    techShort: "Audio Spectrogram CNN",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Bovine Respiratory Disease (BRD) and kennel cough spread rapidly in communal barns and shelters. Subtle coughing patterns, labored breathing, and lethargy are easily missed during routine chores, allowing outbreaks to escalate before clinical isolation occurs.",
    solution: "Develop an automated acoustic and visual monitoring system utilizing barn-mounted directional microphones and ambient video to continuously detect, classify, and localize abnormal coughing spikes and reduced activity in shared pens.",
    techFocus: [
      "Bio-Acoustic Audio Analytics (Cough CNN)",
      "Computer Vision for Pen Movement",
      "Ambient IoT Environmental Sensing",
      "Edge Computing on Low-Cost Hardware",
      "Automated Alert Dashboard"
    ],
    deliverables: [
      "Functional bio-acoustic proof of concept distinguishing animal coughs from barn noises",
      "Pen-level alert workflow locating animals exhibiting elevated cough frequency",
      "Audio spectrogram classification performance summary",
      "Veterinary clinical validation and quarantine action plan"
    ],
    vetRole: "Validates pathological acoustic cough waveforms and clinical respiratory illness scoring.",
    techRole: "Develops audio spectrogram classification models, edge audio processing, and localized pen alert mapping."
  },
  {
    id: "OPEN-02",
    code: "OPEN-02",
    category: "open",
    categoryName: "Open Category",
    title: "Smart-Vet & EcoGuard: Non-Invasive Thermal Intelligence",
    species: "Livestock, Companion Animals, Zoo & Wildlife",
    speciesShort: "Livestock & Wildlife",
    trackShort: "Thermal Intelligence",
    vetShort: "Medial Canthus Window",
    techShort: "Radiometric Normalization",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Measuring body temperature in fractious livestock, zoo animals, or wildlife via rectal probes is dangerous and stressful. Simple optical thermal readings are highly corrupted by ambient sunlight, wet hair coats, and wind chill, producing false alerts.",
    solution: "Design a non-invasive thermal intelligence solution that pairs infrared thermography with computer-vision anatomical landmarking (eye canthus, inner ear, muzzle) to compensate for ambient weather and provide reliable fever or heat-stress risk scores.",
    techFocus: [
      "Radiometric Infrared Thermography",
      "Anatomical Keypoint Localization",
      "Context-Aware Ambient Compensation",
      "Time-Series Trend Analytics",
      "Edge / Cloud Computer Vision"
    ],
    deliverables: [
      "Functional thermal-vision software prototype or simulation",
      "Automatic anatomical eye-canthus localization demo",
      "Context-aware normalization equations accounting for ambient heat and coat condition",
      "Evaluation report comparing thermal estimations against reference clinical readings"
    ],
    vetRole: "Identifies reliable anatomical thermal windows (medial canthus) and species thermoregulation norms.",
    techRole: "Implements keypoint detection, radiometric image normalization, and ambient temperature calibration."
  },
  {
    id: "OPEN-03",
    code: "OPEN-03",
    category: "open",
    categoryName: "Open Category",
    title: "Livestock Waste Biorefinery — Beyond Biogas",
    species: "Dairy Farms, Poultry Clusters, Rural Biogas",
    speciesShort: "Dairy Farms & Waste",
    trackShort: "Circular Biorefinery",
    vetShort: "Pathogen Destruction",
    techShort: "Struvite Precipitation",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Millions of tons of animal manure and slurry are dumped untreated or merely digested in rudimentary biogas plants, failing to capture high-value nutrient streams while causing groundwater nitrate contamination and greenhouse gas emissions.",
    solution: "Design an integrated circular engineering concept and benchtop process prototype that converts livestock manure into multiple valorized outputs beyond methane: concentrated liquid biofertilizers, struvite (phosphorus crystals), or sustainable bio-composite materials.",
    techFocus: [
      "Circular Bio-Economy Engineering",
      "Nutrient Recovery & Crystallization (Struvite)",
      "Bioprocess Monitoring Sensors (pH, DO, Temp)",
      "Resource Mass-Balance Modeling",
      "Techno-Economic Feasibility"
    ],
    deliverables: [
      "Process-flow architecture and benchtop simulation or physical separation unit",
      "Input vs. output mass and nutrient recovery estimates (N, P, K)",
      "Biological pathogen elimination and biosafety assessment",
      "Techno-economic viability model for small and medium farm adoption"
    ],
    vetRole: "Ensures biological pathogen destruction (Salmonella, E. coli) and verifies soil biosafety standards.",
    techRole: "Designs chemical process stages, fluidic reactors, automated sensor feedback, and cost models."
  },
  {
    id: "OPEN-04",
    code: "OPEN-04",
    category: "open",
    categoryName: "Open Category",
    title: "Indigenous Breed Conservation Intelligence Platform",
    species: "Indigenous Cattle (Gir, Sahiwal), Buffaloes, Goats",
    speciesShort: "Indigenous Indian Breeds",
    trackShort: "GIS & Breed Platform",
    vetShort: "Breed Biometrics & Horns",
    techShort: "Distributed Lineage DB",
    teamSize: "4–5 Members",
    statusBadge: "Active Challenge",
    problem: "Valuable indigenous livestock breeds boasting natural disease resistance and climate resilience are rapidly disappearing due to uncontrolled crossbreeding, missing genealogical records, and fragmented institutional conservation databases.",
    solution: "Build a comprehensive digital intelligence platform that maps, catalogs, and verifies indigenous breeds using computer-vision phenotypic validation (muzzle print, horn curvature, coat pattern), geo-referenced population registries, and pedigree tracking.",
    techFocus: [
      "GIS Geospatial Mapping & Clustering",
      "Phenotypic Computer Vision Validation",
      "Pedigree Database & Lineage Tracking",
      "Offline-First Progressive Web App",
      "Multilingual Farmer & Breeder Portal"
    ],
    deliverables: [
      "Working digital mapping dashboard featuring indigenous breed cluster telemetry",
      "AI photographic phenotypic validation demo classifying purebred traits",
      "Pedigree documentation system highlighting localized data gaps",
      "Breed conservation case study and germplasm registry workflow"
    ],
    vetRole: "Defines official breed phenotypic standards, biometric breed characteristics, and breeding tracts.",
    techRole: "Builds GIS mapping pipelines, photographic image recognition models, and secure pedigree databases."
  }
];

export const ADDITIONAL_OPEN_THEMES = [
  {
    title: "Antimicrobial Resistance (AMR) Tracking & Stewardship",
    desc: "Digital tools for recording veterinary antibiotic prescriptions, farm withdrawal period compliance, and resistance surveillance heatmaps.",
    icon: "ShieldAlert"
  },
  {
    title: "Zero-Antibiotics / Reduced-Antibiotic Livestock Protocols",
    desc: "Preventive health pipelines, rapid pen-side triage, herbal/phytogenic formulation logs, and microbiome research decision support.",
    icon: "HeartHandshake"
  },
  {
    title: "SHG & Dairy FPO Collectivization Tools",
    desc: "Transparent milk quality & fat accounting, collective supply management, credit assessment, and livestock micro-insurance claim automation.",
    icon: "Users"
  },
  {
    title: "Alternatives to Liquid-Nitrogen Semen Storage",
    desc: "Practical field-level semen cooling and preservation approaches maintaining viability for remote artificial insemination.",
    icon: "ThermometerSnowflake"
  },
  {
    title: "One Health Ecosystem Surveillance Dashboard",
    desc: "Geospatial telemetry linking livestock health, migratory bird movements, zoonotic pathogen outbreaks, and rural public health signals.",
    icon: "Globe"
  },
  {
    title: "Wildlife Health & Human-Animal Conflict Technology",
    desc: "Remote thermal monitoring, trail-camera AI analytics, elephant/leopard corridor early-warning alarms, and wildlife disease tracking.",
    icon: "Compass"
  }
];

export const EVALUATION_CRITERIA = [
  {
    criterion: "Problem Relevance & Understanding",
    weight: "20%",
    considerations: "Clarity of the need, realistic understanding of veterinary and field context, and alignment with target livestock or companion animal challenges."
  },
  {
    criterion: "Innovation & Originality",
    weight: "20%",
    considerations: "Creativity, clear differentiation from existing commercial solutions, and quality of interdisciplinary thinking."
  },
  {
    criterion: "Technical Implementation",
    weight: "25%",
    considerations: "Engineering quality, appropriate technology choices (hardware, code, sensors, algorithms), and functional working demonstration."
  },
  {
    criterion: "Feasibility & Scalability",
    weight: "15%",
    considerations: "Estimated cost, usability by rural farmers or clinical staff, low-connectivity resilience, and real-world deployment viability."
  },
  {
    criterion: "Animal Welfare, Safety & Responsible Use",
    weight: "10%",
    considerations: "Risk awareness, strict non-invasive protocols, animal comfort, electrical/physical safety, and veterinary supervision compliance."
  },
  {
    criterion: "Presentation & Validation",
    weight: "10%",
    considerations: "Clear communication, empirical testing evidence, transparent disclosure of limitations, and confident responses to jury questions."
  }
];

export const SAFETY_AND_ETHICS = [
  "Animal welfare must remain the absolute top priority. Do not perform invasive, painful, or stressful procedures for demonstration purposes.",
  "Any trial involving a live animal must have formal veterinary supervision and all necessary institutional permissions.",
  "Diagnostic and health-monitoring prototypes must be described as screening or decision-support tools unless properly validated for clinical use.",
  "Do not recommend prescription medicines, antibiotic dosages, or therapeutic plans without qualified veterinary oversight.",
  "Use consented, legally obtained, and appropriately anonymized datasets. Clearly disclose dataset limitations and potential biases.",
  "Hardware prototypes must be tested for mechanical stability, electrical safety, smooth edges, pinch points, and other hazards before animal-facing use."
];
