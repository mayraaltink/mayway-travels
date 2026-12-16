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
    label: { nl: 'Passie voor avontuur', en: 'A passion for adventure' },
    title: { nl: 'Waar mijn avontuur begon', en: 'Where my adventure began' },
    paragraphs: {
      nl: [
        'Mijn liefde voor ervaren begon al jong. De reizen die ik met mijn familie maakte naar **India en Zuid-Korea** wakkerden mijn nieuwsgierigheid naar de wereld aan. Die nieuwsgierigheid vormde de basis voor mijn eigen avontuur, dat begon toen ik **achttien** was.',
        'Mijn eerste grote reis bracht me naar **Tanzania**, waar ik vrijwilligerswerk deed bij een childcareproject. Twee jaar later ging ik terug en bouwde ik drie maanden mee aan een project dat **straatkinderen toegang gaf tot onderwijs**. Kort daarna volgde mijn eerste **solo-backpackreis door Peru**, met een meerdaagse tocht diep de Amazone in.',
        'Inmiddels heb ik **meer dan 35 landen** bezocht. Elke reis heeft mijn creatieve horizon verbreed en me nieuwe verhalen, perspectieven en ervaringen gebracht die ik meeneem in mijn werk.',
      ],
      en: [
        'My curiosity about the world started at a young age. Travelling with my family to **India and South Korea** opened my eyes to different cultures, places and ways of life. That curiosity soon grew into a desire to explore the world on my own, starting at just **eighteen**.',
        'My first big adventure took me to **Tanzania**, where I volunteered at a childcare project. Two years later, I returned for three months to help develop an **educational project for children living on the streets**. Not long after, I set off on my first **solo backpacking trip through Peru**, including a multi-day trek deep into the Amazon.',
        'Since then, I’ve travelled to **more than 35 countries**, each one broadening my creative horizon and bringing new stories, perspectives and experiences that I bring into my work.',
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
        "Net **afgestudeerd als marketeer** trok ik met mijn camera de wereld over. Onderweg maakte ik **foto's en short-form video's** voor de socials van **toerismebedrijven**, en zo ontstonden mijn eerste projecten: met onder andere **Urang Utan Trekking** op Sumatra, **The Gibbon Experience** in Laos en **Palawan Camping** in de Filipijnen. Daarna woonde ik een tijd op **Bali**, waar ik de **socials van hotelketens** beheerde.",
        'Zo ontdekte ik wat ik het allerleukste vind: **échte ervaringen vertalen naar verhalen** die mensen inspireren, en merken op een **authentieke manier** zichtbaar maken.',
      ],
      en: [
        'As a **graduated marketeer**, I set off to explore the world with my camera. Along the way, I started creating **photos and short-form videos** for the socials of **tourism brands**, which led to my first collaborations with **Urang Utan Trekking** in Sumatra, **The Gibbon Experience** in Laos and **Palawan Camping** in the Philippines. I later spent time living in **Bali**, where I managed **social media for hotel chains**.',
        'These experiences helped me discover what I enjoy most: capturing the feeling of a place, **turning real experiences into stories** that inspire and helping brands connect with their audience through **authentic content**.',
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
        'Ik reisde stad en land af naar mijn partners om hun ervaringen vast te leggen, **van Indonesië tot aan Nieuw-Zeeland**. Inmiddels werkt MAY WAYS samen met **meer dan 25 internationale partners**.',
      ],
      en: [
        "In early 2024, after travelling through Asia, I ended up in **Sydney**. I quickly fell in love with the city's energy and decided to stay for a while. That little detour eventually turned into **two and a half years of living, working and exploring Australia**.",
        'During that time, I gained **marketing and sales experience** in the **hospitality and tourism industry**, where, among other things, I got to capture the experience for their socials. That’s where the idea for **MAY WAYS** was born.',
        'I travelled from city to city and country to country to my partners to capture their experiences, **from Indonesia all the way to New Zealand**. Today, MAY WAYS works with **more than 25 international partners**.',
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
