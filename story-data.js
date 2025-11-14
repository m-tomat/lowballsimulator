// Story Data Structure
// Each node has: id, text, imagePrompt, choices, and optional ending info

const storyData = {
    start: {
        id: 'start',
        text: `You are Professor Mr. Kawell, legendary bargain hunter and master of the lowball. Your phone buzzes with a Facebook Marketplace notification—someone is selling a rare WWE Championship belt signed by John Cena himself!
        
        But darkness looms over the marketplace. The evil Grant King, ruler of the Facebook Marketplace underworld and leader of the sinister organization Samford A, seeks to control all deals with outrageous prices. Only you, with the help of The Pawn Stars (the true and honest organization), can restore fair lowballing to the land. Your phone shows two promising leads...`,
        imagePrompt: "professor looking at phone with Facebook Marketplace app, WWE championship belt on screen, dramatic lighting, digital art",
        choices: [
            { text: "Message the seller offering $5 for the $500 John Cena belt", next: 'mountains' },
            { text: "Meet with Big Dungeon Beck who has insider info", next: 'desert' }
        ]
    },

    mountains: {
        id: 'mountains',
        text: `The seller responds: "ARE YOU SERIOUS? This is a SIGNED John Cena belt worth $500!" Suddenly, your ally Patrick appears. He's a veteran of The Pawn Stars organization, known for his catchphrase "Is this the Krusty Krab?"
        
        "Professor Kawell," Patrick says, "I intercepted a message. Grant King of Samford A is also after this belt. He's offering the ASKING PRICE like some kind of maniac! We need a strategy. Should we increase our offer to $7.50, or use the ancient lowball technique: 'Is this still available?'"`,
        imagePrompt: "two guys looking at phone messages, intense negotiation scene, Facebook Marketplace on screen, dramatic business meeting",
        choices: [
            { text: "Deploy the 'Is this still available?' strategy", next: 'library' },
            { text: "Boldly offer $7.50 and throw in exposure on your YouTube channel", next: 'meditation' }
        ]
    },

    desert: {
        id: 'desert',
        text: `You arrive at Big Dungeon Beck's underground pawn shop. Beck is massive, wearing sunglasses indoors, and has a mysterious aura. "Professor Kawell," he rumbles, "Grant King of Samford A has been buying everything at full price. It's destroying the economy of lowballing!"
        
        "I have intel," Beck continues, pulling out a dusty folder. "John Cena himself is selling vintage items. But Grant King sent his enforcer to intimidate sellers into accepting his fair offers. You must choose: infiltrate a Samford A meeting, or team up with The Pawn Stars to make an offer they can't refuse?"`,
        imagePrompt: "mysterious underground pawn shop, big muscular man with sunglasses, secret files on table, noir detective style",
        choices: [
            { text: "Infiltrate the Samford A meeting in disguise", next: 'combat' },
            { text: "Rally The Pawn Stars for a legendary lowball offer", next: 'catacombs' }
        ]
    },

    library: {
        id: 'library',
        text: `You send the message: "Is this still available?" The seller immediately responds with renewed hope: "YES! Still available!" They think you're genuinely interested. Patrick grins. "Classic move, Professor."
        
        But suddenly, Grant King himself enters the chat! "I'll pay $600 cash right now," he types. The seller is tempted! You must counter-lowball immediately. Patrick suggests two options: offer to pick it up "whenever" (making it seem like you're doing them a favor), or send the devastating "My daughter's birthday is tomorrow and I only have $10" message.`,
        imagePrompt: "phone screen showing Facebook Marketplace messages, intense chat conversation, multiple offers appearing, business negotiation",
        choices: [
            { text: "Use the 'pick it up whenever' casual approach", next: 'echo_power' },
            { text: "Deploy the daughter's birthday story", next: 'wind_power' }
        ]
    },

    meditation: {
        id: 'meditation',
        text: `You offer $7.50 plus "great exposure on my YouTube channel (47 subscribers)!" The seller blocks you. Patrick facepalms. But wait—The Pawn Stars' leader Rick calls you!
        
        "Professor Kawell, we've been monitoring your tactics. Not bad, but you need refinement. I can teach you the ways of the TRUE lowballer, or you can learn from Chumlee the art of the confusing offer that makes sellers dizzy enough to accept anything."`,
        imagePrompt: "pawn shop interior, phone call conversation, business mentorship moment, gold and antiques in background",
        choices: [
            { text: "Learn the TRUE lowball from Rick", next: 'light_path' },
            { text: "Master Chumlee's confusion technique", next: 'shadow_path' }
        ]
    },

    combat: {
        id: 'combat',
        text: `You put on a fake mustache and enter the Samford A headquarters. Grant King is there, teaching his minions: "Remember, pay what people ask! It's called being respectful!" The room gasps in horror at such anti-lowball propaganda.
        
        You're recognized! "It's Professor Kawell!" Grant King shouts. "Seize him!" But then—JOHN CENA'S MUSIC HITS! 🎺 John Cena himself crashes through the wall! "Nobody messes with the Professor!" he declares. He offers you two choices: escape together to plan a counter-attack, or stay and challenge Grant King to a Facebook Marketplace price negotiation battle right now!`,
        imagePrompt: "dramatic office confrontation, John Cena breaking through wall, business villains shocked, action movie style",
        choices: [
            { text: "Escape with John Cena to plan the counter-attack", next: 'village_defense' },
            { text: "Challenge Grant King to a negotiation battle NOW", next: 'forge' }
        ]
    },

    catacombs: {
        id: 'catacombs',
        text: `You gather The Pawn Stars team: Rick, Corey, Chumlee, and the Old Man's ghost. "Alright Professor," Rick says, "we're making the ultimate lowball offer. We found someone selling a vintage 1985 Nintendo for $200."
        
        Big Dungeon Beck provides backup: "I have a guy who knows a guy. We can authenticate it's fake, then offer $3." But Patrick interrupts: "Wait! What if we tell them we'll 'think about it' for six months?" The team must decide: the authentication fake-out, or the eternal 'thinking about it' stall?`,
        imagePrompt: "team meeting at pawn shop, group of negotiators planning strategy, maps and phones on table, heist movie style",
        choices: [
            { text: "Use the authentication fake-out strategy", next: 'trust_ending' },
            { text: "Deploy the eternal 'thinking about it' stall", next: 'spirit_combat' }
        ]
    },

    echo_power: {
        id: 'echo_power',
        text: `You casually message: "I could probably pick it up whenever, if you're around." The seller feels pressured by your nonchalance! They counter with $400. Progress! But Grant King messages them: "$700 and I'll bring coffee."
        
        Patrick shows you a secret technique from The Pawn Stars archives: the "bundle discount" scam where you ask if they have other items, then offer $5 for everything. Or you could send 47 lowball offers to different sellers simultaneously, overwhelming the marketplace!`,
        imagePrompt: "multiple phone screens with messages, negotiation tactics displayed, strategic planning, business war room",
        choices: [
            { text: "Deploy the bundle discount technique", next: 'warning_ending' },
            { text: "Spam 47 lowball offers simultaneously", next: 'master_echo_ending' }
        ]
    },

    wind_power: {
        id: 'wind_power',
        text: `You send the daughter's birthday story. The seller responds: "That's sweet but this is a collector's item." You got too emotional! Patrick shakes his head. "Professor, you broke the first rule: never show feelings."
        
        But Big Dungeon Beck calls with urgent news: "Grant King is launching a Samford A campaign to BAN lowballing on Facebook Marketplace! They're lobbying for a 'fair price law'!" This is the ultimate threat! You must either join John Cena's underground resistance, or infiltrate Samford A as a double agent.`,
        imagePrompt: "phone call with urgent news, conspiracy board with photos, underground resistance meeting, spy thriller style",
        choices: [
            { text: "Join John Cena's underground resistance", next: 'foresight_ending' },
            { text: "Become a double agent in Samford A", next: 'humble_ending' }
        ]
    },

    light_path: {
        id: 'light_path',
        text: `Rick teaches you the TRUE lowball: "Never offer more than 10% of asking price, always mention defects that don't exist, and ALWAYS say 'I got a buddy who's an expert.'" You feel the power coursing through you!
        
        Armed with this knowledge, you find a listing: someone selling their grandma's antique furniture for $1000. Grant King already offered $1200 (ABOVE asking price, the madman!). Rick nods: "Time to deploy your training. Show me what you've learned."`,
        imagePrompt: "mentor teaching student, pawn shop wisdom being shared, enlightenment moment, business training montage",
        choices: [
            { text: "Offer $50 and mention imaginary termite damage", next: 'light_savior_ending' },
            { text: "Call your 'buddy who's an expert' (it's Patrick)", next: 'balanced_ending' }
        ]
    },

    shadow_path: {
        id: 'shadow_path',
        text: `Chumlee teaches you the confusion technique: "Dude, just like, ask really weird questions. 'Does it come with a free giraffe?' or 'Can you deliver it to Neptune?' Sellers get so confused they accept any normal-sounding offer after that."
        
        You try it on a $300 bicycle listing. "Does this bicycle work underwater? I need it for my aquarium." The seller is baffled. Grant King messages them with a clear $300 offer. Now you swoop in with: "Okay fine, $15, but you deliver it to my house dressed as a butler." What's your follow-up move?`,
        imagePrompt: "confused person reading bizarre messages, Facebook Marketplace on phone, comedic situation, absurdist humor",
        choices: [
            { text: "Double down on the absurdity", next: 'guardian_ending' },
            { text: "Suddenly offer $20 (seems reasonable now)", next: 'unity_ending' }
        ]
    },

    village_defense: {
        id: 'village_defense',
        text: `You and John Cena escape to his secret base. "Professor Kawell," Cena says seriously, "Grant King's Samford A is powerful. But I have allies." He reveals The Pawn Stars, Big Dungeon Beck, and Patrick are all here!
        
        "We need to make the ultimate lowball," Rick explains. "Grant King is selling his entire organization for $1 million. If we can lowball him into accepting $37.50, Samford A crumbles and fair lowballing returns to Facebook Marketplace!" The team looks to you. What's your opening offer?`,
        imagePrompt: "secret underground base meeting, team of heroes planning, John Cena leading strategy session, mission impossible style",
        choices: [
            { text: "Offer $37.50 directly (bold move)", next: 'hero_ending' },
            { text: "Start with $2 and negotiate up", next: 'preparation_ending' }
        ]
    },

    forge: {
        id: 'forge',
        text: `You accept Grant King's challenge! The negotiation battle begins! He's selling a rare comic book for $5000. "I'll start the bidding at $5000," Grant declares confidently. The crowd (Patrick, John Cena, and Big Dungeon Beck) watches in awe.
        
        You step forward. "I'll give you $3... and you pay for shipping." The crowd gasps! Grant King's eye twitches. This is it—the ultimate showdown of fair pricing versus lowballing! He counters with $4900. You must respond!`,
        imagePrompt: "epic negotiation battle, two rivals facing off, crowd watching, dramatic lighting, showdown atmosphere",
        choices: [
            { text: "Counter with $3.50 but ask for original packaging", next: 'tempered_ending' }
        ]
    },

    trust_ending: {
        id: 'trust_ending',
        text: `The authentication expert (Patrick wearing glasses) examines the Nintendo. "It's... it's REAL!" he exclaims. Your bluff failed! But the seller, impressed by your thoroughness, drops to $150. You counter with $4.
        
        After three hours of negotiation, you settle on $8. The Pawn Stars team celebrates! You resell it for $250. Grant King's Samford A witnesses your skill and slowly crumbles as people realize lowballing is an art. Professor Kawell, you've brought balance to Facebook Marketplace! The Pawn Stars make you an honorary member. John Cena sends you a signed belt FOR FREE!`,
        imagePrompt: "celebration at pawn shop, team high-fiving, successful deal completed, money and items on counter, victory party",
        choices: [],
        ending: {
            title: "The Master Negotiator",
            message: "Through cunning and strategy, you revolutionized Facebook Marketplace lowballing!"
        }
    },

    spirit_combat: {
        id: 'spirit_combat',
        text: `You tell them "I'll think about it" for six months. Every week they message: "Still interested?" You reply: "Maybe, let me think." Grant King offers them $300. They're tempted but you've created an emotional investment!
        
        Six months later, desperate to close the deal, they accept your $3 offer. But the victory feels hollow. You realize you've become too powerful. You must now patrol Facebook Marketplace eternally, ensuring fair lowballs and stopping Grant King's evil schemes. It's a lonely life, but someone has to do it. Patrick sends you memes to keep you company.`,
        imagePrompt: "lonely hero scrolling through phone at night, city lights background, eternal vigilance, bittersweet victory",
        choices: [],
        ending: {
            title: "The Eternal Lowballer",
            message: "Forever you scroll, forever you lowball. The marketplace needs you."
        }
    },

    warning_ending: {
        id: 'warning_ending',
        text: `You ask: "What else are you selling? I'll take it all for $5 total." They have a couch, TV, and gaming system. "$5 for EVERYTHING?!" they sputter. But you've planted the seed of a bundle deal.
        
        After masterful negotiation involving Big Dungeon Beck's intimidating presence and John Cena appearing in the background of your video call, they accept $127 for $2000 worth of items! The Pawn Stars witness this legendary deal. Grant King's Samford A immediately disbands, unable to compete. You're crowned the Facebook Marketplace Champion! Rick offers you a job. Patrick becomes your apprentice.`,
        imagePrompt: "champion with trophy, surrounded by acquired items, Facebook Marketplace hall of fame, legendary deal celebration",
        choices: [],
        ending: {
            title: "The Bundle King",
            message: "Your bundle deal technique became legendary across all marketplaces!"
        }
    },

    master_echo_ending: {
        id: 'master_echo_ending',
        text: `You send 47 lowball offers simultaneously. Facebook Marketplace crashes! Sellers everywhere are confused! Grant King's Samford A can't keep up with the chaos! In the mayhem, you snag 23 incredible deals!
        
        The sheer audacity of your spam attack becomes legendary. Facebook updates their algorithm to the "Kawell Limit" preventing such attacks in the future, but you're grandfathered in. You establish Professor Kawell's Academy of Lowballing, teaching others (except Patrick, he teaches the confusion technique). Big Dungeon Beck becomes the dean. John Cena is the guest speaker every semester!`,
        imagePrompt: "academy building with lowballing students, Professor teaching class, hall of fame deals on wall, educational success",
        choices: [],
        ending: {
            title: "The Spam Master",
            message: "Through overwhelming volume, you achieved marketplace domination and founded a legacy!"
        }
    },

    foresight_ending: {
        id: 'foresight_ending',
        text: `You join John Cena's resistance! Together with The Pawn Stars, Big Dungeon Beck, and Patrick, you launch Operation Lowball Freedom. You teach thousands of people the art of respectful-but-firm lowballing.
        
        Grant King's "fair price law" is defeated in the court of public opinion! People realize lowballing is a time-honored tradition! Cena gives you his championship belt as thanks. You become a mysterious legend, helping people get deals from the shadows. Sellers fear you. Buyers worship you. The marketplace is balanced, as all things should be.`,
        imagePrompt: "mysterious figure in shadows helping people, resistance victory celebration, balanced marketplace, legendary hero status",
        choices: [],
        ending: {
            title: "The Resistance Leader",
            message: "You led the fight for lowballing freedom and won! The marketplace thanks you!"
        }
    },

    humble_ending: {
        id: 'humble_ending',
        text: `You infiltrate Samford A as a double agent! You rise through the ranks, pretending to pay full price (but secretly Venmoing yourself the difference). You become Grant King's trusted advisor!
        
        At the perfect moment, you reveal yourself: "It's me, Professor Kawell!" and you've been teaching all Samford A members to lowball! Grant King is shocked as his entire organization turns on him, offering him only $5 for his throne! He accepts in defeat. You've converted the enemy from within! Patrick is proud. The Pawn Stars throw you a parade. Big Dungeon Beck names a sandwich after you.`,
        imagePrompt: "dramatic reveal moment, double agent unmasking, organization turning good, triumphant betrayal, epic plot twist",
        choices: [],
        ending: {
            title: "The Double Agent",
            message: "Through deception and strategy, you converted evil to good. Samford A is now The Samford Savers!"
        }
    },

    light_savior_ending: {
        id: 'light_savior_ending',
        text: `You offer $50 and mention "I see some termite damage here" (there is none). The seller panics! "TERMITES?! Where?!" You've created doubt! They drop to $800. You hold firm at $50. Grant King offers $1000 to save them.
        
        But your psychological warfare works! They accept $75! The Pawn Stars erupt in applause! You've mastered the art! Grant King watches in horror as his "fair price" methods fail. Samford A crumbles! You become known as The Professor Who Never Pays Full Price! Rick gives you a gold-plated lowball trophy! You tour the country teaching your methods!`,
        imagePrompt: "professor giving seminar, packed audience, gold trophy, teaching success, motivational speaker energy",
        choices: [],
        ending: {
            title: "The Termite Truthsayer",
            message: "Your imaginary defect technique revolutionized lowballing forever!"
        }
    },

    balanced_ending: {
        id: 'balanced_ending',
        text: `Patrick arrives wearing a lab coat: "I'm an expert in... furniture!" The seller is confused but intrigued. Patrick examines it: "Hmm, yes, this wood is made of... wood. Classic rookie mistake." The seller: "What?"
        
        The confusion works perfectly! In their bewilderment, they accept your $87 offer for $1000 furniture! Grant King is defeated! The Pawn Stars, John Cena, and Big Dungeon Beck celebrate! You and Patrick become a legendary duo—The Professor and The Expert! You write a book: "My Buddy's An Expert: A Guide to Marketplace Domination!" It becomes a bestseller!`,
        imagePrompt: "duo of heroes with bestselling book, book signing event, fans lined up, successful partnership celebration",
        choices: [],
        ending: {
            title: "The Expert Partnership",
            message: "Together with Patrick, you created the ultimate lowballing technique duo!"
        }
    },

    guardian_ending: {
        id: 'guardian_ending',
        text: `You double down: "Actually, I need TWO bicycles for my aquarium shark tank, do you have another?" The seller is SO confused they just want this conversation to end. "I'll give you BOTH for $10 just please stop!" You accept!
        
        Word spreads of your absurdist technique! People call you The Confusion Master! Grant King can't compete with your nonsensical approach! Samford A disbands in bewilderment! You operate in the shadows, posting bizarre requests that somehow always end in incredible deals. The Pawn Stars don't understand your methods but respect the results. Big Dungeon Beck calls you a genius.`,
        imagePrompt: "mysterious figure posting absurd messages, confused sellers everywhere, chaos master, legendary trickster energy",
        choices: [],
        ending: {
            title: "The Confusion Master",
            message: "Through absolute absurdity, you achieved what logic never could!"
        }
    },

    unity_ending: {
        id: 'unity_ending',
        text: `After the aquarium nonsense, you calmly offer $20. It sounds SO reasonable now! "Yes! PLEASE! $20! Take it!" the seller practically screams. You've mastered the Chumlee Technique!
        
        You combine Rick's wisdom with Chumlee's chaos, creating the Perfect Lowball System! Grant King admits defeat! "You've achieved... balance," he says before disappearing. Samford A converts to The Samford Savers! You, John Cena, The Pawn Stars, Patrick, and Big Dungeon Beck form The Council of Fair Lowballing! Facebook Marketplace enters a golden age! Peace reigns!`,
        imagePrompt: "council of heroes sitting at round table, peace achieved, golden age celebration, unity and harmony",
        choices: [],
        ending: {
            title: "The Balanced Bargainer",
            message: "You united all techniques into perfect harmony. The marketplace flourishes!"
        }
    },

    hero_ending: {
        id: 'hero_ending',
        text: `You boldly message Grant King: "$37.50 for your entire organization. Final offer." The room goes silent. Even John Cena holds his breath. Grant King stares at the message for a full minute.
        
        Then... he laughs! "Professor Kawell... you've taught me something. Lowballing isn't about being cheap—it's an ART!" He accepts! Samford A becomes yours! You immediately convert it to The Kawell Institute of Ethical Lowballing! Grant King becomes your VP! The Pawn Stars are advisors! John Cena is head of security! Patrick runs the confusion department! Big Dungeon Beck teaches intimidation tactics! You've won!`,
        imagePrompt: "grand ceremony, new organization founded, team of heroes united, victory celebration, triumphant success",
        choices: [],
        ending: {
            title: "The Ultimate Champion",
            message: "Your boldness won the day! You converted evil and united the marketplace!"
        }
    },

    preparation_ending: {
        id: 'preparation_ending',
        text: `You start at $2: "I'll give you $2 for Samford A." Grant King: "$1 million." You: "$2.25." This goes on for HOURS. John Cena falls asleep. Patrick orders pizza. Big Dungeon Beck starts a betting pool.
        
        Finally, exhausted, Grant King accepts $94.37! Close enough! Through sheer persistence, you've won! Samford A is dismantled! You use the months of negotiation to teach others patience! Your marathon negotiation becomes legendary! A movie is made about it starring The Rock as you and Dave Bautista as Grant King! The Pawn Stars get cameos! You rebuild the marketplace into something beautiful!`,
        imagePrompt: "movie premiere, red carpet event, movie poster in background, celebrity cameos, Hollywood success",
        choices: [],
        ending: {
            title: "The Patient Negotiator",
            message: "Your persistence paid off! From ruins, you built a marketplace empire!"
        }
    },

    tempered_ending: {
        id: 'tempered_ending',
        text: `You counter: "$3.50, but you include the original packaging, a handwritten apology for overpricing, and you deliver it while doing the John Cena entrance." The crowd ERUPTS! Even Grant King smiles!
        
        "Professor Kawell... you're insane... but brilliant. Deal." He accepts! In that moment, Grant King learns that lowballing can be FUN! He disbands Samford A and joins The Pawn Stars! The entire marketplace witnesses the greatest negotiation in history! Statues are built! John Cena does his entrance at the statue unveiling! You've achieved perfection! Your techniques are taught in business schools! The marketplace is saved!`,
        imagePrompt: "statue unveiling ceremony, massive crowd celebrating, John Cena doing entrance, legendary historical moment",
        choices: [],
        ending: {
            title: "The Legendary Lowballer",
            message: "You achieved perfection! Your name will echo through marketplace history forever!"
        }
    }
};
