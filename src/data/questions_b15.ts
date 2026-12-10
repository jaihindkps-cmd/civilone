/** Original UPSC-Prelims-style MCQs batch 15: History & Art-Culture (team cycle C6). */
import { SubjectId } from './subjects';

type Raw = [string, 1 | 2 | 3, string, string[], number, string];
const S2 = ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'];
const S3 = ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'];

const AC = 'Art & culture (architecture, dance, music, painting)';
const AN = 'Ancient India (Harappa, Vedic, Mauryan, Gupta)';
const MD = 'Medieval India (Sultanate, Mughal, Bhakti-Sufi)';
const MO = 'Modern India (1757–1857)';
const NM = 'National movement (1885–1947)';
const PI = 'Post-independence consolidation';
const WH = 'World history (revolutions, world wars, decolonisation)';

export const MORE15: Partial<Record<SubjectId, Raw[]>> = {
  history: [
    // ---- Art & culture (12) ----
    [AC, 1, 'Mohiniyattam, a classical dance form performed traditionally by women, belongs to:', ['Tamil Nadu', 'Kerala', 'Odisha', 'Manipur'], 1, 'Mohiniyattam Kerala ka lasya-pradhan (graceful) dance hai; Kathakali bhi Kerala ka hai.'],
    [AC, 2, 'Consider the following pairs (Dance : State):\n1. Odissi : Odisha\n2. Manipuri : Assam\nWhich of the pairs given above is/are correctly matched?', S2, 0, 'Odissi Odisha ka hai, par Manipuri Manipur ka hai; Assam ka classical dance Sattriya hai.'],
    [AC, 2, 'Consider the following statements about Carnatic music:\n1. Tyagaraja, Muthuswami Dikshitar and Syama Sastri are together known as the Trinity of Carnatic music.\n2. Purandara Dasa is often called the “Pitamaha” (grandfather) of Carnatic music.\nWhich of the statements given above is/are correct?', S2, 2, 'Dono sahi: Trinity 18th–19th century ke composers the; Purandara Dasa ne basic lessons (sarali varisai) systematise kiye, isliye Pitamaha.'],
    [AC, 1, 'Madhubani (Mithila) painting is traditionally associated with:', ['Gujarat', 'Rajasthan', 'Bihar', 'Odisha'], 2, 'Madhubani Bihar ke Mithila region ki painting hai, jo pehle ghar ki deewaron par banti thi.'],
    [AC, 2, 'Pithora paintings, made on house walls by the Rathwa community, are mainly found in:', ['Kerala', 'Gujarat', 'Assam', 'Bihar'], 1, 'Pithora ritual wall painting Gujarat (Chhota Udaipur area) ke Rathwa/Bhil tribes ki hai.'],
    [AC, 2, 'Consider the following statements:\n1. The Ajanta caves are Buddhist caves.\n2. The Ellora caves include Buddhist, Hindu (Brahmanical) and Jain caves.\nWhich of the statements given above is/are correct?', S2, 2, 'Ajanta purely Buddhist hai; Ellora teeno dharmon ki caves ke liye famous hai (religious harmony ka example).'],
    [AC, 2, 'The Sun Temple at Konark was built by a ruler of which dynasty?', ['Chandela', 'Paramara', 'Solanki', 'Eastern Ganga'], 3, 'Konark Sun Temple 13th century mein Eastern Ganga raja Narasimhadeva I ne banwaya; rath ke aakar ka mandir.'],
    [AC, 2, 'Consider the following pairs (Monument site : State):\n1. Hampi : Karnataka\n2. Khajuraho : Madhya Pradesh\n3. Sanchi : Uttar Pradesh\nWhich of the pairs given above are correctly matched?', S3, 0, 'Hampi Karnataka aur Khajuraho MP mein hai; Sanchi Stupa bhi Madhya Pradesh (Raisen) mein hai, UP mein nahi.'],
    [AC, 1, 'The Dilwara temples at Mount Abu are famous marble temples dedicated to:', ['Shiva', 'Jain Tirthankaras', 'Buddha', 'Surya'], 1, 'Dilwara (Rajasthan) ke marble temples Jain Tirthankaras ko dedicated hain, bareek nakkashi ke liye famous.'],
    [AC, 3, 'The Vesara style of temple architecture is best described as:', ['A purely rock-cut cave style', 'A hybrid style combining features of Nagara and Dravida', 'A style found only in Kashmir', 'A style marked by tall gopurams only'], 1, 'Vesara = Nagara + Dravida ka mishran; Deccan mein Later Chalukya aur Hoysala temples isme aate hain.'],
    [AC, 1, 'The Brihadeshwara temple at Thanjavur was built by:', ['Rajendra I', 'Narasimhavarman I', 'Rajaraja I', 'Krishna I'], 2, 'Rajaraja I Chola ne ~1010 CE mein Brihadeshwara banwaya; Dravida style ka uchch udaharan.'],
    [AC, 3, 'Consider the following statements about Indo-Islamic architecture:\n1. The true arch and the dome came into wide use in India with the Turkish rulers.\n2. Pietra dura (inlay of semi-precious stones in marble) is used in the Taj Mahal.\nWhich of the statements given above is/are correct?', S2, 2, 'Dono sahi: Sultanate se pehle Indian buildings mein mostly trabeate (beam) style tha; Taj Mahal mein pietra dura inlay hai.'],

    // ---- Ancient India (10) ----
    [AN, 2, 'Arrange the following rulers in chronological order:\n1. Chandragupta Maurya\n2. Kanishka\n3. Samudragupta\nSelect the correct answer:', ['1-2-3', '2-1-3', '1-3-2', '3-1-2'], 0, 'Chandragupta Maurya (~4th c. BCE) → Kanishka Kushan (~1st–2nd c. CE) → Samudragupta Gupta (~4th c. CE).'],
    [AN, 2, 'Consider the following pairs (Harappan site : State):\n1. Dholavira : Gujarat\n2. Rakhigarhi : Haryana\n3. Kalibangan : Punjab\nWhich of the pairs given above are correctly matched?', S3, 0, 'Dholavira Gujarat (Kutch) aur Rakhigarhi Haryana mein; Kalibangan Rajasthan mein hai, Punjab mein nahi.'],
    [AN, 1, 'The Gayatri Mantra is found in the:', ['Samaveda', 'Rigveda', 'Yajurveda', 'Atharvaveda'], 1, 'Gayatri Mantra Rigveda ke third mandala mein hai, Savitr (Surya) ko samarpit.'],
    [AN, 3, 'Consider the following statements about Jainism:\n1. Rishabhanatha is regarded as the first Tirthankara.\n2. The first Jain council was held at Vallabhi.\nWhich of the statements given above is/are correct?', S2, 0, 'Rishabhanatha pehle Tirthankara hain; pehli Jain council Pataliputra mein hui thi, Vallabhi wali doosri (5th c. CE) thi.'],
    [AN, 1, 'Megasthenes, author of “Indica”, came to India as the ambassador of Seleucus to the court of:', ['Ashoka', 'Bindusara', 'Chandragupta Maurya', 'Kanishka'], 2, 'Seleucus Nicator ne Megasthenes ko Chandragupta Maurya ke darbar (Pataliputra) bheja tha.'],
    [AN, 2, 'Tolkappiyam, one of the earliest Tamil texts, is a work on:', ['Medicine', 'Statecraft', 'Astronomy', 'Grammar and poetics'], 3, 'Tolkappiyam Tamil grammar aur poetics ka granth hai, Sangam literature ki neev.'],
    [AN, 2, 'Consider the following statements:\n1. Aryabhata held that the earth rotates on its own axis.\n2. The Aryabhatiya was composed during the Gupta period.\nWhich of the statements given above is/are correct?', S2, 2, 'Dono sahi: Aryabhatiya 499 CE (Gupta age) mein likhi gayi aur isme prithvi ke ghoomne ki baat hai.'],
    [AN, 2, 'The Prayaga Prashasti (Allahabad Pillar inscription) praising Samudragupta was composed by:', ['Harisena', 'Ravikirti', 'Banabhatta', 'Kalidasa'], 0, 'Harisena Samudragupta ka court poet tha; Ravikirti ne Aihole inscription likha.'],
    [AN, 2, 'The Aihole inscription records the victory of Pulakeshin II over:', ['Samudragupta', 'Harshavardhana', 'Narasimhavarman I', 'Kanishka'], 1, 'Ravikirti ke Aihole inscription mein Chalukya Pulakeshin II dwara Harsha ko Narmada par rokne ka zikr hai.'],
    [AN, 2, 'Consider the following statements:\n1. The First Buddhist Council was held at Rajagriha.\n2. The Third Buddhist Council was held at Pataliputra during the reign of Ashoka.\nWhich of the statements given above is/are correct?', S2, 2, 'Dono sahi: First council Ajatashatru ke samay Rajagriha mein; Third Ashoka ke samay Pataliputra mein (Moggaliputta Tissa).'],

    // ---- Medieval India (8) ----
    [MD, 3, 'Arrange the following battles in chronological order:\n1. Second Battle of Panipat\n2. Battle of Haldighati\n3. Battle of Talikota\nSelect the correct answer:', ['1-2-3', '3-1-2', '1-3-2', '2-3-1'], 2, 'Panipat II 1556 → Talikota 1565 → Haldighati 1576.'],
    [MD, 2, 'The Moroccan traveller Ibn Battuta came to India during the reign of:', ['Alauddin Khalji', 'Muhammad bin Tughlaq', 'Firoz Shah Tughlaq', 'Iltutmish'], 1, 'Ibn Battuta Muhammad bin Tughlaq ke samay aaya, Delhi ka qazi bana; uska safarnama “Rihla” hai.'],
    [MD, 2, 'The iqta system was organised as an institution of the Delhi Sultanate mainly by:', ['Balban', 'Iltutmish', 'Alauddin Khalji', 'Qutbuddin Aibak'], 1, 'Iltutmish ne iqta (revenue assignment ke badle service) ko systematic roop diya.'],
    [MD, 2, 'Consider the following statements:\n1. According to tradition, Kabir was a disciple of Ramananda.\n2. Guru Nanak founded the Khalsa.\nWhich of the statements given above is/are correct?', S2, 0, 'Kabir ko parampara Ramananda ka shishya maanti hai; Khalsa 1699 mein Guru Gobind Singh ne banaya, Nanak ne nahi.'],
    [MD, 2, 'The Telugu work “Amuktamalyada” was composed by:', ['Harihara I', 'Krishnadevaraya', 'Bukka I', 'Rama Raya'], 1, 'Vijayanagara ke Krishnadevaraya ne Amuktamalyada Telugu mein likhi; isme rajniti ke vichaar bhi hain.'],
    [MD, 1, 'The silver coin called “rupiya” was introduced by:', ['Akbar', 'Sher Shah Suri', 'Babur', 'Balban'], 1, 'Sher Shah Suri ne standard silver rupiya chalaya, jise baad mein Mughals ne apnaya.'],
    [MD, 2, 'The Dahsala (Zabti) system of land revenue under Akbar is associated mainly with:', ['Raja Man Singh', 'Raja Todar Mal', 'Abul Fazl', 'Bairam Khan'], 1, 'Todar Mal ne 10 saal ki average upaj/keemat par revenue tay karne wala Dahsala system banaya.'],
    [MD, 2, 'Consider the following pairs (Sufi saint : Silsila):\n1. Nizamuddin Auliya : Chishti\n2. Bahauddin Zakariya : Suhrawardi\nWhich of the pairs given above is/are correctly matched?', S2, 2, 'Dono sahi: Nizamuddin Auliya Delhi ke Chishti sant; Bahauddin Zakariya ne Multan mein Suhrawardi silsila failaya.'],

    // ---- Modern India 1757–1857 (4) ----
    [MO, 2, 'Consider the following statements:\n1. The Regulating Act of 1773 provided for a Supreme Court at Calcutta.\n2. Pitt’s India Act of 1784 created the Board of Control.\nWhich of the statements given above is/are correct?', S2, 2, 'Dono sahi: Regulating Act se Supreme Court (1774) bana; Pitt’s Act ne Board of Control se dual control shuru kiya.'],
    [MO, 1, 'Sati was declared illegal in 1829 under Governor-General:', ['Lord Cornwallis', 'Lord Dalhousie', 'Lord William Bentinck', 'Lord Wellesley'], 2, 'Bentinck ne 1829 ke Regulation se Sati band ki; Raja Ram Mohan Roy ne iske liye campaign kiya tha.'],
    [MO, 2, 'During the Revolt of 1857, Kunwar Singh led the rebels in the region of:', ['Jhansi', 'Jagdishpur (Bihar)', 'Bareilly', 'Kanpur'], 1, 'Kunwar Singh Jagdishpur (Arrah, Bihar) ke zamindar the aur 80 saal ki umr mein lade.'],
    [MO, 3, 'Consider the following statements:\n1. The Charter Act of 1813 ended the East India Company’s trade monopoly in India, except in tea and trade with China.\n2. The Charter Act of 1833 made the Governor-General of Bengal the Governor-General of India.\nWhich of the statements given above is/are correct?', S2, 2, 'Dono sahi: 1813 mein monopoly (tea, China chhodkar) khatam; 1833 mein Bentinck pehle Governor-General of India bane.'],

    // ---- National movement 1885–1947 (8) ----
    [NM, 3, 'Consider the following pairs (Organisation : Person associated):\n1. Ghadar Party : Lala Har Dayal\n2. Swaraj Party : C. R. Das\n3. Indian Independence League (East Asia) : Lala Lajpat Rai\nWhich of the pairs given above are correctly matched?', S3, 0, 'Ghadar se Har Dayal aur Swaraj Party se C.R. Das–Motilal Nehru jude the; East Asia ki Indian Independence League Rash Behari Bose se judi thi.'],
    [NM, 2, 'Arrange the following in chronological order:\n1. Gandhi–Irwin Pact\n2. Communal Award\n3. Nehru Report\nSelect the correct answer:', ['3-1-2', '1-3-2', '3-2-1', '2-1-3'], 0, 'Nehru Report 1928 → Gandhi–Irwin Pact 1931 → Communal Award 1932.'],
    [NM, 1, 'The song “Vande Mataram” was taken from the novel:', ['Gitanjali', 'Anandamath', 'Durgeshnandini', 'Neel Darpan'], 1, 'Bankim Chandra Chattopadhyay ke novel Anandamath se; Swadeshi movement mein yeh naara bana.'],
    [NM, 2, 'Consider the following statements about the Indian National Army (INA):\n1. Subhas Chandra Bose took over the leadership of the INA in Singapore in 1943.\n2. The INA trials after the war were held at the Red Fort.\nWhich of the statements given above is/are correct?', S2, 2, 'Dono sahi: Mohan Singh ke baad 1943 mein Bose ne command li; 1945 ke Red Fort trials se desh bhar mein josh aaya.'],
    [NM, 2, 'Who among the following was NOT a member of the Cabinet Mission (1946)?', ['Lord Pethick-Lawrence', 'Sir Stafford Cripps', 'A. V. Alexander', 'Lord Mountbatten'], 3, 'Cabinet Mission mein Pethick-Lawrence, Cripps aur Alexander the; Mountbatten 1947 mein Viceroy bankar aaye.'],
    [NM, 2, 'Consider the following statements about the Khilafat Movement:\n1. It was launched in support of the Ottoman Caliph after the First World War.\n2. Gandhiji opposed linking it with the Non-Cooperation Movement.\nWhich of the statements given above is/are correct?', S2, 0, 'Khilafat Turkey ke Khalifa ke samarthan mein tha; Gandhi ne ise Non-Cooperation ke saath joda tha, virodh nahi kiya.'],
    [NM, 1, 'The Servants of India Society (1905) was founded by:', ['Bal Gangadhar Tilak', 'Dadabhai Naoroji', 'Gopal Krishna Gokhale', 'M. G. Ranade'], 2, 'Gokhale ne 1905 mein Pune mein Servants of India Society banayi, desh-seva ke liye volunteers train karne.'],
    [NM, 3, 'Consider the following statements about the Karachi Session of the Congress (1931):\n1. It adopted a resolution on Fundamental Rights and Economic Policy.\n2. It was presided over by Jawaharlal Nehru.\nWhich of the statements given above is/are correct?', S2, 0, 'Karachi session ne Fundamental Rights resolution paas kiya, par adhyaksh Sardar Patel the, Nehru nahi.'],

    // ---- Post-independence & World (3) ----
    [PI, 1, 'Independent India’s first general elections to the Lok Sabha were held in:', ['1947–48', '1949–50', '1951–52', '1956–57'], 2, 'Pehle aam chunav Oct 1951 se Feb 1952 tak chale; Sukumar Sen pehle Chief Election Commissioner the.'],
    [WH, 1, 'The First World War formally ended with Germany through the:', ['Treaty of Versailles', 'Treaty of Paris', 'Treaty of Brest-Litovsk', 'Treaty of Westphalia'], 0, 'Treaty of Versailles (1919) Germany ke saath hui; Brest-Litovsk Russia–Germany ki alag sandhi thi.'],
    [WH, 2, 'Consider the following statements:\n1. The Bandung Conference of Asian and African countries (1955) was held in Indonesia.\n2. The first summit of the Non-Aligned Movement was held at Belgrade in 1961.\nWhich of the statements given above is/are correct?', S2, 2, 'Dono sahi: Bandung (Indonesia) 1955 ne NAM ki zameen taiyar ki; pehla NAM summit Belgrade (Yugoslavia) 1961.'],
  ],
};
