import type { ListeningPart1, Speaker } from "../engine/types";

/**
 * Listening Part 1: three short extracts, two questions each. Scripts and
 * questions are original, written for the app.
 */
const pair = (
  a: [string, Speaker["gender"], string],
  b: [string, Speaker["gender"], string],
): Speaker[] => [
  { id: a[0], gender: a[1], name: a[2] },
  { id: b[0], gender: b[1], name: b[2] },
];

export const part1: ListeningPart1[] = [
  {
    id: "l1-ex01",
    part: 1,
    level: "C1",
    title: "Courses, bikes and open-plan offices",
    kind: "lExtracts",
    extracts: [
      {
        track: {
          intro: "You hear two friends talking about a cookery course.",
          speakers: pair(["h", "female", "Hannah"], ["t", "male", "Tom"]),
          bonus: "t",
          script: [
            {
              speaker: "h",
              text: "So, how's the cookery course going? You were so keen when you signed up.",
            },
            {
              speaker: "t",
              text: "Well, the teaching's excellent, I can't fault that. It's more that I'd imagined we'd be cooking every week, and in fact half the sessions are spent on theory, food safety and so on. I suppose it's useful, but it's not what I paid for.",
            },
            {
              speaker: "h",
              text: "Have you said anything to the organisers?",
            },
            {
              speaker: "t",
              text: "Not yet. I'd rather finish the term first. If I complain now, I'll just come across as the awkward one in the group. Once it's over, I'll write to them properly.",
            },
          ],
        },
        questions: [
          {
            stem: "How does the man feel about the course?",
            options: [
              "The teacher is not skilled enough.",
              "The content is not what he expected.",
              "The sessions are too short.",
            ],
            answer: 1,
            why: "\"I'd imagined we'd be cooking every week... it's not what I paid for.\" He praises the teaching, which rules out A.",
          },
          {
            stem: "Why hasn't he complained yet?",
            options: [
              "He does not want to seem difficult.",
              "He thinks the organisers will ignore him.",
              "He has not decided whether to continue.",
            ],
            answer: 0,
            why: '"I\'ll just come across as the awkward one in the group."',
          },
        ],
      },
      {
        track: {
          intro:
            "You hear part of an interview with a woman who restores old bicycles.",
          speakers: pair(["i", "male", "Interviewer"], ["r", "female", "Rosa"]),
          bonus: "r",
          script: [
            {
              speaker: "i",
              text: "Rosa, what got you into restoring old bikes?",
            },
            {
              speaker: "r",
              text: "Honestly, it was an accident. My neighbour was throwing out a rusty racing bike from the seventies, and I couldn't bear to see it go to the tip. I had no idea what I was doing, but I took it apart, bit by bit, and watched far too many online videos.",
            },
            { speaker: "i", text: "And now it's a business." },
            {
              speaker: "r",
              text: "Of sorts. People assume the money's in selling the finished bikes, but really it's in the spare parts. A single original gear lever can fetch more than a whole bike in poor condition. The tricky bit is resisting the temptation to keep everything for myself.",
            },
          ],
        },
        questions: [
          {
            stem: "How did Rosa start restoring bikes?",
            options: [
              "She took a course in bicycle repair.",
              "She saved a bike that was about to be thrown away.",
              "She was given a collection by her neighbour.",
            ],
            answer: 1,
            why: '"My neighbour was throwing out a rusty racing bike... I couldn\'t bear to see it go to the tip." She learnt from videos, not a course.',
          },
          {
            stem: "What does she say about her business?",
            options: [
              "Original parts earn more than complete bikes.",
              "Restored bikes are getting harder to sell.",
              "She keeps the rarest bikes for herself.",
            ],
            answer: 0,
            why: '"Really it\'s in the spare parts." She says she resists keeping things, so C is a trap.',
          },
        ],
      },
      {
        track: {
          intro:
            "You hear two colleagues talking about a change to their office.",
          speakers: pair(["p", "female", "Priya"], ["d", "male", "Daniel"]),
          bonus: "d",
          script: [
            {
              speaker: "p",
              text: "Have you heard? They're finally going ahead with the open-plan office.",
            },
            {
              speaker: "d",
              text: "I have. And I know everyone's up in arms about the noise, but I'm not convinced it'll be as bad as they say. What bothers me is that nobody asked us. It was all decided at board level.",
            },
            {
              speaker: "p",
              text: "That's true. Though to be fair, they did run that survey last spring.",
            },
            {
              speaker: "d",
              text: "Which asked whether we wanted new chairs! Hardly the same thing.",
            },
            {
              speaker: "p",
              text: "Fair point. Still, I'd rather wait and see before getting worked up about it.",
            },
          ],
        },
        questions: [
          {
            stem: "What annoys the man most about the change?",
            options: [
              "The noise it will cause.",
              "Staff were not consulted.",
              "The board has spent too much on it.",
            ],
            answer: 1,
            why: '"What bothers me is that nobody asked us." He doubts the noise will be a problem.',
          },
          {
            stem: "What is the woman's attitude?",
            options: [
              "She is as angry as the man.",
              "She thinks the survey was enough.",
              "She prefers not to judge yet.",
            ],
            answer: 2,
            why: '"I\'d rather wait and see." She mentions the survey but accepts his point ("Fair point").',
          },
        ],
      },
    ],
  },
  {
    id: "l1-ex02",
    part: 1,
    level: "C1",
    title: "Documentaries, cellos and bike sharing",
    kind: "lExtracts",
    extracts: [
      {
        track: {
          intro:
            "You hear two students talking about a documentary they watched.",
          speakers: pair(["s", "male", "Sam"], ["l", "female", "Leah"]),
          bonus: "l",
          script: [
            {
              speaker: "s",
              text: "Did you watch that documentary on deep-sea mining last night?",
            },
            {
              speaker: "l",
              text: "I did. The footage was stunning, those creatures at the bottom of the ocean. But I came away feeling it had dodged the hard questions. It showed the damage, sure, but it never really asked who would profit.",
            },
            {
              speaker: "s",
              text: "I thought the presenter was quite even-handed, actually. She gave the companies a chance to explain themselves.",
            },
            {
              speaker: "l",
              text: "A chance to read out their press releases, more like.",
            },
          ],
        },
        questions: [
          {
            stem: "What criticism does the woman make of the documentary?",
            options: [
              "The filming was of poor quality.",
              "It avoided asking who would benefit.",
              "It exaggerated the damage to the environment.",
            ],
            answer: 1,
            why: '"It never really asked who would profit." She calls the footage stunning.',
          },
          {
            stem: "The two students disagree about whether the presenter",
            options: [
              "was fair to the mining companies.",
              "understood the science.",
              "chose interesting locations.",
            ],
            answer: 0,
            why: 'He finds her "even-handed"; she says the companies only read out "press releases".',
          },
        ],
      },
      {
        track: {
          intro:
            "You hear a man talking about learning a musical instrument as an adult.",
          speakers: [{ id: "m", gender: "male", name: "Marcus" }],
          bonus: "m",
          script: [
            {
              speaker: "m",
              text: "I took up the cello at forty-two, which my friends found hilarious. The first six months were humbling, to put it mildly. I'd practise for an hour and sound worse than when I started.",
            },
            {
              speaker: "m",
              text: "What kept me going wasn't any great talent, it was the routine itself. Twenty minutes every morning before work, no exceptions. These days I play in a community orchestra, and the thing that surprises me most is how sociable it is. I'd pictured something rather solitary.",
            },
          ],
        },
        questions: [
          {
            stem: "What helped the man keep going?",
            options: [
              "A natural ability for music.",
              "A regular daily habit.",
              "Encouragement from his friends.",
            ],
            answer: 1,
            why: '"It was the routine itself. Twenty minutes every morning." His friends laughed at him.',
          },
          {
            stem: "What has surprised him?",
            options: [
              "How quickly he improved.",
              "The social side of playing.",
              "How expensive the hobby is.",
            ],
            answer: 1,
            why: '"The thing that surprises me most is how sociable it is."',
          },
        ],
      },
      {
        track: {
          intro: "You hear two neighbours talking about a bike-sharing scheme.",
          speakers: pair(["o", "male", "Owen"], ["g", "female", "Grace"]),
          bonus: "o",
          script: [
            {
              speaker: "o",
              text: "I tried the new bike-sharing scheme this morning.",
            },
            {
              speaker: "g",
              text: "And? I've heard the bikes are always broken.",
            },
            {
              speaker: "o",
              text: "Mine was fine, actually. The real problem is the docking stations. There are loads in the centre, but out where we live there's only one, and it was full, so I had to cycle halfway back to find a space.",
            },
            { speaker: "g", text: "So you'd give up on it?" },
            {
              speaker: "o",
              text: "Not at all. It's early days. If they sort out the stations in the suburbs, I'll use it every day. It beats sitting in traffic.",
            },
          ],
        },
        questions: [
          {
            stem: "What problem did the man have?",
            options: [
              "His bike was damaged.",
              "There were too few places to leave bikes near his home.",
              "The scheme cost more than he expected.",
            ],
            answer: 1,
            why: '"Out where we live there\'s only one, and it was full." His bike was fine.',
          },
          {
            stem: "How does he feel about the scheme?",
            options: [
              "He will stop using it.",
              "He is hopeful about it.",
              "He would rather drive.",
            ],
            answer: 1,
            why: '"It\'s early days... I\'ll use it every day." It "beats sitting in traffic", so not C.',
          },
        ],
      },
    ],
  },
];
