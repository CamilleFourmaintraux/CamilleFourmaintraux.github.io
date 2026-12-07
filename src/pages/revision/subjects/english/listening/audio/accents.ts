/**
 * Accents of the listening exercises. Each one has two Azure neural voices
 * and the locale used to pick a voice of the browser when the backend
 * cannot answer. Labels are in the locale files: english.accents.<id>.
 */
export type AccentId =
  | "gb"
  | "us"
  | "au"
  | "ie"
  | "ca"
  | "nz"
  | "za"
  | "in"
  | "sg"
  | "ke"
  | "ng";

export type Accent = {
  id: AccentId;
  locale: string;
  voices: { female: string; male: string };
  /** Main accents of the exam; the others are extras. */
  main: boolean;
};

export type Gender = keyof Accent["voices"];

export const ACCENTS: Accent[] = [
  {
    id: "gb",
    locale: "en-GB",
    voices: { female: "en-GB-SoniaNeural", male: "en-GB-RyanNeural" },
    main: true,
  },
  {
    id: "us",
    locale: "en-US",
    voices: { female: "en-US-JennyNeural", male: "en-US-GuyNeural" },
    main: true,
  },
  {
    id: "au",
    locale: "en-AU",
    voices: { female: "en-AU-NatashaNeural", male: "en-AU-WilliamNeural" },
    main: true,
  },
  {
    id: "ie",
    locale: "en-IE",
    voices: { female: "en-IE-EmilyNeural", male: "en-IE-ConnorNeural" },
    main: true,
  },
  {
    id: "ca",
    locale: "en-CA",
    voices: { female: "en-CA-ClaraNeural", male: "en-CA-LiamNeural" },
    main: true,
  },
  {
    id: "nz",
    locale: "en-NZ",
    voices: { female: "en-NZ-MollyNeural", male: "en-NZ-MitchellNeural" },
    main: true,
  },
  {
    id: "za",
    locale: "en-ZA",
    voices: { female: "en-ZA-LeahNeural", male: "en-ZA-LukeNeural" },
    main: true,
  },
  {
    id: "in",
    locale: "en-IN",
    voices: { female: "en-IN-NeerjaNeural", male: "en-IN-PrabhatNeural" },
    main: true,
  },
  {
    id: "sg",
    locale: "en-SG",
    voices: { female: "en-SG-LunaNeural", male: "en-SG-WayneNeural" },
    main: false,
  },
  {
    id: "ke",
    locale: "en-KE",
    voices: { female: "en-KE-AsiliaNeural", male: "en-KE-ChilembaNeural" },
    main: false,
  },
  {
    id: "ng",
    locale: "en-NG",
    voices: { female: "en-NG-EzinneNeural", male: "en-NG-AbeoNeural" },
    main: false,
  },
];

export const MAIN_ACCENTS = ACCENTS.filter((accent) => accent.main);

export const findAccent = (id: string) =>
  ACCENTS.find((accent) => accent.id === id);

/** The accent of an Azure voice name: "en-IE-ConnorNeural" -> ie. */
export const accentOfVoice = (voice: string) =>
  ACCENTS.find((accent) => voice.startsWith(`${accent.locale}-`));

/** "en-IE-ConnorNeural" -> "Connor". */
export const voiceName = (voice: string) =>
  voice.replace(/^en-[A-Z]{2}-/, "").replace(/Neural$/, "");
