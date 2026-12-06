import type {
  CrossTextMatching,
  GappedText,
  MultipleMatching,
  ReadingMultipleChoice,
} from "../engine/types";

// Original texts written for this app, in the format of the Cambridge
// C1 Advanced Reading and Use of English paper (Parts 5 to 8).

export const part5: ReadingMultipleChoice[] = [
  {
    id: "p5-blue-dot",
    part: 5,
    level: "C1",
    exam: "cambridge",
    kind: "readingMc",
    title: "Following the blue dot",
    heading: "Lost and found: what we gave up when we stopped reading maps",
    paragraphs: [
      "I used to pride myself on my sense of direction. Dropped into an unfamiliar city, I would study a paper map over breakfast, fold it away, and spend the day navigating by landmarks, the position of the sun and the occasional, slightly sheepish, request for help. I got lost, of course, but getting lost was part of the point. Some of my most vivid travel memories begin with a wrong turn.",
      "These days, like almost everyone I know, I follow a blue dot. It is undeniably efficient. I arrive on time, I rarely double back, and I never have to admit to a stranger that I have no idea where I am. Yet I have noticed something unsettling. After a week in a new place, I can reach my hotel from almost anywhere, but I could not draw you a sketch of the neighbourhood around it. I have been everywhere and, in a sense, nowhere.",
      "Neuroscientists have a name for the faculty I seem to be losing. They call it spatial memory, and it depends heavily on the hippocampus, a small, seahorse-shaped structure deep inside the brain. A much-cited study of London taxi drivers, who must memorise thousands of streets to pass a notoriously demanding test, found that parts of their hippocampi were larger than average. Researchers have been careful not to overstate what this means, but the implication is hard to ignore: the brain, like a muscle, responds to the demands we place on it.",
      "Turn-by-turn directions place almost no demands on it at all. When a voice tells us to turn left in two hundred metres, we comply without forming any picture of where we are going or how the streets relate to one another. Some psychologists describe this as a shift from 'survey knowledge', an overview of an area, to 'route knowledge', a list of instructions that is useless the moment we depart from it. That shift is not in itself a disaster. Most of us, most of the time, simply want to get somewhere. The trouble comes when the battery dies.",
      "It would be easy to turn this into a tale of technology robbing us of our abilities, but I am not convinced that is the whole story. Navigation apps have opened up cities to people who once found them intimidating, including many who have never been able to read a map with any confidence. My own mother, who spent decades refusing to drive anywhere she did not already know, now thinks nothing of setting off across the country. To dismiss that as a loss would be absurd.",
      "What I miss, I think, is less the skill than the attitude that came with it. Finding my way used to require attention: to the shape of a square, the slope of a street, the smell of a bakery on the corner. That attention was what turned a place into somewhere I knew. So I have started a small experiment. Once a week, I leave my phone in my pocket and walk without a destination. I get lost, rather more often than I would like to admit. But I am beginning, slowly, to remember where I have been.",
    ],
    questions: [
      {
        stem: "In the first paragraph, the writer suggests that getting lost",
        options: [
          "was something to be avoided whenever possible.",
          "often led to experiences worth remembering.",
          "was embarrassing only at the beginning of a trip.",
          "happened less in cities than in the countryside.",
        ],
        answer: 1,
        why: "'Getting lost was part of the point. Some of my most vivid travel memories begin with a wrong turn.'",
      },
      {
        stem: "What does the writer find 'unsettling' in the second paragraph?",
        options: [
          "Depending on strangers more than before.",
          "Taking longer to reach a destination.",
          "Having little real knowledge of places visited.",
          "No longer enjoying travel to new places.",
        ],
        answer: 2,
        why: "The writer can reach the hotel but 'could not draw you a sketch of the neighbourhood': 'everywhere and, in a sense, nowhere'.",
      },
      {
        stem: "What point does the writer make about the study of taxi drivers?",
        options: [
          "It proves that navigation apps damage the brain.",
          "Its findings have been widely misunderstood.",
          "It suggests that the brain adapts to the way it is used.",
          "It was the first to identify the role of the hippocampus.",
        ],
        answer: 2,
        why: "'The brain, like a muscle, responds to the demands we place on it.' Researchers are careful not to overstate it, so it does not 'prove' anything.",
      },
      {
        stem: "The sentence 'The trouble comes when the battery dies' suggests that",
        options: [
          "route knowledge is of little use once the technology fails.",
          "people should carry paper maps as well as phones.",
          "apps give unreliable directions in some places.",
          "survey knowledge takes longer to acquire than route knowledge.",
        ],
        answer: 0,
        why: "Route knowledge is 'a list of instructions that is useless the moment we depart from it': without the phone, nothing is left.",
      },
      {
        stem: "Why does the writer mention their mother?",
        options: [
          "To show that older people struggle with new technology.",
          "To illustrate a genuine benefit of navigation apps.",
          "To explain where the writer's sense of direction came from.",
          "To suggest that driving has become more dangerous.",
        ],
        answer: 1,
        why: "Apps 'have opened up cities to people who once found them intimidating'. The mother is the example, and 'to dismiss that as a loss would be absurd'.",
      },
      {
        stem: "In the final paragraph, the writer says that what they miss most is",
        options: [
          "the satisfaction of reaching a place without any help.",
          "the ability to read a map quickly.",
          "the close attention that finding the way used to demand.",
          "the free time once spent exploring cities on foot.",
        ],
        answer: 2,
        why: "'Less the skill than the attitude that came with it. Finding my way used to require attention.'",
      },
    ],
  },
];

export const part6: CrossTextMatching[] = [
  {
    id: "p6-four-day-week",
    part: 6,
    level: "C1",
    exam: "cambridge",
    kind: "crossText",
    title: "The four-day week",
    heading: "Four experts give their views on the four-day working week",
    texts: [
      {
        author: "an economist",
        paragraphs: [
          "The results of the large trials run over the past few years are difficult to dismiss. They involved thousands of employees across dozens of organisations, they were monitored independently, and they consistently showed that output held steady or even rose when hours fell. Staff reported less stress and fewer sleepless nights, and sick days dropped noticeably. I would add one caveat, however. A shorter week is far easier to organise in an office than on a hospital ward or in a care home, where someone simply has to be there. For those essential services, the model would need substantial adaptation, and possibly extra staff, before it could work.",
        ],
      },
      {
        author: "a management consultant",
        paragraphs: [
          "There is no doubt that most employees love the idea, and the improvement in their wellbeing during the trials was real. But I remain unconvinced that productivity gains will last. In the first months, teams are motivated to prove the scheme works; what happens in year three, when the novelty has worn off? I am equally wary of the evidence itself. The companies that volunteered for trials were, almost by definition, those already confident the idea would suit them, so their results tell us little about the economy as a whole. That said, I see no reason why any sector could not find its own version, provided managers are willing to rethink how shifts and rotas are organised.",
        ],
      },
      {
        author: "an occupational psychologist",
        paragraphs: [
          "Supporters are right that productivity tends to rise: people waste less time when they know it is limited, and the trials, carefully designed and independently assessed, show this convincingly. My concern lies elsewhere. In many workplaces, the four-day week has simply meant squeezing five days of work into four longer ones. That intensity takes its toll, and I have seen employees more exhausted, not less, by the end of the week. I also doubt the model can be applied everywhere. Schools and hospitals run on fixed timetables and minimum staffing levels, and no amount of creative scheduling will change that.",
        ],
      },
      {
        author: "a trade union representative",
        paragraphs: [
          "For the workers we represent, the benefits have been obvious. People spend more time with their families, look after their health and come back on Monday genuinely refreshed. Output, according to the employers themselves, has gone up rather than down. Even so, I would urge some caution about the headline figures. Most trials lasted only six months, and participants knew they were being watched, which is bound to affect behaviour. We need longer, more rigorous studies. What I do not accept is the argument that certain industries are simply unsuited to the idea. Nurses and bus drivers deserve rest as much as office workers, and with proper planning they can have it.",
        ],
      },
    ],
    questions: [
      {
        prompt:
          "Which expert has a different view from the others about the effect of a shorter week on productivity?",
        answer: 1,
        why: "A, C and D say output rose. B is 'unconvinced that productivity gains will last'.",
      },
      {
        prompt:
          "Which expert has a different view from the others about the effect on employees' wellbeing?",
        answer: 2,
        why: "A, B and D report less stress and more rest. C has seen employees 'more exhausted, not less'.",
      },
      {
        prompt:
          "Which expert shares C's opinion on whether the four-day week could work in every sector?",
        answer: 0,
        why: "C and A both think essential services such as hospitals are a problem. B and D believe any sector can adapt.",
      },
      {
        prompt:
          "Which expert expresses a similar view to B about the evidence provided by recent trials?",
        answer: 3,
        why: "B and D both doubt the trials (self-selected companies, short trials, people being watched). A and C call them independent and convincing.",
      },
    ],
  },
];

export const part7: GappedText[] = [
  {
    id: "p7-wooden-boat",
    part: 7,
    level: "C1",
    exam: "cambridge",
    kind: "gappedText",
    title: "My grandfather's boat",
    heading: "Saving a boat taught me more than woodwork",
    paragraphs: [
      "When my grandfather died, he left me a boat. Not a yacht or anything that might impress the neighbours, but a small wooden sailing dinghy that had spent the last twenty years upside down in his garden, slowly returning to nature. My first instinct was to have it taken away. I had never sailed, I knew nothing about woodwork, and the thing was, frankly, an eyesore.",
      1,
      "That evening I turned the boat over for the first time. It was in a worse state than I had feared. Several planks were soft enough to push a finger through, the paint had long since flaked away, and a family of beetles had made themselves very comfortable inside the hull. Clearly I was going to need help. A neighbour put me in touch with a retired boatbuilder who lived a few miles along the coast.",
      2,
      "I agreed, partly out of stubbornness and partly because I could not afford to pay anyone else. For the next eighteen months, I spent almost every weekend in a draughty shed, learning skills I had not known existed. Ted was a patient but exacting teacher.",
      3,
      "There were moments when I came close to giving up. In the middle of the first winter, I discovered that the keel, the backbone of the boat, was rotten along almost half its length. Replacing it meant taking apart much of what I had already done.",
      4,
      "So I carried on. Gradually, plank by plank, the boat began to look like something that might one day float. By the second spring the hull was sound, and Ted was teaching me to varnish, a job that demanded more patience than anything that had come before.",
      5,
      "Since then I have learned to sail, after a fashion. I am still a nervous and rather clumsy sailor, and Ted, who comes out with me now and again, has been known to cover his eyes.",
      6,
    ],
    options: [
      "If a joint was not quite right, he would make me take it apart and start again, sometimes three or four times. 'The sea doesn't care how hard you tried,' he would say. 'It only cares whether the water stays out.'",
      "Last summer, though, I finally made it to the bay in the photograph. I anchored there for an hour, ate my sandwiches, and thought about the young man who had sailed there before me, more than sixty years earlier. I like to think he would have approved.",
      "Ted had learned his trade in a shipyard that built fishing boats, and he still spoke about the men who had trained him with enormous respect. Most of them, he told me, would have refused to touch a boat in such poor condition.",
      "What stopped me was a photograph I found among his papers. It showed him at about my age, grinning at the helm of that same boat, his hair blown flat by the wind. On the back, in his careful handwriting, he had written the name of a bay I had never heard of and a date: August 1961.",
      "Finally, on a still morning in June, we lowered her into the water. I held my breath, half expecting her to sink on the spot. She did not. She sat there, bobbing gently, as if she had never been away.",
      "It was Ted who talked me out of it. He told me that every boat he had ever worked on had broken his heart at least once, and that the ones that broke it worst were usually the ones he was proudest of afterwards.",
      "Ted, as he insisted I call him, had been building and repairing boats for over fifty years. He walked around the dinghy twice in silence, tapped it in a few places, and then delivered his verdict: it could be saved, but only if I was prepared to do most of the work myself.",
    ],
    answers: [3, 6, 0, 5, 4, 1],
    why: [
      "'My first instinct was to have it taken away' is followed by 'What stopped me...'. The photograph also explains 'that evening' in the next paragraph.",
      "The boatbuilder is introduced at the end of the previous paragraph, and his offer ('only if I was prepared to do most of the work myself') explains 'I agreed'.",
      "'An exacting teacher' is illustrated by making the writer start a joint again three or four times.",
      "'Talked me out of it' refers to 'giving up', and Ted's words about heartbreak match the discovery of the rotten keel.",
      "After the hull and the varnish, the boat is finally launched. 'Since then I have learned to sail' follows naturally.",
      "'Though' contrasts with being a nervous sailor, and the bay of the photograph closes the story begun in the second paragraph.",
    ],
  },
];

export const part8: MultipleMatching[] = [
  {
    id: "p8-career-change",
    part: 8,
    level: "C1",
    exam: "cambridge",
    kind: "multipleMatching",
    title: "Starting again",
    heading: "Four people describe changing career in their thirties",
    sections: [
      {
        title: "A  Maya, from lawyer to pastry chef",
        paragraphs: [
          "I can tell you the exact moment I knew I had to leave law. I was sitting in a meeting room at eleven at night, rereading a contract for the fourth time, and I realised I was mentally decorating a cake. The next morning I phoned a bakery and asked whether they needed an apprentice. What nobody warned me about was the physical side. I had imagined that standing up all day would be a relief after years at a desk, but those first months left me aching in places I did not know existed. Five years on, I run my own small patisserie, yet I still watch older chefs at work and feel like a student. There is always another technique I have not mastered.",
        ],
      },
      {
        title: "B  Daniel, from accountant to secondary school teacher",
        paragraphs: [
          "I had been talking about teaching for years, mostly at dinner parties, until my wife finally told me to stop talking and apply. I am glad she did, although I sometimes wonder why I waited so long; I spent a decade in a job that never really suited me, and I cannot get those years back. The training was tough, especially the first placement in a school where nobody seemed to listen to a word I said. But I learned quickly that teenagers respect consistency more than charm. Now I teach maths, and when a student who swore they hated numbers finally understands something, I feel more useful than I ever did balancing other people's accounts.",
        ],
      },
      {
        title: "C  Priya, from journalist to software developer",
        paragraphs: [
          "When I told friends I was leaving the newspaper to learn programming, I was convinced they would laugh behind my back. I had no technical background, I was thirty-four, and I had spent my career writing about technology rather than building it. I signed up for an intensive twelve-week course, which was exhausting but gave me just enough to land a junior role. To my surprise, journalism turned out to be excellent preparation. Developers spend a great deal of time asking the right questions, explaining problems clearly to people who are not experts, and writing documentation that others can actually follow. My colleagues now come to me whenever something needs to be explained in plain English.",
        ],
      },
      {
        title: "D  Tom, from engineer to furniture maker",
        paragraphs: [
          "My workshop is at the bottom of the garden, which has changed family life completely. I used to leave before the children woke up and come home after they had gone to bed. Now they wander in after school to watch me work, and my eldest has started making things of her own. I will not pretend the move made sense financially. I earn perhaps a third of my old salary, and there are months when the orders dry up and we have to be very careful. But I learned most of what I needed through evening classes over several years, so I was not leaping into the unknown. Every chair I make is something I can be proud of, which was rarely true of the reports I used to write.",
        ],
      },
    ],
    questions: [
      {
        prompt: "underestimated how physically demanding the new job would be",
        answer: 0,
        why: "'Those first months left me aching in places I did not know existed.'",
      },
      {
        prompt: "was persuaded to act by a member of the family",
        answer: 1,
        why: "'My wife finally told me to stop talking and apply.'",
      },
      {
        prompt: "retrained in a relatively short period of time",
        answer: 2,
        why: "'An intensive twelve-week course.' Tom's evening classes lasted several years.",
      },
      {
        prompt: "accepts that the change has had a serious effect on income",
        answer: 3,
        why: "'I earn perhaps a third of my old salary.'",
      },
      {
        prompt:
          "found that experience from the previous career was unexpectedly valuable",
        answer: 2,
        why: "'To my surprise, journalism turned out to be excellent preparation.'",
      },
      {
        prompt: "remembers a particular moment that prompted the decision",
        answer: 0,
        why: "'I can tell you the exact moment I knew I had to leave law.'",
      },
      {
        prompt: "feels that time was wasted before making the change",
        answer: 1,
        why: "'I spent a decade in a job that never really suited me, and I cannot get those years back.'",
      },
      {
        prompt:
          "says relationships at home have improved as a result of the change",
        answer: 3,
        why: "The children now 'wander in after school to watch me work'.",
      },
      {
        prompt:
          "feared that other people would not take the decision seriously",
        answer: 2,
        why: "'I was convinced they would laugh behind my back.'",
      },
      {
        prompt: "is aware of still having a lot to learn",
        answer: 0,
        why: "'I still watch older chefs at work and feel like a student.'",
      },
    ],
  },
];
