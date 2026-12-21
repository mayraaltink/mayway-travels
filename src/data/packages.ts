// Social media pakket (pagina /nl/social-media en /en/social-media).
// Er is nu één pakket: Roadtrip (ik film, edit en beheer jouw socials).
// - name: naam   - intro: korte zin onder de naam
// - price / priceNotes: prijs en voorwaarden (staan nu niet op de pagina, wel bewaard voor later)
// - items: wat er in het pakket zit

type Text = { nl: string; en: string };

export type Package = {
  id: string;
  name: Text;
  intro: Text;
  price: Text;
  priceNotes: { nl: string[]; en: string[] };
  items: { nl: string[]; en: string[] };
};

export const packages: Package[] = [
  {
    id: 'roadtrip',
    name: { nl: 'Jouw socials, volledig ontzorgd', en: 'Your socials, fully taken care of' },
    intro: {
      nl: 'Van shoot tot post: ik film, edit en beheer jouw socials. Jij focust op je bedrijf, ik zorg dat het gezien wordt.',
      en: 'From shoot to post: I film, edit and manage your socials. You focus on your business, I make sure it gets seen.',
    },
    price: { nl: 'Vanaf €1.495 per maand (excl. btw)', en: 'From €1,495 per month (excl. VAT)' },
    priceNotes: {
      nl: [
        'Feed glow-up gratis bij een looptijd van 3 maanden of langer.',
        'Liever maandelijks opzegbaar? Dan rekenen we een eenmalige onboarding van €295.',
      ],
      en: [
        'Feed glow-up included for free with a term of 3 months or longer.',
        'Prefer to cancel monthly? Then we charge a one-off onboarding fee of €295.',
      ],
    },
    items: {
      nl: [
        'Content shoots bij jou op locatie, afgestemd op jouw maandelijkse contentkalender',
        'Mobile-first video en foto, volledig gemonteerd en klaar om te posten',
        'Reels editen met virale audio en actuele trends',
        '8–10 posts per maand, waarvan 4 short-form video’s per maand',
        '2 storysets per week',
        'Opmaak van stories en graphics in jouw huisstijl',
        'Pakkende captions en relevante hashtags',
        'Feed glow-up: bio, highlights en feed geoptimaliseerd',
        'Maandelijkse contentkalender',
        'Inplannen en publiceren op piekmomenten',
        "Community management: reageren op DM's en comments",
        'Maandelijkse resultatenanalyse',
      ],
      en: [
        'Content shoots at your location, aligned with your monthly content calendar',
        'Mobile-first video and photo, fully edited and ready to post',
        'Reels editing with viral audio and current trends',
        '8–10 posts per month, including 4 short-form videos per month',
        '2 story sets per week',
        'Story and graphic design in your brand style',
        'Engaging captions and relevant hashtags',
        'Feed glow-up: optimising your bio, highlights and feed',
        'Monthly content calendar',
        'Scheduling and publishing at peak times',
        'Community management: replying to DMs and comments',
        'Monthly performance analysis',
      ],
    },
  },
];
