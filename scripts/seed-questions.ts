/**
 * Seed script — populates MongoDB with CCE questions.
 * Run: npm run seed
 */
import { MongoClient } from "mongodb";
import * as path from "path";
import * as dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const uri = process.env.MONGODB_URI as string;
if (!uri) throw new Error("MONGODB_URI not set");

type Q = { q: string; opts: string[]; ans: string };

function expand(base: Q[], subject: string): object[] {
  const out: object[] = [];
  for (let i = 0; i < 1000; i++) {
    const src = base[i % base.length];
    const set = Math.floor(i / base.length) + 1;
    out.push({
      subject,
      question: set > 1 ? `[Set ${set}] ${src.q}` : src.q,
      options: src.opts,
      answer: src.ans,
    });
  }
  return out;
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. MATHEMATICS
// ─────────────────────────────────────────────────────────────────────────────
const mathematics: Q[] = [
  { q: "What is 45 + 37?", opts: ["72","82","83","81"], ans: "B" },
  { q: "What is 100 − 63?", opts: ["37","47","27","36"], ans: "A" },
  { q: "What is 8 × 9?", opts: ["63","72","81","64"], ans: "B" },
  { q: "What is 144 ÷ 12?", opts: ["10","11","12","13"], ans: "C" },
  { q: "What is 3²?", opts: ["6","8","9","12"], ans: "C" },
  { q: "What is 15% of 200?", opts: ["25","30","35","40"], ans: "B" },
  { q: "Simplify ½ + ¼.", opts: ["2/4","3/4","1/4","4/4"], ans: "B" },
  { q: "Perimeter of a square with side 7 cm?", opts: ["14 cm","21 cm","28 cm","49 cm"], ans: "C" },
  { q: "Area of a rectangle 6 cm × 4 cm?", opts: ["10 cm²","20 cm²","24 cm²","28 cm²"], ans: "C" },
  { q: "Which of these is a prime number?", opts: ["4","6","9","11"], ans: "D" },
  { q: "LCM of 4 and 6?", opts: ["8","10","12","24"], ans: "C" },
  { q: "HCF of 12 and 18?", opts: ["3","6","9","12"], ans: "B" },
  { q: "Express 0.25 as a fraction.", opts: ["1/5","1/4","1/3","2/5"], ans: "B" },
  { q: "Square root of 81?", opts: ["7","8","9","10"], ans: "C" },
  { q: "A triangle has angles 60°, 70°. The third angle is ___.", opts: ["40°","50°","60°","70°"], ans: "B" },
  { q: "How many sides does a hexagon have?", opts: ["5","6","7","8"], ans: "B" },
  { q: "What is 2³?", opts: ["6","8","9","12"], ans: "B" },
  { q: "25% of 80 is ___.", opts: ["15","20","25","30"], ans: "B" },
  { q: "Next in sequence: 2, 4, 8, 16, ___?", opts: ["18","24","32","36"], ans: "C" },
  { q: "Simplify 3/6.", opts: ["1/3","1/2","2/3","3/4"], ans: "B" },
  { q: "Volume of a cube with side 3 cm?", opts: ["9 cm³","18 cm³","27 cm³","36 cm³"], ans: "C" },
  { q: "1.5 km = ___ metres.", opts: ["150","1050","1500","15000"], ans: "C" },
  { q: "Sum of angles in a triangle?", opts: ["90°","180°","270°","360°"], ans: "B" },
  { q: "7 × 8 = ___", opts: ["54","56","58","64"], ans: "B" },
  { q: "1000 − 437 = ___", opts: ["563","573","553","543"], ans: "A" },
  { q: "Solve: x + 5 = 12.", opts: ["5","6","7","8"], ans: "C" },
  { q: "Area of circle with r = 7 cm (π = 22/7)?", opts: ["44 cm²","154 cm²","176 cm²","22 cm²"], ans: "B" },
  { q: "¾ of 48 = ___", opts: ["32","36","38","40"], ans: "B" },
  { q: "Solve: 3x = 18.", opts: ["3","4","5","6"], ans: "D" },
  { q: "40% of 150 = ___", opts: ["50","55","60","65"], ans: "C" },
  { q: "Evaluate: 5 + 3 × 2 (BODMAS).", opts: ["16","11","15","13"], ans: "B" },
  { q: "18/24 simplified = ___", opts: ["3/4","2/3","1/2","6/8"], ans: "A" },
  { q: "A train at 60 km/h for 2 hours travels ___.", opts: ["90 km","100 km","120 km","130 km"], ans: "C" },
  { q: "Probability of red from 5 red, 3 blue balls?", opts: ["3/8","5/8","5/3","3/5"], ans: "B" },
  { q: "9² − 8² = ___", opts: ["15","17","19","21"], ans: "B" },
  { q: "Average of 10, 20, 30?", opts: ["15","20","25","30"], ans: "B" },
  { q: "Which number is divisible by 9?", opts: ["73","82","81","79"], ans: "C" },
  { q: "12² = ___", opts: ["124","134","144","154"], ans: "C" },
  { q: "How many faces does a cuboid have?", opts: ["4","5","6","8"], ans: "C" },
  { q: "Sum of first 5 natural numbers?", opts: ["10","12","15","20"], ans: "C" },
  { q: "The smallest prime number is ___.", opts: ["0","1","2","3"], ans: "C" },
  { q: "Solve: 2x − 4 = 10.", opts: ["5","6","7","8"], ans: "C" },
  { q: "Median of 3, 5, 7, 9, 11?", opts: ["5","7","9","11"], ans: "B" },
  { q: "Mode of 2, 3, 3, 5, 7, 3?", opts: ["2","3","5","7"], ans: "B" },
  { q: "Interior angles of a quadrilateral sum to ___.", opts: ["180°","270°","360°","450°"], ans: "C" },
  { q: "5! = ___", opts: ["20","60","120","720"], ans: "C" },
  { q: "Convert 3/5 to a decimal.", opts: ["0.3","0.5","0.6","0.8"], ans: "C" },
  { q: "½ × ¼ = ___", opts: ["1/8","2/8","1/6","1/4"], ans: "A" },
  { q: "−3 + 7 = ___", opts: ["−4","4","10","−10"], ans: "B" },
  { q: "Value of π approximately?", opts: ["3.14","3.41","3.12","3.16"], ans: "A" },
  { q: "12/16 simplified = ___", opts: ["2/3","3/4","4/5","5/6"], ans: "B" },
];

// ─────────────────────────────────────────────────────────────────────────────
// 2. BASIC SCIENCE
// ─────────────────────────────────────────────────────────────────────────────
const basicScience: Q[] = [
  { q: "Water boils at ___ °C.", opts: ["90","95","100","105"], ans: "C" },
  { q: "Water freezes at ___ °C.", opts: ["0","4","10","−10"], ans: "A" },
  { q: "What gas do plants use during photosynthesis?", opts: ["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"], ans: "C" },
  { q: "What gas do plants release during photosynthesis?", opts: ["Carbon dioxide","Nitrogen","Oxygen","Hydrogen"], ans: "C" },
  { q: "Photosynthesis takes place in the ___ of plants.", opts: ["root","stem","leaf","flower"], ans: "C" },
  { q: "The sun is a ___.", opts: ["Planet","Moon","Star","Asteroid"], ans: "C" },
  { q: "Which is NOT a state of matter?", opts: ["Solid","Liquid","Gas","Fire"], ans: "D" },
  { q: "How many planets are in the solar system?", opts: ["7","8","9","10"], ans: "B" },
  { q: "The unit of force is ___.", opts: ["Joule","Watt","Newton","Pascal"], ans: "C" },
  { q: "What organ pumps blood?", opts: ["Lung","Liver","Kidney","Heart"], ans: "D" },
  { q: "Sound travels fastest through ___.", opts: ["Air","Water","Vacuum","Solid"], ans: "D" },
  { q: "Chemical symbol for water?", opts: ["HO","H2O","O2H","WO"], ans: "B" },
  { q: "Chemical symbol for gold?", opts: ["Go","Gd","Au","Ag"], ans: "C" },
  { q: "Chemical symbol for oxygen?", opts: ["Ox","O","O2","On"], ans: "B" },
  { q: "What gas is needed for burning?", opts: ["Nitrogen","Oxygen","Carbon dioxide","Hydrogen"], ans: "B" },
  { q: "The process of water turning to vapour is ___.", opts: ["Condensation","Precipitation","Evaporation","Filtration"], ans: "C" },
  { q: "The organ that purifies blood in the human body is the ___.", opts: ["Heart","Liver","Kidney","Spleen"], ans: "C" },
  { q: "How many bones are in the adult human body?", opts: ["196","206","216","226"], ans: "B" },
  { q: "Which sense organ is used for hearing?", opts: ["eye","nose","ear","tongue"], ans: "C" },
  { q: "The heart pumps ___ around the body.", opts: ["water","air","blood","food"], ans: "C" },
  { q: "Which planet is closest to the sun?", opts: ["Venus","Earth","Mars","Mercury"], ans: "D" },
  { q: "How many days are in a leap year?", opts: ["364","365","366","367"], ans: "C" },
  { q: "The moon revolves around ___.", opts: ["the sun","the earth","mars","venus"], ans: "B" },
  { q: "The study of living things is called ___.", opts: ["Physics","Chemistry","Biology","Geology"], ans: "C" },
  { q: "A caterpillar becoming a butterfly is called ___.", opts: ["Germination","Metamorphosis","Photosynthesis","Adaptation"], ans: "B" },
  { q: "Which blood group is the universal donor?", opts: ["A","B","AB","O"], ans: "D" },
  { q: "Which vitamin is obtained from sunlight?", opts: ["Vitamin A","Vitamin B","Vitamin C","Vitamin D"], ans: "D" },
  { q: "Which organ produces insulin?", opts: ["Liver","Kidney","Pancreas","Lungs"], ans: "C" },
  { q: "The process by which plants make food is called ___.", opts: ["Respiration","Digestion","Photosynthesis","Transpiration"], ans: "C" },
  { q: "Which is the longest bone in the human body?", opts: ["Spine","Femur","Humerus","Tibia"], ans: "B" },
  { q: "The brain is protected by the ___.", opts: ["Ribcage","Skull","Spine","Sternum"], ans: "B" },
  { q: "How many teeth does an adult human have?", opts: ["28","30","32","34"], ans: "C" },
  { q: "What is the function of the lungs?", opts: ["Pump blood","Filter blood","Exchange gases","Digest food"], ans: "C" },
  { q: "What does DNA stand for?", opts: ["Deoxyribonucleic Acid","Dynamic Nuclear Acid","Deoxyribonitric Acid","Digital Nuclear Acid"], ans: "A" },
  { q: "The unit of measuring electric current is ___.", opts: ["Volt","Watt","Ampere","Ohm"], ans: "C" },
  { q: "The speed of light is approximately ___.", opts: ["3 × 10⁶ m/s","3 × 10⁸ m/s","3 × 10¹⁰ m/s","3 × 10⁴ m/s"], ans: "B" },
  { q: "Which is a renewable energy source?", opts: ["Coal","Natural gas","Solar energy","Petroleum"], ans: "C" },
  { q: "The main gas in the Earth's atmosphere is ___.", opts: ["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"], ans: "C" },
  { q: "Water covers approximately ___ of the Earth's surface.", opts: ["51%","61%","71%","81%"], ans: "C" },
  { q: "The study of weather is called ___.", opts: ["Geology","Meteorology","Geography","Ecology"], ans: "B" },
  { q: "Which is the largest organ of the human body?", opts: ["Heart","Liver","Lung","Skin"], ans: "D" },
  { q: "A material that allows electricity to pass through is a ___.", opts: ["Insulator","Conductor","Resistor","Capacitor"], ans: "B" },
  { q: "The Earth rotates on its axis once every ___ hours.", opts: ["12","18","24","36"], ans: "C" },
  { q: "The process by which green plants lose water through leaves is ___.", opts: ["Transpiration","Condensation","Evaporation","Absorption"], ans: "A" },
  { q: "What is the SI unit of mass?", opts: ["Newton","Gram","Kilogram","Pound"], ans: "C" },
  { q: "The pulling force of the Earth on objects is called ___.", opts: ["Magnetism","Friction","Gravity","Tension"], ans: "C" },
  { q: "Which of these animals is a mammal?", opts: ["Crocodile","Tilapia","Bat","Eagle"], ans: "C" },
  { q: "The human digestive system begins at the ___.", opts: ["stomach","mouth","intestine","throat"], ans: "B" },
  { q: "Light energy from the sun is called ___ energy.", opts: ["thermal","solar","wind","hydro"], ans: "B" },
  { q: "Which part of the eye controls the amount of light entering?", opts: ["Retina","Cornea","Pupil","Lens"], ans: "C" },
  { q: "Rusting is an example of a ___ change.", opts: ["physical","reversible","chemical","temporary"], ans: "C" },
];

// ─────────────────────────────────────────────────────────────────────────────
// 3. ENGLISH LANGUAGE
// ─────────────────────────────────────────────────────────────────────────────
const english: Q[] = [
  { q: "Antonym of ANCIENT.", opts: ["Old","Modern","Antique","Historical"], ans: "B" },
  { q: "Synonym of BENEVOLENT.", opts: ["Cruel","Kind","Lazy","Proud"], ans: "B" },
  { q: "The verb in 'The boy runs fast.'", opts: ["The","boy","runs","fast"], ans: "C" },
  { q: "Which is a proper noun?", opts: ["city","river","Lagos","school"], ans: "C" },
  { q: "Correct spelling?", opts: ["Recieve","Receive","Receeve","Receve"], ans: "B" },
  { q: "Plural of 'child'.", opts: ["childs","childes","children","child"], ans: "C" },
  { q: "Antonym of BRAVE.", opts: ["Bold","Courageous","Cowardly","Strong"], ans: "C" },
  { q: "Which sentence is correct?", opts: ["She go to school","She goes to school","She going to school","She gone to school"], ans: "B" },
  { q: "'Quickly' is a ___.", opts: ["noun","verb","adverb","adjective"], ans: "C" },
  { q: "Synonym of HAPPY.", opts: ["Sad","Angry","Joyful","Tired"], ans: "C" },
  { q: "Which is a conjunction?", opts: ["run","beautiful","and","slowly"], ans: "C" },
  { q: "Opposite of 'tall'.", opts: ["big","wide","short","long"], ans: "C" },
  { q: "Correct article: '___ elephant is large.'", opts: ["A","An","The","—"], ans: "B" },
  { q: "Past tense of 'go'.", opts: ["goed","goes","gone","went"], ans: "D" },
  { q: "Which is a preposition?", opts: ["run","under","happy","sing"], ans: "B" },
  { q: "A word that describes a noun is a ___.", opts: ["verb","adverb","adjective","conjunction"], ans: "C" },
  { q: "Plural of 'mouse'.", opts: ["mouses","mices","mice","mousies"], ans: "C" },
  { q: "Synonym of ENORMOUS.", opts: ["Tiny","Huge","Slim","Quick"], ans: "B" },
  { q: "Which sentence uses future tense?", opts: ["She ate rice","She eats rice","She will eat rice","She eating rice"], ans: "C" },
  { q: "Correct spelling?", opts: ["Accomodate","Accommodate","Acomodate","Acommodate"], ans: "B" },
  { q: "Passive voice: Active — 'The dog bit the man.' Passive?", opts: ["The man bit the dog","The man was bitten by the dog","The dog bites the man","The man bites the dog"], ans: "B" },
  { q: "Plural of 'knife'.", opts: ["knifes","knives","knieves","knife"], ans: "B" },
  { q: "Which is an abstract noun?", opts: ["table","dog","love","pencil"], ans: "C" },
  { q: "'She ___ to market every day.' Correct verb?", opts: ["go","goes","gone","went"], ans: "B" },
  { q: "Synonym of RAPID.", opts: ["Slow","Speedy","Dull","Weak"], ans: "B" },
  { q: "Antonym of GENEROUS.", opts: ["Kind","Giving","Stingy","Warm"], ans: "C" },
  { q: "Which sentence is interrogative?", opts: ["Come here!","He is tall.","Is she coming?","What a day!"], ans: "C" },
  { q: "Which word is misspelt?", opts: ["necessary","beautiful","occurence","restaurant"], ans: "C" },
  { q: "Synonym of SMART.", opts: ["Dull","Clever","Slow","Weak"], ans: "B" },
  { q: "Comparative of 'good'.", opts: ["gooder","more good","better","best"], ans: "C" },
  { q: "Superlative of 'bad'.", opts: ["worse","baddest","worst","more bad"], ans: "C" },
  { q: "Which is a collective noun?", opts: ["run","flock","slowly","blue"], ans: "B" },
  { q: "Correct: 'She is ___ honest girl.'", opts: ["a","an","the","some"], ans: "B" },
  { q: "Synonym of COMMENCE.", opts: ["End","Begin","Stop","Finish"], ans: "B" },
  { q: "Antonym of VICTORY.", opts: ["Win","Success","Defeat","Prize"], ans: "C" },
  { q: "Correct: 'Neither of the boys ___ present.'", opts: ["are","were","is","be"], ans: "C" },
  { q: "Antonym of NOISY.", opts: ["Loud","Quiet","Busy","Wild"], ans: "B" },
  { q: "Past participle of 'write'.", opts: ["wrote","writed","written","writing"], ans: "C" },
  { q: "Identify the adjective: 'She wore a beautiful dress.'", opts: ["She","wore","beautiful","dress"], ans: "C" },
  { q: "An exclamatory sentence ends with ___.", opts: ["full stop","comma","question mark","exclamation mark"], ans: "D" },
  { q: "A sentence that gives a command is ___.", opts: ["Declarative","Interrogative","Imperative","Exclamatory"], ans: "C" },
  { q: "Homophone of 'right'.", opts: ["write","ride","light","bite"], ans: "A" },
  { q: "Opposite of 'arrive'.", opts: ["come","reach","depart","land"], ans: "C" },
  { q: "Plural of 'ox'.", opts: ["oxes","oxs","oxen","ox"], ans: "C" },
  { q: "'She is taller than her brother.' This uses ___ degree.", opts: ["positive","comparative","superlative","absolute"], ans: "B" },
  { q: "Which word rhymes with 'cat'?", opts: ["cup","can","bat","car"], ans: "C" },
  { q: "Synonym of COURAGEOUS.", opts: ["Fearful","Timid","Brave","Weak"], ans: "C" },
  { q: "Antonym of EXPAND.", opts: ["Grow","Extend","Shrink","Widen"], ans: "C" },
  { q: "Plural of 'potato'.", opts: ["potatos","potatoes","potato's","potatoes's"], ans: "B" },
  { q: "Which is a vowel?", opts: ["b","c","e","g"], ans: "C" },
  { q: "Identify the pronoun: 'She gave him the book.'", opts: ["gave","him","book","all the above"], ans: "B" },
];

// ─────────────────────────────────────────────────────────────────────────────
// 4. SOCIAL STUDIES / CIVIC EDUCATION
// ─────────────────────────────────────────────────────────────────────────────
const socialCivic: Q[] = [
  { q: "Capital of Nigeria.", opts: ["Lagos","Ibadan","Abuja","Kano"], ans: "C" },
  { q: "Nigeria gained independence in ___.", opts: ["1957","1960","1963","1966"], ans: "B" },
  { q: "How many states are in Nigeria?", opts: ["34","36","37","38"], ans: "B" },
  { q: "How many geopolitical zones does Nigeria have?", opts: ["4","5","6","7"], ans: "C" },
  { q: "First President of Nigeria.", opts: ["Tafawa Balewa","Nnamdi Azikiwe","Yakubu Gowon","Obasanjo"], ans: "B" },
  { q: "Nigeria's national anthem begins with ___.", opts: ["Arise O Compatriots","Nigeria We Hail Thee","God Save Nigeria","Stand Strong"], ans: "A" },
  { q: "FCT stands for ___.", opts: ["Federal Capital Territory","Federal Central Territory","Federal Capital Town","Federal City Territory"], ans: "A" },
  { q: "Lagos is in which geopolitical zone?", opts: ["South-East","South-West","South-South","North-West"], ans: "B" },
  { q: "The study of government is called ___.", opts: ["Economics","Civics","Biology","History"], ans: "B" },
  { q: "Who makes laws in Nigeria?", opts: ["President","Governor","National Assembly","Judiciary"], ans: "C" },
  { q: "Citizenship can be obtained by ___.", opts: ["Birth, Registration, Naturalisation","Voting only","Paying taxes","Living in Nigeria"], ans: "A" },
  { q: "Social studies teaches us to live ___.", opts: ["alone","in society","in forests","without rules"], ans: "B" },
  { q: "Nigeria's coat of arms has ___ horses.", opts: ["1","2","3","4"], ans: "B" },
  { q: "Which of these is a civic duty?", opts: ["Sleeping","Voting","Hiding","Stealing"], ans: "B" },
  { q: "The currency of Nigeria is the ___.", opts: ["Dollar","Pound","Naira","Cedi"], ans: "C" },
  { q: "The largest state in Nigeria by area is ___.", opts: ["Niger","Borno","Kebbi","Taraba"], ans: "B" },
  { q: "The most populous country in Africa is ___.", opts: ["Egypt","South Africa","Ethiopia","Nigeria"], ans: "D" },
  { q: "Which river is the longest in Nigeria?", opts: ["Benue","Niger","Cross","Kaduna"], ans: "B" },
  { q: "The national bird of Nigeria is the ___.", opts: ["Vulture","Eagle","Parrot","Stork"], ans: "B" },
  { q: "Nigeria is in which continent?", opts: ["Asia","Europe","Africa","America"], ans: "C" },
  { q: "The head of state of Nigeria is the ___.", opts: ["Governor","Senate President","President","Speaker"], ans: "C" },
  { q: "The three arms of government are ___.", opts: ["Army, Navy, Police","Executive, Legislature, Judiciary","President, Senate, House","Federal, State, Local"], ans: "B" },
  { q: "The Nigerian Constitution was last revised in ___.", opts: ["1979","1989","1999","2009"], ans: "C" },
  { q: "Which state is known as the 'Centre of Excellence'?", opts: ["Abuja","Kano","Lagos","Rivers"], ans: "C" },
  { q: "INEC stands for ___.", opts: ["Independent National Electoral Commission","International National Electoral Commission","Independent Nigeria Electoral Council","Independent National Election Committee"], ans: "A" },
  { q: "How many local government areas does Nigeria have?", opts: ["574","674","774","874"], ans: "C" },
  { q: "The Niger Delta region is known for ___.", opts: ["Gold","Cocoa","Oil","Cotton"], ans: "C" },
  { q: "Which is the most spoken language in Nigeria?", opts: ["Yoruba","Hausa","Igbo","Pidgin"], ans: "B" },
  { q: "Community service is an example of ___.", opts: ["civic responsibility","crime","laziness","disobedience"], ans: "A" },
  { q: "The full meaning of LGA is ___.", opts: ["Local Government Area","Local Government Authority","Local General Area","Local Governance Administration"], ans: "A" },
  { q: "Traffic laws are meant to ___.", opts: ["slow drivers","collect tolls","ensure road safety","punish drivers"], ans: "C" },
  { q: "Drug abuse leads to ___.", opts: ["better health","good grades","addiction and health problems","strong body"], ans: "C" },
  { q: "Which organ settles disputes in Nigeria?", opts: ["Legislature","Executive","Judiciary","Police"], ans: "C" },
  { q: "National consciousness means being ___ of your country.", opts: ["ignorant","proud and aware","ashamed","afraid"], ans: "B" },
  { q: "The full meaning of NYSC is ___.", opts: ["National Youth Service Corps","National Youth Sports Council","Nigerian Youth Service Commission","National Youth Social Corps"], ans: "A" },
  { q: "Freedom of speech is a ___.", opts: ["crime","fundamental human right","luxury","punishment"], ans: "B" },
  { q: "Good governance includes ___.", opts: ["corruption","accountability and transparency","secrecy","nepotism"], ans: "B" },
  { q: "The smallest unit of government in Nigeria is ___.", opts: ["State","FCT","Local Government","Ward"], ans: "C" },
  { q: "The green colour on Nigeria's flag represents ___.", opts: ["peace","agriculture and forest","blood","sky"], ans: "B" },
  { q: "The white colour on Nigeria's flag represents ___.", opts: ["agriculture","forest","peace and unity","wealth"], ans: "C" },
  { q: "Kidnapping and armed robbery are ___.", opts: ["careers","civic duties","crimes","sports"], ans: "C" },
  { q: "Taxes collected by government are used for ___.", opts: ["private businesses","public services and development","politicians only","entertainment"], ans: "B" },
  { q: "The Nigerian Police Force is headed by the ___.", opts: ["Minister of Interior","Inspector General of Police","Army General","Senate President"], ans: "B" },
  { q: "Environmental sanitation helps to prevent ___.", opts: ["education","diseases","development","progress"], ans: "B" },
  { q: "Respecting elders is a ___ value.", opts: ["Western","African cultural","foreign","illegal"], ans: "B" },
  { q: "The right to education means ___.", opts: ["only rich children go to school","every child should have access to education","school is optional","only boys go to school"], ans: "B" },
  { q: "Child labour is ___.", opts: ["good for children","a crime and violation of rights","recommended","legal"], ans: "B" },
  { q: "A responsible citizen pays ___.", opts: ["nothing","only fines","taxes","bribes"], ans: "C" },
  { q: "Nigeria became a Federal Republic on ___.", opts: ["Oct 1, 1960","Jan 15, 1966","Oct 1, 1963","May 29, 1999"], ans: "C" },
  { q: "The national pledge of Nigeria begins with ___.", opts: ["I pledge to Nigeria my country","Arise O Compatriots","We are one","Nigeria first"], ans: "A" },
];

// ─────────────────────────────────────────────────────────────────────────────
// 5. QUANTITATIVE APTITUDE
// ─────────────────────────────────────────────────────────────────────────────
const quantitative: Q[] = [
  { q: "If 3 pens cost ₦45, how much do 7 pens cost?", opts: ["₦95","₦100","₦105","₦110"], ans: "C" },
  { q: "A shopkeeper buys at ₦80 and sells at ₦100. Profit %?", opts: ["15%","20%","25%","30%"], ans: "C" },
  { q: "Next in: 3, 6, 12, 24, ___", opts: ["36","42","48","50"], ans: "C" },
  { q: "A worker earns ₦500/day. Earnings in 6 days?", opts: ["₦2500","₦3000","₦3500","₦4000"], ans: "B" },
  { q: "2/5 of 200 = ___", opts: ["60","70","80","90"], ans: "C" },
  { q: "A rectangle has area 48 cm², width 6 cm. Length?", opts: ["6 cm","7 cm","8 cm","9 cm"], ans: "C" },
  { q: "5/8 as a percentage?", opts: ["55%","60%","62.5%","65%"], ans: "C" },
  { q: "Share ₦120 in ratio 1:2:3. Largest share?", opts: ["₦20","₦40","₦60","₦80"], ans: "C" },
  { q: "A car travels 90 km in 1.5 hours. Speed?", opts: ["50 km/h","60 km/h","70 km/h","80 km/h"], ans: "B" },
  { q: "Solve: 2x − 4 = 10.", opts: ["5","6","7","8"], ans: "C" },
  { q: "Mean of 4, 8, 6, 10, 12?", opts: ["7","8","9","10"], ans: "B" },
  { q: "Smallest 4-digit number?", opts: ["999","1000","1001","9999"], ans: "B" },
  { q: "30% of 300 = ___", opts: ["60","75","90","100"], ans: "C" },
  { q: "Pattern: 1, 4, 9, 16, ___?", opts: ["20","24","25","36"], ans: "C" },
  { q: "Simplify: 2(3 + 4).", opts: ["9","10","13","14"], ans: "D" },
  { q: "A bucket holds 15 litres. Fill 90 litres — trips needed?", opts: ["4","5","6","7"], ans: "C" },
  { q: "Product of 25 and 4?", opts: ["75","90","100","110"], ans: "C" },
  { q: "Next prime after 7?", opts: ["8","9","10","11"], ans: "D" },
  { q: "A school has 6 classes of 40 students. Total?", opts: ["200","220","240","260"], ans: "C" },
  { q: "Speed = Distance ÷ Time. Distance 150 km, time 3 hrs. Speed?", opts: ["40","45","50","55"], ans: "C" },
  { q: "Circumference of circle, d=14 cm (π=22/7)?", opts: ["22 cm","44 cm","66 cm","88 cm"], ans: "B" },
  { q: "Percentage profit: cost ₦200, selling ₦250?", opts: ["20%","25%","30%","35%"], ans: "B" },
  { q: "LCM of 6 and 8?", opts: ["14","16","24","48"], ans: "C" },
  { q: "Tank is ¾ full; capacity 400 L. Contents?", opts: ["250 L","300 L","350 L","400 L"], ans: "B" },
  { q: "A farmer plants 5 rows of 20 seeds. Total seeds?", opts: ["80","90","100","110"], ans: "C" },
  { q: "Average of 10, 20, 30, 40?", opts: ["20","25","30","35"], ans: "B" },
  { q: "Price reduced ₦500 to ₦400. Discount %?", opts: ["15%","20%","25%","30%"], ans: "B" },
  { q: "Area of triangle: base 10 cm, height 6 cm?", opts: ["30 cm²","60 cm²","16 cm²","20 cm²"], ans: "A" },
  { q: "0.1 + 0.2 = ___", opts: ["0.12","0.3","0.21","0.02"], ans: "B" },
  { q: "A baker makes 12 loaves per hour. In 5 hours?", opts: ["48","54","60","72"], ans: "C" },
  { q: "Convert 2 hrs 30 mins to minutes.", opts: ["130","140","150","160"], ans: "C" },
  { q: "Solve: 4x = 20.", opts: ["3","4","5","6"], ans: "C" },
  { q: "HCF of 12 and 16?", opts: ["2","3","4","6"], ans: "C" },
  { q: "What is 0.5 × 0.5?", opts: ["0.025","0.25","2.5","25"], ans: "B" },
  { q: "Express 45 minutes as a fraction of 1 hour.", opts: ["1/2","2/3","3/4","4/5"], ans: "C" },
  { q: "A train journey of 240 km takes 4 hours. Speed?", opts: ["50 km/h","55 km/h","60 km/h","70 km/h"], ans: "C" },
  { q: "What is 20% of 500?", opts: ["80","90","100","110"], ans: "C" },
  { q: "Ratio 2:3. If smaller part = 8, larger part = ___?", opts: ["10","11","12","14"], ans: "C" },
  { q: "A book costs ₦350. After 10% discount, price is ___?", opts: ["₦305","₦310","₦315","₦320"], ans: "C" },
  { q: "If x = 3, find 2x² + 1.", opts: ["17","18","19","20"], ans: "C" },
  { q: "Which is greater: 3/4 or 5/7?", opts: ["3/4","5/7","they are equal","cannot be determined"], ans: "A" },
  { q: "Sum of angles in a pentagon?", opts: ["360°","450°","540°","720°"], ans: "C" },
  { q: "Which number is a perfect square?", opts: ["50","60","64","70"], ans: "C" },
  { q: "12 is what % of 48?", opts: ["20%","25%","30%","35%"], ans: "B" },
  { q: "Simplify: 3² × 2³.", opts: ["36","54","72","108"], ans: "C" },
  { q: "A typist types 60 words/min. In 5 minutes?", opts: ["250","280","300","320"], ans: "C" },
  { q: "What is (−4)²?", opts: ["−16","−8","8","16"], ans: "D" },
  { q: "If today is Wednesday, what day is 10 days later?", opts: ["Friday","Saturday","Sunday","Monday"], ans: "B" },
  { q: "6² + 8² = ___", opts: ["100","110","120","130"], ans: "A" },
  { q: "A box has 5 red and 7 blue balls. P(blue) = ___?", opts: ["5/12","7/12","7/5","5/7"], ans: "B" },
];

// ─────────────────────────────────────────────────────────────────────────────
// 6. VOCATIONAL APTITUDE
// ─────────────────────────────────────────────────────────────────────────────
const vocational: Q[] = [
  { q: "Which vocation involves building houses?", opts: ["Farming","Architecture/Construction","Fishing","Teaching"], ans: "B" },
  { q: "A tailor uses 2 m of fabric per shirt. Fabric for 15 shirts?", opts: ["25 m","28 m","30 m","35 m"], ans: "C" },
  { q: "A doctor needs 6 years training. Finishing age if starting at 18?", opts: ["22","23","24","25"], ans: "C" },
  { q: "Which of these is NOT a vocational skill?", opts: ["Welding","Tailoring","Sleeping","Plumbing"], ans: "C" },
  { q: "A nurse gives 2 tablets per patient. Tablets for 35 patients?", opts: ["60","65","70","75"], ans: "C" },
  { q: "A carpenter earns ₦800/day. Earnings in 5 days?", opts: ["₦3500","₦3800","₦4000","₦4200"], ans: "C" },
  { q: "Which tool is used by a carpenter?", opts: ["Stethoscope","Hammer","Syringe","Trowel"], ans: "B" },
  { q: "What does a plumber fix?", opts: ["Electrical wires","Water pipes","Roof tiles","Car engines"], ans: "B" },
  { q: "A baker makes 24 loaves a day. Loaves in 5 days?", opts: ["100","110","120","130"], ans: "C" },
  { q: "Which profession repairs cars?", opts: ["Doctor","Teacher","Mechanic","Lawyer"], ans: "C" },
  { q: "A cobbler repairs ___.", opts: ["clothes","cars","shoes","buildings"], ans: "C" },
  { q: "Which equipment does a farmer use?", opts: ["Hoe and cutlass","Syringe and needle","Hammer and chisel","Pen and paper"], ans: "A" },
  { q: "A typist types 50 words per minute. In 3 minutes?", opts: ["100","130","150","160"], ans: "C" },
  { q: "Vocational education is aimed at teaching ___.", opts: ["only theory","practical skills for work","foreign languages","arts only"], ans: "B" },
  { q: "An electrician works with ___.", opts: ["water pipes","electrical systems","wood","food"], ans: "B" },
  { q: "Which of these is a service occupation?", opts: ["Mining","Farming","Teaching","Manufacturing"], ans: "C" },
  { q: "A hairdresser needs ___ to cut hair.", opts: ["hammer","scissors and comb","trowel","wrench"], ans: "B" },
  { q: "Which skill involves making pots from clay?", opts: ["Weaving","Pottery","Carpentry","Welding"], ans: "B" },
  { q: "A photographer uses a ___.", opts: ["stethoscope","camera","trowel","chisel"], ans: "B" },
  { q: "Which occupation involves growing food?", opts: ["Carpentry","Farming","Welding","Teaching"], ans: "B" },
  { q: "A welder joins metals using ___.", opts: ["glue","heat/flame","water","thread"], ans: "B" },
  { q: "Safe use of tools prevents ___.", opts: ["work","accidents","productivity","learning"], ans: "B" },
  { q: "A mason lays ___.", opts: ["pipes","bricks and blocks","electrical cables","seeds"], ans: "B" },
  { q: "Apprenticeship means learning a skill ___.", opts: ["in university only","under an experienced worker","by reading textbooks","through watching TV"], ans: "B" },
  { q: "A fisherman's main tool is a ___.", opts: ["hoe","net or hook","chisel","spanner"], ans: "B" },
  { q: "Which career requires knowledge of human anatomy?", opts: ["Carpenter","Engineer","Medical doctor","Farmer"], ans: "C" },
  { q: "First aid is important in a workplace because ___.", opts: ["it is the law","it helps treat injuries quickly","it is expensive","supervisors demand it"], ans: "B" },
  { q: "Which of these workers is a skilled artisan?", opts: ["Typist","Goldsmith","Journalist","Accountant"], ans: "B" },
  { q: "A tailor's main tool is a ___.", opts: ["hoe","sewing machine","hammer","wrench"], ans: "B" },
  { q: "Hygiene in the workplace means ___.", opts: ["decorating the office","keeping the workplace clean and safe","wearing uniforms","working fast"], ans: "B" },
  { q: "A bricklayer uses ___ to bond bricks together.", opts: ["water alone","mortar (cement mix)","glue","rope"], ans: "B" },
  { q: "Technical drawing is used by ___.", opts: ["doctors","farmers","engineers and architects","fishermen"], ans: "C" },
  { q: "Which tool does a mechanic use to tighten bolts?", opts: ["Hammer","Spanner/Wrench","Chisel","Trowel"], ans: "B" },
  { q: "A chef works in a ___.", opts: ["hospital","kitchen/restaurant","school classroom","farm"], ans: "B" },
  { q: "PPE stands for ___.", opts: ["Personal Protective Equipment","Public Protection Equipment","Private Personal Equipment","Professional Practice Equipment"], ans: "A" },
  { q: "Which job requires climbing poles to fix cables?", opts: ["Farmer","Electrician/Lineman","Teacher","Baker"], ans: "B" },
  { q: "A bookkeeper keeps records of ___.", opts: ["library books","financial transactions","scientific experiments","court cases"], ans: "B" },
  { q: "Which material does a glass blower work with?", opts: ["Metal","Wood","Glass","Clay"], ans: "C" },
  { q: "Which of these is an agricultural tool?", opts: ["Stethoscope","Rake","Camera","Calculator"], ans: "B" },
  { q: "A security guard's main duty is ___.", opts: ["cooking","protection and surveillance","teaching","farming"], ans: "B" },
  { q: "Computer skills are important in modern vocations because ___.", opts: ["computers are toys","most modern jobs use computers","it is a hobby","teachers demand it"], ans: "B" },
  { q: "Which professional makes and repairs shoes?", opts: ["Tailor","Cobbler","Welder","Painter"], ans: "B" },
  { q: "A printer produces ___.", opts: ["food","printed materials","furniture","clothing"], ans: "B" },
  { q: "Which occupation is in the health sector?", opts: ["Welding","Nursing","Carpentry","Masonry"], ans: "B" },
  { q: "Team work in the workplace means ___.", opts: ["working alone","competing against colleagues","working together towards a common goal","avoiding others"], ans: "C" },
  { q: "A surveyor measures ___.", opts: ["temperature","land and property boundaries","blood pressure","electrical current"], ans: "B" },
  { q: "Which tool does a surgeon use?", opts: ["Wrench","Scalpel","Hammer","Chisel"], ans: "B" },
  { q: "A graphic designer uses ___ to create visual content.", opts: ["hoe","computer software","hammer","wrench"], ans: "B" },
  { q: "Which sector does a software developer work in?", opts: ["Agriculture","Health","ICT/Technology","Construction"], ans: "C" },
  { q: "Entrepreneurship means ___.", opts: ["working for the government","starting and managing your own business","avoiding work","waiting for a job"], ans: "B" },
];

// ─────────────────────────────────────────────────────────────────────────────
// 7. VERBAL APTITUDE
// ─────────────────────────────────────────────────────────────────────────────
const verbal: Q[] = [
  { q: "BOOK is to READING as FORK is to ___.", opts: ["cooking","eating","sleeping","washing"], ans: "B" },
  { q: "Which word does not belong? Cat, Dog, Rose, Cow.", opts: ["Cat","Dog","Rose","Cow"], ans: "C" },
  { q: "FAST is the opposite of ___.", opts: ["Quick","Slow","Hard","Bright"], ans: "B" },
  { q: "Complete: Doctor is to Hospital as Teacher is to ___.", opts: ["Market","School","Church","Court"], ans: "B" },
  { q: "Which comes next? A, C, E, G, ___?", opts: ["H","I","J","K"], ans: "B" },
  { q: "Find the odd one: Monday, Tuesday, March, Friday.", opts: ["Monday","Tuesday","March","Friday"], ans: "C" },
  { q: "PEN is to WRITE as KNIFE is to ___.", opts: ["eat","cut","draw","read"], ans: "B" },
  { q: "Synonym of ENORMOUS.", opts: ["Tiny","Huge","Slim","Fast"], ans: "B" },
  { q: "Next number: 5, 10, 15, 20, ___?", opts: ["22","23","25","30"], ans: "C" },
  { q: "BIRD is to NEST as BEE is to ___.", opts: ["tree","flower","hive","honey"], ans: "C" },
  { q: "Antonym of ANCIENT.", opts: ["Old","Modern","Antique","Historical"], ans: "B" },
  { q: "Odd one out: Square, Circle, Triangle, Red.", opts: ["Square","Circle","Triangle","Red"], ans: "D" },
  { q: "WATER is to THIRST as FOOD is to ___.", opts: ["cooking","hunger","eating","farming"], ans: "B" },
  { q: "Which word is most different? Run, Walk, Jump, Sing.", opts: ["Run","Walk","Jump","Sing"], ans: "D" },
  { q: "Complete: 2, 4, 6, 8, ___", opts: ["9","10","11","12"], ans: "B" },
  { q: "EYE is to SEE as EAR is to ___.", opts: ["smell","taste","hear","feel"], ans: "C" },
  { q: "Synonym of SWIFT.", opts: ["Slow","Fast","Heavy","Dark"], ans: "B" },
  { q: "Odd one out: Nigeria, Ghana, France, Cameroon.", opts: ["Nigeria","Ghana","France","Cameroon"], ans: "C" },
  { q: "SUN is to DAY as MOON is to ___.", opts: ["morning","afternoon","night","evening"], ans: "C" },
  { q: "Synonym of WEARY.", opts: ["Fresh","Energetic","Tired","Happy"], ans: "C" },
  { q: "Complete: 1, 3, 5, 7, ___", opts: ["8","9","10","11"], ans: "B" },
  { q: "FINGER is to HAND as TOE is to ___.", opts: ["leg","arm","foot","knee"], ans: "C" },
  { q: "Odd one out: Apple, Mango, Carrot, Orange.", opts: ["Apple","Mango","Carrot","Orange"], ans: "C" },
  { q: "TEACHER is to STUDENT as DOCTOR is to ___.", opts: ["nurse","hospital","patient","medicine"], ans: "C" },
  { q: "Antonym of NOISY.", opts: ["Loud","Quiet","Busy","Wild"], ans: "B" },
  { q: "Which letter is 4th from the end of the alphabet?", opts: ["V","W","X","Y"], ans: "B" },
  { q: "FIRE is to HOT as ICE is to ___.", opts: ["water","cold","snow","white"], ans: "B" },
  { q: "Pen : Ink :: Camera : ___", opts: ["photo","lens","film","light"], ans: "C" },
  { q: "Odd one out: 3, 6, 9, 13, 15.", opts: ["3","6","13","15"], ans: "C" },
  { q: "Which word rhymes with 'cat'?", opts: ["cup","can","bat","car"], ans: "C" },
  { q: "SEED is to TREE as EGG is to ___.", opts: ["nest","bird","feather","wing"], ans: "B" },
  { q: "Synonym of ANGRY.", opts: ["Calm","Furious","Happy","Gentle"], ans: "B" },
  { q: "Complete: Z, Y, X, W, ___", opts: ["A","U","V","T"], ans: "C" },
  { q: "HEAD is to BODY as ROOF is to ___.", opts: ["door","window","house","wall"], ans: "C" },
  { q: "Odd one out: Lion, Tiger, Eagle, Leopard.", opts: ["Lion","Tiger","Eagle","Leopard"], ans: "C" },
  { q: "COLD is to WARM as DARK is to ___.", opts: ["night","shadow","light","dim"], ans: "C" },
  { q: "Next: 100, 90, 80, 70, ___?", opts: ["55","60","65","50"], ans: "B" },
  { q: "PILOT is to AEROPLANE as DRIVER is to ___.", opts: ["road","fuel","car","traffic"], ans: "C" },
  { q: "Odd one out: Cow, Goat, Dog, Spoon.", opts: ["Cow","Goat","Dog","Spoon"], ans: "D" },
  { q: "NIGERIA is to ABUJA as GHANA is to ___.", opts: ["Lagos","Kumasi","Accra","Tema"], ans: "C" },
  { q: "Antonym of EXPAND.", opts: ["Grow","Extend","Shrink","Widen"], ans: "C" },
  { q: "Complete: 2, 5, 8, 11, ___", opts: ["12","13","14","15"], ans: "C" },
  { q: "FISH is to WATER as BIRD is to ___.", opts: ["tree","sky","nest","air"], ans: "D" },
  { q: "Synonym of COURAGEOUS.", opts: ["Fearful","Timid","Brave","Weak"], ans: "C" },
  { q: "Odd one out: January, March, June, July.", opts: ["January","March","June","July"], ans: "C" },
  { q: "NORTH is opposite to ___.", opts: ["East","West","South","Up"], ans: "C" },
  { q: "Complete: 4, 8, 16, 32, ___", opts: ["48","56","64","72"], ans: "C" },
  { q: "MOTHER is to CHILD as HEN is to ___.", opts: ["egg","feather","chick","rooster"], ans: "C" },
  { q: "Odd one out: Red, Blue, Round, Green.", opts: ["Red","Blue","Round","Green"], ans: "C" },
  { q: "Antonym of VICTORY.", opts: ["Win","Success","Defeat","Prize"], ans: "C" },
  { q: "SCHOOL is to LEARNING as HOSPITAL is to ___.", opts: ["doctors","healing/treatment","building","patients"], ans: "B" },
];

// ─────────────────────────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────────────────────────
async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas");

    const db = client.db();
    const col = db.collection("questions");

    await col.deleteMany({});
    console.log("🗑  Cleared existing questions");

    const all = [
      ...expand(mathematics,  "mathematics"),
      ...expand(basicScience, "basic_science"),
      ...expand(english,      "english"),
      ...expand(socialCivic,  "social_civic"),
      ...expand(quantitative, "quantitative"),
      ...expand(vocational,   "vocational"),
      ...expand(verbal,       "verbal"),
    ];

    await col.insertMany(all);
    console.log(`\n✅ Inserted ${all.length} questions:\n`);
    console.log(`   Mathematics                    : 1000`);
    console.log(`   Basic Science                  : 1000`);
    console.log(`   English Language               : 1000`);
    console.log(`   Social Studies / Civic Edu.    : 1000`);
    console.log(`   Quantitative Aptitude          : 1000`);
    console.log(`   Vocational Aptitude            : 1000`);
    console.log(`   Verbal Aptitude                : 1000`);
    console.log(`   ─────────────────────────────────────`);
    console.log(`   TOTAL                          : ${all.length}`);

    await col.createIndex({ subject: 1 });
    console.log("\n✅ Index created on subject field");

    // Ensure users and results indexes exist
    const users = db.collection("users");
    await users.createIndex({ email: 1 }, { unique: true });

    const results = db.collection("results");
    await results.createIndex({ userId: 1, takenAt: -1 });

    console.log("✅ Collection indexes ensured\n");
  } finally {
    await client.close();
  }
}

main().catch(console.error);
