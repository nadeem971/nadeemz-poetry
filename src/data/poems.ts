import type { CategoryId, Poem } from '../types/poetry';

/**
 * Poetry Archive — strictly preserving Nadeemz's original manuscript text verbatim.
 *
 * To add a new poem:
 *   1. Append a new entry to the `POEMS` array below.
 *   2. Assign its `category` to one of:
 *      'love-romance' | 'one-sided-longing' | 'heartbreak-betrayal' | 'midnight-thoughts' | 'ambition-existence'
 *   3. Place any custom artwork inside `public/images/` and reference it as `/images/<file>.png`.
 *   4. Category counts, cards, archive filters, and reader routes update automatically.
 */
export const POEMS: Poem[] = [
  {
    slug: 'how-i-lost-my-rose',
    numberLabel: 'Featured Manuscript',
    title: 'How I Lost My Rose',
    category: 'one-sided-longing',
    date: 'December 22, 2026',
    isoDate: '2026-12-22',
    readingTime: '2 min read',
    featured: true,
    artwork: '/images/featured-how-i-lost-my-rose.jpg',
    introduction:
      'A confession written in the hush of regret—about plucking a golden rose before its season, confusing haste for destiny, and still wishing her every happiness beneath a crimson dawn.',
    stanzas: [
      [
        'A yellow rose was all I ever knew,',
        'A thousand shades, but all reminded me of you.',
        'You were the golden hour of my day.',
        'Beautiful even as you faded away.',
      ],
      [
        'Like a tree that takes years for its fruits to grow,',
        "I nurtured seeds of love,hoping one day they'd show.",
        'Knowing well that true love would take its time,',
        'Yet blinded by innocence, I crossed the line.',
      ],
      [
        'I plucked my rose without a second thought,',
        'And ended my days of happiness, knowing not.',
        'I was wrong, perhaps I was never right,',
        'I was a fool who let her slip out of my sight.',
      ],
      [
        'now i tore my flowers of happiness alone',
        'how can i sing songs of my beloved overthrown',
        'i ruined my life dreaming to be one with her',
        'now i lost my soul once resided in her',
      ],
      [
        'It is said that love comes slowly into life,',
        'But foolish me wished to build Rome in a night.',
        'How can I forget the dreams I destroyed,',
        'In chasing ambitions, with no plan in sight?',
      ],
      [
        'She has no feelings left for me, I know, never mind,',
        'For I loved her with both my heart and mind.',
        'Now there is an emptiness deep inside,',
        'How can I explain that everything was of her that reside.',
      ],
      [
        'Still, I am proud that I loved with all I had,',
        'Even if the ending was nothing but sad.',
        "Perhaps it was God's wish to leave me in pain,",
        'Perhaps some flowers are never meant to bloom again.',
      ],
      [
        'Tomorrow, when you dress in red like a princess,',
        'I shall be the happiest man, even in loneliness.',
        'For even if I am no longer part of your happiness,',
        'I will pray that the world gives you nothing less.',
      ],
    ],
  },

  {
    slug: 'the-feeling-of-love',
    numberLabel: 'Poetry 19',
    title: 'The Feeling of Love',
    category: 'love-romance',
    date: 'Archive Manuscript · XIX',
    readingTime: '2 min read',
    artwork: '/images/theme-love-romance.jpg',
    introduction:
      'Where earthly devotion meets silent prayer—a reflection on feeling wholly alive inside a love so sacred it asks only to leave the world before her.',
    stanzas: [
      [
        'I’ve been cherishing every breath of life',
        'I do not know what storm now lives inside.',
        'Yet somehow, for the first time, I feel completely whole;',
        'More alive than I have ever been beforre;',
        'Though deep within, I fear what fate may have in store.',
      ],
      [
        'Still, I want to hold these silent moments endlessly,',
        'And cherish their warmth through all eternity;',
        'Once, I believed loving her was only a distant dream,',
        'Something too beautiful for fate to ever truly mean,',
        'But now I live that very dream with open eyes each day,',
        'Like heaven softly found your soul and chose with me to stay;',
        'I wish to grow old beside her through every season’s weather,',
        'To watch our fading years still bloom while walking on together.',
      ],
      [
        'Like the sacred day when God’s Beloved met the love of this mortal land,',
        'The deserts carried silent prayers, as if creation itself had planned;',
        'And the holy city of Mecca became the gentle bridge between two souls divine,',
        'Where earthly love and heavenly destiny seemed forever intertwined.',
      ],
      [
        'And if the Creator ever grants one final wish for me,',
        'Let me leave this world before her;',
        'For I could never bear',
        'A life where she is not beside me.',
      ],
    ],
    closingNote: '— Nadeemz —',
  },

  {
    slug: 'a-thousand-years-still-you',
    numberLabel: 'Devotion Manuscript',
    title: 'A Thousand Years, Still You',
    category: 'love-romance',
    date: 'Archive Manuscript',
    readingTime: '4 min read',
    artwork: '/images/theme-love-romance.jpg',
    epigraph: '“My beloved… a love beyond time.”',
    introduction:
      'A vow of patience written across trials, silence, and longing—loving not merely a face, but the fire of her ambitions and the wisdom of her soul.',
    stanzas: [
      [
        'I pass through a million trials each day,',
        'Still hoping to find you somewhere, someday.',
        'I know I seem foolish, perhaps even mad,',
        "Yet love makes me reveal the strangest soul I've had.",
        'For Cupid has turned my quiet heart untamed,',
        'And in loving you, even my madness feels unashamed.',
      ],
      [
        'Each day I lose to the fear of speaking to you,',
        "And cry alone, believing I've only disappointed you.",
        'You may see me as the strangest soul you ever knew,',
        'Yet if that is what brings a smile to you,',
        'Then I shall remain that way forever too.',
      ],
      [
        'I was never born with darkness in my heart,',
        'Nor did I ever wish to walk that path apart.',
        'But if someone dares to steal you away from me,',
        'Then the crimson soul within my love they shall see.',
        'For even the gentlest hearts can become fierce as one,',
        'When love is threatened beneath a dying sun.',
      ],
      [
        'You know I dream of marrying you someday,',
        'Not as a passing choice, but the one who forever stays.',
        'I do not wish to wear a hollow, borrowed smile,',
        'But to walk beside you through every endless mile.',
        "I want to face life's highest heavens and deepest pain for you,",
        'And remain the same soul standing beside only you.',
        'I wish to conquer countless dreams with your hand within mine,',
        'And turn our scattered hopes into a fate written divine.',
        'I want to win the world while walking beside your light,',
        'To rise through every battle and survive every night.',
      ],
      [
        'And if God permits the ending destiny has drawn through,',
        'Then let my final breath arrive before I ever lose you.',
        'I never truly loved another soul except you,',
        'Nor did my heart ever smile the way it does for you.',
        'I loved the way you walked, so graceful and divine,',
        'As though the world itself paused whenever your eyes met mine.',
        'Each time I see you, my body forgets how to move,',
        'Like time stands still, lost in the silence of your truth.',
      ],
      [
        'You know, I never loved you for your appearance even once,',
        'But for the fire of your ambitions and the beauty of your dreams at once,',
        'I saw a soul determined to rise beyond the skies above,',
        'And quietly wished to make those dreams my own through love.',
      ],
      [
        'I wish to fulfill my duty to the Divine higher,',
        'For I believe you are the one with whom my burdens feel lighter .',
        'You carry a wisdom no ordinary soul could ever be,',
        'For among all I have known, none seem wiser after me.',
      ],
      [
        'I have waited years for your arrival into my life,',
        'And if destiny demands,',
        'I can wait thousand years more through every strife.',
        'My beloved, you are the missing half of my wandering soul,',
        "The one written beside my name in eternity's sacred scroll.",
        'For some love is not measured by time that quickly fades away ,',
        'but by the patience that chooses the same soul everyday.',
      ],
    ],
    closingNote: 'A thousand years… and still you.',
  },

  {
    slug: 'river-flows-in-you',
    numberLabel: 'Poetry 3',
    title: 'River Flows In You',
    category: 'one-sided-longing',
    date: 'Archive Manuscript · III',
    readingTime: '3 min read',
    artwork: '/images/theme-one-sided-longing.jpg',
    introduction:
      'A quiet current of parting and prayer—learning to hold the memory of someone drifting away while praying she rises toward brighter skies.',
    stanzaLabels: {
      3: 'Stanza 6',
    },
    stanzas: [
      [
        '“My beloved, where are you?”',
        'Something is running fast inside me,',
        'I am trying to get you,',
        'Still, you are running far away from me.',
        'Please don’t go… I won’t bear the truth,',
        'That every road ahead won’t lead to you my beloved,',
        'My empty heart still echoes with your name,',
        'While every goodbye burns like silent flame.',
      ],
      [
        'I too wish to drift far away with you,',
        'Around these towns beneath forgotten blue,',
        'Where distance cannot steal your voice from me,',
        'And love flows quiet… like a river flows in you.',
        'I will endure the pain and all the anger too,',
        'But never will my soul forget you, my love',
        'Even if time buries our fading view,',
        'Your name will still shine in my heart so true.',
      ],
      [
        'I sat with you, I fought with you,',
        'I lived a life I couldn’t even dream of without you,',
        'In your presence, every broken part felt new,',
        'And all my silent skies slowly turned blue.”',
      ],
      [
        'I am going to fade away without you,',
        'Feel lost, feel lonely, and ruin everything too,',
        'You were the one who stayed through all my highs and lows,',
        'Now tell me… how am I supposed to face these storms alone?',
        'The world’s a frightening place beyond your eyes,',
        'I fear one day I’ll fade from your memories and skies,',
        'Yet still I’ll hold the days we once went through,',
        'Like quiet rivers carrying pieces of you.',
      ],
      [
        'I pray to the Creator that you will rise without me,',
        'May Allah bless your soul with endless eternity,',
        'I don’t care what fate may choose for me above,',
        'If only I can see you smiling, my love.”',
      ],
      [
        'I know letting you go is Allah’s hardest trial for me,',
        'Yet I’ll stand through every storm the way you believed I could be,',
        'I will wait through every age until we meet once more someday,',
        'And till that moment comes, my love—',
        'A river flows in you… and carries me away.”',
      ],
    ],
    closingNote: '— Nadeemz —',
  },

  {
    slug: 'among-the-ghats-of-the-ganga',
    numberLabel: 'Poetry 23',
    title: 'Among the Ghats of the Ganga',
    category: 'heartbreak-betrayal',
    date: 'Archive Manuscript · XXIII',
    readingTime: '3 min read',
    artwork: '/images/theme-heartbreak-betrayal.jpg',
    introduction:
      'Seven years laid beside a sacred river at midnight—where prayers returned soaked in pain, and love stepped aside without begging to remain.',
    stanzas: [
      [
        'I walked along the path where ,',
        'once We wondered hand in hand',
        'Yet tonight, I walked along through',
        'The memories that still with stand',
      ],
      [
        'I walked the streets where we first met',
        'Beneath the holy river’s gaze',
        'Where we first sought blessings for our love',
        'Before it turned to ash',
      ],
      [
        'The holy river knows how much',
        'I care about you',
        'There is nothing I am afraid,',
        'except the thought about losing you',
      ],
      [
        'I still remember the scent of yours',
        'Your smile when violet flowers touches your hands',
        'The little gift I gave in the middle night hours',
        'Before another man held those hands',
      ],
      [
        'The holy river bore witness to our love,',
        'even destiny could never part us my beloved',
        'Seven years of stolen sunsets, laughter , journey ,night & rain',
        'Now every memory returns to sharpen every vein of pain',
      ],
      [
        'I thought the river heard us',
        'When we whispered above',
        'I mistook the flowing waters',
        'As an oath for our love',
      ],
      [
        'Yet the holy river flows tonight,',
        'Indifferent to the vows we swore with all our might',
        'She carried all our prayers toward heaven',
        'Yet returned them soaked in pain',
      ],
      [
        'He will place his hands in yours',
        'Where mine once used to stay ,',
        'And I will watch',
        'Seven years of our love fade away',
      ],
      [
        'Tomorrow you will dress in red',
        'Like a princess of moon light',
        'With all of our memories I stand',
        'Pretending I am alright',
      ],
      [
        'So let the bells keep ringing',
        'Let the holy fire rise',
        'Let tomorrow crown your happiness',
        'Beneath a stranger’s eyes',
      ],
      [
        'I came here not to take you back',
        'Not to beg you to remain',
        'I came here to bury seven years',
        'Besides the river, beneath the flame.',
      ],
    ],
  },

  {
    slug: 'fed-by-grief',
    numberLabel: 'Rebirth Manuscript',
    title: 'Fed by Grief',
    category: 'ambition-existence',
    date: 'Archive Manuscript',
    readingTime: '4 min read',
    artwork: '/images/theme-ambition-existence.jpg',
    introduction:
      'A nocturne of collapse and transformation—standing beneath indifferent midnight skies until grief itself becomes the flame that rebuilds a soul around purpose.',
    stanzas: [
      [
        'THE moon was pale, the stars were thin,',
        'The night was cold, against my skin',
        'I walked where broken dreams sleep',
        'Where the vigils of memories keep.',
      ],
      [
        'The streets knew well my weary tread',
        'They mourned the words we left unsaid',
        'Each whisper of wind, each glimer of skies',
        'Asked me why love perishes,',
        'while memory never dies.',
      ],
      [
        'Then at once, your face appeared',
        'A ghost of all I once revered',
        'Suddenly, I heard your laugh,',
        'So faint, so far—',
        'A fading wish of dying star.',
      ],
      [
        "They say you've worn another's ring",
        'Another heart, another wing',
        'And calls you his with every spring',
        'That single truth broke every part',
        'Yet left no tears within my heart.',
      ],
      [
        'They say your hand now rests in his,',
        'Where once I dreamed my heaven is.',
        'My heart cried out—but not a sound;',
        'Even grief had let the ground.',
      ],
      [
        'No cry escaped, no voice at all',
        'The storm within refused to break',
        'My soul had frozen in its ache.',
      ],
      [
        'How strange it was to feel no pain,',
        'Yet carry sorrow and burden in each vein',
        'My hands were still, my breath was slow',
        'Like a winter river ceases to flow.',
      ],
      [
        'So then I ran beneath the dark sky',
        'As something in me chose to die.',
        'I chased the wind through silent plains',
        'Yet every mile returned your name.',
      ],
      [
        'At last I reached a restless river',
        'Whose cold silver waves ran forever',
        'The moonlight carries broken dreams',
        'As my hopeless soul goes to forever sleep',
        'The moon looked pale, the night stood still',
        "as if it's bowed to melancholy's own will.",
      ],
      [
        'I stood there still, with vacant eyes',
        'Beneath indifferent midnight skies',
        'For one brief breath, my weary soul',
        'Forgot the meaning of its existential role.',
      ],
      [
        'Then from the ashes of my heart',
        'A different darker flame began to spark',
        'Not born of love, nor from hate',
        'But forged within the falling rain.',
      ],
      [
        'A spark of fury, fierce and bright',
        'Defied the darkness of the midnight',
        'A stubborn hope I could not name',
        "Rose from love's dying flame.",
      ],
      [
        'The river showed no broken man',
        'It mirrored one reborn of flame',
        'No longer begging fate to bend',
        'No longer waiting for the end.',
      ],
      [
        'The ashes of past gone',
        "By raging winds I'd never known",
        "From all I'd lost from all I'd been",
        'A Pheonix rose from deep within.',
      ],
      [
        'Like a Pheonix crowned in fire,',
        'Fed by grief instead of desire',
        'I rose—not healed, not pure, not whole',
        'But with a different kind of soul.',
      ],
      [
        'The lover who loved had breathed his last',
        'His heart was buried with past.',
        'And from that night, I swore to be',
        'No slave to fate or love.',
      ],
      [
        'For if love could make a man fall apart',
        'Then purpose could rebuild his heart.',
      ],
      [
        'I returned...',
        'But not as me.',
        'Only the echo',
        'Of who I used to be.',
      ],
    ],
  },
];

export function getPoemsByCategory(category: CategoryId): Poem[] {
  return POEMS.filter((poem) => poem.category === category);
}

export function getPoemBySlug(slug: string): Poem | undefined {
  return POEMS.find((poem) => poem.slug === slug);
}

export function getFeaturedPoem(): Poem {
  return POEMS.find((poem) => poem.featured) ?? POEMS[0];
}
