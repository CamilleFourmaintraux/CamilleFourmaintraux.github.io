import type { ListeningPart4, Speaker, Track } from "../engine/types";

/**
 * Listening Part 4: five speakers on one theme, two matching tasks of eight
 * options. Original scripts; each speaker has a trap among the options.
 */
const speaker = (
  n: number,
  gender: Speaker["gender"],
  text: string,
): Track => ({
  intro: `Speaker ${n}`,
  speakers: [{ id: `s${n}`, gender, name: `Speaker ${n}` }],
  bonus: `s${n}`,
  script: [{ speaker: `s${n}`, text }],
});

export const part4: ListeningPart4[] = [
  {
    id: "l4-ex01",
    part: 4,
    level: "C1",
    title: "A change of career",
    kind: "lMatching",
    intro:
      "You will hear five short extracts in which people talk about changing careers.",
    tracks: [
      speaker(
        1,
        "female",
        "I'd spent eleven years in accountancy, and I was good at it, which made leaving harder. What tipped me over was a health scare. Nothing dramatic in the end, but lying in a hospital bed gives you time to think, and I realised I'd been postponing everything I enjoyed. Now I make furniture. The craft itself came quite naturally. What I still struggle with is pricing my work. I always undercharge, which is ironic for an ex-accountant.",
      ),
      speaker(
        2,
        "male",
        "Teaching wore me out, but that's not why I left. My school was merging with another one and my department was being cut, so I took the redundancy money and retrained in software. The coding I could learn from books. The part nobody warned me about was working alone at a screen all day. After years of noisy classrooms, the silence was unbearable at first.",
      ),
      speaker(
        3,
        "female",
        "I'd always baked for friends, and they kept telling me I should sell my bread. I laughed it off for years. Then one of them, quite cheekily, entered my sourdough in a regional competition without telling me, and it won. That was the push I needed. Running a bakery, though, means getting up at four, and that's what nearly finished me. My body still hasn't forgiven me.",
      ),
      speaker(
        4,
        "male",
        "My father was a nurse, and I swore I'd never follow him. I went into banking for the salary, frankly. It was watching the care he got in his final months that changed my mind. The nurses were remarkable. Retraining at thirty-eight was tough, and I expected the physical side to be hard. What I didn't expect was how difficult it is to leave the job behind at the end of a shift.",
      ),
      speaker(
        5,
        "female",
        "Newspapers were shrinking, and I could see where it was heading, so I jumped before I was pushed. I'd always loved history, so guiding tourists seemed natural. Learning the facts was easy enough. Performing them is another matter. I'm quite shy, and standing in front of thirty strangers every morning still makes my hands shake.",
      ),
    ],
    tasks: [
      {
        prompt: "Task 1. Why did each speaker change career?",
        options: [
          "A health problem made them rethink their life.",
          "Their job was going to disappear.",
          "Friends kept urging them to do it.",
          "They wanted to earn more money.",
          "They were inspired by people they saw at work.",
          "They wanted to travel more.",
          "They foresaw the decline of their industry.",
          "An unexpected success gave them confidence.",
        ],
        answers: [0, 1, 7, 4, 6],
        why: [
          '"What tipped me over was a health scare."',
          '"My department was being cut, so I took the redundancy money." Being tired was "not why I left".',
          'Her sourdough "won" a competition: "That was the push I needed." Her friends\' advice alone did not convince her.',
          '"It was watching the care he got... The nurses were remarkable." Money was why he chose banking.',
          '"I could see where it was heading, so I jumped before I was pushed."',
        ],
      },
      {
        prompt: "Task 2. What does each speaker find hardest in the new job?",
        options: [
          "Speaking in front of groups.",
          "Learning the technical skills.",
          "Deciding how much to charge.",
          "Earning less money.",
          "Not thinking about work at home.",
          "Working without other people around.",
          "The physical effort involved.",
          "Starting work very early.",
        ],
        answers: [2, 5, 7, 4, 0],
        why: [
          '"What I still struggle with is pricing my work." The craft "came quite naturally".',
          '"Working alone at a screen all day... the silence was unbearable." Coding he "could learn from books".',
          '"Getting up at four... that\'s what nearly finished me."',
          '"How difficult it is to leave the job behind at the end of a shift." He expected the physical side.',
          '"Standing in front of thirty strangers... makes my hands shake." The facts were easy.',
        ],
      },
    ],
  },
  {
    id: "l4-ex02",
    part: 4,
    level: "C1",
    title: "Giving time",
    kind: "lMatching",
    intro:
      "You will hear five short extracts in which people talk about volunteering.",
    tracks: [
      speaker(
        1,
        "male",
        "I volunteered at a wildlife sanctuary mainly because my university course required work experience, and it looked better than a summer in an office. I assumed I'd be cuddling baby animals. In fact I mostly cleaned enclosures. But I came out of it with real confidence in handling emergencies, because when an injured fox arrived late one evening, there was nobody else around.",
      ),
      speaker(
        2,
        "female",
        "After my divorce I barely knew anyone in town, so I signed up to help at a community kitchen, honestly just to meet people. And I did. Two of my closest friends now are people I chopped onions with. What surprised me, though, was discovering I'm a decent organiser. Within six months I was running the whole rota.",
      ),
      speaker(
        3,
        "male",
        "I'd been a lifeguard as a teenager, and a charity got in touch asking if I'd train young swimmers. I felt I owed something back, really, because a volunteer taught me to swim when nobody in my family could. What I've gained is patience. Some children take months to put their face in the water, and you can't hurry that.",
      ),
      speaker(
        4,
        "female",
        "I was between jobs and didn't want a gap on my CV, so I volunteered at a museum, cataloguing old photographs. I expected it to be dull. It wasn't. And the unexpected bonus was that one of the curators recommended me for a paid post, which is how I got my current job.",
      ),
      speaker(
        5,
        "male",
        "My daughter volunteered at a food bank and kept nagging me to come along. I went once to keep her quiet. Now I go every week. I think what it's given me is perspective. I used to get worked up over trivial things at work, and seeing what some families go through has cured me of that.",
      ),
    ],
    tasks: [
      {
        prompt: "Task 1. Why did each speaker start volunteering?",
        options: [
          "To prepare for a change of career.",
          "To meet the demands of their studies.",
          "To avoid a gap in their work history.",
          "To make new social contacts.",
          "Because their employer asked them to.",
          "Because a relative persuaded them.",
          "To repay help they once received.",
          "To get fitter.",
        ],
        answers: [1, 3, 6, 2, 5],
        why: [
          '"My university course required work experience."',
          '"I barely knew anyone in town... just to meet people."',
          '"I felt I owed something back... a volunteer taught me to swim." The charity\'s call was not the reason.',
          '"I didn\'t want a gap on my CV."',
          '"My daughter... kept nagging me to come along."',
        ],
      },
      {
        prompt: "Task 2. What has each speaker gained from volunteering?",
        options: [
          "A new qualification.",
          "The ability to stay calm in a crisis.",
          "A job offer.",
          "Better language skills.",
          "A talent for organising.",
          "A sense of what really matters.",
          "Better physical health.",
          "More patience.",
        ],
        answers: [1, 4, 7, 2, 5],
        why: [
          '"Real confidence in handling emergencies."',
          '"Discovering I\'m a decent organiser... running the whole rota." Friends were what she came for.',
          '"What I\'ve gained is patience."',
          '"One of the curators recommended me for a paid post."',
          '"What it\'s given me is perspective... trivial things."',
        ],
      },
    ],
  },
];
