import {
  faBiohazard,
  faFish,
  faBrain,
  faCube,
  faNetworkWired,
  faScroll,
  faTableTennisPaddleBall,
} from "@fortawesome/free-solid-svg-icons";
import { Tags } from "@/lib/tags";
import type { Block, Bullet, Project } from "./types";

const ROOT = "portfolio.passion.projects";

const section = (
  base: string,
  title: string,
  text: string,
  image?: [src: string, alt: string],
): Block => ({
  kind: "section",
  title: `${base}.${title}`,
  text: `${base}.${text}`,
  image: image && { src: `passions/${image[0]}`, alt: `${base}.${image[1]}` },
});

const skills = (base: string, names: string[]): Block => ({
  kind: "list",
  title: `${base}.skills_title`,
  bullets: names.map((name): Bullet => `${base}.skills_list.${name}`),
});

/** A project still going on has no end date (null). */
function project(
  id: string,
  start: [number, number, number],
  end: [number, number, number] | null,
  tags: Project["tags"],
  blocks: (base: string) => Block[],
  icon?: Project["icon"],
): Project {
  const base = `${ROOT}.${id}`;
  return {
    id,
    title: `${base}.title`,
    start: new Date(...start),
    end: end ? new Date(...end) : undefined,
    tags,
    icon,
    blocks: blocks(base),
  };
}

/** Sections without a picture: each title key with its text key. */
const sections = (base: string, names: string[]): Block[] =>
  names.map((name) => section(base, `${name}_title`, `${name}_text`));

// Months start at 0, as in the Date constructor.
const projects: Project[] = [
  project(
    "revisionhub",
    [2026, 11, 5],
    null,
    [Tags.WEB, Tags.REACT, Tags.JSTS],
    (b) => [
      ...sections(b, ["idea", "english", "streaks", "save"]),
      { kind: "link", href: "/revisions", label: `${b}.play_link` },
      skills(b, ["engine", "save", "game", "a11y"]),
    ],
    faBrain,
  ),
  project(
    "nuitdelinfo",
    [2026, 11, 3],
    [2026, 11, 4],
    [Tags.VIDEOGAME, Tags.WEB, Tags.JSTS, Tags.PLATFORMER, Tags.TWODIMENSIONAL],
    (b) => [
      ...sections(b, ["event", "theme", "project", "pingu", "portfolio"]),
      { kind: "link", href: "/pingu-quest", label: `${b}.play_link` },
      skills(b, ["physics", "dom", "performance", "a11y", "teamwork"]),
    ],
    faFish,
  ),
  project(
    "textadventure",
    [2026, 10, 25],
    null,
    [Tags.VIDEOGAME, Tags.WEB, Tags.JSTS, Tags.RPG],
    (b) => [
      ...sections(b, ["idea", "parser", "world", "scale"]),
      { kind: "link", href: "/aventure-textuelle", label: `${b}.play_link` },
      skills(b, ["parser", "simulation", "performance", "a11y", "i18n"]),
    ],
    faScroll,
  ),
  project(
    "onlinepong",
    [2026, 10, 24],
    [2026, 10, 24],
    [
      Tags.VIDEOGAME,
      Tags.WEB,
      Tags.JSTS,
      Tags.MULTIPLAYER,
      Tags.ARCADE,
      Tags.TWODIMENSIONAL,
    ],
    (b) => [
      ...sections(b, ["modes", "online"]),
      { kind: "link", href: "/pong", label: `${b}.play_link` },
      skills(b, ["canvas", "websocket", "ai", "a11y"]),
    ],
    faTableTennisPaddleBall,
  ),
  project(
    "zomboidmodding",
    [2026, 7, 21],
    null,
    [Tags.VIDEOGAME, Tags.MODDING, Tags.LUA],
    (b) => [
      ...sections(b, ["intro"]),
      {
        kind: "list",
        title: `${b}.mods_title`,
        bullets: ["curtains", "teeth", "craft", "silent"].map(
          (mod): Bullet => [`${b}.mods.${mod}.name`, `${b}.mods.${mod}.text`],
        ),
      },
      {
        kind: "link",
        href: "/steam",
        prefix: `${b}.steam_prefix`,
        label: `${b}.steam_link`,
      },
      skills(b, ["lua", "workshop", "compat"]),
    ],
    faBiohazard,
  ),
  project(
    "minecraftmodding",
    [2026, 5, 21],
    null,
    [Tags.VIDEOGAME, Tags.MODDING, Tags.JAVA],
    (b) => [
      ...sections(b, ["datapacks", "mod"]),
      {
        kind: "list",
        title: `${b}.packs_title`,
        bullets: ["ruins", "sniffer", "stones", "meat"].map(
          (pack): Bullet => [
            `${b}.packs.${pack}.name`,
            `${b}.packs.${pack}.text`,
          ],
        ),
      },
      skills(b, ["datapacks", "loot", "fabric"]),
    ],
    faCube,
  ),
  project(
    "online2dengine",
    [2026, 5, 21],
    null,
    [
      Tags.VIDEOGAME,
      Tags.WEB,
      Tags.JSTS,
      Tags.MULTIPLAYER,
      Tags.BACKEND,
      Tags.TWODIMENSIONAL,
    ],
    (b) => [
      ...sections(b, ["idea", "netcode", "games"]),
      skills(b, ["netcode", "architecture", "socketio"]),
    ],
    faNetworkWired,
  ),
  project(
    "firstgamejam",
    [2024, 7, 26],
    [2024, 9, 11],
    [Tags.VIDEOGAME, Tags.WEB, Tags.TWODIMENSIONAL, Tags.SHOOTER],
    (b) => [
      section(b, "title1", "text1", ["firstgamejam.gif", "alt1"]),
      section(b, "title2", "text2", ["firstgamejamresult.png", "alt2"]),
      {
        kind: "link",
        href: "https://grotacam.itch.io/thelegendofknardwizight",
        label: `${b}.play_link`,
      },
      skills(b, ["godot", "physics", "sprites", "time"]),
    ],
  ),
  project(
    "matrices",
    [2026, 1, 26],
    [2026, 1, 28],
    [Tags.WEB, Tags.MATRIX],
    (b) => [
      { kind: "text", text: `${b}.text` },
      { kind: "link", href: "/matrix", label: `${b}.link` },
    ],
  ),
  project(
    "first3dplatformer",
    [2024, 7, 6],
    [2024, 7, 14],
    [Tags.VIDEOGAME, Tags.PLATFORMER, Tags.THREEDIMENSIONAL],
    (b) => [
      section(b, "learn_godot_title", "learn_godot_text", [
        "platformer.png",
        "img_alt",
      ]),
      section(b, "gameplay_elements_title", "gameplay_elements_text"),
      skills(b, ["godot", "physics", "game_design", "mesh_creation"]),
    ],
  ),
  project(
    "mazegenerator",
    [2023, 8, 24],
    [2023, 8, 28],
    [Tags.JAVA, Tags.TWODIMENSIONAL, Tags.MAZES],
    (b) => [
      section(b, "title1", "text1", ["laby.png", "alt1"]),
      section(b, "title2", "text2"),
      skills(b, ["algo", "javafx"]),
    ],
  ),
  project(
    "minigames",
    [2023, 8, 3],
    [2023, 11, 27],
    [Tags.VIDEOGAME, Tags.JAVA, Tags.TWODIMENSIONAL, Tags.ARCADE],
    (b) => [
      section(b, "title1", "text1", ["pong.png", "alt1"]),
      section(b, "title2", "text2", ["casseBrique.png", "alt2"]),
      skills(b, ["timer", "gameloop"]),
    ],
  ),
  project("miscellaneous", [2004, 0, 15], [2073, 3, 21], [], (b) => [
    { kind: "list", bullets: [`${b}.list`], plain: true },
    { kind: "text", text: `${b}.text` },
  ]),
];

export default projects;
