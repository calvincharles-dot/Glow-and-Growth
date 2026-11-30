
import './style.css';
import { supabase } from './supabase.js';

const sections = {
  bible: { sw: 'Biblia', en: 'Bible', icon: '📖', swDesc: 'Soma Biblia kwa Kiswahili na English.', enDesc: 'Read the Bible in Swahili and English.' },
  library: { sw: 'Maktaba', en: 'Library', icon: '📚', swDesc: 'Vitabu vya imani, historia na maarifa.', enDesc: 'Books on faith, history and knowledge.' },
  learning: { sw: 'Kujifunza', en: 'Learning', icon: '🎓', swDesc: 'Jifunze mada na ujuzi mpya kila siku.', enDesc: 'Explore topics and build new skills.' },
  advice: { sw: 'Ushauri na Mwongozo', en: 'Advice & Guidance', icon: '💡', swDesc: 'Pata mwongozo na shiriki maarifa yako.', enDesc: 'Get guidance and share what you know.' },
  community: { sw: 'Jamii', en: 'Community', icon: '🤝', swDesc: 'Uliza maswali na jibu wengine.', enDesc: 'Ask questions and help one another.' },
  space: { sw: 'Sehemu Yangu', en: 'My Space', icon: '🔖', swDesc: 'Hifadhi vitu na fuatilia maendeleo yako.', enDesc: 'Save items and follow your progress.' }
};

let language = localStorage.getItem('gtw-language') || 'sw';
let active = 'home';

if (new URLSearchParams(window.location.search).get('admin') === '1') {
  active = 'admin';
}

let currentUser = null;
let isPasswordRecovery = false;
let adminUser = null;
let adminLoginMessage = '';
let adminTab = 'books';
let adminRows = [];
let adminLoading = false;
let adminStatus = '';
let adminEditingId = null;

let bibleLanguage = 'swhonen';
let currentBook = 0;
let currentChapter = 1;

let libraryCategory = 'all';
let librarySearch = '';
let libraryOpenBook = null;
let libraryOpenChapter = 0;
let libraryBooksLoaded = false;
let libraryBooksLoading = false;

let learningCategory = 'all';
let learningOpenArticle = null;
let learningSearch = '';
   
const learningArticles = [
  {
    id: 1,
    category: 'technology',
    title: 'Utangulizi wa Teknolojia',
    enTitle: 'Introduction to Technology',
    sw: `
<h2>Teknolojia ni nini?</h2>
Teknolojia ni matumizi ya maarifa, ujuzi, mbinu na vifaa ili kurahisisha kazi, kutatua matatizo na kuboresha maisha ya binadamu. Teknolojia haimaanishi kompyuta na simu pekee. Inajumuisha pia mashine, vifaa vya mawasiliano, mifumo ya usafiri, vifaa vya tiba, kilimo cha kisasa na mbinu mbalimbali zinazotusaidia kufanya mambo kwa ufanisi zaidi.

Tangu zamani, binadamu amekuwa akitengeneza zana za kurahisisha maisha. Ugunduzi wa gurudumu, matumizi ya umeme, simu na baadaye kompyuta ni mifano ya maendeleo ya kiteknolojia yaliyobadilisha namna tunavyoishi.

<h2>Umuhimu wa teknolojia katika maisha</h2>
Teknolojia imebadilisha namna watu wanavyowasiliana. Zamani ilikuwa vigumu kuwasiliana na mtu aliye mbali. Leo tunaweza kutumia simu, barua pepe na programu za mawasiliano kuzungumza na watu walioko sehemu mbalimbali za dunia ndani ya muda mfupi.

Katika elimu, teknolojia imerahisisha upatikanaji wa maarifa. Mwanafunzi anaweza kusoma kupitia video, vitabu vya kidijitali na kozi za mtandaoni. Mtu ambaye hana nafasi ya kuhudhuria darasani kila siku anaweza kujifunza ujuzi mpya kwa kutumia simu au kompyuta.

Katika biashara, teknolojia inasaidia kutangaza bidhaa, kupokea malipo, kutunza kumbukumbu na kuwafikia wateja wengi zaidi. Mfanyabiashara anaweza kutumia mitandao ya kijamii kuonyesha bidhaa zake na kupokea oda bila kuwa na duka kubwa.

<h2>Teknolojia katika kazi na uzalishaji</h2>
Sehemu nyingi za kazi zinatumia teknolojia kuongeza ufanisi. Hospitali hutumia vifaa vya kisasa kuchunguza magonjwa, wakulima hutumia mifumo ya umwagiliaji na wafanyakazi wa ofisini hutumia kompyuta kuandaa nyaraka na kuhifadhi taarifa.

Hata kazi za kawaida zinaweza kurahisishwa kwa kutumia teknolojia. Kwa mfano, fundi anaweza kutumia simu kupiga picha ya kazi aliyofanya, kutuma taarifa kwa mteja na kutunza kumbukumbu za huduma alizotoa.

<h2>Changamoto za matumizi ya teknolojia</h2>
Pamoja na faida zake, teknolojia ina changamoto. Matumizi yasiyodhibitiwa ya simu yanaweza kupoteza muda na kuathiri majukumu ya kila siku. Taarifa za uongo zinaweza kusambaa kwa haraka, na watu wanaweza kupoteza fedha kupitia ujumbe au tovuti za kitapeli.

Pia, taarifa binafsi zinahitaji kulindwa. Ni muhimu kutumia nywila imara, kutoshiriki misimbo ya siri na kuepuka kufungua viungo vinavyotiliwa shaka.

<h2>Jinsi ya kutumia teknolojia kwa manufaa</h2>
Anza kwa kuchagua matumizi yenye faida katika maisha yako. Unaweza kutumia simu kujifunza lugha, kupata maarifa ya biashara, kufanya mawasiliano ya kikazi au kutafuta taarifa zinazohusiana na taaluma yako.

Panga muda wa kutumia vifaa vya kidijitali ili visiingilie kazi, familia, mapumziko na shughuli nyingine muhimu. Kabla ya kusambaza taarifa, hakikisha chanzo chake kinaaminika.

<h2>Mafunzo ya vitendo</h2>
1. Chagua ujuzi mmoja unaotaka kujifunza kwa kutumia teknolojia.
2. Tenga angalau dakika 20 kila siku kwa ajili ya kujifunza.
3. Jifunze kutambua taarifa za kweli na za uongo.
4. Linda akaunti zako kwa kutumia nywila imara.
5. Tumia teknolojia kutatua tatizo halisi katika maisha yako.

<h2>Hitimisho</h2>
Teknolojia ni nyenzo muhimu ya maendeleo. Thamani yake haipo kwenye kuwa na simu au kompyuta ya kisasa pekee, bali katika namna tunavyovitumia. Mtu anayejifunza kutumia teknolojia kwa busara anaweza kuongeza maarifa, kuboresha kazi na kutengeneza fursa mpya za maisha.
`,
    en: `
<h2>What is Technology?</h2>
Technology is the application of knowledge, skills, methods and tools to make tasks easier, solve problems and improve human life. Technology does not only mean computers and smartphones. It also includes machines, communication equipment, transport systems, medical devices, modern farming tools and many other methods that help people work more effectively.

Throughout history, human beings have created tools to make life easier. The invention of the wheel, the use of electricity, the telephone and later computers are examples of technological developments that transformed the way people live.

<h2>The Importance of Technology in Everyday Life</h2>
Technology has transformed communication. In the past, contacting someone who lived far away could take a long time. Today, people can use mobile phones, email and communication applications to connect with others in different parts of the world within seconds.

In education, technology has made knowledge more accessible. Students can learn through videos, digital books and online courses. Someone who cannot attend a classroom every day can still develop new skills using a smartphone or computer.

In business, technology helps people advertise products, receive payments, maintain records and reach more customers. A small business owner can use social media to display products and receive orders without operating a large physical shop.

<h2>Technology in Work and Production</h2>
Many workplaces use technology to improve efficiency. Hospitals use modern equipment to diagnose illnesses, farmers use irrigation systems, and office workers use computers to prepare documents and store information.

Even ordinary jobs can become easier through technology. For example, a technician can photograph completed work, send updates to a customer and maintain records of services provided.

<h2>Challenges of Technology</h2>
Despite its benefits, technology also presents challenges. Uncontrolled smartphone use can waste time and interfere with daily responsibilities. False information can spread quickly, and people may lose money through fraudulent messages and websites.

Personal information also needs protection. It is important to use strong passwords, avoid sharing confidential security codes and stay away from suspicious links.

<h2>How to Use Technology Productively</h2>
Start by choosing activities that provide value in your life. You can use your phone to learn a language, gain business knowledge, communicate professionally or find information related to your career.

Manage your screen time so that digital devices do not interfere with work, family, rest and other important responsibilities. Before sharing information, check whether its source is trustworthy.

<h2>Practical Lessons</h2>
1. Choose one skill you want to learn using technology.
2. Set aside at least 20 minutes each day for learning.
3. Learn how to identify reliable and unreliable information.
4. Protect your accounts with strong passwords.
5. Use technology to solve a real problem in your daily life.

<h2>Conclusion</h2>
Technology is an important tool for development. Its value is not simply in owning a modern phone or computer, but in how we use these tools. People who learn to use technology wisely can increase their knowledge, improve their work and create new opportunities.
`
  },
  {
    id: 2,
    category: 'business',
    title: 'Jinsi ya Kuanza Biashara',
    enTitle: 'How to Start a Business',
    sw: `
<h2>Utangulizi</h2>
Biashara ni shughuli ya kutoa bidhaa au huduma kwa watu kwa lengo la kutatua mahitaji yao na kupata mapato. Kuanza biashara hakumaanishi lazima uwe na mtaji mkubwa au uwe na duka la kisasa. Biashara nyingi huanza kwa hatua ndogo, kwa kutumia ujuzi, muda na rasilimali ambazo mtu tayari anazo.

Jambo la muhimu zaidi ni kuelewa unataka kuwahudumia watu gani, wanahitaji nini na unaweza kuwasaidia kwa namna gani.

<h2>Hatua ya kwanza: Tambua fursa ya biashara</h2>
Fursa nzuri ya biashara mara nyingi inaanzia kwenye tatizo au hitaji lililopo katika jamii. Angalia mazingira yako na jiulize watu wanahitaji huduma gani ambayo haipatikani kwa urahisi.

Kwa mfano, eneo lenye wafanyakazi wengi linaweza kuhitaji huduma ya chakula, usafiri au bidhaa zinazotumika kila siku. Eneo lenye wanafunzi linaweza kuhitaji huduma za uchapishaji, vifaa vya shule au mafunzo ya ziada.

Usichague biashara kwa sababu tu mtu mwingine anapata faida. Chunguza kama kuna wateja wa kutosha katika eneo lako na kama unaweza kutoa huduma bora.

<h2>Hatua ya pili: Fanya utafiti wa soko</h2>
Utafiti wa soko unakusaidia kuelewa wateja wako kabla hujatumia fedha nyingi. Zungumza na watu wanaoweza kuwa wateja, uliza wanachohitaji na chunguza bei zinazotumika sokoni.

Pia angalia washindani wako. Jifunze wanachofanya vizuri, changamoto zao na namna unavyoweza kutoa huduma tofauti. Ushindani si lazima uwe jambo baya. Unaweza kuwa nafasi ya kujifunza na kuboresha huduma yako.

<h2>Hatua ya tatu: Panga mtaji na matumizi</h2>
Andika vitu vinavyohitajika kuanzisha biashara. Hivi vinaweza kuwa bidhaa za mwanzo, vifaa, usafiri, kodi, vifungashio na gharama nyingine za uendeshaji.

Usitumie mtaji wote kununua bidhaa bila kuacha fedha za matumizi ya dharura. Anza kwa kiwango unachoweza kumudu na ongeza biashara kadiri unavyopata uzoefu na wateja.

Ni muhimu kutenganisha fedha za biashara na fedha za matumizi binafsi. Kuchanganya fedha hizi kunaweza kufanya iwe vigumu kujua kama biashara inapata faida au hasara.

<h2>Hatua ya nne: Weka bei sahihi</h2>
Bei ya bidhaa au huduma inapaswa kuzingatia gharama zote na faida unayotarajia. Kwa mfano, kama bidhaa imenunuliwa kwa shilingi 8,000 na gharama za usafiri na vifungashio ni shilingi 1,000, gharama yako ya jumla ni shilingi 9,000.

Ukiuza kwa shilingi 11,000, tofauti ya shilingi 2,000 ndiyo faida ya awali kabla ya gharama nyingine ambazo hazijahesabiwa. Mfano huu unaonyesha umuhimu wa kuandika gharama zote.

<h2>Hatua ya tano: Tafuta na tunza wateja</h2>
Wateja ni msingi wa biashara. Toa huduma kwa wakati, zungumza kwa heshima, eleza bidhaa zako kwa uaminifu na sikiliza maoni ya wateja.

Unaweza kutangaza biashara kupitia mabango, WhatsApp, mitandao ya kijamii au mapendekezo kutoka kwa wateja waliowahi kuhudumiwa. Usiahidi kitu ambacho huwezi kutimiza.

Mteja aliyeridhika anaweza kurudi tena na kuwaelekeza wengine kwako. Hii inaweza kusaidia biashara kukua bila gharama kubwa za matangazo.

<h2>Hatua ya sita: Rekodi mapato na matumizi</h2>
Andika kila fedha inayoingia na kutoka. Rekodi bidhaa zilizonunuliwa, bidhaa zilizouzwa, madeni, gharama na faida.

Kumbukumbu nzuri zinakusaidia kufanya maamuzi. Unaweza kuona bidhaa zinazouza zaidi, siku zenye wateja wengi na maeneo ambayo yanahitaji kuboreshwa.

<h2>Changamoto za biashara na namna ya kukabiliana nazo</h2>
Biashara inaweza kukutana na changamoto kama kukosa wateja, kupanda kwa bei za bidhaa, ushindani na madeni. Usikate tamaa haraka. Chunguza chanzo cha tatizo na tafuta suluhisho linalolingana na uwezo wako.

Epuka kukopa bila mpango wa marejesho. Pia usitumie faida yote kwa matumizi binafsi; sehemu yake inaweza kurudishwa kwenye biashara ili kuongeza bidhaa na kuboresha huduma.

<h2>Mafunzo ya vitendo</h2>
1. Andika mawazo matatu ya biashara unayoweza kuanza.
2. Chagua wazo moja na zungumza na angalau wateja watano.
3. Andaa orodha ya gharama zote za kuanzia.
4. Tengeneza mpango rahisi wa mapato na matumizi.
5. Anza kwa kiwango kidogo na pima matokeo.
6. Rekodi kila mauzo na kila matumizi.

<h2>Hitimisho</h2>
Biashara yenye mafanikio hujengwa kwa uvumilivu, mipango, uaminifu na kujifunza kila siku. Si lazima uanze ukiwa na kila kitu. Anza kwa kuelewa soko, toa huduma yenye thamani na tumia vizuri rasilimali ulizonazo. Ukuaji wa biashara huanza pale unapochukua hatua na kuboresha unachofanya.
`,
    en: `
<h2>Introduction</h2>
A business is an activity that provides products or services to people in order to meet their needs and generate income. Starting a business does not necessarily require a large amount of capital or a modern shop. Many successful businesses begin on a small scale using skills, time and resources that a person already has.

The most important starting point is understanding whom you want to serve, what they need and how you can help them.

<h2>Step One: Identify a Business Opportunity</h2>
A good business opportunity often begins with a problem or an unmet need in the community. Observe your surroundings and ask yourself what products or services people need but cannot easily access.

For example, an area with many workers may need food services, transport or everyday products. An area with many students may need printing services, school supplies or additional learning support.

Do not choose a business simply because someone else is making money from it. Find out whether there are enough potential customers and whether you can provide a good service.

<h2>Step Two: Conduct Market Research</h2>
Market research helps you understand your customers before spending significant amounts of money. Speak to potential customers, ask what they need and compare the prices available in the market.

Also study your competitors. Learn what they do well, identify their challenges and consider how you can offer something different. Competition does not always have to be negative. It can provide an opportunity to learn and improve your service.

<h2>Step Three: Plan Your Capital and Expenses</h2>
Write down everything required to start the business. This may include initial stock, equipment, transport, rent, packaging and other operating expenses.

Avoid spending all your capital on stock without keeping money for unexpected costs. Begin at a level you can afford and expand as you gain experience and customers.

It is important to separate business money from personal spending. Mixing these funds can make it difficult to determine whether the business is making a profit or a loss.

<h2>Step Four: Set the Right Price</h2>
The price of a product or service should account for all costs and the profit you expect to earn. For example, if an item costs TZS 8,000 and transport and packaging cost another TZS 1,000, your total cost is TZS 9,000.

If you sell it for TZS 11,000, the difference of TZS 2,000 is your initial profit before any other uncounted expenses. This example demonstrates why every cost should be recorded.

<h2>Step Five: Find and Retain Customers</h2>
Customers are the foundation of a business. Provide services on time, communicate respectfully, describe your products honestly and listen to customer feedback.

You can promote your business through posters, WhatsApp, social media or recommendations from satisfied customers. Avoid promising something you cannot deliver.

A satisfied customer may return and recommend your business to others. This can help your business grow without requiring a large advertising budget.

<h2>Step Six: Record Income and Expenses</h2>
Write down every amount of money received and spent. Record purchases, sales, debts, operating costs and profits.

Good records help you make better decisions. You can identify which products sell best, which days attract more customers and which areas need improvement.

<h2>Business Challenges and How to Handle Them</h2>
Businesses may face challenges such as low customer numbers, increasing supply costs, competition and unpaid debts. Do not give up immediately. Investigate the cause of each problem and look for a solution that matches your resources.

Avoid borrowing money without a repayment plan. Also, do not spend all your profits personally. Reinvesting part of your profits can help increase stock and improve the quality of your service.

<h2>Practical Lessons</h2>
1. Write down three business ideas you could start.
2. Choose one idea and speak to at least five potential customers.
3. Prepare a list of all starting costs.
4. Create a simple income and expense plan.
5. Start on a small scale and measure the results.
6. Record every sale and every expense.

<h2>Conclusion</h2>
A successful business is built through patience, planning, honesty and continuous learning. You do not need to begin with everything already in place. Understand the market, provide valuable service and use your available resources wisely. Business growth begins when you take action and improve what you do.
`
  },
  {
    id: 3,
    category: 'life',
    title: 'Umuhimu wa Nidhamu Binafsi',
    enTitle: 'The Importance of Self-Discipline',
    sw: `
<h2>Nidhamu binafsi ni nini?</h2>
Nidhamu binafsi ni uwezo wa kujiongoza na kufanya mambo muhimu hata pale unapokuwa huna hamasa au unapokutana na vishawishi vya kuacha. Ni tabia ya kutimiza majukumu, kuheshimu muda na kusimamia maamuzi yako.

Mtu mwenye nidhamu binafsi haimaanishi kuwa hana changamoto au huwa hafanyi makosa. Anajifunza kuwajibika, kurekebisha makosa na kuendelea kuelekea kwenye malengo yake.

<h2>Kwa nini nidhamu binafsi ni muhimu?</h2>
Nidhamu binafsi husaidia mtu kufikia malengo yake. Unaweza kuwa na ndoto ya kuanzisha biashara, kujifunza ujuzi mpya au kuboresha maisha yako. Bila mpango na juhudi za kila siku, ndoto hizo zinaweza kubaki mawazoni.

Nidhamu pia hujenga uaminifu. Mtu anayetekeleza ahadi zake na kutimiza majukumu kwa wakati hujenga imani kwa watu anaofanya nao kazi na kuishi nao.

Katika matumizi ya fedha, nidhamu husaidia kupanga bajeti, kuweka akiba na kuepuka matumizi yasiyo ya lazima. Katika masomo, humsaidia mwanafunzi kuwa na ratiba na kujifunza hata wakati hana mtihani wa karibu.

<h2>Weka malengo yanayoeleweka</h2>
Ili kujenga nidhamu, anza kwa kuweka malengo yaliyo wazi. Badala ya kusema unataka kuwa na maisha bora, eleza jambo maalumu unalotaka kuboresha.

Kwa mfano, unaweza kuamua kujifunza kompyuta, kuweka akiba kila mwezi au kusoma kwa dakika 30 kila siku. Malengo yanapokuwa wazi, inakuwa rahisi kupanga hatua za kuyafikia.

Gawanya lengo kubwa katika hatua ndogo. Kama unataka kujifunza ujuzi mpya, unaweza kuanza kwa kujifunza somo moja kila siku badala ya kujaribu kumaliza kila kitu kwa siku moja.

<h2>Usimamizi wa muda</h2>
Muda ni rasilimali muhimu ambayo hairudi baada ya kupita. Nidhamu binafsi inahitaji kujua ni shughuli gani zinastahili kupewa kipaumbele.

Andika majukumu yako ya siku na anza na yale muhimu zaidi. Punguza muda unaopotea kwenye mambo yasiyo na faida. Simu na mitandao ya kijamii vinaweza kuwa na manufaa, lakini vinapotumiwa bila mpango vinaweza kuzuia utekelezaji wa malengo.

Hakikisha pia unapumzika. Nidhamu si kufanya kazi bila kusimama; ni kutumia muda kwa uwiano unaokuwezesha kuendelea kuwa na nguvu na afya.

<h2>Jenga tabia nzuri hatua kwa hatua</h2>
Usijaribu kubadilisha kila kitu kwa siku moja. Chagua tabia moja ndogo na irudie kila siku. Unaweza kuanza kwa kuamka kwa wakati, kupanga shughuli zako au kusoma kurasa chache za kitabu.

Tabia ndogo zinapofanywa mara kwa mara zinaweza kuleta matokeo makubwa. Ukikosa kutimiza ratiba siku moja, usitumie kosa hilo kama sababu ya kuacha kabisa. Rudi kwenye mpango wako na endelea.

<h2>Kukabiliana na vishawishi</h2>
Kila mtu hukutana na vishawishi vinavyoweza kumtoa kwenye malengo yake. Inaweza kuwa matumizi yasiyopangwa ya fedha, kuahirisha kazi au kutumia muda mwingi kwenye burudani.

Tambua mambo yanayokuzuia na tengeneza mazingira yatakayokusaidia. Kama simu inakukatiza wakati wa kusoma, iweke mbali kwa muda. Kama unatumia fedha nyingi bila mpango, andika bajeti kabla ya kufanya manunuzi.

<h2>Uwajibikaji na kujitathmini</h2>
Jifunze kutathmini maendeleo yako. Mwisho wa siku jiulize umefanya nini vizuri, nini hakikuenda kama ulivyopanga na unaweza kuboresha nini kesho.

Usijilinganishe kila wakati na maisha ya watu wengine. Kila mtu ana mazingira na kasi yake ya maendeleo. Linganisha maendeleo yako ya sasa na hatua ulizokuwa nazo zamani.

<h2>Mafunzo ya vitendo</h2>
1. Andika malengo matatu muhimu unayotaka kufikia.
2. Chagua tabia moja ndogo ya kuanza leo.
3. Tengeneza ratiba rahisi ya siku yako.
4. Punguza jambo moja linalopoteza muda wako.
5. Tathmini maendeleo yako kila mwisho wa wiki.
6. Ukikosea, rekebisha na endelea badala ya kukata tamaa.

<h2>Hitimisho</h2>
Nidhamu binafsi ni msingi wa maendeleo ya muda mrefu. Hamasa inaweza kupungua, lakini tabia nzuri na uwajibikaji vinaweza kukusaidia kuendelea. Mafanikio hayajengwi kwa maamuzi makubwa pekee, bali pia kwa hatua ndogo zinazofanywa kwa uthabiti kila siku.
`,
    en: `
<h2>What Is Self-Discipline?</h2>
Self-discipline is the ability to guide yourself and complete important tasks even when you lack motivation or face distractions. It involves fulfilling responsibilities, respecting time and managing your decisions.

Being disciplined does not mean that a person never faces difficulties or makes mistakes. It means learning to take responsibility, correct mistakes and continue working towards personal goals.

<h2>Why Is Self-Discipline Important?</h2>
Self-discipline helps people achieve their goals. You may dream of starting a business, learning a new skill or improving your life. Without planning and consistent daily effort, those dreams may remain ideas rather than becoming reality.

Discipline also builds trust. People who keep their promises and complete responsibilities on time develop stronger relationships with colleagues, friends and family members.

When managing money, discipline helps people prepare budgets, save and avoid unnecessary spending. In education, it helps students follow a study schedule and learn even when an examination is not approaching.

<h2>Set Clear Goals</h2>
To develop discipline, begin by setting clear goals. Instead of simply saying that you want a better life, identify a specific area you want to improve.

For example, you may decide to learn computer skills, save money every month or read for 30 minutes each day. Clear goals make it easier to plan the steps required to achieve them.

Break large goals into smaller tasks. If you want to learn a new skill, begin with one lesson each day instead of trying to complete everything at once.

<h2>Time Management</h2>
Time is an important resource that cannot be recovered once it has passed. Self-discipline requires understanding which activities deserve priority.

Write down your daily responsibilities and begin with the most important ones. Reduce the time spent on activities that provide little value. Phones and social media can be useful, but uncontrolled use can prevent you from achieving your goals.

Remember to rest as well. Discipline does not mean working without stopping. It means managing your time in a balanced way that allows you to remain productive and healthy.

<h2>Build Good Habits Gradually</h2>
Do not try to change everything in one day. Choose one small habit and repeat it consistently. You might begin by waking up on time, planning your activities or reading a few pages of a book.

Small habits repeated regularly can produce significant results. If you fail to follow your schedule one day, do not use that mistake as a reason to give up. Return to your plan and continue.

<h2>Managing Distractions and Temptations</h2>
Everyone faces distractions that can interfere with personal goals. These may include unplanned spending, procrastination or spending too much time on entertainment.

Identify what prevents you from making progress and create an environment that supports your goals. If your phone interrupts your study time, put it away for a while. If you spend too much money without planning, prepare a budget before shopping.

<h2>Responsibility and Self-Assessment</h2>
Learn to evaluate your progress. At the end of each day, ask yourself what went well, what did not go according to plan and what you can improve tomorrow.

Avoid constantly comparing your life with other people's lives. Everyone has different circumstances and develops at a different pace. Compare your current progress with where you started.

<h2>Practical Lessons</h2>
1. Write down three important goals you want to achieve.
2. Choose one small habit to begin today.
3. Prepare a simple daily schedule.
4. Reduce one activity that wastes your time.
5. Review your progress at the end of every week.
6. When you make a mistake, correct it and continue instead of giving up.

<h2>Conclusion</h2>
Self-discipline is a foundation for long-term growth. Motivation may decrease, but good habits and responsibility can help you keep moving forward. Success is not built only through major decisions, but also through small actions performed consistently every day.
`
  },
  {
    id: 4,
    category: 'relationships',
    title: 'Mawasiliano Bora Katika Mahusiano',
    enTitle: 'Good Communication in Relationships',
    sw: `
<h2>Utangulizi</h2>
Mawasiliano ni msingi muhimu wa mahusiano ya binadamu. Yanatumiwa na watu kueleza mawazo, hisia, mahitaji na matarajio yao. Mawasiliano bora yanaweza kuimarisha urafiki, ndoa, familia, mahusiano ya kikazi na ushirikiano katika jamii.

Watu wanaweza kupendana au kuheshimiana lakini wakakutana na migogoro kwa sababu hawajui namna ya kueleza hisia zao au kusikiliza upande wa mwingine. Ndiyo maana kujifunza kuwasiliana vizuri ni muhimu.

<h2>Kusikiliza kwa makini</h2>
Mawasiliano mazuri hayahusu kuzungumza pekee. Kusikiliza ni sehemu muhimu sana. Unapomsikiliza mtu, mpe nafasi ya kueleza mawazo yake bila kumkatiza kila mara.

Jaribu kuelewa anachomaanisha badala ya kuanza kuandaa majibu wakati bado anazungumza. Unaweza kuuliza maswali ya ufafanuzi ili kuhakikisha umeelewa ujumbe wake.

Kwa mfano, badala ya kumwambia mtu kuwa amekosea mara moja, unaweza kuuliza, "Unaweza kunieleza zaidi kilichotokea?" Swali kama hili linaweza kusaidia kupunguza mvutano na kujenga uelewano.

<h2>Kuzungumza kwa heshima</h2>
Maneno yana nguvu. Yanaweza kumtia mtu moyo au kumuumiza. Hata unapokuwa na hasira, jaribu kuepuka matusi, kejeli, vitisho na maneno ya kudhalilisha.

Eleza jambo linalokusumbua kwa utulivu. Badala ya kusema, "Wewe huwa hunijali," unaweza kusema, "Ninajisikia kutothaminiwa tunapokosa muda wa kuzungumza." Kauli ya pili inaeleza hisia zako bila kumshambulia mtu moja kwa moja.

<h2>Kueleza hisia na mahitaji</h2>
Watu wengi hutarajia wenzao wajue wanachohisi bila kuwaeleza. Hata hivyo, hakuna mtu anayeweza kusoma mawazo ya mwingine kila wakati.

Ni muhimu kueleza unachohitaji kwa uwazi. Kama unahitaji msaada, muda, ushauri au nafasi ya kuwa peke yako, sema kwa heshima. Uwazi husaidia kuzuia tafsiri zisizo sahihi.

Pia jifunze kutambua hisia zako kabla ya kuzungumza. Kama una hasira sana, unaweza kuomba muda mfupi wa kutulia kisha mrudi kwenye mazungumzo.

<h2>Kutatua migogoro kwa njia nzuri</h2>
Migogoro inaweza kutokea hata katika mahusiano mazuri. Kutokubaliana hakumaanishi kwamba watu hawapendani au hawaheshimiani. Muhimu ni namna wanavyoshughulikia tofauti zao.

Zungumzieni tatizo husika badala ya kufufua makosa yote ya zamani. Tafuteni suluhisho linalozingatia mahitaji ya pande zote. Kama kila mmoja anasisitiza kushinda, mazungumzo yanaweza kugeuka kuwa mashindano badala ya kutafuta uelewano.

Wakati mwingine kuomba msamaha ni hatua muhimu ya kujenga upya uaminifu. Msamaha wa kweli huambatana na kukubali kosa na kujitahidi kutolirudia.

<h2>Lugha ya mwili na mawasiliano yasiyo ya maneno</h2>
Mawasiliano hayatokei kupitia maneno pekee. Sauti, uso, mkao na namna mtu anavyomwangalia mwenzake vinaweza kuonyesha ujumbe fulani.

Kuzungumza kwa sauti ya utulivu, kuonyesha umakini na kutumia lugha ya mwili yenye heshima kunaweza kusaidia mazungumzo yawe mazuri. Hata hivyo, usihukumu hisia za mtu kwa kuangalia ishara moja tu. Ni bora kuuliza na kusikiliza.

<h2>Kujenga uaminifu katika mahusiano</h2>
Uaminifu hujengwa kwa ukweli, uwazi na kutimiza ahadi. Epuka kutoa ahadi ambazo huwezi kuzitekeleza. Kama kuna jambo ambalo huwezi kulifanya, eleza mapema.

Heshimu siri na mipaka ya wengine. Mahusiano mazuri yanahitaji watu kuheshimiana, kuwa na nafasi binafsi na kutokulazimishana kufanya mambo wasiyoyataka.

Mawasiliano bora hayapaswi kutumiwa kuhalalisha vitisho, udhibiti au unyanyasaji. Usalama na heshima ya kila mtu ni muhimu.

<h2>Mafunzo ya vitendo</h2>
1. Mpe mtu nafasi ya kuzungumza bila kumkatiza.
2. Tumia maneno ya heshima hata mnapotofautiana.
3. Eleza hisia zako bila kumshambulia mwingine.
4. Uliza maswali pale unapokuwa hujaelewa.
5. Kubali makosa yako na omba msamaha inapohitajika.
6. Heshimu mipaka na maamuzi ya watu wengine.

<h2>Hitimisho</h2>
Mawasiliano bora ni ujuzi unaojengwa kwa mazoezi ya kila siku. Kusikiliza, kuzungumza kwa heshima, kueleza hisia na kutafuta suluhisho kwa pamoja ni mambo yanayoweza kuimarisha mahusiano. Kila mtu ana nafasi ya kuboresha namna anavyowasiliana na watu wengine.
`,
    en: `
<h2>Introduction</h2>
Communication is an essential foundation of human relationships. People use it to express their thoughts, feelings, needs and expectations. Good communication can strengthen friendships, marriages, families, professional relationships and cooperation within communities.

People may care about and respect one another but still experience conflict because they do not know how to express their feelings or listen to another person's perspective. This is why learning effective communication is important.

<h2>Listen Carefully</h2>
Good communication is not only about speaking. Listening is equally important. When someone is speaking, give them an opportunity to express their thoughts without constantly interrupting.

Try to understand what the person means instead of preparing your response while they are still talking. You can ask clarifying questions to make sure you understand the message.

For example, instead of immediately telling someone that they are wrong, you might ask, "Can you explain more about what happened?" A question like this can reduce tension and encourage understanding.

<h2>Speak Respectfully</h2>
Words have power. They can encourage someone or cause emotional pain. Even when you are angry, try to avoid insults, sarcasm, threats and humiliating language.

Explain what is bothering you calmly. Instead of saying, "You never care about me," you could say, "I feel unappreciated when we do not make time to talk." The second statement communicates your feelings without directly attacking the other person.

<h2>Express Feelings and Needs</h2>
Many people expect others to understand their feelings without being told. However, no one can read another person's mind all the time.

It is important to explain what you need clearly. If you need help, time, advice or some personal space, communicate that respectfully. Being open can prevent misunderstandings.

Also learn to recognize your emotions before speaking. If you are extremely angry, you may ask for a little time to calm down and return to the conversation later.

<h2>Resolve Conflicts Constructively</h2>
Conflict can happen even in healthy relationships. Disagreement does not necessarily mean that people do not love or respect each other. What matters is how they handle their differences.

Discuss the specific problem instead of bringing up every mistake from the past. Look for solutions that consider the needs of both people. When everyone focuses only on winning, a conversation can become a competition rather than an attempt to understand each other.

Sometimes apologizing is an important step towards rebuilding trust. A sincere apology includes accepting responsibility and making an effort not to repeat the mistake.

<h2>Body Language and Non-Verbal Communication</h2>
Communication does not happen through words alone. Tone of voice, facial expressions, posture and eye contact can also communicate messages.

Speaking calmly, showing attention and using respectful body language can improve a conversation. However, do not judge someone's feelings based on a single gesture. It is better to ask questions and listen.

<h2>Building Trust in Relationships</h2>
Trust is built through honesty, openness and keeping promises. Avoid making promises you cannot fulfill. If something is not possible, explain the situation early.

Respect other people's privacy and boundaries. Healthy relationships require mutual respect, personal space and freedom from pressure to do things someone does not want to do.

Good communication should never be used to justify threats, controlling behavior or abuse. Everyone's safety and dignity matter.

<h2>Practical Lessons</h2>
1. Give someone the opportunity to speak without interrupting.
2. Use respectful language even when you disagree.
3. Express your feelings without attacking another person.
4. Ask questions when something is unclear.
5. Accept your mistakes and apologize when necessary.
6. Respect other people's boundaries and decisions.

<h2>Conclusion</h2>
Good communication is a skill developed through daily practice. Listening, speaking respectfully, expressing feelings and finding solutions together can strengthen relationships. Everyone has an opportunity to improve the way they communicate with others.
`
  }
];
 
let libraryBooks = [
  {
    id: 1,
    title: 'Imani na Maisha',
    category: 'christian',
    sw: `
    <h2>Sura ya 1: Maana ya Imani</h2>
    Imani ni kumtumaini Mungu na kushikilia mambo unayoamini hata wakati huoni majibu yote. Imani si maneno tu, bali inaonekana katika matendo, maamuzi na namna tunavyowatendea wengine. Mtu mwenye imani hujifunza kuwa na matumaini, uvumilivu na moyo wa kutokata tamaa.
    <br><br>
    Kwa mfano, unapokutana na changamoto katika kazi, familia au masomo, unaweza kuchagua kuendelea kufanya juhudi huku ukimwomba Mungu akupe hekima na nguvu. Imani haimaanishi kwamba matatizo hayatakuwepo, bali inakusaidia kukabiliana nayo kwa ujasiri.
    <br><br>
    **Funzo la sura:** Jenga imani yako kwa kusoma Neno la Mungu, kuomba na kuishi kwa matendo mema kila siku.

    <br><br><h2>Sura ya 2: Maisha ya Shukrani</h2>
    Shukrani ni kutambua mema tunayopokea na kuthamini hata mambo madogo katika maisha. Wakati mwingine tunajikita sana katika vitu ambavyo hatuna na kusahau kuthamini afya, familia, marafiki, nafasi za kujifunza na fursa za kufanya kazi.
    <br><br>
    Moyo wa shukrani humsaidia mtu kuwa na mtazamo mzuri wa maisha. Hata unapopitia kipindi kigumu, unaweza kutafuta jambo moja la kulishukuru. Hii haimaanishi kupuuza matatizo, bali ni kutambua kwamba bado kuna mambo yenye thamani.
    <br><br>
    **Funzo la sura:** Kila siku taja mambo matatu unayoyashukuru na waonyeshe wengine kwamba unawathamini.

    <br><br><h2>Sura ya 3: Uvumilivu Katika Changamoto</h2>
    Uvumilivu ni uwezo wa kuendelea kuwa na msimamo na kufanya jambo sahihi hata pale matokeo yanapochelewa. Mafanikio mengi hayapatikani kwa siku moja. Yanahitaji muda, juhudi, kujifunza na kurekebisha makosa.
    <br><br>
    Mwanafunzi anayejifunza somo gumu, mfanyabiashara anayejenga biashara mpya au mtu anayetafuta kazi anaweza kukutana na vikwazo. Badala ya kukata tamaa, ni muhimu kutambua kilichoshindikana, kujifunza na kujaribu tena kwa njia bora zaidi.
    <br><br>
    **Funzo la sura:** Usikubali changamoto ya leo ikufanye uache kusudi lako. Chukua hatua ndogo kila siku.

    <br><br><h2>Sura ya 4: Upendo kwa Wengine</h2>
    Upendo ni msingi muhimu wa maisha yenye amani. Unaonekana katika kusikiliza wengine, kuwaheshimu, kuwasaidia wenye uhitaji na kuzungumza kwa upole. Upendo wa kweli hauishii kwa watu tunaowapenda tu; unatutaka tuwatendee wengine kwa utu na haki.
    <br><br>
    Katika familia, upendo hujengwa kwa kujali na kushirikiana. Katika jamii, huonekana tunaposaidia jirani, tunapowaheshimu watu wenye mitazamo tofauti na tunapokataa kuwadharau wengine.
    <br><br>
    **Funzo la sura:** Tafuta tendo moja la upendo unaloweza kumfanyia mtu mwingine kila siku.

    <br><br><h2>Sura ya 5: Maombi na Tafakari</h2>
    Maombi ni njia ya kuwasiliana na Mungu kwa kumshukuru, kuomba msaada, kuungama na kueleza mahitaji yetu. Maombi yanaweza kufanyika wakati wowote na mahali popote. Si lazima yawe na maneno mengi; jambo muhimu ni moyo wa kweli.
    <br><br>
    Tafakari hutusaidia kutulia na kuangalia maisha yetu. Tunaweza kutafakari kuhusu maamuzi tuliyofanya, namna tulivyowatendea wengine na mambo tunayopaswa kuboresha. Muda wa utulivu unaweza kutusaidia kupata hekima kabla ya kuchukua hatua.
    <br><br>
    **Funzo la sura:** Tenga muda kila siku kwa maombi na tafakari kuhusu maisha yako.

    <br><br><h2>Sura ya 6: Msamaha</h2>
    Msamaha ni uamuzi wa kuachilia chuki na kutafuta njia ya kuendelea mbele baada ya kuumizwa. Kusamehe si kusema kwamba kosa lililofanyika lilikuwa sahihi, wala si lazima kurudisha uaminifu mara moja. Ni kuacha maumivu yasitawale maisha yako.
    <br><br>
    Wakati mwingine msamaha huhitaji muda, mazungumzo ya wazi na kuweka mipaka yenye afya. Pia ni muhimu kujifunza kuomba msamaha tunapowakosea wengine na kukubali kuwajibika kwa matendo yetu.
    <br><br>
    **Funzo la sura:** Jifunze kusamehe, kuomba msamaha na kujenga mahusiano yenye heshima na uwajibikaji.

    <br><br><h2>Sura ya 7: Tumaini Wakati wa Magumu</h2>
    Tumaini ni kutazama mbele kwa matarajio ya mambo bora hata wakati hali ya sasa ni ngumu. Kila mtu anaweza kupitia huzuni, kupoteza nafasi, matatizo ya kifedha au changamoto za kifamilia. Katika nyakati hizo, ni muhimu kutafuta msaada na kutambua kwamba hali inaweza kubadilika.
    <br><br>
    Tumaini huimarishwa kwa imani, maombi, ushauri mzuri na hatua za vitendo. Mtu anayepitia changamoto anaweza kuzungumza na mtu anayemwamini, kupanga upya malengo yake na kuanza tena kwa hatua ndogo.
    <br><br>
    **Funzo la sura:** Usikabiliane na magumu peke yako. Tafuta msaada na endelea kuchukua hatua zenye matumaini.

    <br><br><h2>Sura ya 8: Kuishi Maisha Yenye Kusudi</h2>
    Maisha yenye kusudi ni maisha ambayo mtu anajua mambo anayothamini na kutumia uwezo wake kufanya mema. Kusudi linaweza kuonekana katika familia, kazi, huduma kwa jamii, elimu au kusaidia watu wengine.
    <br><br>
    Ili kuishi kwa kusudi, jiulize: Nina uwezo gani? Ninawezaje kuutumia kusaidia wengine? Ni tabia zipi ninazopaswa kuboresha? Majibu ya maswali haya yanaweza kukusaidia kuweka malengo yenye maana.
    <br><br>
    **Funzo la sura:** Tumia muda, vipaji na nafasi ulizonazo kujenga maisha yenye maana na manufaa kwa wengine.
    `,
    en: `
    <h2>Chapter 1: The Meaning of Faith</h2>
    Faith is trusting God and holding on to what you believe even when you cannot see every answer. Faith is not only expressed through words; it is also reflected in our actions, decisions and treatment of other people. A person of faith learns to live with hope, patience and courage.
    <br><br>
    For example, when you face difficulties at work, in your family or in your studies, you can continue making an effort while praying for wisdom and strength. Faith does not mean that problems will never come. It helps you face them with confidence.
    <br><br>
    **Chapter lesson:** Build your faith through reading God's Word, prayer and daily acts of kindness.

    <br><br><h2>Chapter 2: A Life of Gratitude</h2>
    Gratitude means recognizing the good things we receive and appreciating even the small things in life. Sometimes we focus so much on what we do not have that we forget to value our health, family, friends, learning opportunities and chances to work.
    <br><br>
    A grateful heart helps a person develop a positive outlook. Even during a difficult season, you can identify something worth appreciating. This does not mean ignoring problems; it means recognizing that life still contains valuable things.
    <br><br>
    **Chapter lesson:** Name three things you are grateful for each day and show others that you appreciate them.

    <br><br><h2>Chapter 3: Patience During Challenges</h2>
    Patience is the ability to remain steady and do what is right even when results take time. Many achievements do not happen in one day. They require time, effort, learning and the willingness to correct mistakes.
    <br><br>
    A student learning a difficult subject, an entrepreneur building a new business or a person looking for work may face obstacles. Instead of giving up, it is important to understand what went wrong, learn from it and try again with a better approach.
    <br><br>
    **Chapter lesson:** Do not let today's challenge make you abandon your purpose. Take a small step forward every day.

    <br><br><h2>Chapter 4: Love for Others</h2>
    Love is an important foundation for a peaceful life. It is shown through listening, respect, helping people in need and speaking kindly. True love is not limited to people we already like; it encourages us to treat others with dignity and fairness.
    <br><br>
    In a family, love grows through care and cooperation. In a community, it is shown when we help neighbours, respect people with different opinions and refuse to look down on others.
    <br><br>
    **Chapter lesson:** Find one act of kindness you can do for another person every day.

    <br><br><h2>Chapter 5: Prayer and Reflection</h2>
    Prayer is a way of communicating with God through gratitude, requests for help, confession and sharing our needs. Prayer can take place at any time and in any place. It does not need many words; what matters is a sincere heart.
    <br><br>
    Reflection helps us become still and examine our lives. We can think about the decisions we have made, how we have treated others and what we need to improve. Quiet time can help us gain wisdom before taking action.
    <br><br>
    **Chapter lesson:** Set aside time each day for prayer and reflection.

    <br><br><h2>Chapter 6: Forgiveness</h2>
    Forgiveness is the decision to release resentment and find a way forward after being hurt. Forgiving does not mean that the wrong action was acceptable, and it does not require restoring trust immediately. It means refusing to let pain control your whole life.
    <br><br>
    Sometimes forgiveness takes time, honest conversations and healthy boundaries. It is also important to learn to apologize when we hurt others and accept responsibility for our actions.
    <br><br>
    **Chapter lesson:** Learn to forgive, apologize and build relationships based on respect and responsibility.

    <br><br><h2>Chapter 7: Hope During Difficult Times</h2>
    Hope means looking ahead with the expectation that things can improve even when the present situation is difficult. Everyone may experience sadness, lost opportunities, financial problems or family challenges. During such times, it is important to seek support and remember that circumstances can change.
    <br><br>
    Hope can be strengthened through faith, prayer, wise advice and practical action. Someone facing a challenge can speak with a trusted person, review their goals and begin again with small steps.
    <br><br>
    **Chapter lesson:** Do not face every difficulty alone. Seek support and continue taking hopeful steps.

    <br><br><h2>Chapter 8: Living with Purpose</h2>
    Living with purpose means understanding what matters to you and using your abilities to do good. Purpose can be found in family life, work, service to the community, education or helping other people.
    <br><br>
    To live with purpose, ask yourself: What abilities do I have? How can I use them to help others? Which habits should I improve? The answers can help you set meaningful goals.
    <br><br>
    **Chapter lesson:** Use your time, talents and opportunities to build a meaningful life that benefits others.
    `
  },
  {
    id: 2,
    title: 'Teknolojia na Akili Bandia',
    category: 'knowledge',
    sw: `
    <h2>Sura ya 1: Teknolojia ni Nini?</h2>
    Teknolojia ni matumizi ya maarifa, mbinu na zana kutatua matatizo na kurahisisha maisha. Simu, kompyuta, mashine, mifumo ya mawasiliano na vifaa vya hospitali ni mifano ya teknolojia tunayotumia kila siku.
    <br><br>
    Teknolojia hubadilika kadiri binadamu wanavyogundua njia mpya za kufanya kazi. Kwa mfano, zamani watu walituma ujumbe kwa barua zilizochukua siku nyingi kufika. Leo ujumbe unaweza kufika kwa sekunde kupitia simu na intaneti. Hata hivyo, teknolojia inahitaji kutumiwa kwa busara na kwa kuzingatia usalama.
    <br><br>
    **Funzo la sura:** Jifunze teknolojia inayoweza kutatua changamoto halisi katika maisha yako.

    <br><br><h2>Sura ya 2: Matumizi ya Intaneti</h2>
    Intaneti ni mtandao unaounganisha kompyuta, simu na vifaa vingine duniani. Inatuwezesha kupata taarifa, kuwasiliana, kujifunza, kufanya biashara na kutumia huduma mbalimbali bila kuwa katika eneo moja.
    <br><br>
    Mwanafunzi anaweza kutumia intaneti kutafuta vitabu na masomo. Mfanyabiashara anaweza kutangaza bidhaa na kupokea oda. Familia inaweza kuwasiliana na ndugu walio mbali. Pamoja na manufaa haya, si kila taarifa inayopatikana mtandaoni ni ya kweli. Ni muhimu kulinganisha taarifa kutoka vyanzo vinavyoaminika.
    <br><br>
    **Funzo la sura:** Tumia intaneti kwa kujifunza na kufanya kazi, na hakiki taarifa kabla ya kuzisambaza.

    <br><br><h2>Sura ya 3: Akili Bandia ni Nini?</h2>
    Akili bandia, inayojulikana kama AI, ni teknolojia inayowezesha mifumo ya kompyuta kufanya kazi zinazohitaji uwezo fulani wa akili ya binadamu. Kazi hizo zinaweza kuwa kuelewa lugha, kutambua picha, kuchambua taarifa na kutoa mapendekezo.
    <br><br>
    Mifano ya AI ni programu zinazoweza kujibu maswali, kusaidia kuandika, kutafsiri lugha au kutambua sauti. AI hujifunza mifumo kutokana na taarifa nyingi, lakini majibu yake si lazima yawe sahihi kila wakati. Kwa hiyo, mtumiaji anapaswa kufikiri na kuhakiki majibu muhimu.
    <br><br>
    **Funzo la sura:** Itumie AI kama chombo cha kukusaidia kufikiri na kufanya kazi, si mbadala wa uamuzi wako.

    <br><br><h2>Sura ya 4: AI Katika Elimu</h2>
    Akili bandia inaweza kusaidia wanafunzi kuelewa masomo kwa kutoa maelezo, mifano, tafsiri na maswali ya mazoezi. Mwanafunzi anaweza kuomba mada ngumu ielezwe kwa lugha rahisi au kupata mpangilio wa kujisomea.
    <br><br>
    Walimu pia wanaweza kutumia teknolojia hii kuandaa masomo na kutengeneza mazoezi. Hata hivyo, mwanafunzi hapaswi kunakili majibu bila kuelewa. Ni muhimu kusoma, kuuliza maswali na kufanya kazi mwenyewe ili kujenga ujuzi wa kweli.
    <br><br>
    **Funzo la sura:** Tumia AI kuongeza uelewa wako, lakini hakikisha unajifunza na kufanya mazoezi binafsi.

    <br><br><h2>Sura ya 5: Teknolojia Katika Biashara</h2>
    Teknolojia imerahisisha uendeshaji wa biashara kwa kusaidia kutangaza bidhaa, kuwasiliana na wateja, kurekodi mauzo na kusimamia fedha. Biashara ndogo inaweza kutumia simu kupiga picha za bidhaa na kuzitangaza kwenye mitandao ya kijamii.
    <br><br>
    Mifumo ya malipo ya kidijitali inaweza kupunguza matumizi ya fedha taslimu na kurahisisha miamala. Programu za kutunza kumbukumbu husaidia mfanyabiashara kujua bidhaa zilizouzwa, gharama na faida. Ni muhimu kuchagua zana zinazolingana na ukubwa na uwezo wa biashara.
    <br><br>
    **Funzo la sura:** Chagua teknolojia inayookoa muda, kupunguza makosa na kuboresha huduma kwa wateja.

    <br><br><h2>Sura ya 6: Usalama Mtandaoni</h2>
    Usalama mtandaoni ni hatua za kulinda taarifa, vifaa na akaunti zako dhidi ya wizi, udanganyifu na matumizi yasiyoruhusiwa. Taarifa kama nywila, namba za siri na taarifa za kifedha zinapaswa kulindwa kwa umakini.
    <br><br>
    Tumia nywila imara na tofauti kwa akaunti muhimu. Usishiriki namba za siri za malipo na mtu mwingine. Epuka kufungua viungo vinavyotumwa na watu usiowajua, hasa vinavyoahidi zawadi au kukuomba taarifa zako za siri. Hakikisha pia simu na programu zako zinasasishwa.
    <br><br>
    **Funzo la sura:** Linda taarifa zako binafsi na hakikisha unathibitisha ujumbe au ombi kabla ya kuchukua hatua.

    <br><br><h2>Sura ya 7: Changamoto za Teknolojia</h2>
    Ingawa teknolojia ina manufaa mengi, inaweza pia kuleta changamoto. Matumizi kupita kiasi ya simu yanaweza kupunguza muda wa kazi, usingizi na mawasiliano ya ana kwa ana. Taarifa za uongo zinaweza kusababisha hofu au maamuzi mabaya.
    <br><br>
    Pia kuna hatari ya wizi wa taarifa, udanganyifu wa mtandaoni na kupotea kwa baadhi ya nafasi za kazi kutokana na mifumo ya kiotomatiki. Suluhisho si kukataa teknolojia, bali kujifunza kuitumia kwa uwajibikaji na kujiandaa kwa mabadiliko ya ujuzi.
    <br><br>
    **Funzo la sura:** Weka mipaka ya matumizi ya vifaa na endelea kujifunza ujuzi mpya.

    <br><br><h2>Sura ya 8: Mustakabali wa Teknolojia</h2>
    Teknolojia itaendelea kubadilisha namna tunavyoishi na kufanya kazi. Maeneo kama afya, kilimo, elimu, usafiri na mawasiliano yanaweza kunufaika na uvumbuzi mpya. Vifaa na mifumo yenye uwezo mkubwa vinaweza kusaidia kutatua matatizo ambayo hapo awali yalikuwa magumu.
    <br><br>
    Hata hivyo, maendeleo yanahitaji kuzingatia utu, usalama, faragha na usawa wa upatikanaji wa huduma. Jamii inahitaji watu wenye uwezo wa kutumia teknolojia na pia kuuliza maswali kuhusu athari zake.
    <br><br>
    **Funzo la sura:** Jiandae kwa kesho kwa kujifunza, kubadilika na kutumia teknolojia kwa manufaa ya jamii.
    `,
    en: `
    <h2>Chapter 1: What Is Technology?</h2>
    Technology is the use of knowledge, methods and tools to solve problems and make life easier. Phones, computers, machines, communication systems and medical equipment are examples of technology used every day.
    <br><br>
    Technology changes as people discover new ways of doing things. In the past, messages sent by letter could take many days to arrive. Today, a message can reach someone in seconds through a phone and the internet. However, technology should be used wisely and safely.
    <br><br>
    **Chapter lesson:** Learn about technologies that can solve real challenges in your life.

    <br><br><h2>Chapter 2: Using the Internet</h2>
    The internet is a network that connects computers, phones and other devices around the world. It allows us to find information, communicate, learn, do business and access different services from different locations.
    <br><br>
    A student can use the internet to find books and lessons. A business owner can advertise products and receive orders. Families can communicate with relatives who live far away. However, not everything published online is true. It is important to compare information from reliable sources.
    <br><br>
    **Chapter lesson:** Use the internet for learning and productive work, and check information before sharing it.

    <br><br><h2>Chapter 3: What Is Artificial Intelligence?</h2>
    Artificial intelligence, commonly called AI, is technology that enables computer systems to perform tasks that require certain human-like intellectual abilities. These tasks may include understanding language, recognizing images, analyzing information and making recommendations.
    <br><br>
    Examples of AI include programs that answer questions, assist with writing, translate languages or recognize speech. AI learns patterns from large amounts of information, but its answers are not always correct. Users should therefore think critically and verify important answers.
    <br><br>
    **Chapter lesson:** Use AI as a tool to support your thinking and work, not as a replacement for your own judgment.

    <br><br><h2>Chapter 4: AI in Education</h2>
    Artificial intelligence can help students understand subjects by providing explanations, examples, translations and practice questions. A student can ask for a difficult topic to be explained in simple language or request a study plan.
    <br><br>
    Teachers can also use this technology to prepare lessons and create exercises. However, students should not copy answers without understanding them. Reading, asking questions and completing work independently are essential for building real skills.
    <br><br>
    **Chapter lesson:** Use AI to improve your understanding, but make sure you learn and practise independently.

    <br><br><h2>Chapter 5: Technology in Business</h2>
    Technology has made business operations easier by helping people advertise products, communicate with customers, record sales and manage money. A small business can use a phone to photograph products and promote them on social media.
    <br><br>
    Digital payment systems can reduce the need for cash and make transactions easier. Record-keeping applications help business owners understand sales, expenses and profits. It is important to choose tools that match the size and resources of the business.
    <br><br>
    **Chapter lesson:** Choose technology that saves time, reduces mistakes and improves customer service.

    <br><br><h2>Chapter 6: Online Safety</h2>
    Online safety involves protecting your information, devices and accounts from theft, fraud and unauthorized access. Information such as passwords, security codes and financial details must be protected carefully.
    <br><br>
    Use strong and different passwords for important accounts. Never share payment security codes with another person. Avoid opening links sent by strangers, especially messages promising prizes or requesting confidential information. Also keep your phone and applications updated.
    <br><br>
    **Chapter lesson:** Protect your personal information and verify messages or requests before taking action.

    <br><br><h2>Chapter 7: Challenges of Technology</h2>
    Although technology offers many benefits, it can also create challenges. Excessive phone use may reduce time for work, sleep and face-to-face communication. False information can cause fear and lead to poor decisions.
    <br><br>
    There are also risks involving data theft, online fraud and changes in employment as some tasks become automated. The solution is not to reject technology, but to learn how to use it responsibly and prepare for new skill requirements.
    <br><br>
    **Chapter lesson:** Set healthy limits on device use and continue learning new skills.

    <br><br><h2>Chapter 8: The Future of Technology</h2>
    Technology will continue changing how people live and work. Areas such as healthcare, agriculture, education, transport and communication may benefit from new innovations. Advanced tools and systems can help solve problems that were once difficult to address.
    <br><br>
    However, progress must consider human dignity, safety, privacy and equal access to services. Communities need people who can use technology and also ask thoughtful questions about its effects.
    <br><br>
    **Chapter lesson:** Prepare for tomorrow by learning, adapting and using technology for the benefit of society.
    `
  },
  {
    id: 3,
    title: 'Biashara na Ujasiriamali',
    category: 'knowledge',
    sw: `
    <h2>Sura ya 1: Kupata Wazo la Biashara</h2>
    Biashara nyingi huanza kwa kutambua hitaji au tatizo ambalo watu wanahitaji kutatuliwa. Wazo zuri la biashara halihitaji kuwa kubwa mwanzoni. Linaweza kuanza kwa huduma ndogo inayotatua changamoto ya watu katika eneo lako.
    <br><br>
    Kwa mfano, unaweza kugundua kuwa watu wa eneo lako wanahitaji huduma ya chakula, usafiri, ushonaji, ufundi au bidhaa fulani. Kabla ya kuanza, chunguza kama watu wanahitaji huduma hiyo, kama kuna washindani na namna utakavyotoa huduma bora zaidi.
    <br><br>
    **Funzo la sura:** Chagua wazo linalotatua tatizo halisi na anza kwa kuchunguza mahitaji ya wateja.

    <br><br><h2>Sura ya 2: Kuwafahamu Wateja</h2>
    Wateja ndio msingi wa biashara. Kuwafahamu kunamaanisha kujua wanahitaji nini, wana uwezo gani wa kununua, wanapendelea huduma gani na changamoto zao ni zipi.
    <br><br>
    Unaweza kuzungumza na watu wanaoweza kuwa wateja, kuwauliza maswali na kusikiliza maoni yao. Usifikirie kwamba kila mtu atahitaji bidhaa yako. Tambua kundi la watu ambao bidhaa au huduma yako itawasaidia zaidi.
    <br><br>
    **Funzo la sura:** Wasikilize wateja kabla ya kuamua bidhaa gani utauza na namna utakavyoiuza.

    <br><br><h2>Sura ya 3: Mtaji na Mipango</h2>
    Mtaji ni fedha au rasilimali zinazotumika kuanzisha na kuendesha biashara. Unaweza kuanza kwa kutumia akiba yako, vifaa ulivyonavyo au mtaji mdogo kulingana na aina ya biashara.
    <br><br>
    Andika gharama za kuanzia kama vile bidhaa, usafiri, kodi, vifaa na mawasiliano. Kisha kadiria gharama za kila siku au kila mwezi. Mpango mzuri husaidia kuepuka kutumia fedha bila kujua zinakoelekea.
    <br><br>
    **Funzo la sura:** Andaa mpango wa biashara unaoonyesha mtaji, gharama, wateja na malengo yako.

    <br><br><h2>Sura ya 4: Bei na Faida</h2>
    Bei ni kiasi ambacho mteja analipa kwa bidhaa au huduma. Ili kupanga bei, ni muhimu kujua gharama zote zinazohusika katika kutoa bidhaa hiyo. Gharama zinaweza kujumuisha ununuzi, usafiri, vifungashio, umeme na muda wa kazi.
    <br><br>
    Faida hupatikana baada ya kutoa gharama zote kutoka kwenye mapato. Kwa mfano, kama bidhaa imegharimu shilingi 8,000 na imeuzwa kwa shilingi 10,000, faida ya awali ni shilingi 2,000 kabla ya gharama nyingine ambazo hazijahesabiwa.
    <br><br>
    **Funzo la sura:** Usipange bei kwa kuangalia washindani pekee; hakikisha inazingatia gharama na thamani unayotoa.

    <br><br><h2>Sura ya 5: Huduma kwa Wateja</h2>
    Huduma bora kwa wateja hujenga uaminifu na kuwafanya wateja warudi tena. Mteja anahitaji kuheshimiwa, kusikilizwa na kupata maelezo ya kweli kuhusu bidhaa au huduma.
    <br><br>
    Jibu maswali kwa heshima, timiza ahadi na shughulikia malalamiko kwa utulivu. Ikiwa bidhaa ina tatizo, usimkimbie mteja. Tafuta suluhisho linalofaa na jifunze kutokana na maoni yake.
    <br><br>
    **Funzo la sura:** Mteja aliyeridhika anaweza kuileta biashara yako kwa wateja wengine kupitia ushuhuda wake.

    <br><br><h2>Sura ya 6: Masoko na Matangazo</h2>
    Masoko ni njia za kuwafahamisha watu kuhusu bidhaa na kuwashawishi kuona thamani yake. Matangazo yanaweza kufanyika kwa kutumia mabango, vipeperushi, mazungumzo, mitandao ya kijamii na tovuti.
    <br><br>
    Picha nzuri, maelezo sahihi na bei inayoeleweka vinaweza kusaidia mteja kufanya uamuzi. Usitoe ahadi ambazo bidhaa yako haiwezi kutimiza. Tangazo zuri linapaswa kuwa la kuvutia na la kweli.
    <br><br>
    **Funzo la sura:** Tangaza kwa kueleza tatizo unalotatua na faida halisi ya bidhaa yako.

    <br><br><h2>Sura ya 7: Kusimamia Fedha</h2>
    Usimamizi wa fedha ni muhimu hata katika biashara ndogo. Tenganisha fedha za biashara na matumizi binafsi ili uweze kujua biashara inaingiza kiasi gani na inatumia kiasi gani.
    <br><br>
    Rekodi kila mauzo, ununuzi, deni na matumizi. Panga fedha kwa ajili ya kuongeza bidhaa, kulipa gharama na kuweka akiba. Usitumie mapato yote kwa matumizi binafsi kabla ya kujua mahitaji ya biashara.
    <br><br>
    **Funzo la sura:** Andika mapato na matumizi kila siku na kagua hali ya biashara mara kwa mara.

    <br><br><h2>Sura ya 8: Kukuza Biashara</h2>
    Biashara hukua kwa kuboresha bidhaa, kuongeza wateja na kusimamia rasilimali vizuri. Ukuaji hauhitaji kukimbilia kufungua matawi mengi; unaweza kuanza kwa kuongeza ubora wa huduma na kujenga uaminifu.
    <br><br>
    Unapokuwa tayari, unaweza kuongeza bidhaa, kutumia teknolojia, kushirikiana na wafanyabiashara wengine au kufungua eneo jipya. Kila hatua ya ukuaji inahitaji mpango na tathmini ya uwezo wa kifedha.
    <br><br>
    **Funzo la sura:** Kua hatua kwa hatua, pima maendeleo na linda ubora wa bidhaa na huduma.
    `,
    en: `
    <h2>Chapter 1: Finding a Business Idea</h2>
    Many businesses begin by identifying a need or problem that people want solved. A good business idea does not have to be large at the beginning. It can start with a small service that addresses a challenge in your community.
    <br><br>
    For example, you may notice that people in your area need food services, transport, tailoring, repairs or a particular product. Before starting, investigate whether people need the service, whether competitors exist and how you can offer better value.
    <br><br>
    **Chapter lesson:** Choose an idea that solves a real problem and begin by researching customer needs.

    <br><br><h2>Chapter 2: Understanding Customers</h2>
    Customers are the foundation of a business. Understanding them means knowing what they need, what they can afford, which services they prefer and what challenges they face.
    <br><br>
    You can speak with potential customers, ask questions and listen to their opinions. Do not assume that everyone will need your product. Identify the group of people who will benefit most from what you offer.
    <br><br>
    **Chapter lesson:** Listen to customers before deciding what to sell and how to sell it.

    <br><br><h2>Chapter 3: Capital and Planning</h2>
    Capital refers to the money or resources used to start and operate a business. You may begin with personal savings, equipment you already own or a small amount of capital depending on the type of business.
    <br><br>
    Write down starting costs such as products, transport, rent, equipment and communication. Then estimate daily or monthly expenses. A good plan helps prevent spending money without understanding where it goes.
    <br><br>
    **Chapter lesson:** Prepare a business plan showing your capital, expenses, customers and goals.

    <br><br><h2>Chapter 4: Pricing and Profit</h2>
    Price is the amount a customer pays for a product or service. To set a price, you need to understand all the costs involved in providing it. These may include purchasing, transport, packaging, electricity and labour.
    <br><br>
    Profit is what remains after expenses are deducted from revenue. For example, if a product costs 8,000 shillings and sells for 10,000 shillings, the initial difference is 2,000 shillings before any other uncounted expenses.
    <br><br>
    **Chapter lesson:** Do not set prices by looking only at competitors; consider your costs and the value you provide.

    <br><br><h2>Chapter 5: Customer Service</h2>
    Good customer service builds trust and encourages customers to return. Customers need to be respected, listened to and given honest information about products and services.
    <br><br>
    Answer questions politely, keep promises and handle complaints calmly. If a product has a problem, do not avoid the customer. Look for a suitable solution and learn from the feedback.
    <br><br>
    **Chapter lesson:** A satisfied customer may introduce your business to others through positive recommendations.

    <br><br><h2>Chapter 6: Marketing and Promotion</h2>
    Marketing involves ways of informing people about products and helping them understand their value. Promotion can take place through posters, flyers, conversations, social media and websites.
    <br><br>
    Good photographs, accurate descriptions and clear prices can help customers make decisions. Do not make promises that your product cannot fulfil. A good advertisement should be attractive and truthful.
    <br><br>
    **Chapter lesson:** Promote your business by explaining the problem you solve and the real benefits of your product.

    <br><br><h2>Chapter 7: Managing Money</h2>
    Financial management is important even for a small business. Separate business money from personal spending so you can understand how much the business earns and spends.
    <br><br>
    Record every sale, purchase, debt and expense. Plan money for restocking, paying expenses and saving. Do not spend all the revenue personally before considering the needs of the business.
    <br><br>
    **Chapter lesson:** Record income and expenses every day and review your business finances regularly.

    <br><br><h2>Chapter 8: Growing a Business</h2>
    A business grows by improving products, attracting customers and managing resources well. Growth does not require rushing to open many branches; it can begin with better service and stronger customer relationships.
    <br><br>
    When you are ready, you can add products, use technology, partner with other business owners or open a new location. Every growth step requires planning and an assessment of financial capacity.
    <br><br>
    **Chapter lesson:** Grow gradually, measure progress and protect the quality of your products and services.
    `
  },
  {
    id: 4,
    title: 'Maendeleo Binafsi',
    category: 'personal',
    sw: `
    <h2>Sura ya 1: Kujitambua</h2>
    Kujitambua ni kuelewa tabia zako, uwezo wako, udhaifu wako, hisia zako na mambo unayothamini. Mtu anayejitambua ana nafasi nzuri ya kufanya maamuzi yanayolingana na malengo yake.
    <br><br>
    Tenga muda wa kujiuliza maswali kama: Ninafanya nini vizuri? Ni mambo gani ninahitaji kuboresha? Ni tabia zipi zinanisaidia na zipi zinanirudisha nyuma? Unaweza pia kuomba maoni ya watu unaowaamini.
    <br><br>
    **Funzo la sura:** Jitambue bila kujidharau na tumia uelewa huo kupanga maendeleo yako.

    <br><br><h2>Sura ya 2: Kuweka Malengo</h2>
    Malengo hutupa mwelekeo wa mambo tunayotaka kufanikisha. Bila malengo, mtu anaweza kutumia muda mwingi kufanya mambo mengi bila kuona maendeleo yanayoeleweka.
    <br><br>
    Lengo zuri linapaswa kuwa wazi, linalopimika na lenye muda wa kulifanyia kazi. Badala ya kusema tu nataka kuboresha maisha, unaweza kuweka lengo la kujifunza ujuzi fulani ndani ya miezi mitatu na kufanya mazoezi kila wiki.
    <br><br>
    **Funzo la sura:** Andika malengo yako na uyagawanye katika hatua ndogo zinazotekelezeka.

    <br><br><h2>Sura ya 3: Nidhamu Binafsi</h2>
    Nidhamu binafsi ni uwezo wa kufanya jambo linalohitajika hata wakati huna hamasa. Inakusaidia kutimiza majukumu, kuheshimu muda na kuendelea na malengo yako.
    <br><br>
    Kwa mfano, mtu anayetaka kujifunza lugha anaweza kupanga kusoma dakika ishirini kila siku. Hata siku ambazo hana hamu, anaweza kutekeleza mpango wake kwa sababu amejenga utaratibu.
    <br><br>
    **Funzo la sura:** Anza na tabia moja ndogo nzuri na irudie mpaka iwe sehemu ya maisha yako.

    <br><br><h2>Sura ya 4: Usimamizi wa Muda</h2>
    Muda ni rasilimali muhimu ambayo haiwezi kurudishwa baada ya kupita. Kusimamia muda vizuri kunamaanisha kupanga shughuli kulingana na umuhimu wake na kuepuka kutumia muda mwingi kwenye mambo yasiyo na manufaa.
    <br><br>
    Andika kazi zako za siku, anza na zile muhimu na tenga muda wa kupumzika. Epuka kufanya kazi nyingi kwa wakati mmoja ikiwa zinapunguza umakini. Punguza usumbufu kama matumizi yasiyo na mpango ya simu.
    <br><br>
    **Funzo la sura:** Panga siku yako mapema na hakikisha unafanya kwanza mambo yenye umuhimu mkubwa.

    <br><br><h2>Sura ya 5: Kujiamini</h2>
    Kujiamini ni kutambua kwamba unaweza kujifunza, kujaribu na kukabiliana na changamoto. Haimaanishi kujiona bora kuliko wengine, bali kuwa na imani katika uwezo wako huku ukikubali kwamba bado una nafasi ya kukua.
    <br><br>
    Unaweza kujenga kujiamini kwa kujiandaa kabla ya kufanya jambo, kujifunza kutokana na makosa na kutambua hatua ulizopiga. Usijilinganishe kila wakati na mafanikio ya watu wengine kwa sababu kila mtu ana safari yake.
    <br><br>
    **Funzo la sura:** Tambua uwezo wako na usiogope kuanza jambo jipya kwa sababu tu hujalijua vizuri.

    <br><br><h2>Sura ya 6: Kukabiliana na Hofu</h2>
    Hofu ni hisia inayoweza kutokea tunapokutana na jambo lisilojulikana au linaloonekana kuwa gumu. Wakati mwingine hutulinda dhidi ya hatari, lakini inaweza pia kutuzuia kujaribu fursa nzuri.
    <br><br>
    Tambua chanzo cha hofu yako na jiulize kama kuna ushahidi wa hatari hiyo. Gawanya jambo linalokuogopesha katika hatua ndogo. Ikiwa unahofia kuzungumza mbele ya watu, anza kwa kuzungumza katika kikundi kidogo.
    <br><br>
    **Funzo la sura:** Usisubiri hofu iishe kabisa; anza kwa hatua salama na ndogo unazoweza kuzimudu.

    <br><br><h2>Sura ya 7: Kujifunza Maisha Yote</h2>
    Kujifunza hakuishii darasani. Dunia hubadilika na ujuzi unaohitajika leo unaweza kuhitaji kuboreshwa kesho. Kusoma vitabu, kuuliza maswali, kufanya mazoezi na kujifunza kutoka kwa watu wengine hutusaidia kukua.
    <br><br>
    Unaweza kujifunza ujuzi mpya kupitia kozi, mafunzo ya vitendo, vitabu au rasilimali za mtandaoni. Chagua maarifa yanayohusiana na malengo yako na uyatumie katika maisha halisi.
    <br><br>
    **Funzo la sura:** Tenga muda wa kujifunza kila wiki na tumia maarifa mapya kutatua changamoto.

    <br><br><h2>Sura ya 8: Kupima Maendeleo</h2>
    Kupima maendeleo hutusaidia kujua kama tunasonga kuelekea malengo yetu. Bila kufanya tathmini, tunaweza kuendelea na mpango usioleta matokeo au kusahau hatua tulizofanikiwa.
    <br><br>
    Mwisho wa wiki au mwezi, pitia mambo uliyopanga, yaliyokamilika na changamoto ulizokutana nazo. Jipongeze kwa hatua ulizopiga na rekebisha mpango pale inapohitajika. Maendeleo si lazima yawe makubwa kila siku.
    <br><br>
    **Funzo la sura:** Kagua maendeleo yako mara kwa mara na tumia makosa kama nafasi ya kujifunza.
    `,
    en: `
    <h2>Chapter 1: Self-Awareness</h2>
    Self-awareness means understanding your habits, strengths, weaknesses, emotions and values. A person who understands themselves is better positioned to make decisions that support their goals.
    <br><br>
    Take time to ask yourself questions such as: What do I do well? What should I improve? Which habits help me, and which ones hold me back? You can also ask for feedback from people you trust.
    <br><br>
    **Chapter lesson:** Understand yourself without putting yourself down, and use that knowledge to plan your growth.

    <br><br><h2>Chapter 2: Setting Goals</h2>
    Goals give direction to the things we want to achieve. Without goals, a person may spend a lot of time doing many activities without seeing clear progress.
    <br><br>
    A good goal should be clear, measurable and have a time frame. Instead of simply saying that you want to improve your life, you could aim to learn a particular skill within three months and practise it every week.
    <br><br>
    **Chapter lesson:** Write down your goals and divide them into small, achievable steps.

    <br><br><h2>Chapter 3: Personal Discipline</h2>
    Personal discipline is the ability to do what needs to be done even when you do not feel motivated. It helps you fulfil responsibilities, respect time and continue working towards your goals.
    <br><br>
    For example, someone who wants to learn a language may plan to study for twenty minutes every day. Even on days when motivation is low, they can follow the routine because they have developed a habit.
    <br><br>
    **Chapter lesson:** Start with one small positive habit and repeat it until it becomes part of your life.

    <br><br><h2>Chapter 4: Time Management</h2>
    Time is an important resource that cannot be recovered once it has passed. Managing time well means organizing activities according to their importance and avoiding spending too much time on unproductive tasks.
    <br><br>
    Write down your daily tasks, begin with important ones and make time for rest. Avoid doing too many things at once when it reduces concentration. Reduce distractions such as unplanned phone use.
    <br><br>
    **Chapter lesson:** Plan your day in advance and make sure you handle the most important tasks first.

    <br><br><h2>Chapter 5: Confidence</h2>
    Confidence means recognizing that you can learn, try and face challenges. It does not mean believing that you are better than others. It means trusting your abilities while accepting that you still have room to grow.
    <br><br>
    You can build confidence by preparing before taking action, learning from mistakes and recognizing the progress you have made. Do not constantly compare yourself with other people's achievements because everyone has a different journey.
    <br><br>
    **Chapter lesson:** Recognize your abilities and do not fear starting something new simply because you do not know everything about it.

    <br><br><h2>Chapter 6: Facing Fear</h2>
    Fear is an emotion that may arise when we encounter something unfamiliar or difficult. Sometimes it protects us from danger, but it can also prevent us from trying valuable opportunities.
    <br><br>
    Identify the source of your fear and ask whether there is evidence of the danger you imagine. Divide the frightening task into smaller steps. If you fear speaking in public, begin by speaking to a small group.
    <br><br>
    **Chapter lesson:** Do not wait for all fear to disappear; begin with safe, small steps that you can manage.

    <br><br><h2>Chapter 7: Lifelong Learning</h2>
    Learning does not end in the classroom. The world changes, and skills that are useful today may need improvement tomorrow. Reading books, asking questions, practising and learning from other people help us grow.
    <br><br>
    You can learn new skills through courses, practical training, books or online resources. Choose knowledge related to your goals and apply it in real situations.
    <br><br>
    **Chapter lesson:** Set aside time to learn every week and use new knowledge to solve challenges.

    <br><br><h2>Chapter 8: Reviewing Progress</h2>
    Reviewing progress helps us understand whether we are moving towards our goals. Without evaluation, we may continue with a plan that is not producing results or forget the steps we have successfully completed.
    <br><br>
    At the end of each week or month, review what you planned, what you completed and the challenges you faced. Appreciate your achievements and adjust your plan when necessary. Progress does not have to be large every day.
    <br><br>
    **Chapter lesson:** Review your progress regularly and treat mistakes as opportunities to learn.
    `
  },
  {
    id: 5,
    title: 'Mahusiano na Familia',
    category: 'personal',
    sw: `
    <h2>Sura ya 1: Msingi wa Mahusiano</h2>
    Mahusiano hujengwa kati ya watu kupitia mawasiliano, kuaminiana, kuheshimiana na kujali. Mahusiano mazuri yanaweza kupatikana katika familia, urafiki, ndoa, sehemu za kazi na jamii.
    <br><br>
    Hakuna uhusiano unaokuwa imara bila juhudi za pande zote. Kila mtu anapaswa kutambua thamani ya mwenzake na kuelewa kwamba watu wana mitazamo na mahitaji tofauti.
    <br><br>
    **Funzo la sura:** Jenga mahusiano kwa heshima, ukweli na kujali hisia za wengine.

    <br><br><h2>Sura ya 2: Mawasiliano Bora</h2>
    Mawasiliano bora ni uwezo wa kueleza mawazo na hisia kwa uwazi huku ukimsikiliza mwingine. Mara nyingi migogoro hutokea si kwa sababu ya kutokupendana, bali kwa sababu watu hawajaelewana.
    <br><br>
    Zungumza kwa utulivu, epuka matusi na usihitimishe jambo kabla ya kumsikiliza mwenzako. Tumia maneno yanayoeleza hisia zako bila kumshambulia mwingine. Kwa mfano, unaweza kusema, "Nilihuzunika ulipochelewa bila kunijulisha."
    <br><br>
    **Funzo la sura:** Sikiliza ili kuelewa, si kusubiri nafasi ya kujibu.

    <br><br><h2>Sura ya 3: Kuaminiana</h2>
    Uaminifu ni msingi wa mahusiano yenye afya. Huimarishwa kwa kusema ukweli, kutimiza ahadi, kuheshimu siri na kuwa mwaminifu katika matendo.
    <br><br>
    Uaminifu unaweza kuharibika mtu anapodanganya, kuvunja ahadi au kutumia vibaya taarifa za mwingine. Kuujenga tena kunahitaji kukubali kosa, kuomba msamaha na kuonyesha mabadiliko kwa vitendo kwa muda.
    <br><br>
    **Funzo la sura:** Kuwa mtu ambaye maneno yake yanaendana na matendo yake.

    <br><br><h2>Sura ya 4: Kutatua Migogoro</h2>
    Migogoro inaweza kutokea pale watu wanapokuwa na maoni, mahitaji au matarajio tofauti. Kutokubaliana si lazima kumaanishe kwamba uhusiano umeharibika. Namna tunavyoshughulikia tofauti ndiyo muhimu.
    <br><br>
    Chagua muda mzuri wa kuzungumza, eleza tatizo bila matusi na sikiliza upande wa mwingine. Tafuteni suluhisho linaloheshimu mahitaji ya wote. Ikiwa mazungumzo yanakuwa makali, pumzikeni na mrudi baadaye.
    <br><br>
    **Funzo la sura:** Shughulikia tatizo badala ya kumshambulia mtu.

    <br><br><h2>Sura ya 5: Familia Iliyo na Umoja</h2>
    Familia imara hujengwa kwa upendo, ushirikiano, uwajibikaji na mawasiliano. Kila mwanafamilia anaweza kuchangia katika kujenga mazingira yenye amani na usalama.
    <br><br>
    Wazazi na walezi wanapaswa kusikiliza watoto na kuwaongoza kwa upendo. Watoto nao wanaweza kujifunza kuheshimu wengine na kushiriki majukumu kulingana na uwezo wao. Kutumia muda pamoja na kusaidiana huimarisha mshikamano.
    <br><br>
    **Funzo la sura:** Tenga muda wa familia, shirikianeni na zungumzieni changamoto kwa heshima.

    <br><br><h2>Sura ya 6: Mipaka na Heshima</h2>
    Mipaka ni makubaliano au maamuzi yanayosaidia kulinda nafasi, muda, hisia na usalama wa mtu. Kuweka mipaka hakumaanishi kutowapenda wengine; ni njia ya kujenga mahusiano yenye heshima.
    <br><br>