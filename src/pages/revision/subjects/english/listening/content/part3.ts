import type { ListeningPart3 } from "../engine/types";

/** Listening Part 3: an interview, six questions with four options. */
export const part3: ListeningPart3[] = [
  {
    id: "l3-ex01",
    part: 3,
    level: "C1",
    title: "Bees on the roof",
    kind: "lInterview",
    track: {
      intro:
        "You will hear a radio interview with Nadia Okafor, who keeps bees in a city centre.",
      speakers: [
        { id: "host", gender: "male", name: "Interviewer" },
        { id: "nadia", gender: "female", name: "Nadia Okafor" },
      ],
      bonus: "nadia",
      script: [
        {
          speaker: "host",
          text: "My guest today is Nadia Okafor, who keeps bees on the roofs of office buildings in the city centre. Nadia, rooftop beehives seem to be everywhere now. Is that a good thing?",
        },
        {
          speaker: "nadia",
          text: "It's a fair question, and I'd say, not necessarily. A few years ago, putting hives on a roof became a kind of badge for companies wanting to look green. The problem is that honeybees compete with wild bees for the same flowers, and in a city there simply aren't enough flowers to go round. So more hives isn't automatically better.",
        },
        { speaker: "host", text: "Which sounds odd coming from a beekeeper." },
        {
          speaker: "nadia",
          text: "I know! But I'd rather be honest about it. These days, when a company asks me to install hives, my first question is what they're planting. If the answer is nothing, I suggest they start with a wildflower roof instead, and maybe come back to bees in a year or two.",
        },
        {
          speaker: "host",
          text: "How did you get into it in the first place?",
        },
        {
          speaker: "nadia",
          text: "Through my grandfather, though not in the way you'd expect. He kept bees for decades but never let me near the hives. He thought I was too impatient. It was only after he died, when I found his notebooks, that I got curious. They were full of observations, the weather, what was flowering, how the bees behaved. I started reading them and couldn't stop.",
        },
        { speaker: "host", text: "And is honey the main point for you?" },
        {
          speaker: "nadia",
          text: "Honestly, the honey is a bonus. What I love is that bees make you pay attention. You can't rush a hive. If you open it in a bad mood, moving quickly, they'll let you know about it. It's made me calmer, I think, or at least more patient, which my grandfather would find very funny.",
        },
        {
          speaker: "host",
          text: "What's the biggest misconception people have?",
        },
        {
          speaker: "nadia",
          text: "That bees are aggressive. People see one and start waving their arms about. A honeybee away from its hive has no interest in you at all. It's looking for food. Stings almost always happen near the hive, when the bees feel it's under threat.",
        },
        { speaker: "host", text: "Finally, what's next for you?" },
        {
          speaker: "nadia",
          text: "I'm working with a couple of schools. Not to put hives in, the logistics are a nightmare, but to monitor wild bees. Children photograph the insects they find and we log them. It's a small thing, but the data is genuinely useful to researchers, and the kids are fiercely competitive about who finds the rarest species.",
        },
      ],
    },
    questions: [
      {
        stem: "What does Nadia say about rooftop beehives?",
        options: [
          "They have made cities greener.",
          "They can take food away from wild bees.",
          "They are too expensive for most companies.",
          "They produce poorer honey than country hives.",
        ],
        answer: 1,
        why: '"Honeybees compete with wild bees for the same flowers." Looking green was only "a kind of badge".',
      },
      {
        stem: "When a company asks her to install hives, she first",
        options: [
          "refuses to do it.",
          "finds out what plants they grow.",
          "recommends another beekeeper.",
          "asks for a two-year contract.",
        ],
        answer: 1,
        why: '"My first question is what they\'re planting." The "year or two" is about coming back to bees later.',
      },
      {
        stem: "What made her interested in beekeeping?",
        options: [
          "Helping her grandfather with his hives.",
          "A course she took at university.",
          "Reading the notes her grandfather kept.",
          "A visit to a honey farm.",
        ],
        answer: 2,
        why: '"When I found his notebooks... I started reading them and couldn\'t stop." He never let her near the hives.',
      },
      {
        stem: "What does she value most about keeping bees?",
        options: [
          "The honey it gives her.",
          "The money it earns her.",
          "The way it has made her more patient.",
          "The time it lets her spend outdoors.",
        ],
        answer: 2,
        why: '"The honey is a bonus... It\'s made me calmer, or at least more patient."',
      },
      {
        stem: "According to Nadia, bees usually sting when",
        options: [
          "people wave their arms.",
          "they are looking for food.",
          "they think their hive is in danger.",
          "the weather is very hot.",
        ],
        answer: 2,
        why: '"Stings almost always happen near the hive, when the bees feel it\'s under threat."',
      },
      {
        stem: "Her project with schools involves",
        options: [
          "putting hives in playgrounds.",
          "recording the wild bees that children find.",
          "teaching children how honey is made.",
          "a competition with a prize for the winners.",
        ],
        answer: 1,
        why: '"Children photograph the insects they find and we log them." Hives in schools are "a nightmare".',
      },
    ],
  },
  {
    id: "l3-ex02",
    part: 3,
    level: "C1",
    title: "Between two languages",
    kind: "lInterview",
    track: {
      intro:
        "You will hear an interview with Tomás Reyes, who translates novels from Spanish into English.",
      speakers: [
        { id: "host", gender: "female", name: "Interviewer" },
        { id: "tomas", gender: "male", name: "Tomás Reyes" },
      ],
      bonus: "tomas",
      script: [
        {
          speaker: "host",
          text: "Today I'm talking to Tomás Reyes, who has translated more than thirty novels from Spanish into English. Tomás, is a good translation a faithful one?",
        },
        {
          speaker: "tomas",
          text: "It depends what you mean by faithful. If you translate every word exactly, you often end up with a book that's technically accurate and completely lifeless. What I try to be faithful to is the effect, how a sentence makes a reader feel. Sometimes that means moving quite a long way from the original wording.",
        },
        { speaker: "host", text: "Doesn't that worry the authors?" },
        {
          speaker: "tomas",
          text: "Some of them, at first. I had one writer who checked every single page against her original. By the third book, she'd stopped. Not because she'd given up, but because she'd started to trust that we wanted the same thing.",
        },
        { speaker: "host", text: "What's the hardest thing to translate?" },
        {
          speaker: "tomas",
          text: "People expect me to say jokes, or poetry, and they're hard, of course. But for me it's dialogue between teenagers. Slang dates so quickly. If I use what's fashionable now, the book will sound ridiculous in five years. So I tend to invent expressions that feel young without belonging to any particular year.",
        },
        { speaker: "host", text: "Is translation a lonely job?" },
        {
          speaker: "tomas",
          text: "Less than you'd think. I'm part of a group of translators who meet online every fortnight. We each bring a paragraph we're stuck on, and everyone tears it apart. It can be bruising, but I've never left without a better version.",
        },
        { speaker: "host", text: "Do you write fiction yourself?" },
        {
          speaker: "tomas",
          text: "I've tried, and I've stopped. Every time I sat down to write, I kept hearing other people's voices instead of my own. I think translation has trained me to be a very good listener and a rather poor inventor. And I've made my peace with that.",
        },
        {
          speaker: "host",
          text: "What would you say to someone starting out?",
        },
        {
          speaker: "tomas",
          text: "Read in your own language as much as in the foreign one. Beginners worry about their second language, but where translations usually fail is in the English. You need a huge range of styles to draw on.",
        },
      ],
    },
    questions: [
      {
        stem: "What does Tomás try to be faithful to?",
        options: [
          "Every word of the original.",
          "What the author asks for.",
          "The way the text makes readers feel.",
          "The length of the original sentences.",
        ],
        answer: 2,
        why: '"What I try to be faithful to is the effect, how a sentence makes a reader feel."',
      },
      {
        stem: "Why did one writer stop checking his translations?",
        options: [
          "She trusted that they shared the same aims.",
          "She no longer had the time.",
          "Her publisher asked her to stop.",
          "She found it too difficult.",
        ],
        answer: 0,
        why: '"She\'d started to trust that we wanted the same thing." Not "because she\'d given up".',
      },
      {
        stem: "What does he find hardest to translate?",
        options: [
          "Jokes.",
          "Poetry.",
          "Conversations between young people.",
          "Technical vocabulary.",
        ],
        answer: 2,
        why: '"People expect me to say jokes, or poetry... But for me it\'s dialogue between teenagers."',
      },
      {
        stem: "How does he describe his online group?",
        options: [
          "It is mainly a social occasion.",
          "Its criticism is harsh but always useful.",
          "It meets less often than he would like.",
          "Its members rarely agree.",
        ],
        answer: 1,
        why: '"It can be bruising, but I\'ve never left without a better version."',
      },
      {
        stem: "Why has he stopped writing fiction?",
        options: [
          "He has too much translation work.",
          "He could not find a voice of his own.",
          "Publishers rejected his novels.",
          "Translation pays better.",
        ],
        answer: 1,
        why: '"I kept hearing other people\'s voices instead of my own."',
      },
      {
        stem: "What advice does he give to beginners?",
        options: [
          "Spend time living abroad.",
          "Read widely in their own language.",
          "Specialise in one kind of book.",
          "Join a professional association.",
        ],
        answer: 1,
        why: '"Read in your own language as much as in the foreign one... where translations usually fail is in the English."',
      },
    ],
  },
];
