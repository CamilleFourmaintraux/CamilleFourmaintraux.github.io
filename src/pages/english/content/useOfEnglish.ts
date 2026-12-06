import type {
  KeyWordTransformation,
  MultipleChoiceCloze,
  OpenCloze,
  WordFormation,
} from "../engine/types";

// Original texts written for this app, in the format of the Cambridge
// C1 Advanced Reading and Use of English paper (Parts 1 to 4).

export const part1: MultipleChoiceCloze[] = [
  {
    id: "p1-procrastination",
    part: 1,
    level: "C1",
    exam: "cambridge",
    kind: "mcCloze",
    title: "Why we put things off",
    text: "Most of us have, at some point, [[1]] off a task we knew perfectly well needed doing. For years, psychologists [[2]] procrastination to poor time management, but recent research paints a rather different picture. It now seems that putting things off has less to do with laziness than with our emotions. When a task makes us anxious or bored, delaying it offers instant relief, and it is this short-term reward that [[3]] the habit so hard to break. Researchers have also found that chronic procrastinators tend to [[4]] little weight to the feelings of their 'future selves', almost as if those people were strangers. The good news is that the problem can be [[5]] in a number of simple ways. Breaking a daunting project into smaller steps, for instance, takes the [[6]] out of the first move. Forgiving yourself for past delays, [[7]] than dwelling on them, has also been shown to reduce further procrastination. In other words, being kind to yourself may be the key to finally [[8]] to grips with that to-do list.",
    gaps: [
      {
        options: ["set", "put", "kept", "laid"],
        answer: 1,
        why: "To 'put off' a task means to delay it. 'Set off' means to start a journey, 'kept off' means to stay away from something.",
      },
      {
        options: ["blamed", "accused", "attributed", "charged"],
        answer: 2,
        why: "'Attribute something to something' means to say it is caused by it. 'Blame' would need 'on' (blamed procrastination on).",
      },
      {
        options: ["makes", "causes", "brings", "forces"],
        answer: 0,
        why: "'Make + object + adjective' (makes the habit hard). 'Cause' and 'force' need an infinitive with 'to'.",
      },
      {
        options: ["hold", "carry", "bear", "attach"],
        answer: 3,
        why: "The collocation is 'attach weight/importance to something'. 'Carry weight' means to be influential and takes no 'to'.",
      },
      {
        options: ["dealt", "tackled", "coped", "got"],
        answer: 1,
        why: "'Tackle a problem' takes a direct object. 'Deal' and 'cope' would need 'with'.",
      },
      {
        options: ["edge", "bite", "sting", "thorn"],
        answer: 2,
        why: "'Take the sting out of something' means to make it less unpleasant. 'Take the edge off' uses 'off', not 'out of'.",
      },
      {
        options: ["rather", "instead", "other", "better"],
        answer: 0,
        why: "'Rather than' introduces the alternative that is rejected. 'Instead' would need 'of'.",
      },
      {
        options: ["holding", "taking", "keeping", "getting"],
        answer: 3,
        why: "'Get to grips with something' means to start dealing with it seriously.",
      },
    ],
  },
  {
    id: "p1-urban-bees",
    part: 1,
    level: "C1",
    exam: "cambridge",
    kind: "mcCloze",
    title: "Bees on the rooftops",
    text: "Over the past decade, beekeeping has [[1]] a remarkable comeback in cities across Europe. Hives now sit on the roofs of office blocks, hotels and even opera houses, and city honey has [[2]] something of a cult following. On the [[3]] of it, a city might seem an unlikely place for bees to thrive. In fact, urban gardens, parks and tree-lined streets offer a surprisingly rich diet, and pesticides are used far less [[4]] than in the countryside. However, some ecologists have begun to [[5]] concerns about the trend. They argue that too many honeybee colonies may [[6]] wild bees of the pollen and nectar they need. In some districts, they claim, the number of hives has already [[7]] what the local environment can support. Their advice to would-be beekeepers is therefore to plant more flowers before adding more bees, a suggestion that has [[8]] a chord with many city councils.",
    gaps: [
      {
        options: ["performed", "staged", "played", "acted"],
        answer: 1,
        why: "'Stage a comeback' is a fixed collocation meaning to become successful or popular again.",
      },
      {
        options: ["acquired", "arrived", "obtained", "caught"],
        answer: 0,
        why: "'Acquire a following/reputation' is the natural collocation. 'Obtain' is used for things you get through effort or a request.",
      },
      {
        options: ["surface", "front", "face", "look"],
        answer: 2,
        why: "'On the face of it' means judging by appearances.",
      },
      {
        options: ["strongly", "largely", "greatly", "heavily"],
        answer: 3,
        why: "Chemicals, products or resources are 'used heavily'.",
      },
      {
        options: ["raise", "lift", "rise", "grow"],
        answer: 0,
        why: "You 'raise' concerns, questions or doubts. 'Rise' is intransitive and takes no object.",
      },
      {
        options: ["remove", "deprive", "prevent", "exclude"],
        answer: 1,
        why: "'Deprive someone of something' means to take away something they need.",
      },
      {
        options: ["overtaken", "overrun", "exceeded", "outrun"],
        answer: 2,
        why: "A number 'exceeds' a limit or a capacity. 'Overtake' is about passing someone who is moving.",
      },
      {
        options: ["hit", "played", "rang", "struck"],
        answer: 3,
        why: "'Strike a chord with someone' means that an idea is well received because people share the feeling.",
      },
    ],
  },
];

export const part2: OpenCloze[] = [
  {
    id: "p2-adult-learners",
    part: 2,
    level: "C1",
    exam: "cambridge",
    kind: "openCloze",
    title: "Is it too late to learn a language?",
    text: "It is often claimed that children pick up languages far more easily [[1]] adults. While there is some truth in this, the picture is not quite [[2]] simple as it first appears. Adults actually tend to progress faster in the early stages, thanks [[3]] their ability to understand grammar rules and use memory strategies. [[4]] children do have on their side, however, is time, along with a willingness to make mistakes without feeling embarrassed. Indeed, it is not age [[5]] holds many adult learners back, but the fear of sounding foolish. Experts suggest that, [[6]] than aiming for perfection, adults should focus on communicating, however clumsy their sentences may be. [[7]] matter how many words you know, you will only become fluent by using them, so the sooner you start speaking, the [[8]].",
    gaps: [
      {
        answers: ["than"],
        why: "Comparative + 'than' (more easily than adults).",
      },
      {
        answers: ["as"],
        why: "'Not as + adjective + as' compares two things.",
      },
      { answers: ["to"], why: "'Thanks to' means because of." },
      {
        answers: ["what"],
        why: "'What' = the thing that. 'What children have... is time' is a cleft sentence.",
      },
      {
        answers: ["that"],
        why: "Cleft sentence 'it is X that...' to emphasise X. 'Which' is not used after 'it is'.",
      },
      {
        answers: ["rather"],
        why: "'Rather than' introduces the option that is rejected.",
      },
      {
        answers: ["no"],
        why: "'No matter how...' means it does not make any difference how...",
      },
      {
        answers: ["better"],
        why: "'The sooner..., the better' is a fixed double comparative.",
      },
    ],
  },
  {
    id: "p2-umbrella",
    part: 2,
    level: "C1",
    exam: "cambridge",
    kind: "openCloze",
    title: "The man with the umbrella",
    text: "Although we now take the umbrella [[1]] granted, it was not always a common sight on the streets of Britain. When Jonas Hanway began carrying one in London in the 1750s, he was mocked by passers-by, [[2]] of whom regarded it as a foreign and rather feminine accessory. Coachmen were particularly hostile, [[3]] they depended on rainy days for much of their business. Hanway, however, refused to give [[4]], and he went on carrying his umbrella for some thirty years. By the time he died, attitudes [[5]] begun to change, and umbrellas were becoming fashionable among gentlemen [[6]] well as ladies. [[7]] the design has been improved many times since then, the basic principle has remained the same, which is perhaps the best proof [[8]] how well it works.",
    gaps: [
      {
        answers: ["for"],
        why: "'Take something for granted' means to stop noticing its value because it is always there.",
      },
      {
        answers: ["many", "some", "most"],
        why: "Quantifier + 'of whom' refers back to the passers-by.",
      },
      {
        answers: ["as", "since", "because"],
        why: "A conjunction of reason: they were hostile because they needed the rain.",
      },
      { answers: ["up"], why: "'Give up' means to stop trying." },
      {
        answers: ["had"],
        why: "Past perfect after 'by the time' + past simple: the change started before his death.",
      },
      { answers: ["as"], why: "'As well as' means and also." },
      {
        answers: ["although", "though", "while", "whilst"],
        why: "A concessive conjunction: the design changed, but the principle stayed.",
      },
      { answers: ["of"], why: "'Proof of something'." },
    ],
  },
];

export const part3: WordFormation[] = [
  {
    id: "p3-remote-work",
    part: 3,
    level: "C1",
    exam: "cambridge",
    kind: "wordFormation",
    title: "Working from home",
    text: "The shift to remote working has been one of the most [[1]] changes in the workplace for decades. For many employees, the [[2]] to organise their own time has led to greater job [[3]]. Yet working from home is not without its [[4]]. Some people find the [[5]] difficult to cope with, while others struggle to switch off at the end of the day. Managers, for their part, worry about [[6]] and team spirit, although studies on the subject have produced [[7]] results. [[8]], the most effective arrangement is a combination of office and home working.",
    gaps: [
      {
        stem: "SIGNIFY",
        answers: ["significant"],
        why: "An adjective is needed after 'the most'.",
      },
      {
        stem: "ABLE",
        answers: ["ability"],
        why: "A noun after 'the': 'the ability to do something'.",
      },
      {
        stem: "SATISFY",
        answers: ["satisfaction"],
        why: "'Job satisfaction' is a fixed compound noun.",
      },
      {
        stem: "ADVANTAGE",
        answers: ["disadvantages"],
        why: "Negative prefix and plural: 'not without its disadvantages'.",
      },
      {
        stem: "ISOLATE",
        answers: ["isolation"],
        why: "A noun after 'the': the feeling of being alone.",
      },
      {
        stem: "PRODUCT",
        answers: ["productivity"],
        why: "The noun for how much work people get done.",
      },
      {
        stem: "CONSIST",
        answers: ["inconsistent"],
        why: "Negative adjective: the studies do not agree with each other.",
      },
      {
        stem: "ARGUE",
        answers: ["arguably"],
        why: "A sentence adverb meaning 'it can be argued that'.",
      },
    ],
  },
  {
    id: "p3-free-diving",
    part: 3,
    level: "C1",
    exam: "cambridge",
    kind: "wordFormation",
    title: "One breath",
    text: "Free diving, in which divers descend to great depths on a single breath, is [[1]] one of the most dangerous sports in the world. Its top athletes can hold their breath for several minutes, a feat that seems almost [[2]]. Yet those who practise it insist that the sport is less about physical [[3]] than about mental control. Panic uses up oxygen [[4]], so divers must learn to remain completely calm in an [[5]] environment. [[6]], many describe the experience as deeply peaceful. Nevertheless, [[7]] remains a major concern, and beginners are strongly advised never to dive without [[8]].",
    gaps: [
      {
        stem: "DOUBT",
        answers: ["undoubtedly", "doubtless"],
        why: "A sentence adverb meaning certainly.",
      },
      {
        stem: "HUMAN",
        answers: ["superhuman"],
        why: "Prefix 'super-': beyond normal human ability. 'Inhuman' means cruel.",
      },
      {
        stem: "STRONG",
        answers: ["strength"],
        why: "Noun after the adjective 'physical'.",
      },
      {
        stem: "RAPID",
        answers: ["rapidly"],
        why: "An adverb describing the verb 'uses up'.",
      },
      {
        stem: "FRIEND",
        answers: ["unfriendly"],
        why: "Negative adjective: the deep sea is a hostile place.",
      },
      {
        stem: "SURPRISE",
        answers: ["surprisingly"],
        why: "A sentence adverb introducing an unexpected fact.",
      },
      {
        stem: "SAFE",
        answers: ["safety"],
        why: "A noun is needed as the subject of 'remains'.",
      },
      {
        stem: "SUPERVISE",
        answers: ["supervision"],
        why: "A noun after the preposition 'without'.",
      },
    ],
  },
];

export const part4: KeyWordTransformation[] = [
  {
    id: "p4-set-a",
    part: 4,
    level: "C1",
    exam: "cambridge",
    kind: "transformation",
    title: "Transformations, set A",
    items: [
      {
        first: "I'm sure she didn't mean to offend you.",
        keyword: "CAN'T",
        before: "She",
        after: "to offend you.",
        segments: [["can't have", "cannot have"], ["meant"]],
        why: "Certainty about the past in the negative: can't have + past participle.",
      },
      {
        first: "It's a pity I didn't go to the concert with you.",
        keyword: "WISH",
        before: "I",
        after: "to the concert with you.",
        segments: [
          ["wish i had", "wish i'd"],
          ["gone", "come"],
        ],
        why: "A regret about the past: wish + past perfect.",
      },
      {
        first: "People say that the castle was built in the twelfth century.",
        keyword: "SAID",
        before: "The castle",
        after: "built in the twelfth century.",
        segments: [["is said"], ["to have been"]],
        why: "Impersonal passive about a past event: is said + perfect infinitive.",
      },
      {
        first: "As soon as he arrived, the meeting began.",
        keyword: "SOONER",
        before: "No",
        after: "the meeting began.",
        segments: [["sooner had he"], ["arrived than"]],
        why: "'No sooner' at the start of a sentence brings inversion (had he arrived) and is followed by 'than'.",
      },
      {
        first: "I didn't recognise her until she took off her sunglasses.",
        keyword: "WHEN",
        before: "It was only",
        after: "her sunglasses that I recognised her.",
        segments: [
          ["when she"],
          ["took off", "removed", "had taken off", "had removed"],
        ],
        why: "Cleft sentence 'It was only when... that...' to emphasise the moment.",
      },
      {
        first: "A mechanic is going to repair my car next week.",
        keyword: "HAVE",
        before: "I am going",
        after: "next week.",
        segments: [["to have my car"], ["repaired", "fixed"]],
        why: "Causative: have + object + past participle, when someone else does the job.",
      },
    ],
  },
  {
    id: "p4-set-b",
    part: 4,
    level: "C1",
    exam: "cambridge",
    kind: "transformation",
    title: "Transformations, set B",
    items: [
      {
        first: "It was wrong of you to lie to your parents.",
        keyword: "SHOULD",
        before: "You",
        after: "to your parents.",
        segments: [["should not have", "shouldn't have"], ["lied"]],
        why: "Criticism of a past action: should not have + past participle.",
      },
      {
        first: "The film was so boring that we left before the end.",
        keyword: "SUCH",
        before: "It was",
        after: "that we left before the end.",
        segments: [["such a"], ["boring film"]],
        why: "'Such a + adjective + noun + that' replaces 'so + adjective + that'.",
      },
      {
        first: "I'm sure the decision will not be popular.",
        keyword: "BOUND",
        before: "The decision",
        after: "unpopular.",
        segments: [["is bound"], ["to be"]],
        why: "'Be bound to' expresses certainty about the future.",
      },
      {
        first: "She regrets not taking the job in Berlin.",
        keyword: "WISHES",
        before: "She",
        after: "the job in Berlin.",
        segments: [
          ["wishes she had", "wishes she'd"],
          ["taken", "accepted"],
        ],
        why: "A regret about the past: wish + past perfect.",
      },
      {
        first: "Despite the heavy rain, the match went ahead.",
        keyword: "EVEN",
        before: "The match went ahead",
        after: "raining heavily.",
        segments: [["even though"], ["it was"]],
        why: "'Despite + noun' becomes 'even though + clause'.",
      },
      {
        first: "It's possible that Tom forgot about the meeting.",
        keyword: "MAY",
        before: "Tom",
        after: "about the meeting.",
        segments: [["may have"], ["forgotten"]],
        why: "Possibility in the past: may have + past participle.",
      },
    ],
  },
];
