/**
 * Seed script — CCE questions written for 10-year-old Primary 6 pupils.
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

// ─── MATHEMATICS ─────────────────────────────────────────────────────────────
const mathematics: Q[] = [
  { q: "What is 6 + 9?", opts: ["13","14","15","16"], ans: "C" },
  { q: "What is 20 - 8?", opts: ["10","11","12","13"], ans: "C" },
  { q: "What is 4 × 5?", opts: ["18","20","22","24"], ans: "B" },
  { q: "What is 15 ÷ 3?", opts: ["3","4","5","6"], ans: "C" },
  { q: "What is 7 + 8?", opts: ["13","14","15","16"], ans: "C" },
  { q: "What is 30 - 14?", opts: ["14","15","16","17"], ans: "C" },
  { q: "What is 6 × 6?", opts: ["32","34","36","38"], ans: "C" },
  { q: "What is 24 ÷ 4?", opts: ["4","5","6","7"], ans: "C" },
  { q: "What is 45 + 35?", opts: ["70","75","80","85"], ans: "C" },
  { q: "What is 100 - 37?", opts: ["53","63","73","83"], ans: "B" },
  { q: "What is 9 × 7?", opts: ["56","61","63","65"], ans: "C" },
  { q: "What is 48 ÷ 6?", opts: ["6","7","8","9"], ans: "C" },
  { q: "Which number comes next? 2, 4, 6, 8, ___", opts: ["9","10","11","12"], ans: "B" },
  { q: "Which number comes next? 5, 10, 15, 20, ___", opts: ["22","23","24","25"], ans: "D" },
  { q: "What is half of 20?", opts: ["5","8","10","12"], ans: "C" },
  { q: "What is double 13?", opts: ["23","24","25","26"], ans: "D" },
  { q: "Which number is the biggest? 45, 54, 44, 55", opts: ["45","54","44","55"], ans: "D" },
  { q: "Which number is the smallest? 32, 23, 33, 22", opts: ["32","23","33","22"], ans: "D" },
  { q: "How many sides does a triangle have?", opts: ["2","3","4","5"], ans: "B" },
  { q: "How many sides does a square have?", opts: ["3","4","5","6"], ans: "B" },
  { q: "What is the perimeter of a square with side 4 cm?", opts: ["8 cm","12 cm","16 cm","20 cm"], ans: "C" },
  { q: "What is the area of a rectangle 5 cm long and 3 cm wide?", opts: ["8 cm²","12 cm²","15 cm²","18 cm²"], ans: "C" },
  { q: "What is 25% of 100?", opts: ["10","20","25","30"], ans: "C" },
  { q: "What is 50% of 60?", opts: ["20","25","30","35"], ans: "C" },
  { q: "What is the square root of 16?", opts: ["2","3","4","5"], ans: "C" },
  { q: "What is the square root of 25?", opts: ["4","5","6","7"], ans: "B" },
  { q: "What is 3 × 3 × 3?", opts: ["9","18","27","36"], ans: "C" },
  { q: "What is 10²?", opts: ["20","50","100","200"], ans: "C" },
  { q: "A bag of rice costs ₦500. How much do 3 bags cost?", opts: ["₦1000","₦1200","₦1500","₦2000"], ans: "C" },
  { q: "Temi has 40 sweets and shares them equally among 8 friends. How many does each friend get?", opts: ["3","4","5","6"], ans: "C" },
  { q: "What is the LCM of 4 and 6?", opts: ["8","10","12","24"], ans: "C" },
  { q: "What is the HCF of 12 and 8?", opts: ["2","3","4","6"], ans: "C" },
  { q: "What is 1/2 + 1/2?", opts: ["1/4","1/2","1","2"], ans: "C" },
  { q: "What is 3/4 of 20?", opts: ["10","12","15","18"], ans: "C" },
  { q: "What is 0.5 as a fraction?", opts: ["1/4","1/3","1/2","3/4"], ans: "C" },
  { q: "What is 1/4 as a decimal?", opts: ["0.1","0.2","0.25","0.5"], ans: "C" },
  { q: "If today is Monday, what day is 3 days later?", opts: ["Tuesday","Wednesday","Thursday","Friday"], ans: "C" },
  { q: "How many minutes are in 1 hour?", opts: ["30","45","60","90"], ans: "C" },
  { q: "How many seconds are in 1 minute?", opts: ["30","45","60","100"], ans: "C" },
  { q: "A clock shows 3:00. What time will it be in 2 hours?", opts: ["4:00","5:00","6:00","7:00"], ans: "B" },
  { q: "How many centimetres are in 1 metre?", opts: ["10","50","100","1000"], ans: "C" },
  { q: "How many metres are in 1 kilometre?", opts: ["10","100","500","1000"], ans: "D" },
  { q: "Which is heavier: 1 kg or 500 g?", opts: ["500 g","1 kg","They are equal","Cannot tell"], ans: "B" },
  { q: "How many grams are in 1 kilogram?", opts: ["10","100","500","1000"], ans: "D" },
  { q: "What is 6 + 7 + 8?", opts: ["19","20","21","22"], ans: "C" },
  { q: "Round 47 to the nearest ten.", opts: ["40","45","50","60"], ans: "C" },
  { q: "Round 83 to the nearest ten.", opts: ["70","80","85","90"], ans: "B" },
  { q: "What is the value of the digit 7 in 375?", opts: ["7","70","700","7000"], ans: "B" },
  { q: "What is 200 + 350 + 50?", opts: ["500","550","600","650"], ans: "C" },
  { q: "Emeka scored 65 marks out of 100. What percentage did he score?", opts: ["35%","55%","65%","75%"], ans: "C" },
];

// ─── BASIC SCIENCE ───────────────────────────────────────────────────────────
const basicScience: Q[] = [
  { q: "What do plants need from the sun to make their food?", opts: ["Water","Soil","Light","Air"], ans: "C" },
  { q: "What gas do we breathe in to stay alive?", opts: ["Carbon dioxide","Nitrogen","Oxygen","Hydrogen"], ans: "C" },
  { q: "What gas do plants give out during the day?", opts: ["Carbon dioxide","Nitrogen","Oxygen","Hydrogen"], ans: "C" },
  { q: "Where does photosynthesis happen in a plant?", opts: ["Root","Stem","Leaf","Flower"], ans: "C" },
  { q: "What organ pumps blood around the body?", opts: ["Lung","Brain","Heart","Kidney"], ans: "C" },
  { q: "What organ do we use to breathe?", opts: ["Heart","Lungs","Kidneys","Stomach"], ans: "B" },
  { q: "What do our kidneys do?", opts: ["Pump blood","Help us breathe","Clean the blood and make urine","Digest food"], ans: "C" },
  { q: "Which part of the body helps us think?", opts: ["Heart","Brain","Stomach","Liver"], ans: "B" },
  { q: "What are the three states of matter?", opts: ["Hot, warm, cold","Solid, liquid, gas","Small, medium, large","Fast, slow, still"], ans: "B" },
  { q: "Which state of matter has a fixed shape?", opts: ["Gas","Liquid","Solid","Steam"], ans: "C" },
  { q: "When ice melts, it becomes what?", opts: ["Steam","Water","Gas","Solid"], ans: "B" },
  { q: "When water is heated and turns to steam, this is called ___.", opts: ["Melting","Freezing","Evaporation","Condensation"], ans: "C" },
  { q: "What is the boiling point of water?", opts: ["50°C","75°C","100°C","150°C"], ans: "C" },
  { q: "At what temperature does water freeze?", opts: ["-10°C","0°C","10°C","20°C"], ans: "B" },
  { q: "Which planet do we live on?", opts: ["Mars","Venus","Earth","Jupiter"], ans: "C" },
  { q: "The Earth moves around the ___.", opts: ["Moon","Sun","Mars","Stars"], ans: "B" },
  { q: "The Moon moves around the ___.", opts: ["Sun","Earth","Mars","Jupiter"], ans: "B" },
  { q: "How long does the Earth take to go around the Sun once?", opts: ["1 day","1 week","1 month","1 year"], ans: "D" },
  { q: "How long does the Earth take to spin around once?", opts: ["1 hour","12 hours","24 hours","1 week"], ans: "C" },
  { q: "Which is the closest planet to the Sun?", opts: ["Venus","Earth","Mars","Mercury"], ans: "D" },
  { q: "What gives us light during the day?", opts: ["The Moon","Stars","The Sun","Electricity"], ans: "C" },
  { q: "What animal is called a tadpole when it is young?", opts: ["Fish","Frog","Snake","Lizard"], ans: "B" },
  { q: "When a caterpillar changes into a butterfly, it is called ___.", opts: ["Growing","Metamorphosis","Photosynthesis","Adaptation"], ans: "B" },
  { q: "Which of these animals lays eggs?", opts: ["Dog","Cat","Hen","Cow"], ans: "C" },
  { q: "A baby cat is called a ___.", opts: ["Puppy","Kitten","Cub","Chick"], ans: "B" },
  { q: "A baby dog is called a ___.", opts: ["Puppy","Kitten","Calf","Foal"], ans: "A" },
  { q: "Which of these is a mammal?", opts: ["Eagle","Catfish","Dolphin","Lizard"], ans: "C" },
  { q: "What do green plants use to make their food?", opts: ["Sunlight, water and carbon dioxide","Sunlight, salt and oxygen","Water, salt and nitrogen","Soil, air and water"], ans: "A" },
  { q: "Which vitamin do we get from sunlight?", opts: ["Vitamin A","Vitamin B","Vitamin C","Vitamin D"], ans: "D" },
  { q: "Which food gives us the most energy?", opts: ["Vegetables","Fruits","Carbohydrates (like rice and bread)","Water"], ans: "C" },
  { q: "Which food helps our body grow and repair?", opts: ["Sugar","Protein (like meat, fish, beans)","Salt","Oil"], ans: "B" },
  { q: "What is the main function of the roots of a plant?", opts: ["To make food","To hold the plant in soil and absorb water","To carry out photosynthesis","To produce flowers"], ans: "B" },
  { q: "Which part of the flower makes seeds?", opts: ["Petals","Leaves","Ovary","Stem"], ans: "C" },
  { q: "What do we call animals that eat only plants?", opts: ["Carnivores","Herbivores","Omnivores","Scavengers"], ans: "B" },
  { q: "What do we call animals that eat only meat?", opts: ["Herbivores","Omnivores","Carnivores","Decomposers"], ans: "C" },
  { q: "What do we call animals that eat both plants and animals?", opts: ["Herbivores","Carnivores","Omnivores","Predators"], ans: "C" },
  { q: "Which of these is a source of light energy?", opts: ["Stone","Wood","The Sun","Soil"], ans: "C" },
  { q: "What happens when you push a switch and turn on a light?", opts: ["Heat makes the light work","Electricity flows and gives light","Sound makes the light glow","Water powers the light"], ans: "B" },
  { q: "What is the name of the force that pulls things down to the ground?", opts: ["Magnetism","Friction","Gravity","Electricity"], ans: "C" },
  { q: "What does a magnet attract?", opts: ["All metals","Iron and steel only","Plastic and rubber","Wood and glass"], ans: "B" },
  { q: "What do we call the process of a seed growing into a plant?", opts: ["Photosynthesis","Germination","Respiration","Pollination"], ans: "B" },
  { q: "Which of these is NOT a sense organ?", opts: ["Eyes","Ears","Heart","Nose"], ans: "C" },
  { q: "What organ do we use to see?", opts: ["Ears","Eyes","Nose","Tongue"], ans: "B" },
  { q: "What organ do we use to hear?", opts: ["Eyes","Nose","Ears","Skin"], ans: "C" },
  { q: "How do we keep our teeth healthy?", opts: ["Brush once a week","Eat lots of sweets","Brush twice a day and visit the dentist","Drink fizzy drinks"], ans: "C" },
  { q: "What is the correct way to wash hands?", opts: ["Rinse with water only","Use soap and water and scrub well","Wipe on cloth","Use sand"], ans: "B" },
  { q: "Which disease is caused by drinking dirty water?", opts: ["Malaria","Typhoid / cholera","Chickenpox","Measles"], ans: "B" },
  { q: "Which insect spreads malaria?", opts: ["Housefly","Bee","Female Anopheles mosquito","Ant"], ans: "C" },
  { q: "What should you do to a wound to stop bleeding?", opts: ["Put soil on it","Apply clean pressure / bandage it","Leave it open","Pour petrol on it"], ans: "B" },
  { q: "What does the acronym ORS stand for in health?", opts: ["Oral Rehydration Salt","Oral Rejuvenation Supplement","Oral Remedy Solution","Oral Rehydration Syrup"], ans: "A" },
];

// ─── ENGLISH LANGUAGE ────────────────────────────────────────────────────────
const english: Q[] = [
  { q: "Choose the word that means the OPPOSITE of 'happy'.", opts: ["Joyful","Glad","Sad","Cheerful"], ans: "C" },
  { q: "Choose the word that means the OPPOSITE of 'big'.", opts: ["Large","Tall","Wide","Small"], ans: "D" },
  { q: "Choose the word that means the OPPOSITE of 'fast'.", opts: ["Quick","Speedy","Slow","Swift"], ans: "C" },
  { q: "Choose the word that means the OPPOSITE of 'hot'.", opts: ["Warm","Mild","Cold","Cool"], ans: "C" },
  { q: "Choose the word that means the OPPOSITE of 'day'.", opts: ["Sun","Morning","Dawn","Night"], ans: "D" },
  { q: "Choose the word that means the SAME as 'big'.", opts: ["Small","Tiny","Large","Little"], ans: "C" },
  { q: "Choose the word that means the SAME as 'fast'.", opts: ["Slow","Lazy","Quick","Weak"], ans: "C" },
  { q: "Choose the word that means the SAME as 'brave'.", opts: ["Fearful","Weak","Timid","Courageous"], ans: "D" },
  { q: "Which word is spelled CORRECTLY?", opts: ["Recieve","Receive","Receeve","Receve"], ans: "B" },
  { q: "Which word is spelled CORRECTLY?", opts: ["Freind","Frieend","Friend","Frend"], ans: "C" },
  { q: "Which word is spelled CORRECTLY?", opts: ["Skool","School","Schol","Skoul"], ans: "B" },
  { q: "Which word is spelled CORRECTLY?", opts: ["Butifu","Beautful","Beautiful","Beautyful"], ans: "C" },
  { q: "What is the PLURAL of 'child'?", opts: ["Childs","Childes","Children","Childer"], ans: "C" },
  { q: "What is the PLURAL of 'tooth'?", opts: ["Tooths","Teethes","Teeths","Teeth"], ans: "D" },
  { q: "What is the PLURAL of 'foot'?", opts: ["Foots","Feets","Feet","Footes"], ans: "C" },
  { q: "What is the PLURAL of 'mouse'?", opts: ["Mouses","Mices","Mice","Mousey"], ans: "C" },
  { q: "What is the PAST TENSE of 'go'?", opts: ["Goed","Goes","Gone","Went"], ans: "D" },
  { q: "What is the PAST TENSE of 'eat'?", opts: ["Eated","Eats","Eaten","Ate"], ans: "D" },
  { q: "What is the PAST TENSE of 'run'?", opts: ["Runned","Runs","Ran","Running"], ans: "C" },
  { q: "What is the PAST TENSE of 'see'?", opts: ["Seed","Seen","Sees","Saw"], ans: "D" },
  { q: "Choose the CORRECT sentence.", opts: ["She go to school every day.","She going to school every day.","She goes to school every day.","She gone to school every day."], ans: "C" },
  { q: "Choose the CORRECT sentence.", opts: ["They is playing football.","They are playing football.","They was playing football.","They be playing football."], ans: "B" },
  { q: "Choose the CORRECT sentence.", opts: ["He don't like mango.","He doesn't likes mango.","He doesn't like mango.","He do not likes mango."], ans: "C" },
  { q: "Which word is a NOUN?", opts: ["Run","Beautiful","Table","Quickly"], ans: "C" },
  { q: "Which word is a VERB (doing word)?", opts: ["Book","Happy","Slowly","Jump"], ans: "D" },
  { q: "Which word is an ADJECTIVE (describing word)?", opts: ["Eat","Tall","Slowly","We"], ans: "B" },
  { q: "Which word is an ADVERB?", opts: ["Quickly","Dog","Happy","They"], ans: "A" },
  { q: "What is a PRONOUN? Choose the sentence that contains a pronoun.", opts: ["The dog barked.","She went to the market.","Lagos is a big city.","Books are important."], ans: "B" },
  { q: "Which of these is a PROPER NOUN?", opts: ["city","boy","Abuja","school"], ans: "C" },
  { q: "Which of these is a COMMON NOUN?", opts: ["Nigeria","Chidi","Monday","chair"], ans: "D" },
  { q: "Which article goes here? '___ elephant is a big animal.'", opts: ["A","An","The","Some"], ans: "B" },
  { q: "Which article goes here? '___ dog barked at me.'", opts: ["An","A","An","Some"], ans: "B" },
  { q: "Choose the right word: 'I ___ my homework last night.'", opts: ["do","does","did","doing"], ans: "C" },
  { q: "Choose the right word: 'She ___ her food carefully.'", opts: ["chew","chewed","chews","chewing"], ans: "C" },
  { q: "Choose the right word: 'We ___ to school every day.'", opts: ["walks","walked","walk","walking"], ans: "C" },
  { q: "What does this sentence show? 'How beautiful the rainbow is!'", opts: ["A question","A command","Excitement","A statement"], ans: "C" },
  { q: "What does this sentence show? 'Please close the door.'", opts: ["A question","A command","Excitement","A statement"], ans: "B" },
  { q: "What does this sentence show? 'Is it raining outside?'", opts: ["A command","A statement","A question","Excitement"], ans: "C" },
  { q: "Choose the CORRECT punctuation: 'What is your name'", opts: ["What is your name.","What is your name?","What is your name!","What is your name,"], ans: "B" },
  { q: "Which word rhymes with 'cat'?", opts: ["Dog","Car","Bat","Cup"], ans: "C" },
  { q: "Which word rhymes with 'tree'?", opts: ["Grass","Sea","Leaf","Root"], ans: "B" },
  { q: "Which sentence uses the FUTURE tense?", opts: ["He ate rice.","He eats rice.","He will eat rice.","He was eating rice."], ans: "C" },
  { q: "Choose the word that fits: 'The baby cried ___ the night.'", opts: ["at","on","during","beside"], ans: "C" },
  { q: "Choose the word that fits: 'She is taller ___ her sister.'", opts: ["then","than","that","than"], ans: "B" },
  { q: "What is the opposite of 'come'?", opts: ["Stay","Arrive","Go","Walk"], ans: "C" },
  { q: "What is the opposite of 'remember'?", opts: ["Think","Know","Forget","Learn"], ans: "C" },
  { q: "What does 'enormous' mean?", opts: ["Tiny","Very big","Fast","Noisy"], ans: "B" },
  { q: "What does 'ancient' mean?", opts: ["New","Modern","Very old","Small"], ans: "C" },
  { q: "Which word is an INTERJECTION?", opts: ["Run","Beautiful","Wow!","Slowly"], ans: "C" },
  { q: "Which is a CONJUNCTION (joining word)?", opts: ["Run","Beautiful","And","Slowly"], ans: "C" },
];

// ─── SOCIAL STUDIES / CIVIC EDUCATION ───────────────────────────────────────
const socialCivic: Q[] = [
  { q: "What is the capital city of Nigeria?", opts: ["Lagos","Kano","Abuja","Ibadan"], ans: "C" },
  { q: "In what year did Nigeria become independent?", opts: ["1955","1960","1963","1966"], ans: "B" },
  { q: "Which day is Nigeria's Independence Day?", opts: ["January 1","March 15","October 1","December 25"], ans: "C" },
  { q: "How many states are in Nigeria?", opts: ["30","34","36","40"], ans: "C" },
  { q: "How many geopolitical zones does Nigeria have?", opts: ["4","5","6","7"], ans: "C" },
  { q: "What is the name of Nigeria's currency?", opts: ["Dollar","Cedis","Naira","Pounds"], ans: "C" },
  { q: "Who was the first President of Nigeria?", opts: ["Tafawa Balewa","Nnamdi Azikiwe","Olusegun Obasanjo","Yakubu Gowon"], ans: "B" },
  { q: "What are the colours on Nigeria's flag?", opts: ["Red and white","Blue and white","Green and white","Yellow and green"], ans: "C" },
  { q: "What does the green colour on Nigeria's flag represent?", opts: ["Peace","The sea","Agriculture and forests","The sky"], ans: "C" },
  { q: "What does the white colour on Nigeria's flag represent?", opts: ["Agriculture","Peace and unity","The sun","Rivers"], ans: "B" },
  { q: "The first line of Nigeria's national pledge starts with: 'I pledge to Nigeria ___'", opts: ["my life","my love","my country","my heart"], ans: "C" },
  { q: "Nigeria's national anthem begins with which words?", opts: ["Nigeria We Hail Thee","Arise O Compatriots","God Bless Nigeria","Stand Strong Nigeria"], ans: "B" },
  { q: "What is the full meaning of FCT?", opts: ["Federal Capital Town","Federal Central Territory","Federal Capital Territory","Federal City Territory"], ans: "C" },
  { q: "Which state is known as the 'Centre of Excellence'?", opts: ["Abuja","Rivers","Kano","Lagos"], ans: "D" },
  { q: "Who makes laws in Nigeria?", opts: ["The President","The Army","The National Assembly","The Police"], ans: "C" },
  { q: "The three arms of government are ___.", opts: ["Army, Navy, Police","Executive, Legislature, Judiciary","President, Governor, Mayor","Federal, State, Local"], ans: "B" },
  { q: "Which arm of government makes laws?", opts: ["Executive","Legislature","Judiciary","Military"], ans: "B" },
  { q: "Which arm of government enforces laws?", opts: ["Legislature","Judiciary","Executive","Senate"], ans: "C" },
  { q: "Which arm of government interprets laws?", opts: ["Executive","Legislature","Judiciary","Police"], ans: "C" },
  { q: "What does a citizen need to do at election time?", opts: ["Stay at home","Vote for their chosen candidate","Fight","Complain"], ans: "B" },
  { q: "What is one important duty of every Nigerian citizen?", opts: ["Paying taxes","Playing football","Watching TV","Sleeping"], ans: "A" },
  { q: "What does 'civic responsibility' mean?", opts: ["Playing sports","Duties you owe to your community and country","Doing homework","Making money"], ans: "B" },
  { q: "Drug abuse can lead to ___.", opts: ["Good health","High grades","Addiction and health problems","More friends"], ans: "C" },
  { q: "Child labour means ___.", opts: ["Children helping with small chores","Children being forced to work instead of going to school","Children playing sports","Children reading books"], ans: "B" },
  { q: "Why is education important for a child?", opts: ["So they can teach others","It helps them grow up and get a good future","To fill time","It is not important"], ans: "B" },
  { q: "What is the name of the organisation responsible for elections in Nigeria?", opts: ["NAFDAC","INEC","EFCC","NNPC"], ans: "B" },
  { q: "What is the full meaning of INEC?", opts: ["Independent National Electoral Commission","International National Election Committee","Independent Nigeria Electoral Council","Independent National Election Council"], ans: "A" },
  { q: "Which of these is an example of good citizenship?", opts: ["Littering the street","Bullying others","Keeping the environment clean","Stealing"], ans: "C" },
  { q: "What do we call a person who was born in a country and has all the rights of that country?", opts: ["Visitor","Tourist","Citizen","Immigrant"], ans: "C" },
  { q: "Which of these is a NATURAL resource found in Nigeria?", opts: ["Cars","Crude oil","Computers","Plastic bags"], ans: "B" },
  { q: "Which region of Nigeria is known for producing a lot of oil?", opts: ["North-West","South-West","Niger Delta (South-South)","North-East"], ans: "C" },
  { q: "What is the name of the largest river in Nigeria?", opts: ["Benue River","Cross River","Kaduna River","River Niger"], ans: "D" },
  { q: "Which continent is Nigeria located in?", opts: ["Asia","Europe","Africa","America"], ans: "C" },
  { q: "What is the name of the national bird of Nigeria?", opts: ["Vulture","Parrot","Eagle","Stork"], ans: "C" },
  { q: "What does NYSC stand for?", opts: ["National Youth Sports Council","National Youth Service Corps","Nigerian Youth Social Club","National Youth Scheme Committee"], ans: "B" },
  { q: "What is the highest court in Nigeria?", opts: ["Magistrate Court","High Court","Federal Court","Supreme Court"], ans: "D" },
  { q: "Community service means ___.", opts: ["Working for money","Helping your community for free","Going to school","Farming your own land"], ans: "B" },
  { q: "What is the most widely spoken language in Nigeria?", opts: ["Yoruba","Igbo","Hausa","Pidgin English"], ans: "C" },
  { q: "What is Nigeria's national animal (shown on the coat of arms)?", opts: ["Lion","Eagle","Horse","Elephant"], ans: "C" },
  { q: "The head of the Federal Government of Nigeria is called the ___.", opts: ["Governor","Mayor","President","Chairman"], ans: "C" },
  { q: "The head of a state government in Nigeria is called the ___.", opts: ["President","Governor","Mayor","Senator"], ans: "B" },
  { q: "What do we call the area where a local government is based?", opts: ["State","Province","Local Government Area (LGA)","District"], ans: "C" },
  { q: "Which of these shows respect for others?", opts: ["Talking when others are talking","Listening when others are speaking","Ignoring people","Laughing at others"], ans: "B" },
  { q: "What is the meaning of 'rule of law'?", opts: ["The king decides everything","Everyone, including leaders, must obey the law","Only rich people follow the law","Laws do not matter"], ans: "B" },
  { q: "Which of these is a sign of good leadership?", opts: ["Being honest and caring for people","Keeping all the money for yourself","Treating people unfairly","Bullying others"], ans: "A" },
  { q: "Environmental sanitation means ___.", opts: ["Littering everywhere","Keeping our surroundings clean and healthy","Cutting down all trees","Blocking rivers"], ans: "B" },
  { q: "Which of these helps prevent the spread of germs and diseases in your community?", opts: ["Dumping rubbish everywhere","Washing hands and keeping the environment clean","Sharing food from one plate","Sleeping outside"], ans: "B" },
  { q: "What does it mean to be honest?", opts: ["Telling lies to stay out of trouble","Always telling the truth","Pretending to be someone else","Copying someone's work"], ans: "B" },
  { q: "What is 'patriotism'?", opts: ["Loving and being proud of your country","Travelling to other countries","Playing for a sports team","Watching the news"], ans: "A" },
  { q: "Nigeria became a Federal Republic on ___.", opts: ["October 1, 1960","January 15, 1966","October 1, 1963","May 29, 1999"], ans: "C" },
];

// ─── QUANTITATIVE APTITUDE ───────────────────────────────────────────────────
const quantitative: Q[] = [
  { q: "If 1 pencil costs ₦20, how much will 5 pencils cost?", opts: ["₦80","₦90","₦100","₦120"], ans: "C" },
  { q: "A bag of groundnuts costs ₦150. Ade buys 3 bags. How much does he pay?", opts: ["₦300","₦400","₦450","₦500"], ans: "C" },
  { q: "A trader buys an item for ₦200 and sells it for ₦250. What is the profit?", opts: ["₦30","₦40","₦50","₦60"], ans: "C" },
  { q: "What fraction of 20 is 5?", opts: ["1/5","1/4","1/3","1/2"], ans: "B" },
  { q: "Which number comes next? 3, 6, 9, 12, ___", opts: ["13","14","15","16"], ans: "C" },
  { q: "Which number comes next? 1, 2, 4, 8, ___", opts: ["10","12","14","16"], ans: "D" },
  { q: "Which number comes next? 100, 90, 80, 70, ___", opts: ["50","55","60","65"], ans: "C" },
  { q: "Which number is missing? 4, 8, ___, 16, 20", opts: ["10","11","12","13"], ans: "C" },
  { q: "A chicken lays 4 eggs every day. How many eggs will it lay in 1 week?", opts: ["20","24","28","30"], ans: "C" },
  { q: "If 8 children share 40 sweets equally, how many does each child get?", opts: ["4","5","6","7"], ans: "B" },
  { q: "A bus has 12 rows of seats. Each row has 4 seats. How many seats are in the bus?", opts: ["36","44","48","52"], ans: "C" },
  { q: "Amina has ₦500. She spends ₦175 on food. How much does she have left?", opts: ["₦275","₦300","₦325","₦350"], ans: "C" },
  { q: "A farmer plants 6 rows of yam. Each row has 15 yams. How many yams did he plant?", opts: ["75","80","85","90"], ans: "D" },
  { q: "If a car travels 60 km in 1 hour, how far will it travel in 2 hours?", opts: ["100 km","110 km","120 km","130 km"], ans: "C" },
  { q: "A bottle holds 500 ml of water. How much water is in 4 bottles?", opts: ["1500 ml","1800 ml","2000 ml","2500 ml"], ans: "C" },
  { q: "25% of 80 is ___.", opts: ["10","15","20","25"], ans: "C" },
  { q: "What is 10% of 500?", opts: ["5","50","500","5000"], ans: "B" },
  { q: "Share ₦60 between Tunde and Bola in the ratio 1:2. How much does Bola get?", opts: ["₦20","₦30","₦40","₦50"], ans: "C" },
  { q: "The average of 10, 20 and 30 is ___.", opts: ["15","20","25","30"], ans: "B" },
  { q: "Find the average of 4, 6 and 8.", opts: ["5","6","7","8"], ans: "B" },
  { q: "A rectangle is 8 cm long and 5 cm wide. What is its perimeter?", opts: ["13 cm","20 cm","26 cm","40 cm"], ans: "C" },
  { q: "A square has a side of 6 cm. What is its area?", opts: ["12 cm²","24 cm²","30 cm²","36 cm²"], ans: "D" },
  { q: "A shirt costs ₦400. There is a 25% discount. What is the new price?", opts: ["₦250","₦275","₦300","₦350"], ans: "C" },
  { q: "If 5 oranges cost ₦50, how much will 1 orange cost?", opts: ["₦5","₦8","₦10","₦12"], ans: "C" },
  { q: "A class has 40 pupils. 15 are absent. What fraction are absent?", opts: ["1/4","3/8","3/4","5/8"], ans: "B" },
  { q: "In a box of 30 pens, 6 are red and the rest are blue. How many are blue?", opts: ["20","22","24","25"], ans: "C" },
  { q: "Kelvin earns ₦2000 per day. How much does he earn in 5 days?", opts: ["₦8000","₦9000","₦10000","₦12000"], ans: "C" },
  { q: "A water tank holds 100 litres. It is 40% full. How many litres are in it?", opts: ["30","35","40","45"], ans: "C" },
  { q: "Simplify the ratio 10:15.", opts: ["1:1","2:3","3:2","5:3"], ans: "B" },
  { q: "Which is greater: 3/4 or 2/3?", opts: ["2/3","3/4","They are equal","Cannot tell"], ans: "B" },
  { q: "How many minutes are in 2 and a half hours?", opts: ["120","130","140","150"], ans: "D" },
  { q: "If today is Wednesday, what day will it be in 4 days?", opts: ["Friday","Saturday","Sunday","Monday"], ans: "C" },
  { q: "A packet of biscuits costs ₦120. You buy 3 packets and pay with ₦500. What is your change?", opts: ["₦100","₦120","₦140","₦160"], ans: "C" },
  { q: "Divide ₦200 equally among 5 children. Each child gets ___.", opts: ["₦30","₦35","₦40","₦50"], ans: "C" },  { q: "What is 1/2 of 1/2?", opts: ["1","1/2","1/4","1/8"], ans: "C" },
  { q: "A clock shows 9:15. What time will it be in 45 minutes?", opts: ["9:45","9:50","10:00","10:15"], ans: "C" },
  { q: "Find the number: 3 × ___ = 27", opts: ["7","8","9","10"], ans: "C" },
  { q: "Find the number: ___ + 15 = 40", opts: ["20","22","23","25"], ans: "D" },
  { q: "Find the number: 50 - ___ = 23", opts: ["25","26","27","28"], ans: "C" },
  { q: "Which of these is an even number?", opts: ["13","17","21","24"], ans: "D" },
  { q: "Which of these is an odd number?", opts: ["12","18","25","30"], ans: "C" },
  { q: "What is the LCM of 3 and 5?", opts: ["8","10","15","20"], ans: "C" },
  { q: "What is the HCF of 6 and 9?", opts: ["1","2","3","6"], ans: "C" },
  { q: "What is the next prime number after 5?", opts: ["6","7","8","9"], ans: "B" },
  { q: "A farmer has 3 fields. Each field grows 250 bags of maize. How many bags in total?", opts: ["600","650","700","750"], ans: "D" },
  { q: "How many days are in a leap year?", opts: ["364","365","366","367"], ans: "C" },
  { q: "What is 12 × 11?", opts: ["122","131","132","142"], ans: "C" },
  { q: "Express 3/5 as a percentage.", opts: ["35%","50%","60%","65%"], ans: "C" },
  { q: "What is 0.75 as a fraction?", opts: ["1/4","1/2","3/5","3/4"], ans: "D" },
  { q: "Which set of numbers are all multiples of 4?", opts: ["3,6,9,12","4,8,12,16","5,10,15,20","2,4,6,10"], ans: "B" },
];

// ─── VOCATIONAL APTITUDE ─────────────────────────────────────────────────────
const vocational: Q[] = [
  { q: "Which tool does a carpenter use to hammer nails?", opts: ["Spanner","Hammer","Scissors","Trowel"], ans: "B" },
  { q: "What does a plumber fix?", opts: ["Electrical wires","Broken furniture","Water pipes and taps","Car engines"], ans: "C" },
  { q: "Which tool does a tailor use to sew clothes?", opts: ["Hammer","Trowel","Sewing machine and needle","Spanner"], ans: "C" },
  { q: "What does a bricklayer build?", opts: ["Roads","Walls and buildings using bricks","Furniture","Boats"], ans: "B" },
  { q: "What tool does a doctor use to listen to your heartbeat?", opts: ["Hammer","Stethoscope","Spanner","Trowel"], ans: "B" },
  { q: "Which of these is a farming tool?", opts: ["Stethoscope","Camera","Hoe","Soldering iron"], ans: "C" },
  { q: "What does an electrician work with?", opts: ["Water pipes","Electrical wires and systems","Farm animals","Bricks and cement"], ans: "B" },
  { q: "A cobbler repairs ___.", opts: ["Cars","Shoes","Clothes","Roofs"], ans: "B" },
  { q: "What does a baker do?", opts: ["Repairs cars","Builds houses","Bakes bread and cakes","Teaches children"], ans: "C" },
  { q: "Which of these people works in a hospital?", opts: ["Carpenter","Farmer","Nurse","Bricklayer"], ans: "C" },
  { q: "What does a photographer use to take pictures?", opts: ["Hoe","Camera","Stethoscope","Trowel"], ans: "B" },
  { q: "Which job involves growing food for people to eat?", opts: ["Carpentry","Teaching","Farming","Plumbing"], ans: "C" },
  { q: "What does a mechanic repair?", opts: ["Buildings","Cars and machines","Clothes","Pipes"], ans: "B" },
  { q: "What does a teacher do?", opts: ["Repairs shoes","Bakes bread","Teaches students in school","Fixes cars"], ans: "C" },
  { q: "Which of these workers builds roads and bridges?", opts: ["Teacher","Civil engineer / construction worker","Doctor","Tailor"], ans: "B" },
  { q: "What safety tool should a worker on a construction site wear on their head?", opts: ["Cap","Sunglasses","Hard hat (helmet)","Headphones"], ans: "C" },
  { q: "What does a hairdresser do?", opts: ["Fixes machines","Cuts and styles hair","Builds houses","Grows food"], ans: "B" },
  { q: "A welder joins pieces of ___ together using heat.", opts: ["Wood","Cloth","Metal","Plastic"], ans: "C" },
  { q: "Which job involves creating computer programmes?", opts: ["Farming","Carpentry","Software development","Masonry"], ans: "C" },
  { q: "Which worker would you call if your tap is leaking?", opts: ["Carpenter","Electrician","Plumber","Tailor"], ans: "C" },
  { q: "Which worker would you call if the light in your room stops working?", opts: ["Plumber","Electrician","Farmer","Cobbler"], ans: "B" },
  { q: "Which worker would you call if your chair is broken?", opts: ["Carpenter","Plumber","Nurse","Mechanic"], ans: "A" },
  { q: "What does a surveyor do?", opts: ["Makes clothes","Measures land and boundaries","Repairs cars","Bakes food"], ans: "B" },
  { q: "What does a chef do?", opts: ["Teaches in school","Designs buildings","Cooks food in a restaurant","Repairs machinery"], ans: "C" },
  { q: "What do we call someone who makes pots and bowls from clay?", opts: ["Carpenter","Welder","Potter","Cobbler"], ans: "C" },
  { q: "Why is it important to wear protective clothing at work?", opts: ["To look stylish","To stay warm","To prevent injuries and stay safe","To run faster"], ans: "C" },
  { q: "What does 'apprenticeship' mean?", opts: ["Going to university","Learning a skill by working with an experienced person","Playing a sport","Running a race"], ans: "B" },
  { q: "What is the main purpose of vocational education?", opts: ["To teach us to paint","To help people learn practical skills for work","To teach us to sing","To teach us history"], ans: "B" },
  { q: "Which of these skills is a vocational skill?", opts: ["Singing a song","Solving a maths problem","Tailoring (sewing clothes)","Reading a book"], ans: "C" },
  { q: "What does a graphic designer create?", opts: ["Buildings","Clothes","Visual images and designs using a computer","Cars"], ans: "C" },
  { q: "What does an architect do?", opts: ["Fixes water pipes","Designs buildings and structures","Repairs cars","Teaches children"], ans: "B" },
  { q: "What do we call someone who takes care of sick animals?", opts: ["Doctor","Pharmacist","Veterinarian (vet)","Nurse"], ans: "C" },
  { q: "Which of these is a skill a child can learn at home?", opts: ["Performing surgery","Driving a lorry","Cooking and cleaning","Building a bridge"], ans: "C" },
  { q: "What is the main tool of a fisherman?", opts: ["Hammer","Net and fishing rod","Trowel","Stethoscope"], ans: "B" },
  { q: "What does a librarian do?", opts: ["Repairs buildings","Cooks food","Organises and manages books in a library","Fixes cars"], ans: "C" },
  { q: "Which of these best describes an entrepreneur?", opts: ["Someone who only works for others","Someone who starts their own business","Someone who does not work","Someone who only goes to school"], ans: "B" },
  { q: "Why do workers need to keep their tools clean?", opts: ["To make them look new","So they last longer and work properly","To show off to others","Tools do not need cleaning"], ans: "B" },
  { q: "Which job helps sick people get better by giving them medicine?", opts: ["Teacher","Farmer","Pharmacist","Carpenter"], ans: "C" },
  { q: "What is the correct thing to do before starting a dangerous task at work?", opts: ["Start immediately without thinking","Put on all necessary safety equipment","Ask someone else to do it","Skip the task"], ans: "B" },
  { q: "Which of these workers helps build the walls of a house?", opts: ["Chef","Bricklayer / mason","Barber","Typist"], ans: "B" },
  { q: "What does a journalist do?", opts: ["Fixes machines","Builds houses","Gathers and reports news","Sews clothes"], ans: "C" },
  { q: "Which of these is an example of agro-processing?", opts: ["Driving a car","Turning cassava into garri","Sewing a dress","Building a road"], ans: "B" },
  { q: "What do we call work done to help others in the community without being paid?", opts: ["Trade","Community service (volunteering)","Farming","Business"], ans: "B" },
  { q: "Which skill is most important for a good nurse?", opts: ["Ability to drive","Knowledge of medicine and care for patients","Ability to cook","Knowledge of building construction"], ans: "B" },
  { q: "What does a typist do?", opts: ["Types written documents on a computer or typewriter","Fixes water pipes","Builds houses","Grows crops"], ans: "A" },
  { q: "A first aid kit is used for ___.", opts: ["Cooking food","Treating small injuries and emergencies","Fixing machinery","Storing clothes"], ans: "B" },
  { q: "Which of these jobs is in the health sector?", opts: ["Carpentry","Masonry","Nursing","Welding"], ans: "C" },
  { q: "What does a tailor use to measure cloth?", opts: ["Ruler","Tape measure","Weighing scale","Thermometer"], ans: "B" },
  { q: "Why is it important to learn a skill or trade?", opts: ["To spend time","To show off","To earn a living and be independent","To meet people"], ans: "C" },
  { q: "Which of these is an ICT (computer) related job?", opts: ["Masonry","Software developer / computer engineer","Blacksmithing","Pottery"], ans: "B" },
];

// ─── VERBAL APTITUDE ────────────────────────────────────────────────────────
const verbal: Q[] = [
  { q: "BOOK is to READING as FORK is to ___.", opts: ["Cooking","Eating","Sleeping","Washing"], ans: "B" },
  { q: "PEN is to WRITING as KNIFE is to ___.", opts: ["Eating","Cutting","Drawing","Reading"], ans: "B" },
  { q: "EYE is to SEEING as EAR is to ___.", opts: ["Smelling","Tasting","Hearing","Feeling"], ans: "C" },
  { q: "TEACHER is to SCHOOL as DOCTOR is to ___.", opts: ["Market","Church","Hospital","Farm"], ans: "C" },
  { q: "BIRD is to NEST as BEE is to ___.", opts: ["Tree","Flower","Hive","Garden"], ans: "C" },
  { q: "FISH is to WATER as BIRD is to ___.", opts: ["Tree","Cage","Nest","Sky / Air"], ans: "D" },
  { q: "SEED is to PLANT as EGG is to ___.", opts: ["Nest","Bird","Shell","Feather"], ans: "B" },
  { q: "MOTHER is to CHILD as HEN is to ___.", opts: ["Egg","Chick","Rooster","Nest"], ans: "B" },
  { q: "NIGERIA is to ABUJA as GHANA is to ___.", opts: ["Kumasi","Tema","Accra","Takoradi"], ans: "C" },
  { q: "DOCTOR is to MEDICINE as TEACHER is to ___.", opts: ["Chalk","Hospital","Knowledge / Education","Market"], ans: "C" },
  { q: "Which word does NOT belong? Cat, Dog, Rose, Cow.", opts: ["Cat","Dog","Rose","Cow"], ans: "C" },
  { q: "Which word does NOT belong? Mango, Orange, Carrot, Banana.", opts: ["Mango","Orange","Carrot","Banana"], ans: "C" },
  { q: "Which word does NOT belong? Monday, Tuesday, March, Friday.", opts: ["Monday","Tuesday","March","Friday"], ans: "C" },
  { q: "Which word does NOT belong? Red, Blue, Round, Green.", opts: ["Red","Blue","Round","Green"], ans: "C" },
  { q: "Which word does NOT belong? Lion, Tiger, Eagle, Leopard.", opts: ["Lion","Tiger","Eagle","Leopard"], ans: "C" },
  { q: "Which word does NOT belong? Cow, Goat, Dog, Spoon.", opts: ["Cow","Goat","Dog","Spoon"], ans: "D" },
  { q: "Which word does NOT belong? January, March, August, Sunday.", opts: ["January","March","August","Sunday"], ans: "D" },
  { q: "Which number comes next? A, C, E, G, ___", opts: ["H","I","J","K"], ans: "B" },
  { q: "Which letter comes next? Z, Y, X, W, ___", opts: ["A","U","V","T"], ans: "C" },
  { q: "Which number comes next? 2, 4, 6, 8, ___", opts: ["9","10","11","12"], ans: "B" },
  { q: "Which number comes next? 1, 3, 5, 7, ___", opts: ["8","9","10","11"], ans: "B" },
  { q: "Which number comes next? 4, 8, 16, 32, ___", opts: ["48","56","64","72"], ans: "C" },
  { q: "Which number comes next? 100, 90, 80, 70, ___", opts: ["55","60","65","50"], ans: "B" },
  { q: "Complete: 2, 5, 8, 11, ___", opts: ["12","13","14","15"], ans: "C" },
  { q: "COLD is the opposite of ___.", opts: ["Cool","Hot","Warm","Damp"], ans: "B" },
  { q: "LIGHT is the opposite of ___.", opts: ["Bright","Glow","Dark","Shine"], ans: "C" },
  { q: "NORTH is opposite to ___.", opts: ["East","West","South","Up"], ans: "C" },
  { q: "SUN is to DAY as MOON is to ___.", opts: ["Morning","Afternoon","Night","Evening"], ans: "C" },
  { q: "FIRE is to HOT as ICE is to ___.", opts: ["Water","Cold","Snow","White"], ans: "B" },
  { q: "PILOT is to AEROPLANE as CAPTAIN is to ___.", opts: ["Road","Train","Ship","Bus"], ans: "C" },
  { q: "Which word completes the group? Apple, Mango, Orange, ___", opts: ["Carrot","Yam","Banana","Potato"], ans: "C" },
  { q: "Which word completes the group? Cow, Goat, Sheep, ___", opts: ["Eagle","Pig","Snake","Lizard"], ans: "B" },
  { q: "Which word completes the group? English, Maths, Science, ___", opts: ["Football","Dancing","Social Studies","Running"], ans: "C" },
  { q: "HEAD is to BODY as ROOF is to ___.", opts: ["Door","Window","House","Wall"], ans: "C" },
  { q: "FINGER is to HAND as TOE is to ___.", opts: ["Leg","Arm","Foot","Knee"], ans: "C" },
  { q: "Choose the word that means SMART.", opts: ["Dull","Slow","Clever","Weak"], ans: "C" },
  { q: "Choose the word that means ENORMOUS.", opts: ["Tiny","Huge","Slim","Fast"], ans: "B" },
  { q: "Choose the word that means WEARY.", opts: ["Fresh","Strong","Tired","Happy"], ans: "C" },
  { q: "Choose the word that means BRAVE.", opts: ["Fearful","Timid","Cowardly","Courageous"], ans: "D" },
  { q: "Which letter is the 5th in the alphabet?", opts: ["D","E","F","G"], ans: "B" },
  { q: "Which letter is the 10th in the alphabet?", opts: ["H","I","J","K"], ans: "C" },
  { q: "How many letters are in the English alphabet?", opts: ["24","25","26","27"], ans: "C" },
  { q: "SCHOOL is to LEARNING as HOSPITAL is to ___.", opts: ["Medicine","Healing / Treatment","Doctors","Building"], ans: "B" },
  { q: "Which word rhymes with 'tree'?", opts: ["Grass","Sea","Leaf","Wind"], ans: "B" },
  { q: "Which word rhymes with 'cat'?", opts: ["Dog","Car","Bat","Cup"], ans: "C" },
  { q: "Which word rhymes with 'night'?", opts: ["Day","Light","Dark","Moon"], ans: "B" },
  { q: "If APPLE = FRUIT, then MANGO = ___.", opts: ["Vegetable","Grain","Fruit","Root"], ans: "C" },
  { q: "If COW gives MILK, then HEN gives ___.", opts: ["Wool","Meat","Eggs","Honey"], ans: "C" },
  { q: "If WATER quenches THIRST, then FOOD satisfies ___.", opts: ["Tiredness","Hunger","Sleep","Sadness"], ans: "B" },
  { q: "Choose the word that does not belong: Run, Jump, Skip, Chair.", opts: ["Run","Jump","Skip","Chair"], ans: "D" },
];

// ─── MAIN ────────────────────────────────────────────────────────────────────
async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log("Connected to MongoDB Atlas");

    const db = client.db();
    const col = db.collection("questions");

    await col.deleteMany({});
    console.log("Cleared old questions");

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
    console.log(`\n✅ Inserted ${all.length} questions:`);
    console.log(`   Mathematics                 : 1000`);
    console.log(`   Basic Science               : 1000`);
    console.log(`   English Language            : 1000`);
    console.log(`   Social Studies / Civic Edu. : 1000`);
    console.log(`   Quantitative Aptitude       : 1000`);
    console.log(`   Vocational Aptitude         : 1000`);
    console.log(`   Verbal Aptitude             : 1000`);
    console.log(`   ─────────────────────────────────`);
    console.log(`   TOTAL                       : ${all.length}\n`);

    await col.createIndex({ subject: 1 });
    console.log("✅ Index on subject field created\n");
  } finally {
    await client.close();
  }
}

main().catch(console.error);
