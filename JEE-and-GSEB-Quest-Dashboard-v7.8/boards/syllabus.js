
/* Board syllabus map. The topic notes are study prompts, not verbatim syllabi. */
const series=(group,rows)=>rows.map(([name,detail,difficulty="Medium"])=>({name,detail,difficulty,group}));
const syllabus={
Chemistry: [
...series("Physical chemistry · unit: 31 marks",[
["Solutions","Concentration terms, solubility, vapour pressure, Raoult’s law, colligative properties and abnormal molar mass","High"],
["Electrochemistry","Electrochemical cells, Nernst equation, conductance, Kohlrausch’s law, electrolysis, batteries and corrosion","High"],
["Chemical Kinetics","Reaction rate, rate laws, order, integrated rate equations, half-life and activation energy","High"]]),
...series("Inorganic chemistry · unit: 20 marks",[
["The d- and f-Block Elements","Transition metal properties, oxidation states, lanthanoids, actinoids and important compounds"],
["Coordination Compounds","Naming, ligands, isomerism, bonding, crystal field theory and applications","High"]]),
...series("Organic chemistry · unit: 49 marks",[
["Haloalkanes and Haloarenes","Preparation, reactions, substitution mechanisms and reactivity"],
["Alcohols, Phenols and Ethers","Preparation, physical properties, acidity and characteristic reactions"],
["Aldehydes, Ketones and Carboxylic Acids","Carbonyl reactions, preparation, tests, oxidation, reduction and acidity","High"],
["Amines","Classification, basicity, preparation, reactions and diazonium salts"],
["Biomolecules","Carbohydrates, amino acids, proteins, enzymes, vitamins and nucleic acids","Low"]])
],
Physics:[
...series("Electricity · unit: 25 marks",[
["Electric Charges and Fields","Coulomb’s law, electric field, dipole, flux and Gauss’s law","High"],
["Electrostatic Potential and Capacitance","Potential, potential energy, equipotential surfaces and capacitors","High"],
["Current Electricity","Drift velocity, Ohm’s law, resistivity, cells, Kirchhoff’s rules and Wheatstone bridge","High"]]),
...series("Magnetism & induction · unit: 25 marks",[
["Moving Charges and Magnetism","Lorentz force, magnetic fields of currents, Biot–Savart and Ampère laws, galvanometer","High"],
["Magnetism and Matter","Bar magnet, magnetic dipole and magnetic properties of materials"],
["Electromagnetic Induction","Faraday and Lenz laws, flux, self and mutual inductance"],
["Alternating Current","AC circuits, reactance, impedance, resonance, power and transformers","High"]]),
...series("Waves & optics · unit: 25 marks",[
["Electromagnetic Waves","Displacement current and electromagnetic spectrum","Low"],
["Ray Optics and Optical Instruments","Reflection, refraction, total internal reflection, lenses, prisms and optical instruments","High"],
["Wave Optics","Huygens principle, interference and diffraction","High"],
["Dual Nature of Radiation and Matter","Photoelectric effect, Einstein equation, matter waves"]]),
...series("Modern physics · unit: 25 marks",[
["Atoms","Rutherford model, Bohr model and hydrogen spectrum","Low"],
["Nuclei","Nuclear size, mass defect, binding energy, fission and fusion"],
["Semiconductor Electronics","Energy bands, intrinsic/extrinsic semiconductors, p–n junction and rectifiers"]])
],
Mathematics:[
...series("Relations and functions · unit: 12 marks",[
["Relations and Functions","Types of relations, equivalence, functions and one-one/onto mappings"],
["Inverse Trigonometric Functions","Principal values, domains, ranges and properties"]]),
...series("Algebra · unit: 15 marks",[
["Matrices","Types, matrix operations, transpose, symmetric/skew-symmetric matrices and inverse"],
["Determinants","Properties, minors and cofactors, adjoint, inverse and systems of equations","High"]]),
...series("Calculus · unit: 45 marks",[
["Continuity and Differentiability","Continuity, derivatives, chain rule, implicit, logarithmic and parametric differentiation","High"],
["Application of Derivatives","Rates of change, increasing/decreasing functions and extrema","High"],
["Integrals","Antiderivatives, substitution, partial fractions, integration by parts and definite integrals","High"],
["Application of Integrals","Areas under curves and between curves","High"],
["Differential Equations","Order and degree, general/particular solutions, separation and linear equations","High"]]),
...series("Vectors & 3D · unit: 16 marks",[
["Vector Algebra","Components, magnitude, direction, dot and cross products"],
["Three Dimensional Geometry","Direction cosines and ratios, line equations, shortest distance and angles","High"]]),
...series("Linear programming · unit: 5 marks",[["Linear Programming","Constraints, feasible regions and graphical optimization","Low"]]),
...series("Probability · unit: 7 marks",[["Probability","Conditional probability, independence, total probability and Bayes’ theorem","High"]])
],
Biology:[
...series("Reproduction · unit: 25 marks",[
["Sexual Reproduction in Flowering Plants","Flower structure, gametophytes, pollination, fertilisation, seeds and fruits"],
["Human Reproduction","Reproductive anatomy, gametogenesis, menstrual cycle, fertilisation and pregnancy"],
["Reproductive Health","Contraception, reproductive disorders and assisted reproduction","Low"]]),
...series("Genetics & evolution · unit: 26 marks",[
["Principles of Inheritance and Variation","Mendelian inheritance, linkage, sex determination and genetic disorders","High"],
["Molecular Basis of Inheritance","DNA/RNA, replication, transcription, translation, genetic code and gene regulation","High"],
["Evolution","Origin of life, evidence, natural selection, Hardy–Weinberg principle and human evolution"]]),
...series("Biology & human welfare · unit: 15 marks",[
["Human Health and Disease","Common diseases, immunity, AIDS, cancer and substance misuse"],
["Microbes in Human Welfare","Food production, industrial products, sewage treatment, biogas and biocontrol","Low"]]),
...series("Biotechnology · unit: 16 marks",[
["Biotechnology: Principles and Processes","Recombinant DNA technology, enzymes, vectors, PCR and bioreactors","High"],
["Biotechnology and its Applications","Agriculture, medicine, transgenic organisms and ethical issues"]]),
...series("Ecology · unit: 18 marks",[
["Organisms and Populations","Population attributes, growth and species interactions"],
["Ecosystem","Productivity, decomposition, energy flow and ecological pyramids"],
["Biodiversity and Conservation","Patterns, threats, conservation and biodiversity hotspots","Low"]])
],
"English FL":[
...series("Flamingo",["The Last Lesson","Lost Spring","Deep Water","The Rattrap","Indigo","Poets and Pancakes","The Interview","Going Places"].map(n=>[n,"Read the prescribed prose, identify characters and themes, practise textual extracts and short/long answers."])),
...series("Poems",["My Mother at Sixty-six","Keeping Quiet","A Thing of Beauty","A Roadside Stand","Aunt Jennifer’s Tigers"].map(n=>[n,"Theme, imagery, tone, figures of speech, extract questions and interpretation.","Low"])),
...series("Vistara · supplementary reader",["The Third Level","The Tiger King","Journey to the End of the Earth","The Enemy","On the Face of It","Memories of Childhood"].map(n=>[n,"Plot, themes, character analysis and textbook comprehension."])),
...series("Vistara · supplementary reader",[
["The Shreemad Bhagavad Gita: The Universal Scripture","Unit 1: read the chapter and practise passage-based comprehension."],
["The Eternal Indian Ethos and the Gita","Unit 2: read and understand the key ideas; practise textual questions."]]),
...series("Grammar & Writing",[
["Grammar and Language","Transformation, reported speech, error correction, idioms and figures of speech"],
["Reading Comprehension","Unseen passages and poetry interpretation"],
["Writing Skills","Essay, email, job application, speech, data interpretation and paraphrasing","High"]])
],
"English SL":[
...series("Main textbook",[
["Unit 1 · Can You Install Love? / Sunrise on the Kangchenjunga","Prose and poem comprehension, vocabulary and textual practice"],
["Unit 2 · Unforgettable Walt Disney / Shaper Shaped","Prose and poetry"],
["Unit 3 · Manage Your Stress / Stress Control Exercises","Prose comprehension and vocabulary"],
["Unit 4 · The Adjustment / Blind, Deaf Fish","Prose and poetry"],
["Unit 5 · Ants / No Men Are Foreign","Prose and poetry"],
["Unit 6 · Strike Against War","Reading comprehension and textual questions"],
["Unit 7 · Monkey’s Paw / Sojourner Truth","Prose comprehension and character/theme questions"],
["Unit 8 · For Youth / The Heaven of Freedom","Prose and poem comprehension"],
["Unit 9 · Headache","Vocabulary and reading comprehension"],
["Unit 10 · Green Charter","Reading comprehension and key ideas"]]),
...series("Supplementary reader",[
["Lapwing · supplementary reader","Reading comprehension and summary practice"]]),
...series("Grammar & Writing",[
["Grammar and Language Functions","Tenses, connectors, reported speech, transformations, contextual vocabulary and language functions"],
["Reading and Writing","Unseen passages, summary writing, data transfer, composition and other prescribed writing formats","High"]])
],
Computer:[
...series("Web design",[
["Creating HTML Forms Using KompoZer","Form controls, input types, select, textarea, actions and editing modes"],
["Cascading Style Sheets and JavaScript","CSS rules, JavaScript functions and form validation","High"],
["Designing a Simple Website Using KompoZer","Page structure, links, images, tables and publishing"]]),
...series("Digital commerce",[
["Introduction to E-Commerce","Business models, applications, payment and security concepts","Low"],
["Introduction to M-Commerce","Mobile commerce, benefits, limitations and applications","Low"]]),
...series("Java programming",[
["Object-Oriented Concepts","Objects, abstraction, encapsulation, inheritance and polymorphism"],
["Java Basics","JVM/JDK, data types, variables, operators and control structures","High"],
["Classes and Objects in Java","Class definitions, methods, constructors and objects","High"],
["Working with Array and String","Arrays, multidimensional arrays, string operations and methods","High"],
["Exception Handling in Java","Exceptions, try, catch, finally and handling errors"],
["File Handling","File class, streams and input/output"]]),
...series("Open-source tools",[
["Publishing Documents Using LaTeX","Document structure, packages, commands and formatting"],
["Other Useful Free Tools and Services","Free software and useful online services","Low"]])
],
Sanskrit:[
...series("Prescribed पाठ · older board blueprint",[
["वेदामृतम्","Lesson 1"],["स्मृतिरससुधा","Lesson 2 · श्लोकपूर्ति"],["सन्ति मे गुरवो राजन्","Lesson 3"],["सञ्जुहुधीह पावकम्","Lesson 4"],["यक्ष-युधिष्ठिरसंवादः","Lesson 5"],["प्रणमामि मुदा","Lesson 6"],["सुभाषितमधुबिन्दवः","Lesson 7"],["ज्ञेयं रूपं तदेव मे","Lesson 8 · अर्थविस्तार"],["किं वैद्येन प्रयोजनम्","Lesson 9"],["अन्योक्तयः","Lesson 10"],["द द द इति","Lesson 11"],["कङ्कणस्य तु लोभेन","Lesson 12"],["अनपराद्धा अत्रभवती","Lesson 13"],["विवाहसंस्कारः","Lesson 14"],["नमो महर्षये नित्यम्","Lesson 15"],["पुत्तलिकापरीक्षा","Lesson 16"],["आश्रमवर्णनम्","Lesson 17"],["परित्राता यास्यति","Lesson 18"],["पुस्तकस्य आत्मवृत्तान्तः","Lesson 19"],["मुद्रा नाम धनं प्रोक्तम्","Lesson 20"]].map(([n,d])=>[n,d+" · read the prescribed text, meanings, translation and exercise questions."])),
...series("Language and literature",[
["न्याय परिचय","Nyāya and meanings"],["अलंकार परिचय","Figures of speech"],["छन्द परिचय","Metre and identification"],["संस्कृत साहित्य परिचय","Literary history and introductions"],["शास्त्रीय कृतियाँ / अपठितम्","Prescribed works and unseen comprehension"]])
]};
// Keep original textbook indices stable so existing local progress remains associated with the right chapter.
syllabus.Computer=syllabus.Computer.map((c,i)=>({...c,originalIndex:i,chapterNumber:i+1})).filter(c=>![10,11,12].includes(c.chapterNumber));
const practicals={
Physics:series("Practical preparation",[
["Electrical measurements","Revise school-assigned meter bridge, resistance and electrical measurement experiments; graphs, least count and errors."],
["Galvanometer and circuits","Practise assigned conversion/circuit experiments, diagrams and observation tables."],
["Optics","Revise assigned lens, mirror and prism experiments; ray diagrams, focal length and precautions."],
["Semiconductor experiments","Practise assigned diode experiment, circuit, characteristic graph and interpretation."],
["Physics journal & viva","Complete signed journal, diagrams, calculations, instrument handling and oral questions.","Low"]]),
Chemistry:series("Practical preparation",[
["Volumetric analysis","Practise the school-assigned titration, readings, calculations and precautions in the lab."],
["Qualitative salt analysis","Practise assigned identification tests and recording observations under lab supervision."],
["Functional groups & tests","Revise teacher-assigned organic tests, observations and conclusions under supervision."],
["Other assigned experiments","Check your school practical journal for the remaining prescribed activities; rehearse procedure and calculations."],
["Chemistry journal & viva","Complete record book and revise apparatus, formulae, observations and oral questions.","Low"]]),
Biology:series("Practical preparation",[
["Microscopy and slides","Practise assigned slide preparation, microscope work, labelled diagrams and identification."],
["Specimen spotting","Practise assigned specimens and identifying features; write concise observations."],
["Genetics and ecology activities","Revise assigned crosses, sampling and interpretation using school journal."],
["Biology journal & viva","Complete records, diagrams and project; rehearse oral questions.","Low"]]),
Computer:series("Practical preparation",[
["KompoZer and web design","Build and test school-assigned forms, websites, CSS and JavaScript."],
["Java programs","Write and execute assigned Java programs; test expected output and fix errors.","High"],
["LaTeX and other assigned activities","Rehearse school-assigned document exercises and tools."],
["Computer project, journal & viva","Complete project/record and practise explaining code and outputs.","Low"]])
};
const sources={
common:[["GSEB official science paper formats and sample papers","https://www.gsebeservice.com/assets/news/Std-12%20%28Sci%29F.pdf","2023–24 science blueprint; reduced-syllabus exam structure."],["NCERT textbooks","https://ncert.nic.in/textbook.php","Prescribed reduced science textbooks and textbook exercises."],["GSEB official website","https://www.gseb.org/","Latest circulars, exam notices and official updates."],["GSEB syllabus & unit-weight reference","https://www.singularityeducators.com/exams/state-boards/gujarat","Cross-check reduced science chapter list and unit weights (secondary source)."]],
Physics:[["Official Physics question bank · 2026–27 first term","https://www.gsebeservice.com/assets/pdf/quepaper/12S/12S644910.pdf","Chapters 1–9; use the English-medium section."]],
"English FL":[["GSEB English FL science syllabus and model paper","https://www.gsebeservice.com/assets/news/std-12f_compressed.pdf#page=13","Official 2025–26 plan; reduced NCERT first-language chapters retained, also contains Gita."]],
"English SL":[["Official English SL question bank · 2026–27 first term","https://www.gsebeservice.com/assets/pdf/quepaper/12S/12S362140.pdf","Official science question bank."],["English SL textbook chapter reference","https://gsebsolutions.com/gseb-solutions-class-12-english-second-language/","Secondary chapter index; cross-check with your current textbook."]],
Computer:[["Computer chapter list · 2026–27","https://supertutor.in/resources/gj-board/class-12/computer-studies/syllabus/","Secondary textbook index; confirm current edition."],["State exam board computer syllabus reference","https://www.sebexam.org/AdvertiseFiles/2026/tat%20-%20hs%20%E0%AA%95%E0%AA%AE%E0%AB%8D%E0%AA%AA%E0%AB%8D%E0%AA%AF%E0%AB%81%E0%AA%9F%E0%AA%B0_022026.pdf","Proposed standard 12 computer outline in teacher-assessment document, not final student notification."]],
Sanskrit:[["Official Sanskrit (129), science blueprint","https://www.gsebeservice.com/assets/news/Std-12%20%28Sci%29F.pdf#page=102","Older official science blueprint; confirm current year lesson spellings and scope with your school."]],
practical:[["NCERT laboratory manuals and equipment","https://ncert.nic.in/division/dek/kit-manuals.php?ln=en","Reference; follow teacher-assigned experiments and school practical journal."]]
};
const caveats={"English FL":"Based on the official 2025–26 science plan and the continuing reduced syllabus; check for a newer school circular.","English SL":"Textbook chapter index cross-checked against official 2026–27 first-term bank; full current-year chapter circular not independently located.",Computer:"Chapters 10, 11 and 12 are excluded from your tracker as requested; chapter 13 retains its textbook number. Final official 2026–27 student syllabus not independently located.",Sanskrit:"Official science-stream blueprint (2023–24) located; current-year revised chapter list not independently located. Check your textbook for exact spellings and scope."};

const boardPastPaperSlugs={Chemistry:"chemistry",Physics:"physics",Mathematics:"maths",Biology:"biology","English FL":"english","English SL":"english-sl",Computer:"introduction-to-computer",Sanskrit:"sanskrit"};
for(const [s,slug] of Object.entries(boardPastPaperSlugs)){(sources[s]??=[]).push(["GSEB "+(s==="Sanskrit"?"2025 and earlier":"2026 and earlier")+" board papers","https://schools.aglasem.com/gseb-std-12th-question-paper-"+slug+"/","Past actual board papers, hosted by AglaSem. Check the subject code and medium before solving."])}
sources.common.unshift(["GSEB HSC science registration manual for 2027","https://hscsciexamreg.gseb.org/Help/studentreg_help_gujarati.pdf#page=13","Official confirmation that the reduced syllabus from March 2024 continues for 2027."]);
sources.Sanskrit.push(["Sanskrit textbook solution index","https://eclassguru.blogspot.com/p/std-12.html","Secondary chapter-title reference for the first 16 lessons; not a full current-year syllabus."]);

