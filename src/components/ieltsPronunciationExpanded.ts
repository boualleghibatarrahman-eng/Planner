export const PRONUNCIATION_LAB_DATA = {
  ipaVowels: [
    { symbol: '/i:/', example: 'tree /tri:/', arabic: 'مثل حرف الياء المد الطويل' },
    { symbol: '/ɪ/', example: 'sit /sɪt/', arabic: 'كسرة خفيفة قصيرة' },
    { symbol: '/e/', example: 'bed /bed/', arabic: 'مثل حرف الفتحة الخفيفة' },
    { symbol: '/æ/', example: 'cat /kæt/', arabic: 'فتح واسع بين الفكين' },
    { symbol: '/ɑ:/', example: 'father /ˈfɑːðə(r)/', arabic: 'ألف مفخمة طويلة' },
    { symbol: '/u:/', example: 'boot /buːt/', arabic: 'ضمة طويلة' },
    { symbol: '/ʊ/', example: 'put /pʊt/', arabic: 'ضمة خفيفة' }
  ],
  minimalPairs: [
    { pair: 'Ship / Sheep', ipa: '/ʃɪp/ vs /ʃiːp/', note: 'Short lax /ɪ/ vs long tense /i:/' },
    { pair: 'Bit / Beat', ipa: '/bɪt/ vs /biːt/', note: 'Essential distinction for clarity' },
    { pair: 'Bed / Bad', ipa: '/bed/ vs /bæd/', note: 'Mid front /e/ vs open front /æ/' }
  ],
  connectedSpeech: [
    { rule: 'Linking (Consonant to Vowel)', example: 'an apple -> a-napple', description: 'Final consonant links directly to initial vowel.' },
    { rule: 'Elision / Omission', example: 'next door -> nex-door', description: 'Dropping /t/ or /d/ in clusters.' },
    { rule: 'Assimilation', example: 'green bag -> greem bag', description: 'Sounds merge to ease articulation.' }
  ],
  britishVsAmerican: [
    { feature: 'Rhoticity (R sound)', british: 'Non-rhotic (car = /kɑ:/)', american: 'Rhotic (car = /kɑːr/)' },
    { feature: 'T-Flapping', british: 'Clear /t/ in water', american: 'Voiced flap /d/ in water /ˈwɔːdər/' }
  ]
};
