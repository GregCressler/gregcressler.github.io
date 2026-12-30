// Greg's songs, with quiet tags for what each one is for. Visitors never see the tags on the page.
// To retag a song, edit its tags list. To add a song, copy a line.
var SONGS={
'youre-not-alone':{t:"You're Not Alone",d:'the-grove',tags:['grief']},
'the-grove':{t:'The Grove',d:'the-grove',tags:['grief','lift']},
'silver-spring':{t:'Silver Spring',d:'the-grove',tags:['identity','lift']},
'beautiful-prison':{t:'Beautiful Prison',d:'the-grove',tags:['pain']},
'i-dont-want-to-crash':{t:"I Don't Want to Crash",d:'the-grove',tags:['identity','pain']},
'turn-this-song-around':{t:'Turn This Song Around',d:'the-grove',tags:['pain','lift']},
'follow-me':{t:'Follow Me',d:'the-grove',tags:['pain']},
'the-pain-we-hide':{t:'The Pain We Hide',d:'shaman',tags:['identity']},
'perfect-possession':{t:'Perfect Possession',d:'shaman',tags:['childhood']},
'all-ill-ever-leave':{t:"All I'll Ever Leave",d:'shaman',tags:['grief','aging','childhood']},
'slow-this-fading':{t:'Slow This Fading',d:'shaman',tags:['aging']},
'turn-this-ship-around':{t:'Turn This Ship Around',d:'shaman',tags:['noise','lift']},
'are-you-brave-enough':{t:'Are You Brave Enough',d:'shaman',tags:['identity']},
'i-can-feel-the-storm':{t:"I Can Feel the Storm A-Comin'",d:'shaman',tags:['pain']},
'you-cant-take-me-down':{t:"You Can't Take Me Down",d:'shaman',tags:['pain']},
'winds-of-the-south':{t:'Winds of the South',d:'shaman',tags:['identity','fear']},
'west-mother-jaguar':{t:'West (Mother Jaguar)',d:'shaman',tags:['fear']},
'the-drum-is-calling-you':{t:'The Drum Is Calling You',d:'shaman',tags:['fear']},
'old-souls':{t:'Old Souls',d:'shaman',tags:['aging','love-again']},
'let-the-fire-breathe':{t:'Let the Fire Breathe',d:'shaman',tags:['noise']},
'under-glass':{t:'Under Glass',d:'singles',tags:['identity','noise']},
'silver-spring-soul':{t:'Silver Spring (Soul Version)',d:'singles',tags:['identity','lift']},
'you-are-enough':{t:'You Are Enough',d:'singles',tags:['identity','noise','lift']},
'afraid-and-alive':{t:'Afraid and Alive',d:'singles',tags:['fear','love-again']},
'plain-to-see':{t:'Plain to See',d:'singles',tags:['noise']},
'broken-people':{t:'Broken People',d:'singles',tags:['breakup']},
'dont-give-me-your-love':{t:"Don't Give Me Your Love",d:'singles',tags:['breakup']},
'shake-that-box':{t:'Shake That Box',d:'singles',tags:['holidays','lift']},
'where-do-my-ornaments-live-now':{t:'Where Do My Ornaments Live Now?',d:'singles',tags:['holidays']}
};
// Links to share. gregcressler.com/#lantern opens the songs tagged grief, and so on.
var DOORS={water:'identity',window:'pain',lantern:'grief',lastdance:'aging',door:'breakup',sunshine:'childhood',quiet:'noise',tallgrass:'fear',stitches:'love-again',ornaments:'holidays',wildflowers:'lift'};
