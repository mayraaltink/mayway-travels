// "Dit is mijn verhaal" op de Over mij-pagina (component StorySections.astro).
// Drie stops, van begin tot nu: passie → achtergrond → internationale ervaring.
// Daarna de eindbestemming "Laten we kennismaken" met een eigen foto (zie `ending` onderaan).
// - label: korte naam van de stop
// - title: kop boven de tekst          - paragraphs: alinea's (zet **woorden** tussen dubbele sterretjes voor dikgedrukt)
// - image: foto uit /public/images
// - location (optioneel): locatielabel rechtsonder op de foto, bijv. { nl: 'Arusha · Tanzania', en: 'Arusha · Tanzania' }
// - imagePosition (optioneel): welk deel van de foto in beeld blijft, bijv. 'center 75%' (lager) of 'center top'

type Text = { nl: string; en: string };

export type StoryChapter = {
  id: string;
  image: string;
  imagePosition?: string;
  location?: Text;
  label: Text;
  title: Text;
  paragraphs: { nl: string[]; en: string[] };
};

export const chapters: StoryChapter[] = [
  {
    id: 'passie',
    image: '/images/africa.jpg',
    location: { nl: 'Arusha · Tanzania', en: 'Arusha · Tanzania' },
    label: { nl: 'Passie voor avontuur', en: 'Passion for adventure' },
    title: { nl: 'Waar mijn avontuur begon', en: 'Where my adventure began' },
    paragraphs: {
      nl: [
        'Mijn liefde voor ervaren begon al jong. De reizen die ik met mijn familie maakte naar **India, Japan en Zuid-Korea** wakkerden mijn nieuwsgierigheid naar de wereld aan. Die nieuwsgierigheid vormde de basis voor mijn eigen avontuur, dat begon toen ik **achttien** was.',
        'Mijn eerste grote reis bracht me naar **Tanzania**, waar ik vrijwilligerswerk deed bij een childcareproject. Twee jaar later ging ik terug en bouwde ik drie maanden mee aan een project dat **jonge kinderen die op straat werkten toegang gaf tot onderwijs**. Kort daarna volgde mijn eerste **solo-backpackreis door Peru**, met een meerdaagse tocht diep de Amazone in.',
        'Inmiddels heb ik **meer dan 35 landen** bezocht. Elke reis heeft mijn creatieve horizon verbreed en me nieuwe verhalen, perspectieven en ervaringen gebracht die ik meeneem in mijn werk.',
      ],
      en: [
        'My love of adventure started at a young age, when family trips to **India, Japan and South Korea** sparked my curiosity about the world. That curiosity led to my own adventure, which began when I was **eighteen**.',
        'My first big trip took me to **Tanzania**, where I volunteered at a childcare project. Two years later, I went back for three months to help develop an **educational project for young children working on the streets**. Not long after, I went **backpacking solo** for the first time, travelling through **Peru** and trekking deep into the Amazon for several days.',
        "I've now visited **more than 35 countries**. Every trip has broadened my creative horizons and given me new stories and perspectives that I bring to my work.",
      ],
    },
  },
  {
    id: 'achtergrond',
    // spatie in de mapnaam als %20, zodat de link overal werkt
    image: '/images/mijn%20verhaal/surf.jpg',
    location: { nl: 'Lombok · Indonesië', en: 'Lombok · Indonesia' },
    label: { nl: 'Mijn eerste projecten', en: 'My first projects' },
    title: { nl: 'Van backpack naar brand stories', en: 'From backpack to brand stories' },
    paragraphs: {
      nl: [
        "Net **afgestudeerd als marketeer** in 2022 trok ik met mijn camera de wereld over. Onderweg maakte ik **foto's en short-form video's** voor de socials van **toerismebedrijven**, en zo ontstonden mijn eerste projecten: met onder andere **Urang Utan Trekking** op Sumatra, **The Gibbon Experience** in Laos en **Palawan Camping** op de Filipijnen. Daarna woonde ik een tijd op **Bali**, waar ik de **socials van hotelketens** beheerde.",
        'Zo ontdekte ik wat ik het allerleukste vind: **échte ervaringen vertalen naar verhalen** die mensen inspireren, en merken op een **authentieke manier** zichtbaar maken.',
      ],
      en: [
        'Fresh out of my **marketing degree** in 2022, I set off to explore the world with my camera. Along the way, I started creating **photos and short-form videos** for **tourism brands**, which led to my first collaborations with **Sumatra Orangutan Trekking**, **The Gibbon Experience** in Laos and **Palawan Camping** in the Philippines. Later, I lived in **Bali**, where I managed **social media for hotel chains**.',
        "That's how I discovered what I love most: **turning real experiences into stories** that inspire people and help brands get seen for who they really are.",
      ],
    },
  },
  {
    id: 'outofthebox',
    image: '/images/mijn%20verhaal/helikopter.jpg',
    location: { nl: 'Queenstown · Nieuw-Zeeland', en: 'Queenstown · New Zealand' },
    // hoge foto: uitsnede lager, zodat je van top tot teen in beeld bent
    imagePosition: 'center 75%',
    label: { nl: 'Australië', en: 'Australia' },
    title: { nl: 'Het begin van MAY WAYS', en: 'The beginning of MAY WAYS' },
    paragraphs: {
      nl: [
        "Begin 2024 kwam ik na een reis door Azië terecht in **Sydney**. Ik werd verliefd op de sfeer van de stad en besloot er een tijdje te wonen en werken. Dat 'tijdje' groeide uiteindelijk uit tot **2,5 jaar avontuur in Australië**.",
        'Daar deed ik verder **marketing- en saleservaring** op in de **hospitality- en toerismebranche**, waar ik onder andere de beleving mocht vastleggen voor hun socials. Het idee van **MAY WAYS** werd geboren.',
        'Ik reisde stad en land af naar mijn partners om hun ervaringen vast te leggen, **van Indonesië tot aan Nieuw-Zeeland**. Inmiddels werkt MAY WAYS samen met **meer dan 25 internationale partners**. En dit is nog maar het begin!',
      ],
      en: [
        'In early 2024, after travelling through Asia, I ended up in **Sydney**. I fell in love with the vibe of the city and decided to stay for a little while. That "little while" turned into **two and a half years in Australia**.',
        "I worked in **marketing and sales** for **hospitality and tourism companies**, where I also got to create content for their socials. That's where the idea for **MAY WAYS** was born.",
        '**From Indonesia to New Zealand**, I travelled from partner to partner to capture what makes each experience special. Today, MAY WAYS has worked with **more than 25 partners** around the world. And this is only the beginning!',
      ],
    },
  },
];

// Foto bij de eindbestemming "Laten we kennismaken" (de knop naar contact onder het verhaal)
export const ending = {
  image: '/images/mijn%20verhaal/groeien.jpg',
  location: { nl: 'Sydney · Australië', en: 'Sydney · Australia' },
  // vraag boven de knop
  question: { nl: 'Wil jij ook onderdeel worden van het verhaal?', en: 'Want to be part of the story?' },
};
