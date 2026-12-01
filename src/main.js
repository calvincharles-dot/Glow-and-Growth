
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
let colorTheme = localStorage.getItem('gtw-theme') || 'light';
let active = 'home';
let showWelcomeScreen = new URLSearchParams(window.location.search).get('admin') !== '1';

if (new URLSearchParams(window.location.search).get('admin') === '1') {
  active = 'admin';
}

let currentUser = null;
let isPasswordRecovery = false;
let pendingReplyQuestionId = null;
let openReplyQuestionId = null;
let adminUser = null;
let adminLoginMessage = '';
let adminTab = 'books';
let adminRows = [];
let adminCommunityReplies = [];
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
let libraryExternalOpenIndex = null;
let libraryBooksLoaded = false;
let libraryBooksLoading = false;
let savedBooks = [];
let savedBooksLoaded = false;
let savedBooksLoading = false;
let savedBooksMessage = '';
let bookReadingProgress = {};
let bookReadingProgressLoaded = false;
let bookReadingProgressLoading = false;
let offlineLibraryBooks = [];
let offlineLibraryBooksLoaded = false;
let offlineLibraryBooksLoading = false;
let savedArchiveBooks = [];
let savedArchiveBooksLoaded = false;
let savedArchiveBooksLoading = false;
let savedArchiveBooksMessage = '';

let learningCategory = 'all';
let learningOpenArticle = null;
let learningOpenBook = null;
let learningSearch = '';
let learningDbLoaded = false;
let learningDbLoading = false;
   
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
    <br><br>    Ni muhimu kujifunza kusema hapana kwa jambo lisilo sahihi au linalokuvuka mipaka. Vilevile, heshimu maamuzi na nafasi za wengine. Mahusiano yenye afya hayapaswi kujengwa kwa vitisho, udhalilishaji au kulazimishana.
    <br><br>
    **Funzo la sura:** Heshimu mipaka yako na ya wengine, na tafuta msaada ikiwa uhusiano unaweka usalama wako hatarini.

    <br><br><h2>Sura ya 7: Urafiki wa Kweli</h2>
    Urafiki wa kweli hujengwa kwa uaminifu, kusaidiana na kuheshimiana. Rafiki mzuri si yule anayekubaliana na kila jambo, bali ni yule anayekushauri kwa nia njema na kukusaidia kukua.
    <br><br>
    Chagua marafiki wanaoheshimu malengo yako na kukutia moyo kufanya yaliyo sahihi. Na wewe pia uwe rafiki anayesikiliza, anayejali na anayeheshimu tofauti.
    <br><br>
    **Funzo la sura:** Kuwa rafiki mwema na chagua urafiki unaochangia ukuaji na amani.

    <br><br><h2>Sura ya 8: Kujenga Mahusiano ya Kudumu</h2>
    Mahusiano ya kudumu yanahitaji juhudi za kila siku. Upendo na urafiki huimarishwa kwa mawasiliano, kusameheana, kusaidiana na kutenga muda kwa ajili ya watu muhimu.
    <br><br>
    Usisubiri matatizo yatokee ndipo uanze kuwasiliana. Onyesha kuthamini, uliza hali za watu na timiza ahadi zako. Kubali pia kwamba watu hubadilika na mahusiano yanahitaji kujifunza na kurekebisha mwenendo.
    <br><br>
    **Funzo la sura:** Tunza mahusiano kwa matendo madogo ya heshima, upendo na uwajibikaji.
    `,
    en: `
    <h2>Chapter 1: The Foundation of Relationships</h2>
    Relationships are built between people through communication, trust, respect and care. Healthy relationships can exist in families, friendships, marriages, workplaces and communities.
    <br><br>
    No relationship becomes strong without effort from both sides. Each person should recognize the value of the other and understand that people have different views and needs.
    <br><br>
    **Chapter lesson:** Build relationships through respect, honesty and consideration for other people's feelings.

    <br><br><h2>Chapter 2: Good Communication</h2>
    Good communication is the ability to express thoughts and feelings clearly while listening to another person. Many conflicts happen not because people dislike each other, but because they misunderstand one another.
    <br><br>
    Speak calmly, avoid insults and do not make conclusions before listening. Use words that explain your feelings without attacking the other person. For example, you could say, "I felt hurt when you arrived late without informing me."
    <br><br>
    **Chapter lesson:** Listen to understand, not merely to wait for your turn to speak.

    <br><br><h2>Chapter 3: Trust</h2>
    Trust is a foundation of healthy relationships. It is strengthened by telling the truth, keeping promises, respecting privacy and acting honestly.
    <br><br>
    Trust can be damaged when someone lies, breaks promises or misuses another person's information. Rebuilding it requires admitting mistakes, apologizing and showing change through consistent actions over time.
    <br><br>
    **Chapter lesson:** Be a person whose actions match their words.

    <br><br><h2>Chapter 4: Resolving Conflict</h2>
    Conflict can happen when people have different opinions, needs or expectations. Disagreement does not necessarily mean a relationship has failed. The way we handle differences is what matters.
    <br><br>
    Choose a good time to talk, explain the problem without insults and listen to the other person's side. Look for a solution that respects everyone's needs. If the discussion becomes heated, take a break and return later.
    <br><br>
    **Chapter lesson:** Address the problem instead of attacking the person.

    <br><br><h2>Chapter 5: A United Family</h2>
    A strong family is built through love, cooperation, responsibility and communication. Every family member can contribute to an environment of peace and safety.
    <br><br>
    Parents and guardians should listen to children and guide them with care. Children can also learn to respect others and share responsibilities according to their abilities. Spending time together and helping one another strengthens family unity.
    <br><br>
    **Chapter lesson:** Make time for family, cooperate and discuss challenges respectfully.

    <br><br><h2>Chapter 6: Boundaries and Respect</h2>
    Boundaries are agreements or decisions that help protect a person's space, time, feelings and safety. Setting boundaries does not mean that you do not love others; it is a way of building respectful relationships.
    <br><br>
    It is important to learn to say no to something that is wrong or crosses your limits. At the same time, respect other people's decisions and personal space. Healthy relationships should not be built on threats, humiliation or force.
    <br><br>
    **Chapter lesson:** Respect your boundaries and those of others, and seek help if a relationship puts your safety at risk.

    <br><br><h2>Chapter 7: True Friendship</h2>
    True friendship is built through trust, support and respect. A good friend is not someone who agrees with everything, but someone who gives sincere advice and helps you grow.
    <br><br>
    Choose friends who respect your goals and encourage you to do what is right. You should also be a friend who listens, cares and respects differences.
    <br><br>
    **Chapter lesson:** Be a good friend and choose friendships that contribute to growth and peace.

    <br><br><h2>Chapter 8: Building Lasting Relationships</h2>
    Lasting relationships require daily effort. Love and friendship are strengthened through communication, forgiveness, support and making time for important people.
    <br><br>
    Do not wait for problems before communicating. Show appreciation, ask how people are doing and keep your promises. Also accept that people change and relationships require learning and adjustment.
    <br><br>
    **Chapter lesson:** Care for relationships through small acts of respect, love and responsibility.
    `
  },
  {
    id: 6,
    title: 'Historia na Maarifa ya Dunia',
    category: 'history',
    sw: `
    <h2>Sura ya 1: Kwa Nini Tujifunze Historia?</h2>
    Historia hutusaidia kuelewa maisha ya watu wa zamani, maendeleo ya jamii na sababu zilizochangia dunia tuliyo nayo leo. Kupitia historia tunaweza kujifunza kuhusu mafanikio, makosa, migogoro na uvumbuzi wa vizazi vilivyotutangulia.
    <br><br>
    Kwa mfano, kujifunza kuhusu mabadiliko ya kilimo, biashara na elimu hutusaidia kuelewa jinsi jamii zilivyobadilika. Historia pia hutufundisha kuchunguza ushahidi badala ya kuamini kila simulizi bila maswali.
    <br><br>
    **Funzo la sura:** Jifunze yaliyopita ili kuelewa sasa na kufanya maamuzi bora kwa siku zijazo.

    <br><br><h2>Sura ya 2: Mwanzo wa Jamii za Binadamu</h2>
    Katika vipindi vya kale, binadamu wengi waliishi kwa kuwinda wanyama na kukusanya matunda, mizizi na mimea. Baadaye, baadhi ya jamii zilianza kulima, kufuga wanyama na kujenga makazi ya kudumu.
    <br><br>
    Kilimo kilisaidia watu kupata chakula kwa utaratibu zaidi na kuwezesha baadhi ya jamii kukua. Makazi yalipoongezeka, watu walianza kufanya biashara, kugawana kazi na kujenga mifumo ya uongozi.
    <br><br>
    **Funzo la sura:** Mabadiliko ya maisha ya binadamu yametokana na uvumbuzi, ushirikiano na kukabiliana na mazingira.

    <br><br><h2>Sura ya 3: Historia ya Afrika</h2>
    Afrika ina historia ndefu yenye falme, miji, jamii za wafugaji na wakulima, biashara na mifumo mbalimbali ya elimu. Maeneo mbalimbali ya Afrika yalikuwa na vituo vya biashara na maarifa vilivyovutia watu kutoka sehemu tofauti.
    <br><br>
    Katika Afrika Mashariki, biashara ya pwani iliunganisha watu wa maeneo ya bara na bahari ya Hindi. Miji ya pwani kama Kilwa na Zanzibar ilikuwa sehemu muhimu katika historia ya biashara na mwingiliano wa tamaduni. Historia ya Afrika pia inahusisha mapambano dhidi ya ukoloni na juhudi za kujenga mataifa huru.
    <br><br>
    **Funzo la sura:** Thamini historia na urithi wa Afrika na jifunze kutoka katika mchango wa jamii mbalimbali.

    <br><br><h2>Sura ya 4: Biashara na Uhamiaji</h2>
    Biashara iliunganisha jamii kwa kubadilishana bidhaa, huduma na maarifa. Watu walisafirisha chumvi, dhahabu, nguo, vyakula na bidhaa nyingine kutoka eneo moja kwenda jingine.
    <br><br>
    Uhamiaji nao ulihusisha watu kuhama kutoka sehemu moja kwenda nyingine kwa sababu za biashara, usalama, kazi, mazingira au familia. Mikutano hii ya watu ilichangia kuenea kwa lugha, vyakula, dini, teknolojia na tamaduni.
    <br><br>
    **Funzo la sura:** Biashara na uhamiaji vinaweza kuleta maendeleo na mwingiliano wa tamaduni, lakini vinahitaji kuheshimu haki za watu.

    <br><br><h2>Sura ya 5: Sayansi na Ugunduzi</h2>
    Sayansi ni njia ya kutafuta maarifa kuhusu ulimwengu kwa kutumia uchunguzi, maswali, majaribio na ushahidi. Ugunduzi mwingi umeanza kwa mtu kutambua tatizo na kutafuta maelezo yake.
    <br><br>
    Katika kilimo, sayansi husaidia kuboresha mbegu na kuelewa udongo. Katika afya, utafiti husaidia kutengeneza njia za kuzuia na kutibu magonjwa. Katika mawasiliano, uvumbuzi umewezesha watu kuwasiliana kwa umbali mfupi wa muda.
    <br><br>
    **Funzo la sura:** Kuwa mdadisi, uliza maswali na tafuta ushahidi kabla ya kukubali madai.

    <br><br><h2>Sura ya 6: Elimu Katika Jamii</h2>
    Elimu humsaidia mtu kupata maarifa, ujuzi na uwezo wa kufikiri kwa kina. Inamwezesha kuelewa mazingira yake, kushiriki katika jamii na kufanya maamuzi yenye taarifa sahihi.
    <br><br>
    Elimu haipatikani shuleni pekee. Mtu anaweza kujifunza kupitia familia, kazi, vitabu, mafunzo ya ufundi na uzoefu wa maisha. Jamii inayowekeza katika elimu huongeza nafasi za watu kushiriki katika maendeleo.
    <br><br>
    **Funzo la sura:** Thamini elimu rasmi na isiyo rasmi, na usiache kujifunza katika hatua yoyote ya maisha.

    <br><br><h2>Sura ya 7: Mazingira na Mustakabali</h2>
    Mazingira yanajumuisha hewa, maji, ardhi, mimea, wanyama na mifumo yote ya asili inayotuwezesha kuishi. Binadamu hutegemea mazingira kwa chakula, maji, nishati na malighafi.
    <br><br>
    Ukataji wa misitu bila mpango, uchafuzi wa maji na matumizi mabaya ya rasilimali vinaweza kuleta madhara kwa watu na viumbe wengine. Tunahitaji kutunza vyanzo vya maji, kupanda miti, kupunguza taka na kutumia rasilimali kwa uangalifu.
    <br><br>
    **Funzo la sura:** Linda mazingira kwa vitendo vidogo vya kila siku na ushiriki katika juhudi za jamii.

    <br><br><h2>Sura ya 8: Maarifa kwa Maisha ya Kesho</h2>
    Maarifa yana thamani kubwa yanapotumiwa kutatua matatizo na kuboresha maisha. Dunia inabadilika katika teknolojia, uchumi, mazingira na namna watu wanavyofanya kazi. Hivyo, kujifunza na kubadilika ni muhimu.
    <br><br>
    Unaweza kujiandaa kwa kesho kwa kusoma, kujifunza ujuzi mpya, kutumia taarifa kwa busara na kushirikiana na wengine. Maarifa yanaposhirikishwa, jamii nzima inaweza kunufaika.
    <br><br>
    **Funzo la sura:** Endelea kujifunza na tumia maarifa yako kujenga maisha bora na jamii yenye maendeleo.
    `,
    en: `
    <h2>Chapter 1: Why Study History?</h2>
    History helps us understand the lives of people in the past, the development of societies and the reasons behind the world we live in today. Through history, we learn about achievements, mistakes, conflicts and discoveries made by earlier generations.
    <br><br>
    For example, learning about changes in agriculture, trade and education helps us understand how societies developed. History also teaches us to examine evidence instead of accepting every story without questions.
    <br><br>
    **Chapter lesson:** Study the past to understand the present and make better decisions for the future.

    <br><br><h2>Chapter 2: Early Human Societies</h2>
    In ancient times, many humans lived by hunting animals and gathering fruits, roots and plants. Later, some communities began farming, keeping animals and building permanent settlements.
    <br><br>
    Agriculture helped people produce food more regularly and allowed some communities to grow. As settlements expanded, people began trading, sharing work and developing systems of leadership.
    <br><br>
    **Chapter lesson:** Changes in human life have been shaped by innovation, cooperation and adaptation to the environment.

    <br><br><h2>Chapter 3: African History</h2>
    Africa has a long history of kingdoms, cities, pastoral and farming communities, trade and different systems of learning. Various regions of Africa had centres of trade and knowledge that attracted people from different places.
    <br><br>
    In East Africa, coastal trade connected people from inland regions with the Indian Ocean. Coastal towns such as Kilwa and Zanzibar played important roles in trade and cultural interaction. African history also includes struggles against colonial rule and efforts to build independent nations.
    <br><br>
    **Chapter lesson:** Value Africa's history and heritage, and learn from the contributions of its many communities.

    <br><br><h2>Chapter 4: Trade and Migration</h2>
    Trade connected communities through the exchange of goods, services and knowledge. People transported salt, gold, textiles, food and other products from one region to another.
    <br><br>
    Migration involved people moving from one place to another for trade, safety, employment, environmental conditions or family reasons. These interactions helped spread languages, food, religions, technology and cultural practices.
    <br><br>
    **Chapter lesson:** Trade and migration can support development and cultural exchange, but they must respect people's rights.

    <br><br><h2>Chapter 5: Science and Discovery</h2>
    Science is a way of developing knowledge about the world through observation, questions, experiments and evidence. Many discoveries begin when someone identifies a problem and searches for an explanation.
    <br><br>
    In agriculture, science helps improve seeds and understand soil. In healthcare, research supports methods of preventing and treating diseases. In communication, innovation has made it possible for people to connect across great distances in very little time.
    <br><br>
    **Chapter lesson:** Stay curious, ask questions and look for evidence before accepting claims.

    <br><br><h2>Chapter 6: Education in Society</h2>
    Education helps people gain knowledge, skills and the ability to think critically. It enables individuals to understand their surroundings, participate in society and make informed decisions.
    <br><br>
    Education does not take place only in schools. People can learn through families, work, books, vocational training and life experiences. A society that invests in education increases opportunities for people to contribute to development.
    <br><br>
    **Chapter lesson:** Value both formal and informal education, and never stop learning at any stage of life.

    <br><br><h2>Chapter 7: The Environment and the Future</h2>
    The environment includes air, water, land, plants, animals and all natural systems that support life. Human beings depend on the environment for food, water, energy and raw materials.
    <br><br>
    Unplanned deforestation, water pollution and careless use of resources can harm people and other living things. We need to protect water sources, plant trees, reduce waste and use resources responsibly.
    <br><br>
    **Chapter lesson:** Protect the environment through small daily actions and participate in community efforts.

    <br><br><h2>Chapter 8: Knowledge for Tomorrow</h2>
    Knowledge becomes valuable when it is used to solve problems and improve lives. The world is changing in technology, the economy, the environment and the way people work. Learning and adapting are therefore important.
    <br><br>
    You can prepare for tomorrow by reading, learning new skills, using information wisely and cooperating with others. When knowledge is shared, the whole community can benefit.
    <br><br>
    **Chapter lesson:** Keep learning and use your knowledge to build better lives and a thriving community.
    `
  }
];


const books = [
['GEN','Mwanzo','Genesis',50],['EXO','Kutoka','Exodus',40],['LEV','Mambo ya Walawi','Leviticus',27],['NUM','Hesabu','Numbers',36],['DEU','Kumbukumbu la Torati','Deuteronomy',34],['JOS','Yoshua','Joshua',24],['JDG','Waamuzi','Judges',21],['RUT','Ruthu','Ruth',4],['1SA','1 Samweli','1 Samuel',31],['2SA','2 Samweli','2 Samuel',24],['1KI','1 Wafalme','1 Kings',22],['2KI','2 Wafalme','2 Kings',25],['1CH','1 Mambo ya Nyakati','1 Chronicles',29],['2CH','2 Mambo ya Nyakati','2 Chronicles',36],['EZR','Ezra','Ezra',10],['NEH','Nehemia','Nehemiah',13],['EST','Esta','Esther',10],['JOB','Ayubu','Job',42],['PSA','Zaburi','Psalms',150],['PRO','Mithali','Proverbs',31],['ECC','Mhubiri','Ecclesiastes',12],['SNG','Wimbo Ulio Bora','Song of Solomon',8],['ISA','Isaya','Isaiah',66],['JER','Yeremia','Jeremiah',52],['LAM','Maombolezo','Lamentations',5],['EZK','Ezekieli','Ezekiel',48],['DAN','Danieli','Daniel',12],['HOS','Hosea','Hosea',14],['JOL','Yoeli','Joel',3],['AMO','Amosi','Amos',9],['OBA','Obadia','Obadiah',1],['JON','Yona','Jonah',4],['MIC','Mika','Micah',7],['NAM','Nahumu','Nahum',3],['HAB','Habakuki','Habakkuk',3],['ZEP','Sefania','Zephaniah',3],['HAG','Hagai','Haggai',2],['ZEC','Zekaria','Zechariah',14],['MAL','Malaki','Malachi',4],['MAT','Mathayo','Matthew',28],['MRK','Marko','Mark',16],['LUK','Luka','Luke',24],['JHN','Yohana','John',21],['ACT','Matendo ya Mitume','Acts',28],['ROM','Warumi','Romans',16],['1CO','1 Wakorintho','1 Corinthians',16],['2CO','2 Wakorintho','2 Corinthians',13],['GAL','Wagalatia','Galatians',6],['EPH','Waefeso','Ephesians',6],['PHP','Wafilipi','Philippians',4],['COL','Wakolosai','Colossians',4],['1TH','1 Wathesalonike','1 Thessalonians',5],['2TH','2 Wathesalonike','2 Thessalonians',3],['1TI','1 Timotheo','1 Timothy',6],['2TI','2 Timotheo','2 Timothy',4],['TIT','Tito','Titus',3],['PHM','Filemoni','Philemon',1],['HEB','Waebrania','Hebrews',13],['JAS','Yakobo','James',5],['1PE','1 Petro','1 Peter',5],['2PE','2 Petro','2 Peter',3],['1JN','1 Yohana','1 John',5],['2JN','2 Yohana','2 John',1],['3JN','3 Yohana','3 John',1],['JUD','Yuda','Jude',1],['REV','Ufunuo','Revelation',22]
];

const copy = {
  sw: {
    tagline: 'SOMA • JIFUNZE • KUA',
    welcome: 'Soma, jifunze na ukue kila siku.',
    intro: 'Mahali pamoja pa kusoma, kupata maarifa, kuomba ushauri na kushirikiana.',
    explore: 'Huduma zetu',
    home: 'Mwanzo',
    coming: 'Sehemu hii inajengwa',
    comingText: 'Huduma hii itaongezwa na kuunganishwa hapa katika hatua zinazofuata.',
    back: 'Rudi mwanzo',
    footer: 'Jukwaa la kusoma, kujifunza na kukua pamoja.'
  },
  en: {
    tagline: 'READ • LEARN • GROW',
    welcome: 'Read, learn and grow every day.',
    intro: 'One place to read, gain knowledge, get guidance and connect with others.',
    explore: 'Explore our services',
    home: 'Home',
    coming: 'This section is being built',
    comingText: 'This service will be added and connected here in the next development stages.',
    back: 'Back to home',
    footer: 'A place to read, learn and grow together.'
  }
};

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[char]);
}

const BIBLE_SOURCES = {
  swhonen: {
    label: 'Kiswahili — Neno (Open Kiswahili Contemporary Version, 2015)',
    url: 'https://raw.githubusercontent.com/MyatToe/kuic-worship-app/main/bible/swhonen.json',
    attribution: 'Biblica® Toleo Wazi Neno: Bibilia Takatifu™ (Open Kiswahili Contemporary Version). Copyright © 1984, 1989, 2009, 2015 by Biblica, Inc. Used with permission. Licence: CC BY-SA 4.0. Source: https://ebible.org/swhonen/. This app copy is converted from verse-per-line text to JSON; notes and cross-references were removed. These changes are not endorsed by the licensor.'
  },
  kjv: {
    label: 'English — King James Version (KJV)',
    url: 'https://raw.githubusercontent.com/MyatToe/kuic-worship-app/main/bible/kjv.json',
    attribution: 'King James Version (1769 text), Public Domain outside the United Kingdom.'
  }
};

let bibleDataCache = {};
let bibleDownloadMessage = '';
let bibleDownloadInProgress = false;

function openBibleDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('good-time-with-bible', 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains('translations')) {
        request.result.createObjectStore('translations');
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readBibleFromDevice(version) {
  if (bibleDataCache[version]) return bibleDataCache[version];
  const db = await openBibleDB();
  const data = await new Promise((resolve, reject) => {
    const request = db.transaction('translations', 'readonly')
      .objectStore('translations').get(version);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
  db.close();
  if (data) bibleDataCache[version] = data;
  return data;
}

async function saveBibleToDevice(version, data) {
  const db = await openBibleDB();
  await new Promise((resolve, reject) => {
    const request = db.transaction('translations', 'readwrite')
      .objectStore('translations').put(data, version);
    request.onsuccess = resolve;
    request.onerror = () => reject(request.error);
  });
  db.close();
  bibleDataCache[version] = data;
}

function getBibleBooksData(data) {
  const root = data?.books ?? data;
  if (!Array.isArray(root) || root.length !== 66) {
    throw new Error('Muundo wa Biblia haujakamilika: vitabu 66 vinahitajika.');
  }

  for (let bookIndex = 0; bookIndex < 66; bookIndex++) {
    const chapters = root[bookIndex];
    if (!Array.isArray(chapters) || chapters.length !== books[bookIndex][3]) {
      throw new Error('Muundo wa kitabu ' + (bookIndex + 1) + ' haujakamilika.');
    }
    if (chapters.some(chapter => !Array.isArray(chapter))) {
      throw new Error('Baadhi ya sura za Biblia hazijasomeka.');
    }
  }

  if (!root[0][0].length) {
    throw new Error('Maandishi ya Mwanzo sura ya kwanza hayapo.');
  }

  return root;
}

async function downloadBible(version) {
  const source = BIBLE_SOURCES[version];
  const status = document.getElementById('bible-download-status');
  if (!source || !status || bibleDownloadInProgress) return;

  bibleDownloadInProgress = true;
  const buttons = [
    document.getElementById('bible-download-sw'),
    document.getElementById('bible-download-en'),
    document.getElementById('bible-download-selected')
  ].filter(Boolean);
  buttons.forEach(button => { button.disabled = true; });

  status.textContent = language === 'sw'
    ? 'Inapakua Biblia nzima. Tafadhali usifunge ukurasa...'
    : 'Downloading the complete Bible. Please keep this page open...';

  try {
    const response = await fetch(source.url, { cache: 'no-cache' });
    if (!response.ok) throw new Error('HTTP ' + response.status);

    const data = await response.json();
    getBibleBooksData(data);

    if (navigator.storage?.persist) {
      try { await navigator.storage.persist(); } catch (storageError) {
        console.warn('Persistent storage request was not granted:', storageError);
      }
    }

    await saveBibleToDevice(version, data);
    bibleDownloadMessage = language === 'sw'
      ? source.label + ' limehifadhiwa kwenye kifaa hiki. Sasa unaweza kusoma bila intaneti.'
      : source.label + ' has been saved on this device. You can now read it offline.';
    bibleDownloadInProgress = false;
    render();
  } catch (error) {
    console.error('Bible download failed:', error);
    bibleDownloadInProgress = false;
    const message = language === 'sw'
      ? 'Upakuaji haukufanikiwa. Angalia intaneti kisha jaribu tena. Maelezo: '
      : 'Download failed. Check your internet connection and try again. Details: ';
    status.textContent = message + (error?.message || 'Unknown error');
    buttons.forEach(button => { button.disabled = false; });
  }
}

function getBibleChapterText() {
  const data = bibleDataCache[bibleLanguage];
  if (!data) return null;
  const allBooks = getBibleBooksData(data);
  const chapter = allBooks[currentBook]?.[currentChapter - 1];
  if (!Array.isArray(chapter)) return [];
  return chapter;
}

function renderBibleText() {
  const verses = getBibleChapterText();
  if (!verses) {
    return `<div class="bible-download-panel" role="status">
      <h2>${language === 'sw' ? 'Tunafungua maandiko...' : 'Opening the Bible...'}</h2>
      <p>${language === 'sw' ? 'Tafadhali subiri maandiko yapakiwe. Yakishahifadhiwa, yatafunguka moja kwa moja hata bila intaneti.' : 'Please wait while the Bible text loads. Once saved, it will open automatically, including offline.'}</p>
    </div>`;
  }
  if (!verses.length) {
    return `<div class="bible-download-panel"><p>${language === 'sw' ? 'Sura hii haipatikani kwenye data iliyohifadhiwa.' : 'This chapter is not available in the saved data.'}</p></div>`;
  }
  return `<article class="bible-text">${verses.map((verse, index) => {
    const text = typeof verse === 'string' ? verse : (verse?.text || '');
    return text ? `<p><sup>${index + 1}</sup> ${escapeHtml(text)}</p>` : '';
  }).join('')}</article>`;
}

function renderBible(t) {
  const book = books[currentBook];
  const bookOptions = books.map((b,i)=>`<option value="${i}" ${i===currentBook?'selected':''}>${language==='sw'?b[1]:b[2]}</option>`).join('');
  const chapterOptions = Array.from({length:book[3]},(_,i)=>`<option value="${i+1}" ${i+1===currentChapter?'selected':''}>${language==='sw'?'Sura ya':'Chapter'} ${i+1}</option>`).join('');
  const savedSw = Boolean(bibleDataCache.swhonen);
  const savedKjv = Boolean(bibleDataCache.kjv);
  const selectedName = BIBLE_SOURCES[bibleLanguage].label;

  return `<section class="bible-page">
    <button class="back-button" data-section="home">← ${t.back}</button>
    <div class="bible-heading"><div><span class="eyebrow">GOOD TIME WITH</span><h1>📖 ${language==='sw'?'Biblia':'Bible'}</h1><p>${language==='sw'?'Soma Biblia ndani ya programu, hata bila intaneti baada ya kupakua.':'Read the Bible inside the app, even offline after downloading.'}</p></div><span class="offline-pill">● ${(bibleLanguage==='swhonen'?savedSw:savedKjv)?'OFFLINE':'READY TO DOWNLOAD'}</span></div>
    <div class="reader-controls">
      <label>${language==='sw'?'Toleo':'Version'}<select id="bible-language"><option value="swhonen" ${bibleLanguage==='swhonen'?'selected':''}>Kiswahili — Toleo Wazi Neno (2015)</option><option value="kjv" ${bibleLanguage==='kjv'?'selected':''}>English — King James Version (KJV)</option></select></label>
      <label>${language==='sw'?'Kitabu':'Book'}<select id="bible-book">${bookOptions}</select></label>
      <label>${language==='sw'?'Sura':'Chapter'}<select id="bible-chapter">${chapterOptions}</select></label>
    </div>
    <div class="bible-download-actions">
      <button id="bible-download-sw">${savedSw?'✓ ':'⬇ '}${language==='sw'?'Hifadhi Biblia ya Kiswahili':'Save Swahili Bible'}</button>
      <button id="bible-download-en">${savedKjv?'✓ ':'⬇ '}${language==='sw'?'Hifadhi Biblia ya Kiingereza':'Save English Bible'}</button>
    </div>
    <p id="bible-download-status" role="status">${escapeHtml(bibleDownloadMessage || (language==='sw'?'Hifadhi tafsiri zote mbili ili uweze kuzisoma bila intaneti.':'Save both translations to read them offline.'))}</p>
    <div class="reader-actions"><button id="bible-prev" ${currentBook===0&&currentChapter===1?'disabled':''}>← ${language==='sw'?'Sura iliyopita':'Previous'}</button><span>${language==='sw'?book[1]:book[2]} ${currentChapter}</span><button id="bible-next" ${currentBook===65&&currentChapter===book[3]?'disabled':''}>${language==='sw'?'Sura inayofuata':'Next'} →</button></div>
    <div id="bible-chapter-content" class="bible-chapter-content">${renderBibleText()}</div>
    <p class="license-note">${escapeHtml(BIBLE_SOURCES[bibleLanguage].attribution)}</p>
  </section>`;
}

function loadBibleChapter() {
  const content = document.getElementById('bible-chapter-content');
  if (content) content.innerHTML = renderBibleText();
}

function bindBibleControls() {
  const lang=document.getElementById('bible-language');
  if(!lang) return;

  lang.addEventListener('change',e=>{bibleLanguage=e.target.value;render();});
  document.getElementById('bible-book').addEventListener('change',e=>{currentBook=Number(e.target.value);currentChapter=1;render();});
  document.getElementById('bible-chapter').addEventListener('change',e=>{currentChapter=Number(e.target.value);loadBibleChapter();renderBibleNav();});
  document.getElementById('bible-prev').addEventListener('click',()=>moveBible(-1));
  document.getElementById('bible-next').addEventListener('click',()=>moveBible(1));
  document.getElementById('bible-download-sw').addEventListener('click',()=>downloadBible('swhonen'));
  document.getElementById('bible-download-en').addEventListener('click',()=>downloadBible('kjv'));
  // Fungua maandiko moja kwa moja: pakua toleo lililochaguliwa mara ya kwanza tu.
  // Baada ya kuhifadhiwa, renderBibleText hutumia nakala ya kifaa bila intaneti.
  if (!bibleDataCache[bibleLanguage] && !bibleDownloadInProgress) {
    downloadBible(bibleLanguage);
  }
}

function renderBibleNav(){
  const prev=document.getElementById('bible-prev');
  const next=document.getElementById('bible-next');
  if(prev) prev.disabled=currentBook===0&&currentChapter===1;
  if(next) next.disabled=currentBook===65&&currentChapter===books[65][3];
}

function moveBible(dir){
  if(dir>0){
    if(currentChapter<books[currentBook][3]) currentChapter++;
    else if(currentBook<65){currentBook++;currentChapter=1;}
  } else {
    if(currentChapter>1) currentChapter--;
    else if(currentBook>0){currentBook--;currentChapter=books[currentBook][3];}
  }
  render();
}


function openOfflineLibraryDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('Hifadhi ya ndani haipatikani kwenye kivinjari hiki.'));
      return;
    }
    const request = indexedDB.open('good-time-with-library', 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('books')) {
        db.createObjectStore('books', { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Imeshindikana kufungua hifadhi ya vitabu.'));
  });
}

async function loadOfflineLibraryBooks(force = false) {
  if ((offlineLibraryBooksLoaded && !force) || offlineLibraryBooksLoading) return;
  offlineLibraryBooksLoading = true;
  try {
    const db = await openOfflineLibraryDB();
    const rows = await new Promise((resolve, reject) => {
      const tx = db.transaction('books', 'readonly');
      const request = tx.objectStore('books').getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
    db.close();
    offlineLibraryBooks = rows;
    offlineLibraryBooks.forEach(book => {
      const existingIndex = libraryBooks.findIndex(item => String(item.id) === String(book.id));
      if (existingIndex >= 0) {
        libraryBooks[existingIndex] = { ...libraryBooks[existingIndex], isOfflineSaved: true };
      } else {
        libraryBooks.push({ ...book, isUploaded: true, isOfflineSaved: true });
      }
    });
    offlineLibraryBooksLoaded = true;
    if (active === 'library') render();
  } catch (error) {
    console.warn('Offline library could not be loaded:', error.message);
  } finally {
    offlineLibraryBooksLoading = false;
  }
}

async function saveBookOffline(bookId) {
  const book = libraryBooks.find(item => String(item.id) === String(bookId));
  if (!book) return;
  const sw = book.content_sw || book.sw || '';
  const en = book.content_en || book.en || '';
  if (!sw && !en) {
    alert(language === 'sw'
      ? 'Kitabu hiki hakina maandishi yanayoweza kuhifadhiwa offline.'
      : 'This book has no reading text available for offline storage.');
    return;
  }
  try {
    const db = await openOfflineLibraryDB();
    const record = {
      id: String(book.id),
      title: book.title || '',
      author: book.author || 'Good Time With',
      category: book.category || 'knowledge',
      language: book.language || 'sw',
      description: book.description || '',
      content_sw: sw,
      content_en: en,
      isUploaded: true,
      isOfflineSaved: true,
      saved_at: new Date().toISOString()
    };
    await new Promise((resolve, reject) => {
      const tx = db.transaction('books', 'readwrite');
      tx.objectStore('books').put(record);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('Hifadhi imekatika.'));
    });
    db.close();
    if (navigator.storage?.persist) {
      try { await navigator.storage.persist(); } catch {}
    }
    await loadOfflineLibraryBooks(true);
    alert(language === 'sw'
      ? 'Kitabu kimehifadhiwa ndani ya Good Time With. Sasa unaweza kukisoma bila intaneti kwenye kifaa hiki.'
      : 'Book saved inside Good Time With. You can now read it offline on this device.');
  } catch (error) {
    alert((language === 'sw' ? 'Imeshindikana kuhifadhi offline: ' : 'Could not save offline: ') + error.message);
  }
}

async function removeBookOffline(bookId) {
  try {
    const db = await openOfflineLibraryDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('books', 'readwrite');
      tx.objectStore('books').delete(String(bookId));
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    await loadOfflineLibraryBooks(true);
    render();
  } catch (error) {
    alert((language === 'sw' ? 'Imeshindikana kuondoa kitabu offline: ' : 'Could not remove offline book: ') + error.message);
  }
}

async function loadLibraryBooks() {
  if (loadLibraryBooks.loaded || loadLibraryBooks.loading) return;
  loadLibraryBooks.loading = true;
  try {
    const { data, error } = await supabase
      .from('library_books')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false });
    if (error) throw error;

    const uploadedBooks = (data || []).map(book => ({
      ...book,
      sw: book.content_sw || book.description || '',
      en: book.content_en || book.description || '',
      isUploaded: true
    }));
    libraryBooks = [
      ...libraryBooks.filter(book => !book.isUploaded),
      ...uploadedBooks
    ];
    loadLibraryBooks.loaded = true;
  } catch (error) {
    console.warn('Online library could not be loaded; offline copies remain available:', error.message);
  } finally {
    loadLibraryBooks.loaded = true;
    loadLibraryBooks.loading = false;
    await loadOfflineLibraryBooks();
    if (active === 'library' || active === 'learning') render();
  }
}
function getBookReadingProgress(bookId) {
  if (!bookId) return 0;
  if (Object.prototype.hasOwnProperty.call(bookReadingProgress, String(bookId))) {
    return Number(bookReadingProgress[String(bookId)] || 0);
  }
  const key = 'gtw-reading-progress-' + (currentUser?.id || 'guest');
  try {
    const progress = JSON.parse(localStorage.getItem(key) || '{}');
    return Number(progress[bookId] || 0);
  } catch {
    return 0;
  }
}

async function loadBookReadingProgress(force = false) {
  if (!currentUser || (bookReadingProgressLoaded && !force) || bookReadingProgressLoading) return;
  bookReadingProgressLoading = true;
  try {
    const { data, error } = await supabase
      .from('book_reading_progress')
      .select('book_id, chapter_index, updated_at')
      .eq('user_id', currentUser.id);
    if (error) throw error;

    const cloudProgress = {};
    (data || []).forEach(row => {
      cloudProgress[String(row.book_id)] = Number(row.chapter_index || 0);
    });

    const localKey = 'gtw-reading-progress-' + currentUser.id;
    let localProgress = {};
    let guestProgress = {};
    try { localProgress = JSON.parse(localStorage.getItem(localKey) || '{}'); } catch {}
    try { guestProgress = JSON.parse(localStorage.getItem('gtw-reading-progress-guest') || '{}'); } catch {}

    const rowsToMigrate = [];
    const progressToMigrate = { ...guestProgress, ...localProgress };
    Object.entries(progressToMigrate).forEach(([bookId, chapterIndex]) => {
      const isDatabaseBookId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(bookId);
      if (isDatabaseBookId && !Object.prototype.hasOwnProperty.call(cloudProgress, bookId)) {
        cloudProgress[bookId] = Number(chapterIndex || 0);
        rowsToMigrate.push({ user_id: currentUser.id, book_id: bookId, chapter_index: Number(chapterIndex || 0) });
      }
    });

    bookReadingProgress = cloudProgress;
    localStorage.setItem(localKey, JSON.stringify(cloudProgress));

    if (rowsToMigrate.length) {
      const { error: migrateError } = await supabase
        .from('book_reading_progress')
        .upsert(rowsToMigrate, { onConflict: 'user_id,book_id' });
      if (migrateError) console.warn('Older local reading progress could not be synced:', migrateError.message);
    }

    bookReadingProgressLoaded = true;
  } catch (error) {
    console.error('Cloud reading progress could not be loaded:', error.message);
  } finally {
    bookReadingProgressLoading = false;
  }
}

function setBookReadingProgress(bookId, chapterIndex) {
  if (!bookId) return;
  const normalizedId = String(bookId);
  const nextChapter = Math.max(0, Number(chapterIndex) || 0);
  bookReadingProgress[normalizedId] = nextChapter;

  const key = 'gtw-reading-progress-' + (currentUser?.id || 'guest');
  try {
    const progress = JSON.parse(localStorage.getItem(key) || '{}');
    progress[normalizedId] = nextChapter;
    localStorage.setItem(key, JSON.stringify(progress));
  } catch (error) {
    console.warn('Local reading progress could not be saved:', error);
  }

  const isDatabaseBookId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(normalizedId);
  if (currentUser && isDatabaseBookId) {
    supabase.from('book_reading_progress').upsert({
      user_id: currentUser.id,
      book_id: normalizedId,
      chapter_index: nextChapter,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id,book_id' }).then(({ error }) => {
      if (error) console.error('Cloud reading progress could not be saved:', error.message);
    });
  }
}
async function loadSavedBooks(force = false) {
  if (!currentUser || (savedBooksLoaded && !force) || savedBooksLoading) return;
  savedBooksLoading = true;
  try {
    const { data, error } = await supabase
      .from('saved_books')
      .select('book_id, created_at')
      .eq('user_id', currentUser.id)
      .order('created_at', { ascending: false });
    if (error) throw error;

    const ids = (data || []).map(row => row.book_id);
    if (!ids.length) {
      savedBooks = [];
    } else {
      const { data: booksData, error: booksError } = await supabase
        .from('library_books')
        .select('*')
        .in('id', ids)
        .eq('published', true);
      if (booksError) throw booksError;
      const byId = new Map((booksData || []).map(book => [String(book.id), book]));
      savedBooks = (data || []).map(row => byId.get(String(row.book_id))).filter(Boolean);
    }
    savedBooksLoaded = true;
    savedBooksMessage = '';
    if (active === 'space' && currentUser) render();
  } catch (error) {
    console.error('Saved books could not be loaded:', error.message);
    savedBooksMessage = language === 'sw'
      ? 'Imeshindikana kupakia vitabu vilivyohifadhiwa.'
      : 'Could not load your saved books.';
    if (active === 'space' && currentUser) render();
  } finally {
    savedBooksLoading = false;
  }
}

async function saveBookToProfile(bookId) {
  if (!currentUser) {
    active = 'space';
    render();
    return;
  }
  const { error } = await supabase.from('saved_books').upsert(
    { user_id: currentUser.id, book_id: bookId },
    { onConflict: 'user_id,book_id', ignoreDuplicates: true }
  );
  if (error) {
    alert((language === 'sw' ? 'Imeshindikana kuhifadhi kitabu: ' : 'Could not save book: ') + error.message);
    return;
  }
  savedBooksLoaded = false;
  await loadSavedBooks(true);
  alert(language === 'sw' ? 'Kitabu kimehifadhiwa kwenye Vitabu Vyangu.' : 'Book saved to My Books.');
}

async function removeSavedBook(bookId) {
  if (!currentUser) return;
  const { error } = await supabase.from('saved_books')
    .delete()
    .eq('user_id', currentUser.id)
    .eq('book_id', bookId);
  if (error) {
    alert((language === 'sw' ? 'Imeshindikana kuondoa kitabu: ' : 'Could not remove book: ') + error.message);
    return;
  }
  savedBooks = savedBooks.filter(book => String(book.id) !== String(bookId));
  render();
}

const externalLibraryBooks = [
  {
    identifier: 'maktaba:572',
    title: 'Azimio la Arusha',
    creator: 'Julius Kambarage Nyerere',
    language: 'sw',
    category: 'history',
    source: 'Maktaba.org',
    license: 'Kiungo cha chanzo; masharti ya kitabu yahakikiwe',
    url: 'https://www.maktaba.org/fast/book/572/azimio-la-arusha?via=fast_browse',
    description: 'Maandishi muhimu kuhusu Ujamaa na Kujitegemea na historia ya Tanzania.'
  },
  {
    identifier: 'maktaba:586',
    title: 'Jamaa Hodari Kisiwani',
    creator: 'Johann Wyss',
    language: 'sw',
    category: 'fiction',
    source: 'Maktaba.org',
    license: 'Kiungo cha chanzo; masharti ya tafsiri yahakikiwe',
    url: 'https://www.maktaba.org/fast/book/586/jamaa-hodari-kisiwani?via=fast_browse',
    description: 'Tafsiri ya Kiswahili ya The Swiss Family Robinson.'
  },
  {
    identifier: 'maktaba:583',
    title: 'Visa vya Oliver Twist',
    creator: 'Charles Dickens',
    language: 'sw',
    category: 'fiction',
    source: 'Maktaba.org',
    license: 'Kiungo cha chanzo; masharti ya tafsiri yahakikiwe',
    url: 'https://www.maktaba.org/fast/book/583/visa-vya-oliver-twist?via=fast_browse',
    description: 'Tafsiri ya Kiswahili ya riwaya ya Oliver Twist.'
  },
  {
    identifier: 'pagine:ninapenda-kusoma',
    title: 'Ninapenda kusoma!',
    creator: 'Letta Machoga; picha: Wiehan de Jager; tafsiri: Monica Shank Lauwo na Lauwo George',
    language: 'sw',
    category: 'knowledge',
    source: 'Pagine / Global Storybooks',
    license: 'CC BY 3.0 — taja waandishi na wachangiaji',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    url: 'https://www.pagineapp.com/explore/book/ninapenda-kusoma-sw',
    description: 'Kitabu cha picha cha kujifunza kusoma kwa Kiswahili; kiungo kinafungua toleo la mtandaoni.'
  },
  {
    identifier: 'pagine:mbili',
    title: 'Mbili',
    creator: 'Carole Bloch; picha: Richard MacIntosh; tafsiri: Ursula Nafula',
    language: 'sw',
    category: 'knowledge',
    source: 'Pagine / Global Storybooks',
    license: 'CC BY-NC 3.0 — matumizi yasiyo ya kibiashara pekee',
    licenseUrl: 'https://creativecommons.org/licenses/by-nc/3.0/',
    url: 'https://www.pagineapp.com/explore/book/mbili-sw-ke',
    description: 'Kitabu kifupi cha picha cha Kiswahili. Good Time With inaunganisha tu kwenye chanzo; haipakui wala kukihifadhi.'
  },
  {
    identifier: 'gutenberg:1342',
    title: 'Pride and Prejudice',
    creator: 'Jane Austen',
    language: 'en',
    category: 'fiction',
    source: 'Project Gutenberg',
    license: 'Project Gutenberg; hakiki sheria za hakimiliki za nchi yako',
    licenseUrl: 'https://www.gutenberg.org/policy/terms_of_use.html',
    url: 'https://www.gutenberg.org/ebooks/1342',
    description: 'Classic novel about Elizabeth Bennet, Mr. Darcy and first impressions.'
  },
  {
    identifier: 'gutenberg:74',
    title: 'The Adventures of Tom Sawyer',
    creator: 'Mark Twain',
    language: 'en',
    category: 'fiction',
    source: 'Project Gutenberg',
    license: 'Project Gutenberg; hakiki sheria za hakimiliki za nchi yako',
    licenseUrl: 'https://www.gutenberg.org/policy/terms_of_use.html',
    url: 'https://www.gutenberg.org/ebooks/74',
    description: 'A classic adventure novel about childhood and friendship along the Mississippi.'
  },
  {
    identifier: 'gutenberg:98',
    title: 'A Tale of Two Cities',
    creator: 'Charles Dickens',
    language: 'en',
    category: 'history',
    source: 'Project Gutenberg',
    license: 'Project Gutenberg; hakiki sheria za hakimiliki za nchi yako',
    licenseUrl: 'https://www.gutenberg.org/policy/terms_of_use.html',
    url: 'https://www.gutenberg.org/ebooks/98',
    description: 'A historical novel set during the French Revolution.'
  }
];


async function loadSavedArchiveBooks(force = false) {
  if (!currentUser || (savedArchiveBooksLoaded && !force) || savedArchiveBooksLoading) return;
  savedArchiveBooksLoading = true;
  try {
    const { data, error } = await supabase
      .from('saved_archive_books')
      .select('id, identifier, title, creator, language, license_url, item_url, embed_url, created_at')
      .eq('user_id', currentUser.id)
      .order('created_at', { ascending: false });
    if (error) throw error;
    savedArchiveBooks = data || [];
    savedArchiveBooksLoaded = true;
    savedArchiveBooksMessage = '';
    if (active === 'space' && currentUser) render();
  } catch (error) {
    savedArchiveBooksMessage = language === 'sw'
      ? 'Imeshindikana kupakia vitabu vya nje ulivyohifadhi.'
      : 'Could not load your saved external books.';
    console.error('Saved external books could not be loaded:', error.message);
    if (active === 'space' && currentUser) render();
  } finally {
    savedArchiveBooksLoading = false;
  }
}

async function saveArchiveBook(index) {
  if (!currentUser) {
    active = 'space';
    render();
    return;
  }
  const book = externalLibraryBooks[Number(index)];
  if (!book) return;
  const { error } = await supabase.from('saved_archive_books').upsert({
    user_id: currentUser.id,
    identifier: book.identifier,
    title: book.title,
    creator: book.creator,
    language: book.language,
    license_url: book.licenseUrl || null,
    item_url: book.url,
    embed_url: book.url
  }, { onConflict: 'user_id,identifier', ignoreDuplicates: true });
  if (error) {
    alert((language === 'sw' ? 'Imeshindikana kuhifadhi kiungo: ' : 'Could not save book link: ') + error.message);
    return;
  }
  savedArchiveBooksLoaded = false;
  await loadSavedArchiveBooks(true);
  alert(language === 'sw'
    ? 'Kitabu kimehifadhiwa kwenye Vitabu Vyangu. Kiungo chake kitafunguka kwenye chanzo rasmi.'
    : 'Book saved to My Books. Its link will open at the original source.');
}

async function removeSavedArchiveBook(id) {
  if (!currentUser) return;
  const { error } = await supabase.from('saved_archive_books')
    .delete()
    .eq('id', id)
    .eq('user_id', currentUser.id);
  if (error) {
    alert((language === 'sw' ? 'Imeshindikana kuondoa kitabu: ' : 'Could not remove book: ') + error.message);
    return;
  }
  savedArchiveBooks = savedArchiveBooks.filter(book => String(book.id) !== String(id));
  render();
}

function renderExternalLibraryReader(book, index, t) {
  const isSw = language === 'sw';
  // Project Gutenberg provides a browser-readable HTML edition for these public-domain titles.
  const gutenbergHtml = {
    'gutenberg:1342': 'https://www.gutenberg.org/cache/epub/1342/pg1342-images.html',
    'gutenberg:74': 'https://www.gutenberg.org/cache/epub/74/pg74-images.html',
    'gutenberg:98': 'https://www.gutenberg.org/cache/epub/98/pg98-images.html'
  };
  const readerUrl = gutenbergHtml[book.identifier] || book.url;
  return '<section class="section-page library-page library-reader library-external-reader">' +
    '<button class="back-button" type="button" id="library-external-back">← ' + (isSw ? 'Rudi Maktabani' : 'Back to Library') + '</button>' +
    '<div class="library-reader-topline"><span class="eyebrow">GOOD TIME WITH · IN-APP READER</span><span class="library-language-tag">' + (book.language === 'sw' ? 'Kiswahili' : 'English') + '</span></div>' +
    '<h1>' + escapeHtml(book.title) + '</h1><p class="library-author">' + escapeHtml(book.creator) + ' · ' + escapeHtml(book.source) + '</p>' +
    '<div class="external-reader-notice">' + (isSw ? 'Unasoma kupitia ukurasa rasmi wa kitabu ndani ya Good Time With. Ikiwa chanzo hakiruhusu kuonyeshwa ndani ya programu, tumia kitufe cha kufungua chanzo rasmi hapa chini.' : 'You are viewing the book’s official reading page inside Good Time With. If the source blocks in-app display, use the official-source button below.') + '</div>' +
    '<div class="external-reader-frame-wrap"><iframe class="external-reader-frame" src="' + escapeHtml(readerUrl) + '" title="' + escapeHtml(book.title) + '" loading="eager" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen"></iframe></div>' +
    '<div class="library-reader-footer"><a class="external-reader-source" href="' + escapeHtml(book.url) + '" target="_blank" rel="noopener noreferrer">' + (isSw ? 'Fungua chanzo rasmi ikiwa hakionekani hapa ↗' : 'Open official source if it does not display here ↗') + '</a><p>' + escapeHtml(book.license) + '</p></div>' +
    '<button class="back-button" type="button" id="library-external-back-bottom">← ' + (isSw ? 'Rudi Maktabani' : 'Return to Library') + '</button>' +
    '</section>';
}

function renderLibrary(t) {
  const isSw = language === 'sw';
  const categories = [
    ['all', isSw ? 'Vitabu vyote' : 'All books'],
    ['christian', isSw ? 'Kiroho' : 'Spiritual'],
    ['business', isSw ? 'Biashara na Ujasiriamali' : 'Business & Entrepreneurship'],
    ['technology', isSw ? 'Teknolojia na Sayansi' : 'Technology & Science'],
    ['history', isSw ? 'Historia na Utamaduni' : 'History & Culture'],
    ['personal', isSw ? 'Maisha na Maendeleo Binafsi' : 'Life & Personal Growth'],
    ['knowledge', isSw ? 'Elimu na Maarifa' : 'Education & Knowledge'],
    ['fiction', isSw ? 'Riwaya na Hadithi' : 'Fiction & Stories']
  ];

  if (!offlineLibraryBooksLoaded && !offlineLibraryBooksLoading) {
    setTimeout(() => loadOfflineLibraryBooks(), 0);
  }

  if (libraryExternalOpenIndex !== null) {
    const externalBook = externalLibraryBooks[Number(libraryExternalOpenIndex)];
    if (externalBook) return renderExternalLibraryReader(externalBook, libraryExternalOpenIndex, t);
    libraryExternalOpenIndex = null;
  }

  if (libraryOpenBook !== null) {
    const book = libraryBooks[Number(libraryOpenBook)];
    if (!book) {
      return '<section class="section-page"><p>' + (isSw ? 'Kitabu kinapakiwa...' : 'Loading book...') + '</p></section>';
    }
    const bookContent = isSw
      ? (book.content_sw || book.sw || book.content_en || book.en || '')
      : (book.content_en || book.en || book.content_sw || book.sw || '');
    let headingIndex = -1;
    const formattedContent = String(bookContent).replace(/<h2>(.*?)<\/h2>/gi, (match, heading) => {
      headingIndex += 1;
      const cleanHeading = heading
        .replace(/^\s*(?:(?:Sura\s+ya|Sura|Chapter)\s+\d+\s*[:.\-–—]?\s*)/i, '')
        .trim();
      return '<h2 class="library-reader-heading" id="library-reader-section-' + headingIndex + '" data-library-reader-section="' + headingIndex + '"><strong>' + escapeHtml(cleanHeading) + '</strong></h2>';
    });
    const canSave = book.isUploaded && book.id;
    const canOffline = Boolean(book.id && (book.content_sw || book.sw || book.content_en || book.en));
    const isOfflineSaved = offlineLibraryBooks.some(item => String(item.id) === String(book.id));
    return '<section class="section-page library-page library-reader">' +
      '<button class="back-button" id="library-back">← ' + (isSw ? 'Rudi Maktabani' : 'Back to Library') + '</button>' +
      '<div class="library-reader-topline"><span class="eyebrow">GOOD TIME WITH · LIBRARY</span><span class="library-language-tag">' + (isSw ? 'Kiswahili' : 'English') + '</span></div>' +
      '<h1>' + escapeHtml(isSw ? book.title : (book.title_en || book.title)) + '</h1>' +
      '<p class="library-author">' + escapeHtml(book.author || 'Good Time With') + '</p>' +
      (book.description ? '<p class="section-description">' + escapeHtml(book.description) + '</p>' : '') +
      '<div class="library-reader-content">' +
      (formattedContent || '<div class="library-empty-content"><h2>' + (isSw ? 'Maudhui bado hayajawekwa' : 'Content not available yet') + '</h2><p>' + (isSw ? 'Kitabu hiki bado hakina maandishi ya kusomea ndani ya programu.' : 'This book does not yet have reading content inside the app.') + '</p></div>') +
      '</div><div class="library-reader-footer">' +
      (canSave ? '<button type="button" data-save-book="' + escapeHtml(book.id) + '">🔖 ' + (isSw ? 'Hifadhi kwenye Vitabu Vyangu' : 'Save to My Books') + '</button>' : '') +
      (canOffline ? (isOfflineSaved
        ? '<button type="button" class="library-offline-remove" data-remove-offline="' + escapeHtml(book.id) + '">✓ ' + (isSw ? 'Imehifadhiwa offline · Ondoa' : 'Saved offline · Remove') + '</button>'
        : '<button type="button" data-save-offline="' + escapeHtml(book.id) + '">⬇ ' + (isSw ? 'Hifadhi ndani ya programu' : 'Save inside app for offline reading') + '</button>') : '') +
      '<p>' + (currentUser ? (isSw ? 'Maendeleo yako ya usomaji yanahifadhiwa kwenye akaunti yako.' : 'Your reading progress is saved to your account.') : (isSw ? 'Unaweza kusoma bila akaunti. Ingia ili kusawazisha maendeleo yako kwenye vifaa vingine.' : 'You can read without an account. Sign in to sync progress across devices.')) + '</p>' +
      '</div></section>';
  }

  const query = librarySearch.trim().toLocaleLowerCase();
  const filteredBooks = libraryBooks
    .map((book, index) => ({ book, index }))
    .filter(({ book }) => libraryCategory === 'all' || book.category === libraryCategory)
    .filter(({ book }) => {
      if (!query) return true;
      const searchable = [book.title, book.title_en, book.author, book.description, book.category]
        .filter(Boolean).join(' ').toLocaleLowerCase();
      return searchable.includes(query);
    });
  const filteredExternalBooks = externalLibraryBooks.filter(book => {
    const matchesCategory = libraryCategory === 'all' || book.category === libraryCategory;
    const searchable = [book.title, book.creator, book.description, book.source, book.language].join(' ').toLocaleLowerCase();
    return matchesCategory && (!query || searchable.includes(query));
  });

  return '<section class="section-page library-page">' +
    '<button class="back-button" data-section="home">← ' + t.back + '</button>' +
    '<div class="library-hero"><div><span class="eyebrow">GOOD TIME WITH · READ & DISCOVER</span>' +
    '<h1>' + (isSw ? 'Maktaba ya Maarifa' : 'The Digital Library') + '</h1>' +
    '<p>' + (isSw ? 'Gundua vitabu vya Good Time With na vitabu vya waandishi wengine. Chagua lugha unayoipenda.' : 'Discover Good Time With books and books by other authors. Read in the language you prefer.') + '</p></div><div class="library-hero-icon" aria-hidden="true">📚</div></div>' +
    '<div class="library-search-wrap"><label for="library-search">' + (isSw ? 'Tafuta kitabu, mwandishi au mada' : 'Search by title, author or topic') + '</label>' +
    '<input id="library-search" type="search" value="' + escapeHtml(librarySearch) + '" placeholder="' + (isSw ? 'Mfano: biashara, historia, maisha...' : 'e.g. business, history, personal growth...') + '"></div>' +
    '<div class="library-category-heading"><h2>' + (isSw ? 'Chagua kundi' : 'Browse categories') + '</h2><span>' + (filteredBooks.length + filteredExternalBooks.length) + ' ' + (isSw ? 'vitabu' : 'books') + '</span></div>' +
    '<div class="library-categories" aria-label="' + (isSw ? 'Makundi ya vitabu' : 'Book categories') + '">' +
    categories.map(([id, label]) => '<button type="button" data-library-category="' + id + '" class="' + (libraryCategory === id ? 'selected' : '') + '">' + label + '</button>').join('') +
    '</div>' +
    '<div class="library-section-heading"><div><span class="eyebrow">' + (isSw ? 'MAUDHUI YA NDANI' : 'IN-APP COLLECTION') + '</span><h2>' + (isSw ? 'Vitabu vya Good Time With' : 'Good Time With Books') + '</h2></div><span class="library-count">' + filteredBooks.length + '</span></div>' +
    '<p class="library-section-note">' + (isSw ? 'Vitabu hivi vinasomwa ndani ya programu. Unaweza kuhifadhi nakala yake kwenye kifaa hiki kwa matumizi bila intaneti.' : 'These books are read inside the app. You can save a copy on this device for offline reading.') + '</p>' +
    '<div class="library-books">' +
    filteredBooks.map(({ book, index }) => '<button type="button" class="service-card library-book-card" data-library-book="' + index + '">' +
      '<span class="library-book-cover"><span>📖</span><small>GOOD TIME WITH</small></span>' +
      '<span class="service-title">' + escapeHtml(isSw ? book.title : (book.title_en || book.title)) + '</span>' +
      '<span class="library-book-author">' + escapeHtml(book.author || 'Good Time With') + '</span>' +
      '<span class="service-desc">' + escapeHtml((book.description || (isSw ? 'Fungua na usome kitabu hiki.' : 'Open and read this book.')).slice(0,105)) + '</span>' +
      (offlineLibraryBooks.some(item => String(item.id) === String(book.id)) ? '<span class="library-book-open-label">✓ ' + (isSw ? 'Kipo offline' : 'Available offline') + '</span>' : '<span class="library-book-open-label">' + (isSw ? 'Soma kitabu →' : 'Read book →') + '</span>') +
      '</button>').join('') +
    (!filteredBooks.length ? '<div class="library-empty-content"><h3>' + (isSw ? 'Hakuna kitabu cha ndani kilichopatikana' : 'No in-app books found') + '</h3></div>' : '') +
    '</div>' +
    '<div class="library-section-heading library-external-heading"><div><span class="eyebrow">' + (isSw ? 'WAANDISHI NA VYANZO VINGINE' : 'OTHER AUTHORS & SOURCES') + '</span><h2>' + (isSw ? 'Vitabu vya waandishi wengine' : 'Books by other authors') + '</h2></div><span class="library-count">' + filteredExternalBooks.length + '</span></div>' +
    '<p class="library-section-note">' + (isSw ? 'Bonyeza Soma ndani ya programu. Vitabu vinaonyeshwa kupitia kurasa rasmi za wachapishaji; baadhi ya vyanzo vinaweza kuzuia kuonyeshwa ndani ya programu.' : 'Choose Read in app. Books are displayed from their official publisher pages; some sources may block in-app display.') + '</p>' +
    '<div class="library-external-grid">' +
    filteredExternalBooks.map(book => {
      const index = externalLibraryBooks.indexOf(book);
      return '<article class="library-external-book"><div class="library-external-cover">📚</div><div class="library-external-meta"><span class="library-language-tag">' + (book.language === 'sw' ? 'Kiswahili' : 'English') + '</span><span class="library-source-name">' + escapeHtml(book.source) + '</span></div><h3>' + escapeHtml(book.title) + '</h3><p class="library-book-author">' + escapeHtml(book.creator) + '</p><p>' + escapeHtml(book.description) + '</p><small class="library-license-note">' + escapeHtml(book.license) + '</small><div class="library-external-actions"><button type="button" class="external-read-button" data-open-external-book="' + index + '">📖 ' + (isSw ? 'Soma ndani ya programu' : 'Read in app') + '</button><button type="button" data-save-archive="' + index + '">🔖 ' + (isSw ? 'Hifadhi kiungo' : 'Save link') + '</button></div></article>';
    }).join('') +
    (!filteredExternalBooks.length ? '<div class="library-empty-content"><p>' + (isSw ? 'Hakuna kitabu cha nje kwenye kundi hili kwa sasa.' : 'No external books found in this category yet.') + '</p></div>' : '') +
    '</div>' +
    '<div class="library-section-heading library-external-heading"><div><span class="eyebrow">' + (isSw ? 'VITABU VYA KIFAA HIKI' : 'ON THIS DEVICE') + '</span><h2>' + (isSw ? 'Vilivyohifadhiwa offline' : 'Saved for offline reading') + '</h2></div><span class="library-count">' + offlineLibraryBooks.length + '</span></div>' +
    '<p class="library-section-note">' + (isSw ? 'Nakala hizi zinabaki ndani ya hifadhi ya programu kwenye kifaa hiki; hazionekani kwenye Downloads.' : 'These copies stay in the app storage on this device; they do not appear in Downloads.') + '</p>' +
    '<div class="library-offline-list">' +
    (offlineLibraryBooks.length ? offlineLibraryBooks.map(book => {
      const index = libraryBooks.findIndex(item => String(item.id) === String(book.id));
      return '<div class="library-offline-row"><div><strong>' + escapeHtml(isSw ? book.title : (book.title_en || book.title)) + '</strong><small>' + escapeHtml(book.author || 'Good Time With') + '</small></div><button type="button" data-open-offline-book="' + index + '">' + (isSw ? 'Soma' : 'Read') + '</button><button type="button" class="library-offline-remove" data-remove-offline="' + escapeHtml(book.id) + '">' + (isSw ? 'Ondoa' : 'Remove') + '</button></div>';
    }).join('') : '<p class="library-empty-note">' + (isSw ? 'Bado hujahifadhi kitabu chochote offline.' : 'No books saved offline yet.') + '</p>') +
    '</div>' +
    '<div class="library-section-heading library-external-heading"><div><span class="eyebrow">' + (isSw ? 'VYANZO VYA KUAMINIKA' : 'TRUSTED DISCOVERY SOURCES') + '</span><h2>' + (isSw ? 'Gundua vitabu zaidi' : 'Discover more books') + '</h2></div></div>' +
    '<div class="library-source-grid">' +
    '<a class="library-source-card" href="https://www.maktaba.org/books" target="_blank" rel="noopener noreferrer"><span>🇹🇿</span><strong>Maktaba.org</strong><small>' + (isSw ? 'Vitabu vya Kiswahili na Kiingereza; hakiki masharti ya kila kitabu.' : 'Swahili and English books; check each book’s terms.') + '</small><b>' + (isSw ? 'Tembelea chanzo ↗' : 'Visit source ↗') + '</b></a>' +
    '<a class="library-source-card" href="https://www.africanstorybook.org/" target="_blank" rel="noopener noreferrer"><span>🌍</span><strong>African Storybook</strong><small>' + (isSw ? 'Hadithi za Afrika na lugha za Kiafrika.' : 'African stories and African languages.') + '</small><b>' + (isSw ? 'Tembelea chanzo ↗' : 'Visit source ↗') + '</b></a>' +
    '<a class="library-source-card" href="https://www.gutenberg.org/" target="_blank" rel="noopener noreferrer"><span>📚</span><strong>Project Gutenberg</strong><small>' + (isSw ? 'Fasihi za zamani; hakiki sheria za nchi yako.' : 'Classic literature; check local copyright laws.') + '</small><b>' + (isSw ? 'Tembelea chanzo ↗' : 'Visit source ↗') + '</b></a>' +
    '<a class="library-source-card" href="https://www.doabooks.org/" target="_blank" rel="noopener noreferrer"><span>🎓</span><strong>DOAB</strong><small>' + (isSw ? 'Katalogi ya vitabu vya kitaaluma vilivyo wazi.' : 'Catalogue of open access academic books.') + '</small><b>' + (isSw ? 'Tembelea chanzo ↗' : 'Visit source ↗') + '</b></a>' +
    '</div></section>';
}
async function loadLearningLessons() {
  if (learningDbLoaded || learningDbLoading) return;
  learningDbLoading = true;
  try {
    const { data, error } = await supabase.from('learning_lessons')
      .select('*').eq('published', true).order('created_at', { ascending: false });
    if (error) throw error;
    const existing = new Set(learningArticles.filter(a => a.id && String(a.id).startsWith('db-')).map(a => a.id));
    (data || []).forEach(row => {
      const id = 'db-' + row.id;
      if (existing.has(id)) return;
      learningArticles.push({
        id,
        category: row.category || 'life',
        title: row.language === 'sw' ? row.title : row.title,
        enTitle: row.language === 'en' ? row.title : row.title,
        language: row.language || 'sw',
        sw: row.language === 'sw' ? row.content : '',
        en: row.language === 'en' ? row.content : ''
      });
    });
    learningDbLoaded = true;
    if (active === 'learning') render();
  } catch (error) {
    console.error('Learning lessons could not be loaded:', error);
  } finally {
    learningDbLoading = false;
  }
}

function renderLearning(t) {
  const categories = [
    ['all', language === 'sw' ? 'Masomo yote' : 'All learning'],
    ['technology', language === 'sw' ? 'Teknolojia' : 'Technology'],
    ['business', language === 'sw' ? 'Biashara' : 'Business'],
    ['life', language === 'sw' ? 'Maisha' : 'Life'],
    ['relationships', language === 'sw' ? 'Mahusiano' : 'Relationships'],
    ['christian', language === 'sw' ? 'Kikristo' : 'Christian'],
    ['history', language === 'sw' ? 'Historia' : 'History'],
    ['knowledge', language === 'sw' ? 'Maarifa' : 'Knowledge'],
    ['personal', language === 'sw' ? 'Maendeleo binafsi' : 'Personal development']
  ];

  if (!learningDbLoaded && !learningDbLoading) setTimeout(() => loadLearningLessons(), 0);
  if (!loadLibraryBooks.loaded && !loadLibraryBooks.loading) setTimeout(() => loadLibraryBooks(), 0);

  if (learningOpenBook !== null) {
    const book = libraryBooks.find(b => String(b.id) === String(learningOpenBook));
    if (!book) {
      return `<section class="section-page"><button class="back-button" id="learning-back">← ${language === 'sw' ? 'Rudi kwenye masomo' : 'Back to learning'}</button><p>${language === 'sw' ? 'Kitabu kinapakiwa...' : 'Loading book...'}</p></section>`;
    }
    const content = language === 'sw'
      ? (book.content_sw || book.sw || book.content_en || book.en || '')
      : (book.content_en || book.en || book.content_sw || book.sw || '');
    let sectionIndex = -1;
    const formattedContent = String(content).replace(/<h2>(.*?)<\/h2>/gi, (match, heading) => {
      sectionIndex += 1;
      // Turn old numbered chapter labels into clean, bold topic headings.
      const cleanHeading = heading
        .replace(/^\s*(?:(?:Sura\s+ya|Sura|Chapter)\s+\d+\s*[:.\-–—]?\s*)/i, '')
        .trim();
      return `<h2 id="learning-book-section-${sectionIndex}" data-learning-book-section="${sectionIndex}"><strong>${cleanHeading}</strong></h2>`;
    });
    return `<section class="section-page learning-reader">
      <button class="back-button" id="learning-back">← ${language === 'sw' ? 'Rudi kwenye masomo' : 'Back to learning'}</button>
      <h1>${escapeHtml(language === 'sw' ? book.title : (book.title_en || book.title))}</h1>
      <p class="section-description">${escapeHtml(book.author || 'Good Time With')}</p>
      <div class="building-panel learning-book-content" style="padding:24px;line-height:1.9;font-size:17px;white-space:pre-line;">
        ${formattedContent || (language === 'sw' ? 'Maudhui ya kitabu hiki bado hayajawekwa.' : 'This book has no content yet.')}
      </div>
      <p class="section-description">${currentUser ? (language === 'sw' ? 'Maendeleo yako yanahifadhiwa kwenye akaunti yako na yataonekana kwenye vifaa vingine utakapoingia.' : 'Your progress is saved to your account and will appear on your other devices when you sign in.') : (language === 'sw' ? 'Ingia kwenye akaunti yako ili kusawazisha sehemu uliyofikia kwenye vifaa vingine.' : 'Sign in to sync your reading position across devices.')}</p>
      ${book.isUploaded && book.id ? `<button type="button" data-save-book="${escapeHtml(book.id)}" style="padding:12px 18px;border:0;border-radius:10px;background:#28745e;color:white;cursor:pointer;">🔖 ${language === 'sw' ? 'Hifadhi kwenye Vitabu Vyangu' : 'Save to My Books'}</button>` : ''}
    </section>`;
  }

  const article = learningArticles.find(a => String(a.id) === String(learningOpenArticle));
  if (article) {
    return `<section class="section-page">
      <button class="back-button" id="learning-back">← ${language === 'sw' ? 'Rudi kwenye masomo' : 'Back to learning'}</button>
      <h1>${language === 'sw' ? article.title : article.enTitle}</h1>
      <div class="building-panel"><p>${language === 'sw' ? article.sw : article.en}</p></div>
    </section>`;
  }

  const searchTerm = learningSearch.toLowerCase();
  const filteredLessons = learningArticles.filter(a =>
    (!a.language || a.language === language) &&
    (learningCategory === 'all' || a.category === learningCategory) &&
    (language === 'sw' ? a.title : a.enTitle).toLowerCase().includes(searchTerm)
  );
  const filteredBooks = libraryBooks.filter(book =>
    (learningCategory === 'all' || book.category === learningCategory) &&
    String(language === 'sw' ? book.title : (book.title_en || book.title)).toLowerCase().includes(searchTerm)
  );

  return `<section class="section-page">
    <button class="back-button" data-section="home">← ${t.back}</button>
    <h1>${language === 'sw' ? 'Kujifunza' : 'Learning'}</h1>
    <p>${language === 'sw' ? 'Chagua somo au kitabu na ujifunze.' : 'Choose a lesson or a book and learn.'}</p>
    <input id="learning-search" type="search" placeholder="${language === 'sw' ? 'Tafuta somo au kitabu...' : 'Search lessons or books...'}" value="${escapeHtml(learningSearch)}">
    <div class="library-categories">
      ${categories.map(([id,name]) => `<button data-learning-category="${id}" class="${learningCategory === id ? 'selected' : ''}">${name}</button>`).join('')}
    </div>
    <div class="library-books">
      ${filteredLessons.map(a => `
        <button class="service-card" data-learning-article="${escapeHtml(a.id)}">
          <span class="service-icon">📘</span>
          <span class="service-title">${escapeHtml(language === 'sw' ? a.title : a.enTitle)}</span>
          <span class="service-desc">${language === 'sw' ? 'Fungua na usome' : 'Open and read'}</span>
        </button>`).join('')}
      ${filteredBooks.map(b => `
        <button class="service-card" data-learning-book="${escapeHtml(b.id)}">
          <span class="service-icon">${b.category === 'christian' ? '✝️' : '📘'}</span>
          <span class="service-title">${escapeHtml(language === 'sw' ? b.title : (b.title_en || b.title))}</span>
          <span class="service-desc">${escapeHtml((b.description || (language === 'sw' ? 'Fungua na usome' : 'Open and read')).slice(0,110))}</span>
        </button>`).join('')}
      ${(!filteredLessons.length && !filteredBooks.length) ? `<p>${language === 'sw' ? 'Hakuna somo au kitabu kilichopatikana.' : 'No lessons or books found.'}</p>` : ''}
    </div>
  </section>`;
}

/* ADMIN LOGIN */

function renderAdmin() {
  return `
    <section class="admin-auth-page">
      <div class="admin-auth-orb admin-auth-orb-one"></div>
      <div class="admin-auth-orb admin-auth-orb-two"></div>
      <div class="admin-auth-card">
        <div class="admin-auth-brand">
          <img src="/icon.svg" alt="Good Time With">
          <span>GOOD TIME <b>WITH</b><small>ADMINISTRATION PORTAL</small></span>
        </div>
        <div class="admin-auth-illustration"><span class="admin-auth-lock">⌑</span><span class="admin-auth-spark">✦</span></div>
        <span class="admin-kicker">SEHEMU YA USIMAMIZI</span>
        <h1>Karibu tena.</h1>
        <p class="admin-auth-intro">Ingia kwenye akaunti yako ili kusimamia maudhui na huduma za Good Time With.</p>
        <form id="admin-login-form" class="admin-auth-form">
          <label for="admin-email">Barua pepe ya msimamizi</label>
          <div class="admin-input-wrap"><span>✉</span><input id="admin-email" type="email" placeholder="admin@example.com" autocomplete="username" required></div>
          <label for="admin-password">Nenosiri</label>
          <div class="admin-input-wrap"><span>⌑</span><input id="admin-password" type="password" placeholder="Weka nenosiri lako" autocomplete="current-password" required></div>
          <button type="submit" class="admin-login-submit"><span>Ingia kwenye dashboard</span><b>→</b></button>
        </form>
        <p id="admin-message" class="admin-auth-message" role="status" aria-live="polite">${escapeHtml(adminLoginMessage)}</p>
        <div class="admin-auth-security"><span>♧</span> Muunganisho salama wa msimamizi</div>
        <a class="admin-back-link" href="/">← Rudi kwenye Good Time With</a>
      </div>
      <p class="admin-auth-footer">GOOD TIME WITH <span>·</span> READ. LEARN. GROW.</p>
    </section>`;
}

/* ADMIN DASHBOARD */

const adminTabs = [
  ['books', '📚 Vitabu'],
  ['lessons', '🎓 Masomo'],
  ['advice', '💡 Ushauri'],
  ['community', '🤝 Jamii']
];

function getAdminTable() {
  return {
    books: 'library_books',
    lessons: 'learning_lessons',
    advice: 'advice',
    community: 'community_questions'
  }[adminTab];
}

function renderAdminDashboard() {
  const current = adminRows.find(row => row.id === adminEditingId);
  const publishedCount = adminRows.filter(row => adminTab === 'community' ? row.status === 'approved' : row.published).length;
  const pendingCount = adminRows.filter(row => adminTab === 'community' ? row.status === 'pending' : !row.published).length;
  const tabMeta = {
    books: ['Maktaba ya vitabu', 'Simamia vitabu, waandishi na machapisho.', '📚'],
    lessons: ['Kituo cha kujifunza', 'Ongeza na hariri masomo ya kujenga maarifa.', '🎓'],
    advice: ['Ushauri na mwongozo', 'Andaa na chapisha ushauri kwa jamii.', '💡'],
    community: ['Jamii na mijadala', 'Pitia maswali, idhinisha na jibu wanajamii.', '🤝']
  }[adminTab];
  const tabs = adminTabs.map(([id,label]) =>
    `<button type="button" data-admin-tab="${id}" class="${adminTab === id ? 'selected' : ''}">${label}</button>`
  ).join('');

  let form = '';

  if (adminTab === 'books') {
    form = `
      <h3>${current ? 'Hariri kitabu' : 'Ongeza kitabu'}</h3>
      <form id="admin-content-form">
        <label>Jina la kitabu</label>
        <input name="title" required value="${escapeHtml(current?.title || '')}">
        <label>Mwandishi</label>
        <input name="author" value="${escapeHtml(current?.author || '')}">
        <label>Category</label>
        <select name="category">
          <option value="christian" ${current?.category === 'christian' ? 'selected' : ''}>Christian</option>
          <option value="history" ${current?.category === 'history' ? 'selected' : ''}>History</option>
          <option value="knowledge" ${current?.category === 'knowledge' ? 'selected' : ''}>Knowledge</option>
          <option value="personal" ${current?.category === 'personal' ? 'selected' : ''}>Personal Development</option>
        </select>
        <label>Maelezo mafupi</label>
        <textarea name="description" rows="2">${escapeHtml(current?.description || '')}</textarea>
        <label>Maudhui ya kitabu kwa Kiswahili (unaweza kuweka sura kwa kutumia &lt;h2&gt;)</label>
        <textarea name="content_sw" rows="8" placeholder="Andika sura na maudhui ya kitabu...">${escapeHtml(current?.content_sw || '')}</textarea>
        <label>Book content in English (optional)</label>
        <textarea name="content_en" rows="8" placeholder="Write the chapters and book content...">${escapeHtml(current?.content_en || '')}</textarea>
        <label>Lugha</label>
        <select name="language">
          <option value="sw" ${current?.language === 'sw' ? 'selected' : ''}>Kiswahili</option>
          <option value="en" ${current?.language === 'en' ? 'selected' : ''}>English</option>
        </select>
        <p class="admin-note">Vitabu vyote vinasomwa ndani ya app kwa kutumia maudhui ya maandishi. PDF hazitumiki tena kwenye mfumo huu.</p>
        <label><input name="published" type="checkbox" ${current?.published ? 'checked' : ''}> Chapisha kwa watumiaji</label>
        <button type="submit">${current ? 'Hifadhi mabadiliko' : 'Hifadhi kitabu'}</button>
        ${current ? '<button type="button" data-admin-cancel>Ghairi</button>' : ''}
      </form>
      <p class="admin-note">Chapisha PDF tu ambazo una ruhusa au leseni ya kuzisambaza.</p>`;
  }

  if (adminTab === 'lessons') {
    form = `
      <h3>${current ? 'Hariri somo' : 'Ongeza somo'}</h3>
      <form id="admin-content-form">
        <label>Kichwa cha somo</label>
        <input name="title" required value="${escapeHtml(current?.title || '')}">
        <label>Kategoria</label>
        <select name="category">
          <option value="technology" ${current?.category === 'technology' ? 'selected' : ''}>Teknolojia</option>
          <option value="business" ${current?.category === 'business' ? 'selected' : ''}>Biashara</option>
          <option value="life" ${current?.category === 'life' ? 'selected' : ''}>Maisha</option>
          <option value="relationships" ${current?.category === 'relationships' ? 'selected' : ''}>Mahusiano</option>
        </select>
        <label>Maudhui ya somo</label>
        <textarea name="content" rows="8" required>${escapeHtml(current?.content || '')}</textarea>
        <label>Lugha</label>
        <select name="language">
          <option value="sw" ${current?.language === 'sw' ? 'selected' : ''}>Kiswahili</option>
          <option value="en" ${current?.language === 'en' ? 'selected' : ''}>English</option>
        </select>
        <label><input name="published" type="checkbox" ${current?.published ? 'checked' : ''}> Chapisha kwa watumiaji</label>
        <button type="submit">${current ? 'Hifadhi mabadiliko' : 'Hifadhi somo'}</button>
        ${current ? '<button type="button" data-admin-cancel>Ghairi</button>' : ''}
      </form>`;
  }

  if (adminTab === 'advice') {
    form = `
      <h3>${current ? 'Hariri ushauri' : 'Ongeza ushauri'}</h3>
      <form id="admin-content-form">
        <label>Swali / Mada</label>
        <textarea name="question" rows="3" required>${escapeHtml(current?.question || '')}</textarea>
        <label>Jibu / Ushauri</label>
        <textarea name="answer" rows="7" required>${escapeHtml(current?.answer || '')}</textarea>
        <label>Lugha</label>
        <select name="language">
          <option value="sw" ${current?.language === 'sw' ? 'selected' : ''}>Kiswahili</option>
          <option value="en" ${current?.language === 'en' ? 'selected' : ''}>English</option>
        </select>
        <label><input name="published" type="checkbox" ${current?.published ? 'checked' : ''}> Chapisha kwa watumiaji</label>
        <button type="submit">${current ? 'Hifadhi mabadiliko' : 'Hifadhi ushauri'}</button>
        ${current ? '<button type="button" data-admin-cancel>Ghairi</button>' : ''}
      </form>`;
  }

  if (adminTab === 'community') {
    form = `<h3>Maswali ya jamii</h3><p>Idhinisha maswali yanayofaa kabla hayajaonekana kwa watumiaji.</p>`;
  }

  let records = '';

  if (adminTab === 'community') {
    records = adminRows.length ? adminRows.map(row => {
      const replies = adminCommunityReplies.filter(reply => reply.question_id === row.id);
      return `
      <article class="building-panel">
        <p><strong>${escapeHtml(row.nickname || 'Mgeni')}</strong></p>
        <p>${escapeHtml(row.question)}</p>
        <p>Status: <strong>${escapeHtml(row.status || 'pending')}</strong></p>
        ${replies.length ? `<div class="admin-community-replies"><h4>Majibu (${replies.length})</h4>${replies.map(reply => `<div class="community-reply"><strong>${escapeHtml(reply.nickname || 'Mgeni')}</strong><p>${escapeHtml(reply.reply)}</p><small>Status: ${escapeHtml(reply.status || 'pending')}</small><div class="admin-actions"><button type="button" data-community-reply-action="approved" data-id="${reply.id}">Idhinisha jibu</button><button type="button" data-community-reply-action="rejected" data-id="${reply.id}">Kataa jibu</button><button type="button" data-community-reply-delete="${reply.id}">Futa jibu</button></div></div>`).join('')}</div>` : ''}
        <div class="admin-actions">
          <button type="button" data-community-action="approved" data-id="${row.id}">Idhinisha</button>
          <button type="button" data-community-action="rejected" data-id="${row.id}">Kataa</button>
          <button type="button" data-community-delete="${row.id}">Futa</button>
        </div>
        <form data-community-reply="${row.id}">
          <input name="nickname" placeholder="Jina la Admin" value="Admin" required>
          <textarea name="reply" rows="2" placeholder="Andika jibu..." required></textarea>
          <button type="submit">Tuma jibu</button>
        </form>
      </article>`;
    }).join('') : '<p>Hakuna maswali yaliyopatikana.</p>';
  } else {
    records = adminRows.length ? adminRows.map(row => {
      const title = row.title || row.question || 'Bila kichwa';
      const description = row.description || row.content || row.answer || '';
      return `
        <article class="building-panel">
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(description).slice(0, 240)}</p>
          <p>Status: <strong>${row.published ? 'Imechapishwa' : 'Haijachapishwa'}</strong></p>
          <div class="admin-actions">
            <button type="button" data-admin-edit="${row.id}">Hariri</button>
            <button type="button" data-admin-delete="${row.id}">Futa</button>
          </div>
        </article>`;
    }).join('') : '<p>Bado hakuna taarifa. Tumia fomu kuongeza taarifa mpya.</p>';
  }

  return `
    <section class="admin-dashboard admin-workspace">
      <header class="admin-welcome-banner">
        <div class="admin-welcome-copy">
          <span class="admin-kicker"><span></span> GOOD TIME WITH · ADMIN</span>
          <h1>Dashboard ya Usimamizi</h1>
          <p>Karibu tena, <strong>${escapeHtml(adminUser?.email || 'Admin')}</strong>. Kila kitu cha kusimamia app yako kiko hapa.</p>
        </div>
        <div class="admin-welcome-art" aria-hidden="true"><img src="/icon.svg" alt=""><span>✦</span></div>
        <button type="button" id="admin-logout" class="admin-logout-button"><span>↪</span> Toka</button>
      </header>
      <div class="admin-overview-grid">
        <article class="admin-overview-card admin-overview-total"><span class="admin-overview-icon">▤</span><span class="admin-overview-label">Jumla ya taarifa</span><strong>${adminRows.length}</strong><small>${tabMeta[0]}</small></article>
        <article class="admin-overview-card admin-overview-live"><span class="admin-overview-icon">✓</span><span class="admin-overview-label">Zilizochapishwa / Kuidhinishwa</span><strong>${publishedCount}</strong><small>Zinaonekana kwa watumiaji</small></article>
        <article class="admin-overview-card admin-overview-pending"><span class="admin-overview-icon">◷</span><span class="admin-overview-label">Zinazosubiri / Rasimu</span><strong>${pendingCount}</strong><small>Zinahitaji hatua yako</small></article>
      </div>
      <div class="admin-workspace-heading"><div><span class="admin-kicker">USIMAMIZI WA MAUDHUI</span><h2>Sehemu za app</h2><p>Chagua sehemu unayotaka kusimamia.</p></div><span class="admin-live-indicator"><i></i> Admin mode</span></div>
      <nav class="admin-module-grid" aria-label="Sehemu za usimamizi">${tabs}</nav>
      <div class="admin-section-intro"><div class="admin-section-icon">${tabMeta[2]}</div><div><h2>${tabMeta[0]}</h2><p>${tabMeta[1]}</p></div></div>
      <p id="admin-status" class="admin-status-banner" role="status">${escapeHtml(adminStatus || (adminLoading ? 'Inapakia taarifa...' : ''))}</p>
      <div class="admin-management-grid">
        <section class="admin-editor-panel"><div class="admin-panel-heading"><span class="admin-panel-heading-icon">✎</span><div><h3>${current ? 'Hariri taarifa' : (adminTab === 'community' ? 'Usimamizi wa maswali' : 'Ongeza taarifa mpya')}</h3><p>${adminTab === 'community' ? 'Pitia na simamia michango ya wanajamii.' : 'Jaza taarifa hapa chini kisha hifadhi.'}</p></div></div>${form}</section>
        <section class="admin-records-panel"><div class="admin-panel-heading"><span class="admin-panel-heading-icon">▦</span><div><h3>${adminTab === 'books' ? 'Vitabu vilivyopo' : adminTab === 'lessons' ? 'Masomo yaliyopo' : adminTab === 'advice' ? 'Ushauri uliopo' : 'Maswali ya jamii'}</h3><p>Orodha ya taarifa katika sehemu hii.</p></div><span class="admin-record-count">${adminRows.length}</span></div><div class="admin-records">${adminLoading ? '<p class="admin-empty-state">Inapakia taarifa...</p>' : records}</div></section>
      </div>
      <footer class="admin-workspace-footer"><span>GOOD TIME WITH <b>·</b> ADMINISTRATION</span><span>Simamia kwa umakini. Jenga kwa ubora.</span></footer>
    </section>`;
}

async function loadAdminRows() {
  if (!adminUser || adminLoading) return;

  adminLoading = true;
  adminRows = [];
  render();

  const table = getAdminTable();
  let result;

  if (adminTab === 'community') {
    result = await supabase.from(table).select('*').order('created_at', { ascending: false });
  } else {
    result = await supabase.from(table).select('*').order('created_at', { ascending: false });
  }

  adminLoading = false;

  if (result.error) {
    adminStatus = 'Imeshindikana kupakia taarifa: ' + result.error.message;
  } else {
    adminRows = result.data || [];
    adminStatus = '';
    adminCommunityReplies = [];
    if (adminTab === 'community') {
      const repliesResult = await supabase.from('community_replies').select('*').order('created_at', { ascending: false });
      if (repliesResult.error) adminStatus = 'Maswali yamepakiwa lakini majibu hayakupakiwa: ' + repliesResult.error.message;
      else adminCommunityReplies = repliesResult.data || [];
    }
  }

  render();
}

async function saveAdminContent(form) {
  const data = new FormData(form);
  const table = getAdminTable();
  const published = data.get('published') === 'on';
  let record = { published };

  if (adminTab === 'books') {
    record = {
      title: data.get('title'),
      author: data.get('author'),
      category: data.get('category'),
      description: data.get('description'),
      language: data.get('language'),
      content_sw: data.get('content_sw') || null,
      content_en: data.get('content_en') || null,
      published
    };

    const file = data.get('pdf');

    if (file && file.size > 0) {
      if (file.type !== 'application/pdf') {
        adminStatus = 'Tafadhali chagua PDF pekee.';
        render();
        return;
      }

      const filePath = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const upload = await supabase.storage.from('library-pdfs').upload(filePath, file);

      if (upload.error) {
        adminStatus = 'PDF haikupakiwa: ' + upload.error.message;
        render();
        return;
      }

      const { data: publicData } = supabase.storage.from('library-pdfs').getPublicUrl(filePath);
      record.pdf_path = publicData.publicUrl;
    } else if (adminEditingId) {
      record.pdf_path = adminRows.find(row => row.id === adminEditingId)?.pdf_path || null;
    }
  }

  if (adminTab === 'lessons') {
    record = {
      title: data.get('title'),
      category: data.get('category'),
      content: data.get('content'),
      language: data.get('language'),
      published
    };
  }

  if (adminTab === 'advice') {
    record = {
      question: data.get('question'),
      answer: data.get('answer'),
      language: data.get('language'),
      published
    };
  }

  let result;

  if (adminEditingId) {
    result = await supabase.from(table).update(record).eq('id', adminEditingId);
  } else {
    result = await supabase.from(table).insert(record);
  }

  if (result.error) {
    adminStatus = 'Imeshindikana kuhifadhi: ' + result.error.message;
  } else {
    adminStatus = 'Taarifa imehifadhiwa kikamilifu.';
    adminEditingId = null;
  }

  await loadAdminRows();
}

async function deleteAdminRecord(id) {
  if (!confirm('Una uhakika unataka kufuta taarifa hii?')) return;

  let storageWarning = '';
  if (adminTab === 'books') {
    const book = adminRows.find(row => String(row.id) === String(id));
    const publicUrl = book?.pdf_path || '';
    const marker = '/storage/v1/object/public/library-pdfs/';
    const markerIndex = publicUrl.indexOf(marker);
    if (markerIndex >= 0) {
      const filePath = decodeURIComponent(publicUrl.slice(markerIndex + marker.length));
      const { error: storageError } = await supabase.storage.from('library-pdfs').remove([filePath]);
      if (storageError) storageWarning = ' (PDF ya zamani haikuondolewa kwenye hifadhi: ' + storageError.message + ')';
    }
  }

  const { error } = await supabase.from(getAdminTable()).delete().eq('id', id);

  if (error) {
    adminStatus = 'Imeshindikana kufuta: ' + error.message;
  } else {
    adminStatus = 'Taarifa imefutwa.' + storageWarning;
    adminEditingId = null;
  }

  await loadAdminRows();
}

async function updateCommunityStatus(id, status) {
  const { error } = await supabase
    .from('community_questions')
    .update({ status })
    .eq('id', id);

  adminStatus = error ? 'Imeshindikana kubadilisha status: ' + error.message : 'Status imebadilishwa.';
  await loadAdminRows();
}

async function deleteCommunityQuestion(id) {
  if (!confirm('Una uhakika unataka kufuta swali hili?')) return;

  const { error } = await supabase.from('community_questions').delete().eq('id', id);

  adminStatus = error ? 'Imeshindikana kufuta swali: ' + error.message : 'Swali limefutwa.';
  await loadAdminRows();
}


async function updateCommunityReplyStatus(id, status) {
  const { error } = await supabase.from('community_replies').update({ status }).eq('id', id);
  adminStatus = error ? 'Imeshindikana kubadilisha jibu: ' + error.message : 'Status ya jibu imebadilishwa.';
  await loadAdminRows();
}
async function deleteCommunityReply(id) {
  if (!confirm('Una uhakika unataka kufuta jibu hili?')) return;
  const { error } = await supabase.from('community_replies').delete().eq('id', id);
  adminStatus = error ? 'Imeshindikana kufuta jibu: ' + error.message : 'Jibu limefutwa.';
  await loadAdminRows();
}

async function replyToCommunity(form, questionId) {
  const data = new FormData(form);

  const { error } = await supabase.from('community_replies').insert({
    question_id: questionId,
    nickname: data.get('nickname'),
    reply: data.get('reply'),
    status: 'approved'
  });

  adminStatus = error ? 'Jibu halikutumwa: ' + error.message : 'Jibu limetumwa.';
  await loadAdminRows();
}

/* MAIN RENDER */

function render() {
  document.documentElement.setAttribute('data-theme', colorTheme);
  document.documentElement.classList.toggle('welcome-lock', showWelcomeScreen);
  const app = document.querySelector('#app');
  const t = copy[language];

  const cards = Object.entries(sections).map(([id, s]) => `
    <button class="service-card" data-section="${id}">
      <span class="service-icon">${s.icon}</span>
      <span class="service-title">${s[language]}</span>
      <span class="service-desc">${language === 'sw' ? s.swDesc : s.enDesc}</span>
      <span class="card-arrow">↗</span>
    </button>`).join('');

  let content;

  if (active === 'admin') {
    content = renderAdmin();
  } else if (active === 'admin-dashboard') {
    content = renderAdminDashboard();
  } else if (active === 'home') {
    content = `<div class="home-dashboard">
      <section class="hero home-hero">
        <div class="hero-copy">
          <span class="eyebrow"><span class="status-dot"></span> GOOD TIME WITH</span>
          <p class="home-greeting">${language === 'sw' ? 'KARIBU KWENYE NAFASI YAKO YA MAENDELEO' : 'WELCOME TO YOUR SPACE FOR GROWTH'}</p>
          <h1>${language === 'sw' ? 'Maarifa yanayokupa nafasi ya kukua.' : 'A better place to read, learn and grow.'}</h1>
          <p>${language === 'sw' ? 'Soma Biblia, gundua vitabu, jifunze ujuzi mpya na pata mwongozo. Safari yako ya maarifa inaanzia hapa.' : 'Explore the Bible, discover books, build new skills and find thoughtful guidance. Your learning journey starts here.'}</p>
          <div class="home-actions">
            <button class="home-primary-action" data-section="bible" type="button">${language === 'sw' ? 'Anza kusoma' : 'Start reading'} <span>→</span></button>
            <button class="home-secondary-action" data-section="library" type="button">${language === 'sw' ? 'Gundua vitabu' : 'Explore books'}</button>
          </div>
          <div class="home-trust-note"><span>✦</span> ${language === 'sw' ? 'Soma. Jifunze. Kua pamoja.' : 'Read. Learn. Grow together.'}</div>
        </div>
        <div class="hero-art home-hero-art" aria-hidden="true">
          <div class="home-art-glow"></div><div class="home-art-orbit home-art-orbit-one"></div><div class="home-art-orbit home-art-orbit-two"></div>
          <div class="home-book-stack"><div class="home-book-back"></div><div class="home-book-front"><span class="home-book-spark">✦</span><span class="home-book-icon">📖</span><strong>GROW<br>&amp; GLOW</strong><small>GOOD TIME WITH</small></div></div>
          <span class="home-float home-float-one">✧</span><span class="home-float home-float-two">✦</span>
          <div class="home-art-caption"><span class="home-art-caption-icon">♡</span><span><strong>${language === 'sw' ? 'Ukuaji wa kila siku' : 'Everyday growth'}</strong><small>${language === 'sw' ? 'Hatua moja kwa wakati' : 'One step at a time'}</small></span></div>
        </div>
      </section>
      <section class="home-shortcuts" aria-label="Quick access">
        <button class="home-shortcut" data-section="bible" type="button"><span class="shortcut-icon">📖</span><span><strong>${language === 'sw' ? 'Biblia' : 'Bible'}</strong><small>${language === 'sw' ? 'Soma na tafakari' : 'Read and reflect'}</small></span><b>↗</b></button>
        <button class="home-shortcut" data-section="library" type="button"><span class="shortcut-icon">📚</span><span><strong>${language === 'sw' ? 'Maktaba' : 'Library'}</strong><small>${language === 'sw' ? 'Vitabu vya maarifa' : 'Books and knowledge'}</small></span><b>↗</b></button>
        <button class="home-shortcut" data-section="learning" type="button"><span class="shortcut-icon">✦</span><span><strong>${language === 'sw' ? 'Kujifunza' : 'Learning'}</strong><small>${language === 'sw' ? 'Panua ujuzi wako' : 'Build your skills'}</small></span><b>↗</b></button>
        <button class="home-shortcut" data-section="community" type="button"><span class="shortcut-icon">🤝</span><span><strong>${language === 'sw' ? 'Jamii' : 'Community'}</strong><small>${language === 'sw' ? 'Jifunze pamoja' : 'Grow together'}</small></span><b>↗</b></button>
      </section>
      <section id="services" class="services-section home-services">
        <div class="section-heading"><div><span class="eyebrow">${language === 'sw' ? 'GUNDUA NA UJIFUNZE' : 'DISCOVER & EXPLORE'}</span><h2>${language === 'sw' ? 'Kila kitu muhimu, sehemu moja.' : 'Everything you need, in one place.'}</h2><p class="home-section-subtitle">${language === 'sw' ? 'Chagua sehemu unayotaka kuanza nayo leo.' : 'Choose where you would like to begin today.'}</p></div></div>
        <div class="service-grid">${cards}</div>
      </section>
      <section class="home-bottom-callout"><div class="callout-mark">✦</div><div><strong>${language === 'sw' ? 'Ukuaji ni safari, si mashindano.' : 'Growth is a journey, not a race.'}</strong><p>${language === 'sw' ? 'Chukua muda wako. Kila ukurasa unaosoma na kila jambo unalojifunza ni hatua mbele.' : 'Take your time. Every page you read and every new thing you learn is a step forward.'}</p></div><button type="button" data-section="advice">${language === 'sw' ? 'Pata mwongozo' : 'Find guidance'} →</button></section>
    </div>`;
  } else if (active === 'bible') {
    content = renderBible(t);
  } else if (active === 'library') {loadLibraryBooks();
    content = renderLibrary(t);
 } else if (active === 'learning') {
    content = renderLearning(t);
} else if (active === 'advice') {
    content = renderAdvice(t);
  } else if (active === 'community') {
    content = renderCommunity(t);
  } else if (active === 'space' && currentUser) {
  if (!savedBooksLoaded && !savedBooksLoading) loadSavedBooks();
  if (!savedArchiveBooksLoaded && !savedArchiveBooksLoading) loadSavedArchiveBooks();
  content = `
    <section class="section-page">
      <div class="section-symbol">👤</div>
      <h1>${language === 'sw' ? 'Sehemu Yangu' : 'My Profile'}</h1>
      <p>${escapeHtml(currentUser.email || '')}</p>

      <div class="building-panel">
        <h2>${language === 'sw' ? 'Akaunti Yangu' : 'My Account'}</h2>
        <p>${language === 'sw' ? 'Umeingia kikamilifu.' : 'You are successfully signed in.'}</p>
      </div>

      <div class="building-panel">
        <h2>📚 ${language === 'sw' ? 'Vitabu Vyangu' : 'My Books'}</h2>
        <p>${language === 'sw' ? 'Vitabu ulivyohifadhi ili uendelee kusoma baadaye.' : 'Books you saved to continue reading later.'}</p>
        ${savedBooksLoading ? '<p>Inapakia...</p>' : ''}
        ${savedBooksMessage ? `<p>${escapeHtml(savedBooksMessage)}</p>` : ''}
        <div class="library-books" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;">
          ${savedBooks.length ? savedBooks.map(book => `
            <div class="service-card" style="padding:16px;border:1px solid #e0e8e2;border-radius:14px;">
              <button type="button" data-open-saved-book="${escapeHtml(book.id)}" style="display:block;width:100%;border:0;background:transparent;text-align:left;cursor:pointer;">
                <div style="font-size:34px;">📘</div>
                <strong>${escapeHtml(book.title || '')}</strong>
                <span style="display:block;font-size:13px;color:#718078;">${escapeHtml(book.author || '')}</span>
              </button>
              <button type="button" data-remove-saved-book="${escapeHtml(book.id)}" style="margin-top:10px;padding:8px 12px;border:1px solid #d8e2dc;border-radius:8px;background:white;cursor:pointer;">
                ${language === 'sw' ? 'Ondoa kwenye Vitabu Vyangu' : 'Remove from My Books'}
              </button>
            </div>
          `).join('') : (!savedBooksLoading ? `<p>${language === 'sw' ? 'Bado hujahifadhi kitabu. Fungua kitabu Maktabani kisha bonyeza “Hifadhi kwenye My Profile”.' : 'You have not saved any books yet. Open a book in the Library and choose “Save to My Profile”.'}</p>` : '')}
        </div>
      </div>

      <div class="building-panel">
        <h2>🌐 ${language === 'sw' ? 'Viungo vya Vitabu Vyangu' : 'My External Book Links'}</h2>
        <p>${language === 'sw' ? 'Viungo vya vitabu ulivyohifadhi kutoka vyanzo vingine. Vitafunguka kwenye tovuti za watoa vitabu.' : 'Book links you saved from other sources. They open on the providers’ websites.'}</p>
        ${savedArchiveBooksLoading ? '<p>Inapakia...</p>' : ''}
        ${savedArchiveBooksMessage ? '<p>' + escapeHtml(savedArchiveBooksMessage) + '</p>' : ''}
        <div class="library-saved-external-list">
          ${savedArchiveBooks.length ? savedArchiveBooks.map(book => '<article><div><strong>' + escapeHtml(book.title) + '</strong><small>' + escapeHtml(book.creator || '') + ' · ' + (book.language === 'sw' ? 'Kiswahili' : 'English') + '</small></div><a href="' + escapeHtml(book.item_url) + '" target="_blank" rel="noopener noreferrer">' + (language === 'sw' ? 'Fungua ↗' : 'Open ↗') + '</a><button type="button" data-remove-archive="' + escapeHtml(book.id) + '">' + (language === 'sw' ? 'Ondoa' : 'Remove') + '</button></article>').join('') : (!savedArchiveBooksLoading ? '<p>' + (language === 'sw' ? 'Bado hujahifadhi viungo vya vitabu vya nje.' : 'No external book links saved yet.') + '</p>' : '')}
        </div>
      </div>

      <button id="user-logout-button">${language === 'sw' ? 'Toka kwenye akaunti' : 'Sign Out'}</button>
    </section>
  `;

} else if (active === 'space') {

  if (isPasswordRecovery) {
    content = `
      <section class="section-page">
        <h1>Reset Password</h1>
        <p>Weka nenosiri lako jipya.</p>

        <form id="user-reset-form" class="building-panel">
          <input id="user-new-password" type="password"
            placeholder="Nenosiri jipya" minlength="6" required>
          <button type="submit">Badilisha Nenosiri</button>
        </form>

        <p id="user-auth-message"></p>
      </section>
    `;

  } else if (currentUser) {
    content = `
      <section class="section-page">
        <div class="section-symbol">👤</div>
        <h1>${language === 'sw' ? 'Karibu Sehemu Yangu' : 'Welcome to My Space'}</h1>

        <div class="building-panel">
          <h2>${language === 'sw' ? 'Akaunti Yangu' : 'My Account'}</h2>
          <p>${currentUser.email}</p>
          <p>${language === 'sw' ? 'Umeingia kikamilifu.' : 'You are signed in.'}</p>

          <button id="user-logout-button">
            ${language === 'sw' ? 'Toka kwenye akaunti' : 'Log Out'}
          </button>
        </div>
      </section>
    `;

  } else {
    content = `
      <section class="section-page">
        <div class="section-symbol">👤</div>
        <h1>${language === 'sw' ? 'Sehemu Yangu' : 'My Space'}</h1>

        <div class="building-panel">
          <h2>${language === 'sw' ? 'Ingia kwenye akaunti' : 'Sign In'}</h2>

          <form id="user-login-form">
            <input id="user-login-email" type="email"
              placeholder="Email" required>
            <input id="user-login-password" type="password"
              placeholder="${language === 'sw' ? 'Nywila' : 'Password'}" required>

            <button type="submit">Sign In / Ingia</button>
          </form>

          <p>
            <a href="#" id="forgot-password-link">
              ${language === 'sw' ? 'Umesahau nenosiri?' : 'Forgot Password?'}
            </a>
          </p>

          <form id="forgot-password-form" style="display:none;">
            <input id="forgot-password-email" type="email"
              placeholder="Email yako" required>
            <button type="submit">Tuma link ya kubadilisha nenosiri</button>
          </form>
        </div>

        <div class="building-panel">
          <h2>${language === 'sw' ? 'Tengeneza akaunti mpya' : 'Create Account'}</h2>

          <form id="user-signup-form">
            <input id="user-signup-name" type="text"
              placeholder="${language === 'sw' ? 'Jina lako kamili' : 'Full name'}" required>

            <input id="user-signup-email" type="email"
              placeholder="Email" required>

            <input id="user-signup-password" type="password"
              minlength="6"
              placeholder="${language === 'sw' ? 'Tengeneza nywila (angalau herufi 6)' : 'Create password (at least 6 characters)'}"
              required>

            <button type="submit">Sign Up / Jisajili</button>
          </form>
        </div>

        <p id="user-auth-message"></p>
      </section>
    `;
  }
}

  app.innerHTML = `
    <header class="topbar">
      <button class="brand" data-section="home" aria-label="Good Time With home">
        <span class="brand-mark"><img src="/icon.svg" alt="" width="42" height="42"></span>
        <span class="brand-name">Good Time <b>With</b><small>${t.tagline}</small></span>
      </button>
      <nav class="desktop-nav" aria-label="Main navigation">
        <button data-section="home" class="${active === 'home' ? 'selected' : ''}">${t.home}</button>
        ${Object.entries(sections).map(([id,s]) => `<button data-section="${id}" class="${active === id ? 'selected' : ''}">${s[language]}</button>`).join('')}
      </nav>
      <div class="topbar-actions">
        <button id="theme-toggle" class="theme-button" type="button" aria-label="${colorTheme === 'dark' ? (language === 'sw' ? 'Washa mwanga' : 'Switch to light mode') : (language === 'sw' ? 'Washa hali ya giza' : 'Switch to dark mode')}" title="${colorTheme === 'dark' ? (language === 'sw' ? 'Hali ya mwanga' : 'Light mode') : (language === 'sw' ? 'Hali ya giza' : 'Dark mode')}">${colorTheme === 'dark' ? '☀️' : '🌙'} <span>${colorTheme === 'dark' ? (language === 'sw' ? 'Mwanga' : 'Light') : (language === 'sw' ? 'Giza' : 'Dark')}</span></button>
        ${active.startsWith('admin') ? '' : `<button id="language" class="language-button" aria-label="Change language">${language === 'sw' ? 'SW' : 'EN'} <span>⌄</span></button>`}
      </div>
    </header>
    <main>${content}</main>
    <footer><span>© ${new Date().getFullYear()} Good Time With</span><span>${t.footer}</span></footer>
    <nav class="mobile-nav" aria-label="Mobile navigation">
      <button data-section="home" class="${active === 'home' ? 'selected' : ''}" title="${t.home}"><span>⌂</span>${language === 'sw' ? 'Mwanzo' : 'Home'}</button>
      <button data-section="bible" class="${active === 'bible' ? 'selected' : ''}" title="${sections.bible[language]}"><span>📖</span>${language === 'sw' ? 'Biblia' : 'Bible'}</button>
      <button data-section="library" class="${active === 'library' ? 'selected' : ''}" title="${sections.library[language]}"><span>📚</span>${language === 'sw' ? 'Maktaba' : 'Library'}</button>
      <button data-section="learning" class="${active === 'learning' ? 'selected' : ''}" title="${sections.learning[language]}"><span>🎓</span>${language === 'sw' ? 'Masomo' : 'Learn'}</button>
      <button data-section="advice" class="${active === 'advice' ? 'selected' : ''}" title="${sections.advice[language]}"><span>💡</span>${language === 'sw' ? 'Ushauri' : 'Advice'}</button>
      <button data-section="community" class="${active === 'community' ? 'selected' : ''}" title="${sections.community[language]}"><span>🤝</span>${language === 'sw' ? 'Jamii' : 'Community'}</button>
      <button data-section="space" class="${active === 'space' ? 'selected' : ''}" title="${sections.space[language]}"><span>👤</span>${language === 'sw' ? 'Akaunti' : 'Account'}</button>

    </nav>
    ${showWelcomeScreen ? `
      <section class="welcome-screen" id="welcome-screen" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
        <div class="welcome-orbit welcome-orbit-one"></div>
        <div class="welcome-orbit welcome-orbit-two"></div>
        <div class="welcome-glow"></div>
        <div class="welcome-content">
          <div class="welcome-brand">
            <span class="welcome-logo"><img src="/icon.svg" alt="Good Time With logo"></span>
            <span class="welcome-brand-name">GOOD TIME <b>WITH</b></span>
          </div>
          <div class="welcome-art" aria-hidden="true">
            <div class="welcome-art-ring"></div>
            <div class="welcome-book"><span>✦</span><span>📖</span></div>
            <span class="welcome-spark welcome-spark-one">✧</span>
            <span class="welcome-spark welcome-spark-two">✦</span>
            <span class="welcome-spark welcome-spark-three">✧</span>
          </div>
          <p class="welcome-kicker">${language === 'sw' ? 'SOMA  ·  JIFUNZE  ·  KUA' : 'READ  ·  LEARN  ·  GROW'}</p>
          <h1 id="welcome-title">WELCOME TO<br><span>GOOD TIME WITH</span></h1>
          <p class="welcome-description">${language === 'sw' ? 'Karibu kwenye nafasi ya kusoma, kujifunza, kupata mwongozo na kukua pamoja.' : 'A welcoming space to read, learn, find guidance and grow together.'}</p>
          <button class="welcome-enter" id="welcome-enter" type="button">
            ${language === 'sw' ? 'Anza safari' : 'Explore the experience'} <span aria-hidden="true">→</span>
          </button>
          <div class="welcome-footer"><span>THOUGHTFUL MOMENTS. MEANINGFUL GROWTH.</span><span>EST. 2026</span></div>
        </div>
      </section>
    ` : ''}
`;

  bindBibleControls();

  /* ADMIN LOGIN EVENTS */
  if (active === 'admin') {
    const form = document.querySelector('#admin-login-form');

    if (form) {
      form.addEventListener('submit', async event => {
        event.preventDefault();

        const email = document.querySelector('#admin-email').value;
        const password = document.querySelector('#admin-password').value;
        const message = document.querySelector('#admin-message');

        message.textContent = 'Inaingia...';

        const { data, error } = await supabase.auth.signInWithPassword({ email, password });

        if (error) {
          message.textContent = 'Kosa: ' + error.message;
          return;
        }

        const { data: admin, error: adminError } = await supabase
          .from('admin_users')
          .select('user_id')
          .eq('user_id', data.user.id)
          .maybeSingle();

        if (adminError || !admin) {
          await supabase.auth.signOut();
          message.textContent = 'Kosa la Admin: ' + (adminError?.message || 'Rekodi haijapatikana');
return;
        }

        adminUser = data.user;
        adminStatus = '';
        adminTab = 'books';
        adminEditingId = null;
        active = 'admin-dashboard';
        render();
        loadAdminRows();
      });
    }
  }

 
/* USER AUTHENTICATION EVENTS */

if (active === 'space') {

  const message = app.querySelector('#user-auth-message');

  // SIGN IN
  const loginForm = app.querySelector('#user-login-form');

  if (loginForm) {
    loginForm.addEventListener('submit', async event => {
      event.preventDefault();

      const email = app.querySelector('#user-login-email').value.trim();
      const password = app.querySelector('#user-login-password').value;

      message.textContent = 'Inaingia...';

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        message.textContent = 'Imeshindikana kuingia: ' + error.message;
        return;
      }

      currentUser = data.user;
      isPasswordRecovery = false;
      if (pendingReplyQuestionId) {
        openReplyQuestionId = pendingReplyQuestionId;
        pendingReplyQuestionId = null;
        active = 'community';
      }
      render();
    });
  }

  // SIGN UP
  const signupForm = app.querySelector('#user-signup-form');

  if (signupForm) {
    signupForm.addEventListener('submit', async event => {
      event.preventDefault();

      const fullName = app.querySelector('#user-signup-name').value.trim();
      const email = app.querySelector('#user-signup-email').value.trim();
      const password = app.querySelector('#user-signup-password').value;

      message.textContent = 'Tunasajili akaunti...';

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName }
        }
      });

      if (error) {
        message.textContent = 'Usajili umeshindikana: ' + error.message;
        return;
      }

      currentUser = data.session ? data.user : null;

      if (data.session) {
        if (pendingReplyQuestionId) {
          openReplyQuestionId = pendingReplyQuestionId;
          pendingReplyQuestionId = null;
          active = 'community';
        }
        render();
      } else {
        message.textContent =
          'Akaunti imetengenezwa. Tafadhali thibitisha email yako.';
      }
    });
  }

  // FORGOT PASSWORD: SHOW FORM
  const forgotLink = app.querySelector('#forgot-password-link');
  const forgotForm = app.querySelector('#forgot-password-form');

  if (forgotLink && forgotForm) {
    forgotLink.addEventListener('click', event => {
      event.preventDefault();
      forgotForm.style.display = 'block';
    });
  }

  // SEND PASSWORD RESET EMAIL
  if (forgotForm) {
    forgotForm.addEventListener('submit', async event => {
      event.preventDefault();

      const email = app.querySelector('#forgot-password-email').value.trim();

      message.textContent = 'Tunatuma link ya kubadilisha nenosiri...';

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin
      });

      if (error) {
        message.textContent = 'Imeshindikana: ' + error.message;
        return;
      }

      message.textContent =
        'Link ya kubadilisha nenosiri imetumwa. Angalia email yako.';
    });
  }

  // SAVE NEW PASSWORD
  const resetForm = app.querySelector('#user-reset-form');

  if (resetForm) {
    resetForm.addEventListener('submit', async event => {
      event.preventDefault();

      const password = app.querySelector('#user-new-password').value;

      message.textContent = 'Tunabadilisha nenosiri...';

      const { error } = await supabase.auth.updateUser({
        password
      });

      if (error) {
        message.textContent = 'Imeshindikana: ' + error.message;
        return;
      }

      isPasswordRecovery = false;
      message.textContent = 'Nenosiri limebadilishwa kikamilifu.';
      render();
    });
  }

  // LOG OUT
  const logoutButton = app.querySelector('#user-logout-button');

  if (logoutButton) {
    logoutButton.addEventListener('click', async () => {
      const { error } = await supabase.auth.signOut();

      if (error) {
        alert('Imeshindikana kutoka: ' + error.message);
        return;
      }

      currentUser = null;
      isPasswordRecovery = false;
      active = 'space';
      render();
    });
  }
}
 /* ADMIN DASHBOARD EVENTS */
  if (active === 'admin-dashboard') {
    const logout = document.querySelector('#admin-logout');

    if (logout) {
      logout.addEventListener('click', async () => {
        await supabase.auth.signOut();
        adminUser = null;
        adminRows = [];
        adminEditingId = null;
        active = 'admin';
        render();
      });
    }

    app.querySelectorAll('[data-admin-tab]').forEach(button => {
      button.addEventListener('click', () => {
        adminTab = button.dataset.adminTab;
        adminRows = [];
        adminEditingId = null;
        adminStatus = '';
        render();
        loadAdminRows();
      });
    });

    const contentForm = document.querySelector('#admin-content-form');

    if (contentForm) {
      contentForm.addEventListener('submit', async event => {
        event.preventDefault();
        const submitButton = contentForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.disabled = true;
        adminStatus = 'Inahifadhi...';
        await saveAdminContent(contentForm);
      });
    }

    app.querySelectorAll('[data-admin-edit]').forEach(button => {
      button.addEventListener('click', () => {
        adminEditingId = button.dataset.adminEdit;
        render();
      });
    });

    app.querySelectorAll('[data-admin-delete]').forEach(button => {
      button.addEventListener('click', () => deleteAdminRecord(button.dataset.adminDelete));
    });

    app.querySelectorAll('[data-admin-cancel]').forEach(button => {
      button.addEventListener('click', () => {
        adminEditingId = null;
        render();
      });
    });

    app.querySelectorAll('[data-community-action]').forEach(button => {
      button.addEventListener('click', () => {
        updateCommunityStatus(button.dataset.id, button.dataset.communityAction);
      });
    });

    app.querySelectorAll('[data-community-delete]').forEach(button => {
      button.addEventListener('click', () => deleteCommunityQuestion(button.dataset.communityDelete));
    });
    app.querySelectorAll('[data-community-reply-action]').forEach(button => {
      button.addEventListener('click', () => updateCommunityReplyStatus(button.dataset.id, button.dataset.communityReplyAction));
    });
    app.querySelectorAll('[data-community-reply-delete]').forEach(button => {
      button.addEventListener('click', () => deleteCommunityReply(button.dataset.communityReplyDelete));
    });

    app.querySelectorAll('[data-community-reply]').forEach(form => {
      form.addEventListener('submit', event => {
        event.preventDefault();
        replyToCommunity(form, form.dataset.communityReply);
      });
    });
  }

  /* LIBRARY EVENTS — delegated click handling */
  app.onclick = event => {
    const categoryButton = event.target.closest('[data-library-category]');
    if (categoryButton) {
      event.preventDefault();
      libraryCategory = categoryButton.dataset.libraryCategory || 'all';
      render();
      return;
    }

    const replyButton = event.target.closest('[data-community-reply-open]');
    if (replyButton) {
      event.preventDefault();
      const questionId = replyButton.dataset.communityReplyOpen;
      if (!currentUser) {
        pendingReplyQuestionId = questionId;
        active = 'space';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      openReplyQuestionId = questionId;
      render();
      const replyBox = app.querySelector(`.community-reply-form[data-question-id="${questionId}"] textarea[name="reply"]`);
      if (replyBox) replyBox.focus();
      return;
    }

    const externalReadButton = event.target.closest('[data-open-external-book]');
    if (externalReadButton) {
      event.preventDefault();
      libraryExternalOpenIndex = Number(externalReadButton.dataset.openExternalBook);
      libraryOpenBook = null;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (event.target.closest('#library-external-back, #library-external-back-bottom')) {
      event.preventDefault();
      libraryExternalOpenIndex = null;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const saveArchiveButton = event.target.closest('[data-save-archive]');
    if (saveArchiveButton) {
      event.preventDefault();
      saveArchiveBook(saveArchiveButton.dataset.saveArchive);
      return;
    }

    const removeArchiveButton = event.target.closest('[data-remove-archive]');
    if (removeArchiveButton) {
      event.preventDefault();
      removeSavedArchiveBook(removeArchiveButton.dataset.removeArchive);
      return;
    }

    const saveOfflineButton = event.target.closest('[data-save-offline]');
    if (saveOfflineButton) {
      event.preventDefault();
      saveBookOffline(saveOfflineButton.dataset.saveOffline);
      return;
    }

    const removeOfflineButton = event.target.closest('[data-remove-offline]');
    if (removeOfflineButton) {
      event.preventDefault();
      removeBookOffline(removeOfflineButton.dataset.removeOffline);
      return;
    }

    const openOfflineButton = event.target.closest('[data-open-offline-book]');
    if (openOfflineButton) {
      event.preventDefault();
      const index = Number(openOfflineButton.dataset.openOfflineBook);
      if (Number.isInteger(index) && libraryBooks[index]) {
        libraryOpenBook = index;
        libraryOpenChapter = getBookReadingProgress(libraryBooks[index].id);
        render();
      }
      return;
    }

    const saveButton = event.target.closest('[data-save-book]');
    if (saveButton) {
      event.preventDefault();
      saveBookToProfile(saveButton.dataset.saveBook);
      return;
    }

    const openSavedButton = event.target.closest('[data-open-saved-book]');
    if (openSavedButton) {
      event.preventDefault();
      const savedBook = savedBooks.find(book => String(book.id) === String(openSavedButton.dataset.openSavedBook));
      if (savedBook) {
        const index = libraryBooks.findIndex(book => String(book.id) === String(savedBook.id));
        if (index < 0) {
          libraryBooks.push({ ...savedBook, sw: savedBook.content_sw || savedBook.description || '', en: savedBook.content_en || savedBook.description || '', isUploaded: true });
        }
        learningOpenBook = savedBook.id;
        learningOpenArticle = null;
        active = 'learning';
        render();
      }
      return;
    }

    const removeSavedButton = event.target.closest('[data-remove-saved-book]');
    if (removeSavedButton) {
      event.preventDefault();
      removeSavedBook(removeSavedButton.dataset.removeSavedBook);
      return;
    }

    const chapterNavButton = event.target.closest('[data-library-prev-chapter], [data-library-next-chapter]');
    if (chapterNavButton && libraryOpenBook !== null) {
      event.preventDefault();
      const openedBook = libraryBooks[Number(libraryOpenBook)];
      const selectedContent = language === 'sw'
        ? (openedBook?.content_sw || openedBook?.content_en || '')
        : (openedBook?.content_en || openedBook?.content_sw || '');
      const chapterCount = [...selectedContent.matchAll(/<h2>(.*?)<\/h2>/gi)].length;
      const direction = chapterNavButton.hasAttribute('data-library-next-chapter') ? 1 : -1;
      libraryOpenChapter = Math.max(0, Math.min(chapterCount - 1, Number(libraryOpenChapter || 0) + direction));
      if (openedBook?.id) setBookReadingProgress(openedBook.id, libraryOpenChapter);
      render();
      setTimeout(() => {
        const target = document.getElementById('library-chapter-' + libraryOpenChapter);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }

    const chapterSummary = event.target.closest('details[id^="library-chapter-"] > summary');
    if (chapterSummary && libraryOpenBook !== null) {
      const chapterDetails = chapterSummary.parentElement;
      const chapterIndex = Number((chapterDetails?.id || '').replace('library-chapter-', ''));
      if (Number.isFinite(chapterIndex)) {
        libraryOpenChapter = chapterIndex;
        const openedBook = libraryBooks[Number(libraryOpenBook)];
        if (openedBook?.id) setBookReadingProgress(openedBook.id, chapterIndex);
      }
    }

    const chapterLink = event.target.closest('a[href^="#library-chapter-"]');
    if (chapterLink && libraryOpenBook !== null) {
      const chapterIndex = Number((chapterLink.getAttribute('href') || '').replace('#library-chapter-', ''));
      libraryOpenChapter = chapterIndex;
      const openedBook = libraryBooks[Number(libraryOpenBook)];
      if (openedBook?.id) setBookReadingProgress(openedBook.id, chapterIndex);
    }
    const bookButton = event.target.closest('[data-library-book]');
    if (bookButton) {
      event.preventDefault();
      libraryOpenBook = Number(bookButton.dataset.libraryBook);
      libraryOpenChapter = getBookReadingProgress(libraryBooks[libraryOpenBook]?.id);
      render();
      return;
    }

    if (event.target.closest('#library-back')) {
      event.preventDefault();
      libraryOpenBook = null;
      render();
    }
  };

  if (active === 'library' && libraryOpenBook === null) {
    const librarySearchInput = app.querySelector('#library-search');
    if (librarySearchInput) {
      librarySearchInput.addEventListener('input', () => {
        librarySearch = librarySearchInput.value;
        const cursor = librarySearchInput.selectionStart;
        render();
        const nextInput = app.querySelector('#library-search');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(cursor, cursor);
        }
      });
    }
  }

  if (active === 'library' && libraryOpenBook !== null) {
    const openedBook = libraryBooks[Number(libraryOpenBook)];
    const headings = [...app.querySelectorAll('[data-library-reader-section]')];
    window.onscroll = () => {
      if (!openedBook || !headings.length) return;
      let visibleIndex = 0;
      headings.forEach((heading, index) => {
        if (heading.getBoundingClientRect().top <= 190) visibleIndex = index;
      });
      if (visibleIndex !== Number(libraryOpenChapter || 0)) {
        libraryOpenChapter = visibleIndex;
        setBookReadingProgress(openedBook.id, visibleIndex);
      }
    };
    if (openedBook && headings.length) {
      const savedIndex = getBookReadingProgress(openedBook.id);
      libraryOpenChapter = savedIndex;
      setTimeout(() => {
        const target = document.getElementById('library-reader-section-' + savedIndex);
        if (target && savedIndex > 0) target.scrollIntoView({ block: 'start' });
      }, 80);
    }
  } else if (active !== 'learning') {
    window.onscroll = null;
  }

  /* LEARNING EVENTS */
  if (active === 'learning') {
    app.querySelectorAll('[data-learning-category]').forEach(button => {
      button.addEventListener('click', () => {
        learningCategory = button.dataset.learningCategory;
        render();
      });
    });

    app.querySelectorAll('[data-learning-article]').forEach(button => {
      button.addEventListener('click', () => {
        learningOpenArticle = button.dataset.learningArticle;
        learningOpenBook = null;
        render();
      });
    });

    app.querySelectorAll('[data-learning-book]').forEach(button => {
      button.addEventListener('click', () => {
        learningOpenBook = button.dataset.learningBook;
        learningOpenArticle = null;
        libraryOpenChapter = getBookReadingProgress(learningOpenBook);
        render();
        setTimeout(() => {
          const target = document.getElementById('learning-book-section-' + libraryOpenChapter);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      });
    });

    if (learningOpenBook !== null) {
      const openedBook = libraryBooks.find(book => String(book.id) === String(learningOpenBook));
      const headings = [...app.querySelectorAll('[data-learning-book-section]')];
      window.onscroll = () => {
        if (!openedBook || !headings.length) return;
        let visibleIndex = 0;
        headings.forEach((heading, index) => {
          if (heading.getBoundingClientRect().top <= 190) visibleIndex = index;
        });
        if (visibleIndex !== Number(libraryOpenChapter || 0)) {
          libraryOpenChapter = visibleIndex;
          setBookReadingProgress(openedBook.id, visibleIndex);
        }
      };
    } else {
      window.onscroll = null;
    }

    const search = app.querySelector('#learning-search');

    if (search) {
      search.addEventListener('input', () => {
        learningSearch = search.value;
        const position = search.selectionStart;
        render();
        const nextSearch = app.querySelector('#learning-search');
        nextSearch.focus();
        nextSearch.setSelectionRange(position, position);
      });
    }

    const back = app.querySelector('#learning-back');

    if (back) {
      back.addEventListener('click', () => {
        learningOpenArticle = null;
        learningOpenBook = null;
        window.onscroll = null;
        render();
      });
    }
  }


  // Community forms are rendered asynchronously; handle their submit events
  // at the app container so newly loaded reply forms always work.
  app.onsubmit = async event => {
    const questionForm = event.target.closest('#community-question-form');
    const replyForm = event.target.closest('.community-reply-form');
    if (!questionForm && !replyForm) return;
    event.preventDefault();
    const form = questionForm || replyForm;
    const submit = form.querySelector('button[type="submit"]');
    if (submit) submit.disabled = true;
    if (questionForm) await submitCommunityQuestion(form);
    else await submitCommunityReply(form);
    if (submit) submit.disabled = false;
  };

  /* GENERAL NAVIGATION */
  app.querySelectorAll('[data-section]').forEach(button => {
    button.addEventListener('click', () => {
      active = button.dataset.section;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  const welcomeEnter = app.querySelector('#welcome-enter');
  if (welcomeEnter) {
    welcomeEnter.addEventListener('click', () => {
      showWelcomeScreen = false;
      document.documentElement.classList.remove('welcome-lock');
      const welcomeScreen = app.querySelector('#welcome-screen');
      if (welcomeScreen) {
        welcomeScreen.classList.add('welcome-screen-leaving');
        window.setTimeout(() => welcomeScreen.remove(), 650);
      }
    });
  }

  const themeButton = app.querySelector('#theme-toggle');
  if (themeButton) {
    themeButton.addEventListener('click', () => {
      colorTheme = colorTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('gtw-theme', colorTheme);
      render();
    });
  }

  const languageButton = app.querySelector('#language');

  if (languageButton) {
    languageButton.addEventListener('click', () => {
      language = language === 'sw' ? 'en' : 'sw';
      localStorage.setItem('gtw-language', language);
      render();
    });
  }

}

function renderAdvice(t) {
  const isSw = language === 'sw';

  setTimeout(() => loadAdvice(), 300);

  return `
    <section class="section-page">
      <button class="back-button" data-section="home">
        ← ${isSw ? 'Rudi mwanzo' : 'Back home'}
      </button>

      <div class="section-symbol">💡</div>
      <h1>${isSw ? 'Ushauri na Mwongozo' : 'Advice & Guidance'}</h1>
      <p class="section-description">
        ${isSw
          ? 'Soma ushauri na pata mwongozo kuhusu maisha, kazi, biashara, mahusiano na mambo mengine.'
          : 'Read advice and get guidance about life, work, business, relationships and more.'}
      </p>

      <div id="advice-list">
        <p>${isSw ? 'Inapakia ushauri...' : 'Loading advice...'}</p>
      </div>
    </section>
  `;
}

async function loadAdvice() {
  const list = document.getElementById('advice-list');
  if (!list) return;

  const isSw = language === 'sw';

  try {
    const { data, error } = await supabase
      .from('advice')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false });

    if (error) throw error;

    const items = (data || []).filter(item =>
      item.language === language || !item.language
    );

    if (items.length === 0) {
      list.innerHTML = `
        <div class="building-panel">
          <h2>${isSw ? 'Hakuna ushauri bado' : 'No advice yet'}</h2>
          <p>${isSw ? 'Hakuna ushauri uliochapishwa.' : 'No published advice yet.'}</p>
        </div>`;
      return;
    }

    list.innerHTML = items.map(item => `
      <article class="building-panel" style="margin:16px 0;padding:20px;">
        <h2>${escapeHtml(item.question || '')}</h2>
        <p>${escapeHtml(item.answer || '')}</p>
      </article>
    `).join('');

  } catch (error) {
    console.error('Advice loading error:', error);
    list.innerHTML = `
      <div class="building-panel">
        <h2>${isSw ? 'Imeshindikana kupakia ushauri' : 'Could not load advice'}</h2>
        <p>${escapeHtml(error.message || 'Unknown error')}</p>
      </div>`;
  }
}



function renderCommunity(t) {
  const isSw = language === 'sw';
  setTimeout(() => loadCommunity(), 0);
  return `
    <section class="section-page community-page">
      <button class="back-button" data-section="home">← ${t.back}</button>
      <span class="eyebrow">GOOD TIME WITH · COMMUNITY</span>
      <h1>${isSw ? 'Jamii ya Good Time With' : 'Good Time With Community'}</h1>
      <p class="section-description">${isSw ? 'Uliza swali bila akaunti. Ili kujibu mjadala, ingia au fungua akaunti ya Good Time With.' : 'Ask a question without an account. To reply to a discussion, log in or create a Good Time With account.'}</p>
      <div class="community-compose panel">
        <h2>${isSw ? 'Shiriki swali lako' : 'Share your question'}</h2>
        <form id="community-question-form">
          <label>${isSw ? 'Jina (hiari)' : 'Name (optional)'}</label>
          <input name="nickname" maxlength="60" placeholder="${isSw ? 'Andika jina au acha wazi' : 'Enter a name or leave blank'}">
          <label>${isSw ? 'Swali au mada yako' : 'Your question or topic'}</label>
          <textarea name="question" rows="4" maxlength="2000" required placeholder="${isSw ? 'Andika swali lako hapa...' : 'Write your question here...'}"></textarea>
          <button type="submit">${isSw ? 'Tuma swali' : 'Submit question'}</button>
          <p id="community-message" role="status"></p>
        </form>
      </div>
      <div class="community-feed">
        <div class="section-heading"><div><span class="eyebrow">${isSw ? 'MAJADILIANO' : 'DISCUSSIONS'}</span><h2>${isSw ? 'Maswali ya jamii' : 'Community questions'}</h2></div></div>
        <div id="community-list"><p>${isSw ? 'Inapakia maswali...' : 'Loading questions...'}</p></div>
      </div>
    </section>`;
}
async function loadCommunity() {
  const list = document.getElementById('community-list');
  if (!list) return;
  const isSw = language === 'sw';
  try {
    const { data: questions, error } = await supabase.from('community_questions').select('*').eq('status', 'approved').order('created_at', { ascending: false });
    if (error) throw error;
    const ids = (questions || []).map(q => q.id);
    let replies = [];
    if (ids.length) {
      const result = await supabase.from('community_replies').select('*').in('question_id', ids).eq('status', 'approved').order('created_at', { ascending: true });
      if (result.error) throw result.error;
      replies = result.data || [];
    }
    if (!questions?.length) {
      list.innerHTML = '<div class="panel"><h3>' + (isSw ? 'Bado hakuna majadiliano' : 'No discussions yet') + '</h3><p>' + (isSw ? 'Kuwa wa kwanza kuuliza swali.' : 'Be the first to ask a question.') + '</p></div>';
      return;
    }
    list.innerHTML = questions.map(q => {
      const questionReplies = replies.filter(r => r.question_id === q.id);
      return `<article class="community-question panel">
        <div class="community-meta"><strong>${escapeHtml(q.nickname || (isSw ? 'Mgeni' : 'Guest'))}</strong><span>${new Date(q.created_at).toLocaleDateString(isSw ? 'sw-TZ' : 'en-US')}</span></div>
        <h3>${escapeHtml(q.question)}</h3>
        <div class="community-replies">${questionReplies.map(r => `<div class="community-reply"><strong>${escapeHtml(r.nickname || (isSw ? 'Mshiriki' : 'Member'))}</strong><p>${escapeHtml(r.reply)}</p></div>`).join('')}</div>
        <button type="button" class="community-reply-open" data-community-reply-open="${q.id}">${isSw ? '↩ Jibu' : '↩ Reply'}</button>
        ${currentUser && openReplyQuestionId === q.id ? `<form class="community-reply-form" data-question-id="${q.id}">
          <input name="nickname" maxlength="60" placeholder="${isSw ? 'Jina lako (hiari)' : 'Your name (optional)'}" value="${escapeHtml(currentUser?.user_metadata?.full_name || '')}">
          <textarea name="reply" rows="2" maxlength="2000" required placeholder="${isSw ? 'Andika jibu lako...' : 'Write your reply...'}"></textarea>
          <button type="submit">${isSw ? 'Tuma jibu' : 'Post reply'}</button>
        </form>` : ''}</article>`;
    }).join('');
  } catch (error) {
    console.error('Community loading error:', error);
    list.innerHTML = '<div class="panel"><h3>' + (isSw ? 'Imeshindikana kupakia jamii' : 'Could not load community') + '</h3><p>' + escapeHtml(error.message) + '</p></div>';
  }
}
async function submitCommunityQuestion(form) {
  const data = new FormData(form);
  const message = document.getElementById('community-message');
  if (message) message.textContent = language === 'sw' ? 'Inatuma swali...' : 'Submitting question...';
  const { error } = await supabase.from('community_questions').insert({ nickname: String(data.get('nickname') || '').trim() || (language === 'sw' ? 'Mgeni' : 'Guest'), question: String(data.get('question') || '').trim(), status: 'approved' });
  if (error) { if (message) message.textContent = (language === 'sw' ? 'Imeshindikana: ' : 'Could not submit: ') + error.message; return; }
  form.reset();
  if (message) message.textContent = language === 'sw' ? 'Swali lako limechapishwa na linaonekana kwa kila mtu.' : 'Your question is now visible to everyone.';
  await loadCommunity();
}
async function submitCommunityReply(form) {
  if (!currentUser) {
    pendingReplyQuestionId = form.dataset.questionId;
    active = 'space';
    render();
    return;
  }
  const data = new FormData(form);
  const typedName = String(data.get('nickname') || '').trim();
  const { error } = await supabase.from('community_replies').insert({
    question_id: form.dataset.questionId,
    user_id: currentUser?.id || null,
    nickname: typedName || currentUser?.user_metadata?.full_name || currentUser?.email?.split('@')[0] || (language === 'sw' ? 'Mgeni' : 'Guest'),
    reply: String(data.get('reply') || '').trim(),
    status: 'approved'
  });
  if (error) { alert((language === 'sw' ? 'Jibu halikutumwa: ' : 'Reply not submitted: ') + error.message); return; }
  form.reset();
  openReplyQuestionId = null;
  await loadCommunity();
}

async function initializeApp() {
  const { data, error } = await supabase.auth.getSession();

  if (!error) {
    currentUser = data.session?.user || null;
  }

  if (currentUser) await loadBookReadingProgress(true);

  supabase.auth.onAuthStateChange((event, session) => {
    currentUser = session?.user || null;

    if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'TOKEN_REFRESHED') {
      if (currentUser) {
        bookReadingProgressLoaded = false;
        setTimeout(() => loadBookReadingProgress(true), 0);
      }
    }

    if (event === 'PASSWORD_RECOVERY') {
      isPasswordRecovery = true;
      active = 'space';
      render();
    }

    if (event === 'SIGNED_OUT') {
      isPasswordRecovery = false;
      bookReadingProgress = {};
      bookReadingProgressLoaded = false;
      if (active === 'space') render();
    }
  });

  try {
    await Promise.all([
      readBibleFromDevice('swhonen'),
      readBibleFromDevice('kjv')
    ]);
  } catch (error) {
    console.warn('Offline Bible storage is not available yet:', error);
  }

  render();
}

initializeApp();