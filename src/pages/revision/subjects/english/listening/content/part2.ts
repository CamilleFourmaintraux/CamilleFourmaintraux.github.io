import type { ListeningPart2 } from "../engine/types";

/**
 * Listening Part 2: a talk, eight sentences to complete with words heard.
 * Original scripts. Answers are the exact words of the script.
 */
export const part2: ListeningPart2[] = [
  {
    id: "l2-ex01",
    part: 2,
    level: "C1",
    title: "The hidden meadows of the sea",
    kind: "lSentences",
    track: {
      intro:
        "You will hear a marine biologist called Ines Carvalho giving a talk about seagrass.",
      speakers: [{ id: "ines", gender: "female", name: "Ines Carvalho" }],
      bonus: "ines",
      script: [
        {
          speaker: "ines",
          text: "Good evening, everyone. I'm going to talk about a plant most people walk past without a second glance: seagrass. It grows in shallow coastal waters, and despite the name, it isn't a seaweed at all. It's a flowering plant, more closely related to lilies than to algae.",
        },
        {
          speaker: "ines",
          text: "Why should we care? Well, for one thing, seagrass meadows are extraordinary at storing carbon. Hectare for hectare, they can lock away carbon up to thirty-five times faster than tropical rainforests. Most of that carbon isn't in the leaves, by the way, but buried in the sediment beneath them, where it can stay for thousands of years.",
        },
        {
          speaker: "ines",
          text: "They're also nurseries. Young fish shelter among the blades, and many of the world's largest fisheries depend on seagrass at some stage. When I first started diving, though, I was struck less by the fish than by the seahorses, which cling to the leaves with their tails.",
        },
        {
          speaker: "ines",
          text: "Sadly, we've lost roughly a third of the world's seagrass since the late nineteenth century. Pollution is part of the story, but the main culprit in many bays is something far more ordinary: boat anchors, and the chains of moorings, which scrape the seabed bare in a circle around each boat.",
        },
        {
          speaker: "ines",
          text: "So what can be done? In my own project, we collect seeds by hand in early summer, store them over the winter in tanks, and then plant them out in hessian bags, a natural material that rots away once the roots are established. We've replanted about four hectares so far, which sounds modest, and it is, but the survival rate has been far better than we'd hoped.",
        },
        {
          speaker: "ines",
          text: "If you'd like to get involved, we run volunteer days every month, and you don't need to be able to dive. Most of the seed collecting is done by wading at low tide.",
        },
      ],
    },
    sentences: [
      {
        before:
          "Seagrass is not a seaweed but a flowering plant, more closely related to",
        after: "than to algae.",
        answers: ["lilies", "lily"],
        why: '"More closely related to lilies than to algae."',
      },
      {
        before: "Seagrass can store carbon up to",
        after: "times faster than tropical rainforests.",
        answers: ["35", "thirty-five", "thirty five"],
        why: '"Up to thirty-five times faster than tropical rainforests."',
      },
      {
        before: "Most of the carbon is kept in the",
        after: "under the plants.",
        answers: ["sediment"],
        why: '"Not in the leaves... but buried in the sediment beneath them."',
      },
      {
        before: "When she started diving, Ines was most impressed by the",
        after: ".",
        answers: ["seahorses", "seahorse", "sea horses"],
        why: '"I was struck less by the fish than by the seahorses." Fish is the trap.',
      },
      {
        before: "In many bays, seagrass is mainly destroyed by boat",
        after: "and mooring chains.",
        answers: ["anchors", "anchor"],
        why: '"The main culprit... boat anchors." Pollution is only "part of the story".',
      },
      {
        before: "Seeds are kept in",
        after: "over the winter.",
        answers: ["tanks", "tank"],
        why: '"Store them over the winter in tanks."',
      },
      {
        before: "Seeds are planted in bags made of",
        after: ", which rots away later.",
        answers: ["hessian"],
        why: '"Hessian bags, a natural material that rots away."',
      },
      {
        before: "Volunteers mostly collect seeds by",
        after: "at low tide.",
        answers: ["wading"],
        why: '"Most of the seed collecting is done by wading at low tide." No diving needed.',
      },
    ],
  },
  {
    id: "l2-ex02",
    part: 2,
    level: "C1",
    title: "The sound of footsteps",
    kind: "lSentences",
    track: {
      intro:
        "You will hear a man called Callum talking about his work as a foley artist, creating sounds for films.",
      speakers: [{ id: "callum", gender: "male", name: "Callum" }],
      bonus: "callum",
      script: [
        {
          speaker: "callum",
          text: "Hi, I'm Callum, and for the last twelve years I've worked as a foley artist. If you've never heard the term, it's named after Jack Foley, who started recreating everyday sounds for films back in the nineteen-twenties. Basically, we perform the small sounds you hear in a film, footsteps, rustling clothes, a cup being put down, in time with the picture.",
        },
        {
          speaker: "callum",
          text: "People assume it's all done with computers now. There are huge sound libraries, it's true, but a library footstep never quite matches the actor's weight or mood. So we still do most of it by hand, in a studio we call the stage.",
        },
        {
          speaker: "callum",
          text: "The stage has different floor surfaces built into it, which we call pits. There's gravel, sand, wooden boards, even a shallow pool of water. And I own, I'm slightly embarrassed to say, around two hundred pairs of shoes.",
        },
        {
          speaker: "callum",
          text: "Some of the tricks are surprisingly low-tech. For a punch, the classic choice is a raw chicken, though I tend to use a cabbage. It's less messy. Fire is easier than you'd think: you just flap a pair of leather gloves close to the microphone. And for snow, we squeeze a bag of cornflour, which gives you that lovely crunch.",
        },
        {
          speaker: "callum",
          text: "The hardest sound to get right, oddly enough, isn't anything dramatic. It's a kiss. Do it badly and the whole audience cringes.",
        },
        {
          speaker: "callum",
          text: "As for getting into the job, there's no single route. I trained as a drummer, and that's actually quite common among foley artists, because the whole job is about timing.",
        },
      ],
    },
    sentences: [
      {
        before: "Jack Foley began recreating sounds for films in the",
        after: ".",
        answers: [
          "1920s",
          "1920's",
          "nineteen-twenties",
          "nineteen twenties",
          "twenties",
        ],
        why: '"Back in the nineteen-twenties."',
      },
      {
        before: "Footsteps from a library rarely match an actor's weight or",
        after: ".",
        answers: ["mood"],
        why: '"Never quite matches the actor\'s weight or mood."',
      },
      {
        before: "Foley artists call their studio the",
        after: ".",
        answers: ["stage"],
        why: '"In a studio we call the stage."',
      },
      {
        before: "The different floor surfaces in the studio are called",
        after: ".",
        answers: ["pits"],
        why: '"Different floor surfaces... which we call pits."',
      },
      {
        before: "Callum owns about",
        after: "pairs of shoes.",
        answers: ["200", "two hundred"],
        why: '"Around two hundred pairs of shoes."',
      },
      {
        before: "To make the sound of a punch, Callum prefers to use a",
        after: ".",
        answers: ["cabbage"],
        why: '"The classic choice is a raw chicken, though I tend to use a cabbage." The chicken is the trap.',
      },
      {
        before: "The sound of snow is made by squeezing a bag of",
        after: ".",
        answers: ["cornflour", "corn flour"],
        why: '"For snow, we squeeze a bag of cornflour."',
      },
      {
        before: "Like many foley artists, Callum first trained as a",
        after: ".",
        answers: ["drummer"],
        why: '"I trained as a drummer, and that\'s actually quite common."',
      },
    ],
  },
];
