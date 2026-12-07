export type EraId =
  | "trilogy"
  | "kiss-land"
  | "bbtm"
  | "starboy"
  | "mdm"
  | "after-hours"
  | "dawn-fm"
  | "hurry-up-tomorrow";

export interface Track {
  id: string;
  number: number;
  title: string;
  duration: string;
  durationSeconds: number;
  featuredArtists?: string[];
  isSingle?: boolean;
  previewUrl?: string;
  appleMusicUrl?: string;
}

export interface AlbumEra {
  id: string;
  eraId: EraId;
  eraLabel: string;
  title: string;
  releaseYear: string;
  releaseDate: string;
  label: string;
  catalogNo: string;
  coverImage: string | null;
  accentColor: string;
  accentGradient: string;
  sonicDirection: string;
  visualAesthetic: string;
  loreNotes: string;
  standoutSingles: string[];
  tracks: Track[];
}

export interface EraFilterOption {
  id: "all" | EraId;
  label: string;
  year?: string;
}

export const ERA_FILTERS: EraFilterOption[] = [
  { id: "all", label: "All Eras" },
  { id: "trilogy", label: "Trilogy (2011)" },
  { id: "kiss-land", label: "Kiss Land (2013)" },
  { id: "bbtm", label: "Beauty Behind the Madness (2015)" },
  { id: "starboy", label: "Starboy (2016)" },
  { id: "mdm", label: "My Dear Melancholy, (2018)" },
  { id: "after-hours", label: "After Hours (2020)" },
  { id: "dawn-fm", label: "Dawn FM (2022)" },
  { id: "hurry-up-tomorrow", label: "Hurry Up Tomorrow (2025)" },
];

export const DISCOGRAPHY_ERAS: AlbumEra[] = [
  {
    "id": "after-hours-2020",
    "eraId": "after-hours",
    "eraLabel": "Chapter VI · Nocturnal Noir",
    "title": "After Hours",
    "releaseYear": "2020",
    "releaseDate": "March 20, 2020",
    "label": "XO / Republic Records",
    "catalogNo": "XO-006",
    "coverImage": "/images/albums/after-hours.jpg",
    "accentColor": "#E11D48",
    "accentGradient": "radial-gradient(circle at 30% 25%, rgba(225, 29, 72, 0.34), rgba(10, 10, 14, 0.96) 72%)",
    "sonicDirection": "80s synth-wave urgency fused with cavernous trap percussion, analog modular arpeggios, and raw psychedelic R&B confessionals.",
    "visualAesthetic": "The blood-stained crimson blazer, black leather gloves, bandaged face, and rain-slicked Las Vegas neon midnight.",
    "loreNotes": "Recorded between New York and Los Angeles as a cinematic descent into heartbreak, excess, and self-reckoning. After Hours bridged underground Trilogy bleakness with stadium-scale new-wave pop.",
    "standoutSingles": [
      "Heartless",
      "Blinding Lights",
      "In Your Eyes",
      "Save Your Tears",
      "After Hours"
    ],
    "tracks": [
      {
        "id": "ah-1",
        "number": 1,
        "title": "Alone Again",
        "duration": "4:10",
        "durationSeconds": 250,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8e/79/7e/8e797e28-7625-fafe-46e3-4062d314e9a9/mzaf_18417046674295412325.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/alone-again/1499378108?i=1499378115&uo=4"
      },
      {
        "id": "ah-2",
        "number": 2,
        "title": "Too Late",
        "duration": "4:00",
        "durationSeconds": 240,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7f/13/d5/7f13d537-0f70-38b4-ed4e-1fe3e4ea0fb3/mzaf_16807614535063756118.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/too-late/1499378108?i=1499378125&uo=4"
      },
      {
        "id": "ah-3",
        "number": 3,
        "title": "Hardest To Love",
        "duration": "3:31",
        "durationSeconds": 211,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b6/2d/b4/b62db44d-5083-9a69-c368-082c9c0661a5/mzaf_14187630576857049010.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/hardest-to-love/1499378108?i=1499378134&uo=4"
      },
      {
        "id": "ah-4",
        "number": 4,
        "title": "Scared To Live",
        "duration": "3:11",
        "durationSeconds": 191,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b7/d3/c8/b7d3c863-1aea-7500-eff3-b02442ac9cfb/mzaf_7312285710708647985.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/scared-to-live/1499378108?i=1499378135&uo=4"
      },
      {
        "id": "ah-5",
        "number": 5,
        "title": "Snowchild",
        "duration": "4:07",
        "durationSeconds": 247,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/09/d3/cf/09d3cf14-ee50-5897-4cf2-37f3c636a7a7/mzaf_15491189254646483000.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/snowchild/1499378108?i=1499378588&uo=4"
      },
      {
        "id": "ah-6",
        "number": 6,
        "title": "Escape From LA",
        "duration": "5:56",
        "durationSeconds": 356,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4f/7d/36/4f7d366b-7f95-ebfd-738f-e7dddc5b1f14/mzaf_17278497472148154607.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/escape-from-la/1499378108?i=1499378596&uo=4"
      },
      {
        "id": "ah-7",
        "number": 7,
        "title": "Heartless",
        "duration": "3:18",
        "durationSeconds": 198,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/71/61/f8/7161f81f-f3b5-1a5a-1de3-186d7c84347b/mzaf_7357412783772919585.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/heartless/1499378108?i=1499378597&uo=4"
      },
      {
        "id": "ah-8",
        "number": 8,
        "title": "Faith",
        "duration": "4:43",
        "durationSeconds": 283,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/41/10/62/4110628d-1cda-e564-b754-a7e98611040c/mzaf_5171972495034988456.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/faith/1499378108?i=1499378601&uo=4"
      },
      {
        "id": "ah-9",
        "number": 9,
        "title": "Blinding Lights",
        "duration": "3:20",
        "durationSeconds": 200,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/19/d6/60/19d660ff-e3a9-8377-15a3-ce4b28e89cac/mzaf_18422426156481158187.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/blinding-lights/1499378108?i=1499378607&uo=4"
      },
      {
        "id": "ah-10",
        "number": 10,
        "title": "In Your Eyes",
        "duration": "3:58",
        "durationSeconds": 238,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/18/82/11/1882111a-79d3-5f79-593e-6511ad4788cd/mzaf_8486135305449676903.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/in-your-eyes/1499378108?i=1499378612&uo=4"
      },
      {
        "id": "ah-11",
        "number": 11,
        "title": "Save Your Tears",
        "duration": "3:36",
        "durationSeconds": 216,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/14/4c/93/144c934b-0cf0-6862-7209-a881b7224294/mzaf_11580342643921855366.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/save-your-tears/1499378108?i=1499378613&uo=4"
      },
      {
        "id": "ah-12",
        "number": 12,
        "title": "Repeat After Me (Interlude)",
        "duration": "3:16",
        "durationSeconds": 196,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6b/10/0f/6b100ffb-6e2e-aec5-0075-722cc2ddaba8/mzaf_8563637167555876932.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/repeat-after-me-interlude/1499378108?i=1499378614&uo=4"
      },
      {
        "id": "ah-13",
        "number": 13,
        "title": "After Hours",
        "duration": "6:01",
        "durationSeconds": 361,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/54/2b/61/542b6133-80f7-f30f-4dcf-059490db9d84/mzaf_1539067797902127760.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/after-hours/1499378108?i=1499378615&uo=4"
      },
      {
        "id": "ah-14",
        "number": 14,
        "title": "Until I Bleed Out",
        "duration": "3:10",
        "durationSeconds": 190,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c1/b1/89/c1b189bf-7ac2-296e-fd9b-5ec84fca24b5/mzaf_14168932187729410447.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/until-i-bleed-out/1499378108?i=1499378860&uo=4"
      }
    ]
  },
  {
    "id": "trilogy-2011",
    "eraId": "trilogy",
    "eraLabel": "Chapter I · The Mixtape Foundations",
    "title": "Trilogy",
    "releaseYear": "2011",
    "releaseDate": "March 21, 2011",
    "label": "XO / Republic Records",
    "catalogNo": "XO-001",
    "coverImage": "/images/albums/trilogy.jpg",
    "accentColor": "#D4D4D8",
    "accentGradient": "radial-gradient(circle at 30% 25%, rgba(212, 212, 216, 0.22), rgba(10, 10, 14, 0.98) 72%)",
    "sonicDirection": "Sparse, echo-drenched alternative R&B built on slowed-down post-punk samples, sub-bass swells, and haunted falsetto.",
    "visualAesthetic": "Stark silver-gelatin monochrome photography, floating loft balloons, grainy 35mm shadows, and anonymous mystique.",
    "loreNotes": "Uniting House of Balloons, Thursday, and Echoes of Silence, the 2011 mixtape triptych rewrote modern R&B from Toronto bedrooms and shadowy after-parties before Abel ever showed his face on stage.",
    "standoutSingles": [
      "Wicked Games",
      "House of Balloons / Glass Table Girls",
      "The Morning",
      "Twenty Eight"
    ],
    "tracks": [
      {
        "id": "tr-1",
        "number": 1,
        "title": "High For This",
        "duration": "4:09",
        "durationSeconds": 249,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d8/aa/e7/d8aae726-31d9-3274-1980-641be2548b70/mzaf_9886385114410573383.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/high-for-this/1714908584?i=1714908977&uo=4"
      },
      {
        "id": "tr-2",
        "number": 2,
        "title": "What You Need",
        "duration": "3:26",
        "durationSeconds": 206,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b7/f4/c0/b7f4c09c-d20c-d3a7-3a35-0acd3cc0ce1b/mzaf_1248819328861407392.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/what-you-need/1714908584?i=1714908981&uo=4"
      },
      {
        "id": "tr-3",
        "number": 3,
        "title": "House Of Balloons / Glass Table Girls",
        "duration": "6:47",
        "durationSeconds": 407,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/30/5f/3c/305f3c2b-2b93-01c7-ef7f-9a98d71dc1be/mzaf_2885209521831486811.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/house-of-balloons-glass-table-girls/1714908584?i=1714908982&uo=4"
      },
      {
        "id": "tr-4",
        "number": 4,
        "title": "The Morning",
        "duration": "5:14",
        "durationSeconds": 314,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ec/d7/ca/ecd7ca36-6dd5-ba71-ae33-903bc998aa31/mzaf_1934272869185846604.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/the-morning/1714908584?i=1714908985&uo=4"
      },
      {
        "id": "tr-5",
        "number": 5,
        "title": "Wicked Games",
        "duration": "5:25",
        "durationSeconds": 325,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f7/31/85/f7318523-d760-b7b4-a663-1c2c142b6335/mzaf_14329686155362176368.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/wicked-games/1714908584?i=1714908987&uo=4"
      },
      {
        "id": "tr-6",
        "number": 6,
        "title": "The Party & The After Party",
        "duration": "7:40",
        "durationSeconds": 460,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c0/44/e5/c044e594-c583-f665-a201-9711cd24103c/mzaf_14827885262400187953.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/the-party-the-after-party/1714908584?i=1714908989&uo=4"
      },
      {
        "id": "tr-7",
        "number": 7,
        "title": "Coming Down",
        "duration": "4:55",
        "durationSeconds": 295,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d3/19/4a/d3194ac4-730a-b12b-b04f-e95bab0416a4/mzaf_4133956479160019549.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/coming-down/1714908584?i=1714908991&uo=4"
      },
      {
        "id": "tr-8",
        "number": 8,
        "title": "Loft Music",
        "duration": "6:03",
        "durationSeconds": 363,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ba/b7/8a/bab78a00-1b57-2664-ce9f-9f675311aab8/mzaf_2230437296787718899.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/loft-music/1714908584?i=1714908993&uo=4"
      },
      {
        "id": "tr-9",
        "number": 9,
        "title": "The Knowing",
        "duration": "5:43",
        "durationSeconds": 343,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/14/4b/d8/144bd87a-126b-d595-da75-e9bf4869e2b5/mzaf_2056726508237426543.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/the-knowing/1714908584?i=1714908995&uo=4"
      },
      {
        "id": "tr-10",
        "number": 10,
        "title": "Twenty Eight",
        "duration": "4:18",
        "durationSeconds": 258,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/19/ba/15/19ba15cf-be66-c4a8-df24-5abc75f2947b/mzaf_12413418464834295260.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/twenty-eight/1714908584?i=1714908996&uo=4"
      },
      {
        "id": "tr-11",
        "number": 11,
        "title": "Lonely Star",
        "duration": "5:49",
        "durationSeconds": 349,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9b/03/6a/9b036a63-4d11-dca7-e6ca-55493ecd8cb5/mzaf_9160374147761248829.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/lonely-star/1714908584?i=1714908998&uo=4"
      },
      {
        "id": "tr-12",
        "number": 12,
        "title": "Life Of The Party",
        "duration": "4:56",
        "durationSeconds": 296,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/56/8d/39/568d3927-e10b-b616-366a-03c36aa0b42b/mzaf_108616514718202616.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/life-of-the-party/1714908584?i=1714909000&uo=4"
      },
      {
        "id": "tr-13",
        "number": 13,
        "title": "Thursday",
        "duration": "5:20",
        "durationSeconds": 320,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/56/71/c5/5671c513-6656-80c1-ce70-273a46324b7b/mzaf_4134154684420010349.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/thursday/1714908584?i=1714909005&uo=4"
      },
      {
        "id": "tr-14",
        "number": 14,
        "title": "The Zone (feat. Drake)",
        "duration": "6:58",
        "durationSeconds": 418,
        "featuredArtists": [
          "Drake"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e9/5e/4d/e95e4dc6-c498-96d1-0ab9-7377186c0832/mzaf_1284090323168326119.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/the-zone-feat-drake/1714908584?i=1714909006&uo=4"
      },
      {
        "id": "tr-15",
        "number": 15,
        "title": "The Birds Pt. 1",
        "duration": "3:35",
        "durationSeconds": 215,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8c/00/99/8c00991b-2300-5d4b-96c6-ac980f238e6b/mzaf_5009266854929192602.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/the-birds-pt-1/1714908584?i=1714909161&uo=4"
      },
      {
        "id": "tr-16",
        "number": 16,
        "title": "The Birds Pt. 2",
        "duration": "5:51",
        "durationSeconds": 351,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b1/4e/e3/b14ee362-5f9f-b995-4ce0-62aa3f2a87f8/mzaf_13342665697487569697.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/the-birds-pt-2/1714908584?i=1714909164&uo=4"
      },
      {
        "id": "tr-17",
        "number": 17,
        "title": "Gone",
        "duration": "8:06",
        "durationSeconds": 486,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/03/d5/0403d507-fd55-aa3e-53c6-114a9f329a9a/mzaf_15761202882488643808.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/gone/1714908584?i=1714909166&uo=4"
      },
      {
        "id": "tr-18",
        "number": 18,
        "title": "Rolling Stone",
        "duration": "3:51",
        "durationSeconds": 231,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e7/ef/65/e7ef65d4-b3f2-517d-7031-ccb6df334215/mzaf_12270941993264117080.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/rolling-stone/1714908584?i=1714909169&uo=4"
      },
      {
        "id": "tr-19",
        "number": 19,
        "title": "Heaven Or Las Vegas",
        "duration": "5:54",
        "durationSeconds": 354,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9b/68/04/9b680485-b30d-962c-b418-17bf456afc97/mzaf_11537660249330085370.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/heaven-or-las-vegas/1714908584?i=1714909173&uo=4"
      },
      {
        "id": "tr-20",
        "number": 20,
        "title": "Valerie",
        "duration": "4:47",
        "durationSeconds": 287,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7a/4e/ce/7a4ece58-888b-8cce-a85c-f8cc66ca5440/mzaf_8844285217701585228.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/valerie/1714908584?i=1714909174&uo=4"
      },
      {
        "id": "tr-21",
        "number": 21,
        "title": "D.D.",
        "duration": "4:34",
        "durationSeconds": 274,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f6/24/98/f6249870-2554-3387-71a6-119e6b217d5e/mzaf_5599670517372067603.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/d-d/1714908584?i=1714909176&uo=4"
      },
      {
        "id": "tr-22",
        "number": 22,
        "title": "Montreal",
        "duration": "4:11",
        "durationSeconds": 251,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2d/d5/e4/2dd5e4e2-d444-676b-8e02-0e29797d67d6/mzaf_1900297398858856055.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/montreal/1714908584?i=1714909177&uo=4"
      },
      {
        "id": "tr-23",
        "number": 23,
        "title": "Outside",
        "duration": "4:19",
        "durationSeconds": 259,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f8/af/bc/f8afbcda-110f-6c85-82f2-07a6653c061c/mzaf_17985697471366872121.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/outside/1714908584?i=1714909180&uo=4"
      },
      {
        "id": "tr-24",
        "number": 24,
        "title": "XO / The Host",
        "duration": "7:24",
        "durationSeconds": 444,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/08/94/f008948f-7e6b-4f6b-3173-ade9f7632230/mzaf_1103637850574014138.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/xo-the-host/1714908584?i=1714909182&uo=4"
      },
      {
        "id": "tr-25",
        "number": 25,
        "title": "Initiation",
        "duration": "4:21",
        "durationSeconds": 261,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1f/82/0b/1f820ba1-511e-e6ce-df07-fea233714dea/mzaf_8670114870573495590.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/initiation/1714908584?i=1714909399&uo=4"
      },
      {
        "id": "tr-26",
        "number": 26,
        "title": "Same Old Song (feat. Juicy J)",
        "duration": "5:12",
        "durationSeconds": 312,
        "featuredArtists": [
          "Juicy J"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1a/75/8b/1a758b1d-b30f-ac41-1dfa-6877b3fc7dff/mzaf_10592270182791400824.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/same-old-song-feat-juicy-j/1714908584?i=1714909416&uo=4"
      },
      {
        "id": "tr-27",
        "number": 27,
        "title": "The Fall",
        "duration": "5:45",
        "durationSeconds": 345,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8c/e4/9d/8ce49db0-92d5-46d0-bb83-ba428364a5a3/mzaf_9071964854610905887.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/the-fall/1714908584?i=1714909417&uo=4"
      },
      {
        "id": "tr-28",
        "number": 28,
        "title": "Next",
        "duration": "6:02",
        "durationSeconds": 362,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/77/e4/80/77e4805b-5ce1-6bb5-d6be-c17151daa998/mzaf_17423764171308797398.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/next/1714908584?i=1714909422&uo=4"
      },
      {
        "id": "tr-29",
        "number": 29,
        "title": "Echoes Of Silence",
        "duration": "4:00",
        "durationSeconds": 240,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/18/be/3b/18be3b2b-d4ed-00f2-eec5-5a8602693335/mzaf_3984688315216694535.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/echoes-of-silence/1714908584?i=1714909424&uo=4"
      },
      {
        "id": "tr-30",
        "number": 30,
        "title": "Till Dawn (Here Comes The Sun)",
        "duration": "5:20",
        "durationSeconds": 320,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6c/87/29/6c8729c3-fe0a-df1a-b49b-6e6edc4d08fb/mzaf_8191847357805465447.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/till-dawn-here-comes-the-sun/1714908584?i=1714909426&uo=4"
      }
    ]
  },
  {
    "id": "kiss-land-2013",
    "eraId": "kiss-land",
    "eraLabel": "Chapter II · Neon Dystopia",
    "title": "Kiss Land",
    "releaseYear": "2013",
    "releaseDate": "September 10, 2013",
    "label": "XO / Republic Records",
    "catalogNo": "XO-002",
    "coverImage": "/images/albums/kiss-land.jpg",
    "accentColor": "#10B981",
    "accentGradient": "radial-gradient(circle at 28% 22%, rgba(16, 185, 129, 0.28), rgba(9, 13, 12, 0.98) 72%)",
    "sonicDirection": "Cinematic John Carpenter-inspired synthesizers, sprawling seven-minute suites, eerie field recordings, and gothic orchestration.",
    "visualAesthetic": "Emerald neon kanji signage, Tokyo rainstorms, VHS surveillance grain, and nocturnal travelogue isolation.",
    "loreNotes": "Inspired by the disorientation of leaving Toronto for international arenas, Kiss Land transforms global touring into a claustrophobic cyber-noir horror film.",
    "standoutSingles": [
      "Kiss Land",
      "Belong to the World",
      "Live For",
      "Pretty"
    ],
    "tracks": [
      {
        "id": "kl-1",
        "number": 1,
        "title": "Professional",
        "duration": "6:09",
        "durationSeconds": 369,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2a/bc/3b/2abc3b4e-08e7-b724-ada3-8c07a42fe3af/mzaf_4232615497002808726.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/professional/1422667786?i=1422667802&uo=4"
      },
      {
        "id": "kl-2",
        "number": 2,
        "title": "The Town",
        "duration": "5:07",
        "durationSeconds": 307,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ab/be/3b/abbe3b46-6db9-c864-455a-892d9ff279bf/mzaf_904385501176149785.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/the-town/1422667786?i=1422667804&uo=4"
      },
      {
        "id": "kl-3",
        "number": 3,
        "title": "Adaptation",
        "duration": "4:44",
        "durationSeconds": 284,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/50/6c/b0/506cb0e9-1551-c26c-65ec-263a575043a8/mzaf_6025426991298432569.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/adaptation/1422667786?i=1422667809&uo=4"
      },
      {
        "id": "kl-4",
        "number": 4,
        "title": "Love In The Sky",
        "duration": "4:28",
        "durationSeconds": 268,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/61/ab/dc/61abdc49-ed7e-4767-d532-1e029878ee29/mzaf_7183344049716351500.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/love-in-the-sky/1422667786?i=1422667810&uo=4"
      },
      {
        "id": "kl-5",
        "number": 5,
        "title": "Belong To The World",
        "duration": "5:07",
        "durationSeconds": 307,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d4/da/5a/d4da5a0c-f309-b41f-5692-f6255e687271/mzaf_9601747603479844278.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/belong-to-the-world/1422667786?i=1422668471&uo=4"
      },
      {
        "id": "kl-6",
        "number": 6,
        "title": "Live For (feat. Drake)",
        "duration": "3:44",
        "durationSeconds": 224,
        "featuredArtists": [
          "Drake"
        ],
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c0/15/32/c015328d-9ffe-82ea-4b32-8ab030c9ceac/mzaf_2337869575909771000.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/live-for-feat-drake/1422667786?i=1422668473&uo=4"
      },
      {
        "id": "kl-7",
        "number": 7,
        "title": "Wanderlust",
        "duration": "5:07",
        "durationSeconds": 307,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7f/3b/d4/7f3bd47e-79d1-6b9e-f2f4-92c3ed04147b/mzaf_17910737197240535770.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/wanderlust/1422667786?i=1422668493&uo=4"
      },
      {
        "id": "kl-8",
        "number": 8,
        "title": "Kiss Land",
        "duration": "7:35",
        "durationSeconds": 455,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/7b/15/ad7b15fc-3c9e-5f1c-b378-507fd6295a7b/mzaf_10813125277726002798.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/kiss-land/1422667786?i=1422668495&uo=4"
      },
      {
        "id": "kl-9",
        "number": 9,
        "title": "Pretty",
        "duration": "6:15",
        "durationSeconds": 375,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5c/c9/f0/5cc9f025-0e44-f0c9-9d9d-375e38bffb6b/mzaf_12904836279972546158.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/pretty/1422667786?i=1422668496&uo=4"
      },
      {
        "id": "kl-10",
        "number": 10,
        "title": "Tears In The Rain",
        "duration": "7:26",
        "durationSeconds": 446,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8c/81/07/8c810757-e783-ce2d-01a9-db8c263733c6/mzaf_15043241721005617816.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/tears-in-the-rain/1422667786?i=1422668497&uo=4"
      },
      {
        "id": "kl-11",
        "number": 11,
        "title": "Wanderlust (Pharrell Remix)",
        "duration": "5:07",
        "durationSeconds": 307,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8a/34/1f/8a341f29-297a-fb64-d1d8-cfcac396dd59/mzaf_11821077733383338299.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/wanderlust-pharrell-remix/1422667786?i=1422668499&uo=4"
      },
      {
        "id": "kl-12",
        "number": 12,
        "title": "Odd Look (feat. The Weeknd)",
        "duration": "4:12",
        "durationSeconds": 252,
        "featuredArtists": [
          "The Weeknd"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ed/a5/60/eda56013-7e9e-1143-ceaa-c53cf972e0ba/mzaf_10179517458828487000.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/odd-look-feat-the-weeknd/1422667786?i=1422668500&uo=4"
      }
    ]
  },
  {
    "id": "bbtm-2015",
    "eraId": "bbtm",
    "eraLabel": "Chapter III · The Ascent",
    "title": "Beauty Behind the Madness",
    "releaseYear": "2015",
    "releaseDate": "August 28, 2015",
    "label": "XO / Republic Records",
    "catalogNo": "XO-003",
    "coverImage": "/images/albums/bbtm.jpg",
    "accentColor": "#F59E0B",
    "accentGradient": "radial-gradient(circle at 28% 22%, rgba(245, 158, 11, 0.25), rgba(14, 11, 9, 0.98) 72%)",
    "sonicDirection": "Widescreen arena pop-soul colliding with distorted 808 bass walls, funk guitar grooves, and orchestral drama.",
    "visualAesthetic": "Torn-paper collage portraiture, sculpted freeform silhouettes, stark spotlight glare, and classic Hollywood anti-hero framing.",
    "loreNotes": "The breakthrough opus that turned underground cult iconography into global chart dominance—balancing radio precision with dark, unvarnished tension.",
    "standoutSingles": [
      "The Hills",
      "Can't Feel My Face",
      "Earned It",
      "In the Night"
    ],
    "tracks": [
      {
        "id": "bbtm-1",
        "number": 1,
        "title": "Real Life",
        "duration": "3:43",
        "durationSeconds": 223,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a7/58/0c/a7580c05-1690-c559-837c-e89a6b221063/mzaf_10826579763801660870.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/real-life/1440826239?i=1440826364&uo=4"
      },
      {
        "id": "bbtm-2",
        "number": 2,
        "title": "Losers (feat. Labrinth)",
        "duration": "4:41",
        "durationSeconds": 281,
        "featuredArtists": [
          "Labrinth"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cc/33/92/cc3392c0-8521-37af-4adf-6771dc616777/mzaf_4683792296752898445.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/losers-feat-labrinth/1440826239?i=1440826369&uo=4"
      },
      {
        "id": "bbtm-3",
        "number": 3,
        "title": "Tell Your Friends",
        "duration": "5:34",
        "durationSeconds": 334,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b6/6c/8d/b66c8d6f-aa54-31f9-b60e-c25d122a18c4/mzaf_12339288779527824632.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/tell-your-friends/1440826239?i=1440826376&uo=4"
      },
      {
        "id": "bbtm-4",
        "number": 4,
        "title": "Often",
        "duration": "4:09",
        "durationSeconds": 249,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/86/74/96/867496b7-6a58-20e2-10ec-c3392632232b/mzaf_4605202725979000134.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/often/1440826239?i=1440826380&uo=4"
      },
      {
        "id": "bbtm-5",
        "number": 5,
        "title": "The Hills",
        "duration": "4:02",
        "durationSeconds": 242,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5e/c0/57/5ec057de-f005-6235-49e0-685995c9e016/mzaf_12436354896756929883.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/the-hills/1440826239?i=1440826383&uo=4"
      },
      {
        "id": "bbtm-6",
        "number": 6,
        "title": "Acquainted",
        "duration": "5:49",
        "durationSeconds": 349,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9a/f5/6d/9af56d3e-8f7f-1a8f-5dfa-ae545155de17/mzaf_12199321729145582476.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/acquainted/1440826239?i=1440826386&uo=4"
      },
      {
        "id": "bbtm-7",
        "number": 7,
        "title": "Can't Feel My Face",
        "duration": "3:34",
        "durationSeconds": 214,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1e/cd/50/1ecd50b2-343b-c570-d976-7e089e56e0a5/mzaf_7391966967236748397.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/cant-feel-my-face/1440826239?i=1440826389&uo=4"
      },
      {
        "id": "bbtm-8",
        "number": 8,
        "title": "Shameless",
        "duration": "4:14",
        "durationSeconds": 254,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/32/7c/f0327c03-7685-a336-c081-e8fcaa30de72/mzaf_18159076972086249003.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/shameless/1440826239?i=1440826575&uo=4"
      },
      {
        "id": "bbtm-9",
        "number": 9,
        "title": "Earned It (Fifty Shades of Grey)",
        "duration": "4:38",
        "durationSeconds": 278,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bd/39/99/bd399910-ad8a-6041-b9ae-f9da81aa0a16/mzaf_441883562521846976.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/earned-it-fifty-shades-of-grey/1440826239?i=1440826577&uo=4"
      },
      {
        "id": "bbtm-10",
        "number": 10,
        "title": "In the Night",
        "duration": "3:56",
        "durationSeconds": 236,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/df/6e/37/df6e37e9-7ee4-0bb3-76ac-7e86f563b8d5/mzaf_9812619205883125540.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/in-the-night/1440826239?i=1440826580&uo=4"
      },
      {
        "id": "bbtm-11",
        "number": 11,
        "title": "As You Are",
        "duration": "5:41",
        "durationSeconds": 341,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7d/20/de/7d20dec7-3f20-cc3b-77f7-8d7aff64211d/mzaf_15385278770329866386.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/as-you-are/1440826239?i=1440826583&uo=4"
      },
      {
        "id": "bbtm-12",
        "number": 12,
        "title": "Dark Times (feat. Ed Sheeran)",
        "duration": "4:21",
        "durationSeconds": 261,
        "featuredArtists": [
          "Ed Sheeran"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/e8/c8/5ce8c8b0-a23a-04e1-eefa-28a2ccae2abc/mzaf_1789181298490691549.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/dark-times-feat-ed-sheeran/1440826239?i=1440826586&uo=4"
      },
      {
        "id": "bbtm-13",
        "number": 13,
        "title": "Prisoner (feat. Lana Del Rey)",
        "duration": "4:35",
        "durationSeconds": 275,
        "featuredArtists": [
          "Lana Del Rey"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f8/12/e3/f812e3fe-6187-e7ec-45e7-9ea575dd25f0/mzaf_13011533888409509094.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/prisoner-feat-lana-del-rey/1440826239?i=1440826588&uo=4"
      },
      {
        "id": "bbtm-14",
        "number": 14,
        "title": "Angel",
        "duration": "6:17",
        "durationSeconds": 377,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c1/8a/f2/c18af2f2-e5e3-ce55-488e-c9f2362dcc09/mzaf_3371059453355134913.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/angel/1440826239?i=1440826590&uo=4"
      }
    ]
  },
  {
    "id": "starboy-2016",
    "eraId": "starboy",
    "eraLabel": "Chapter IV · Electric Velvet",
    "title": "Starboy",
    "releaseYear": "2016",
    "releaseDate": "November 25, 2016",
    "label": "XO / Republic Records",
    "catalogNo": "XO-004",
    "coverImage": "/images/albums/starboy.jpg",
    "accentColor": "#EF4444",
    "accentGradient": "radial-gradient(circle at 30% 25%, rgba(239, 68, 68, 0.30), rgba(10, 10, 14, 0.98) 72%)",
    "sonicDirection": "French touch electro-funk, sleek vocoder harmonies, razor-sharp trap cadences, and polished nocturnal disco.",
    "visualAesthetic": "Ruby neon cross motifs, black panther silhouettes, cobalt-and-crimson glass reflections, and razor-cut reinvention.",
    "loreNotes": "Opened by Daft Punk and closing in starlit nostalgia, Starboy shed earlier minimalism for decadent maximalism—an alter ego forged in neon excess.",
    "standoutSingles": [
      "Starboy",
      "I Feel It Coming",
      "Party Monster",
      "Die for You",
      "Reminder"
    ],
    "tracks": [
      {
        "id": "sb-1",
        "number": 1,
        "title": "Starboy (feat. Daft Punk)",
        "duration": "3:50",
        "durationSeconds": 230,
        "featuredArtists": [
          "Daft Punk"
        ],
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8d/1e/a1/8d1ea1da-faff-463e-291e-22648a76b1b6/mzaf_9649528915640930914.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/starboy-feat-daft-punk/1440871397?i=1440871420&uo=4"
      },
      {
        "id": "sb-2",
        "number": 2,
        "title": "Party Monster",
        "duration": "4:09",
        "durationSeconds": 249,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3b/08/2c/3b082c06-5bac-6c4e-b19f-568d66583a6b/mzaf_10516694741874869697.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/party-monster/1440871397?i=1440871694&uo=4"
      },
      {
        "id": "sb-3",
        "number": 3,
        "title": "False Alarm",
        "duration": "3:40",
        "durationSeconds": 220,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2d/64/a1/2d64a16f-27c3-1688-934a-c870e54f8464/mzaf_6588370924996517977.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/false-alarm/1440871397?i=1440871698&uo=4"
      },
      {
        "id": "sb-4",
        "number": 4,
        "title": "Reminder",
        "duration": "3:39",
        "durationSeconds": 219,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2a/b7/6c/2ab76cc6-8e8b-0f5d-a195-999e2d2c1161/mzaf_7752147891075556157.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/reminder/1440871397?i=1440871703&uo=4"
      },
      {
        "id": "sb-5",
        "number": 5,
        "title": "Rockin’",
        "duration": "3:53",
        "durationSeconds": 233,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/09/59/fa/0959fa03-bc61-95c8-e71e-6ea28a25453d/mzaf_15173908030441539904.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/rockin/1440871397?i=1440871708&uo=4"
      },
      {
        "id": "sb-6",
        "number": 6,
        "title": "Secrets",
        "duration": "4:26",
        "durationSeconds": 266,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/be/99/62/be9962ca-1738-3c2b-49fb-96f389e188c8/mzaf_4141446771080766375.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/secrets/1440871397?i=1440871712&uo=4"
      },
      {
        "id": "sb-7",
        "number": 7,
        "title": "True Colors",
        "duration": "3:26",
        "durationSeconds": 206,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9f/f0/a9/9ff0a958-82e2-1c3c-5ce5-8da62296fc22/mzaf_3353112566775413922.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/true-colors/1440871397?i=1440871717&uo=4"
      },
      {
        "id": "sb-8",
        "number": 8,
        "title": "Stargirl Interlude (feat. Lana Del Rey)",
        "duration": "1:52",
        "durationSeconds": 112,
        "featuredArtists": [
          "Lana Del Rey"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4f/44/cd/4f44cde1-7c13-76ff-fa5f-0f7ea97f1b83/mzaf_16488537537298210281.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/stargirl-interlude-feat-lana-del-rey/1440871397?i=1440871932&uo=4"
      },
      {
        "id": "sb-9",
        "number": 9,
        "title": "Sidewalks (feat. Kendrick Lamar)",
        "duration": "3:51",
        "durationSeconds": 231,
        "featuredArtists": [
          "Kendrick Lamar"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/28/aa/27/28aa273d-211e-02c9-5a10-54d70d3cef10/mzaf_7828126384376132250.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/sidewalks-feat-kendrick-lamar/1440871397?i=1440871952&uo=4"
      },
      {
        "id": "sb-10",
        "number": 10,
        "title": "Six Feet Under",
        "duration": "3:58",
        "durationSeconds": 238,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b2/bd/48/b2bd482c-43de-a5e6-a1f5-2e5f2b0e4d1c/mzaf_15011301983250310437.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/six-feet-under/1440871397?i=1440871956&uo=4"
      },
      {
        "id": "sb-11",
        "number": 11,
        "title": "Love To Lay",
        "duration": "3:43",
        "durationSeconds": 223,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f2/68/b9/f268b907-4249-6641-2b60-d60c102e85da/mzaf_16702151399735554065.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/love-to-lay/1440871397?i=1440872014&uo=4"
      },
      {
        "id": "sb-12",
        "number": 12,
        "title": "A Lonely Night",
        "duration": "3:40",
        "durationSeconds": 220,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f1/63/5f/f1635f1c-429e-cb49-ab5b-ad348364a5e9/mzaf_5862480190455961825.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/a-lonely-night/1440871397?i=1440872113&uo=4"
      },
      {
        "id": "sb-13",
        "number": 13,
        "title": "Attention",
        "duration": "3:18",
        "durationSeconds": 198,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6e/77/26/6e7726c1-06db-0dde-4275-22af7263863c/mzaf_2859102592944871271.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/attention/1440871397?i=1440872132&uo=4"
      },
      {
        "id": "sb-14",
        "number": 14,
        "title": "Ordinary Life",
        "duration": "3:42",
        "durationSeconds": 222,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3b/d0/68/3bd06840-00a5-836d-ef5c-50d2501a6e9a/mzaf_7522079474631215477.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/ordinary-life/1440871397?i=1440872135&uo=4"
      },
      {
        "id": "sb-15",
        "number": 15,
        "title": "Nothing Without You",
        "duration": "3:19",
        "durationSeconds": 199,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/aa/39/42/aa39426b-cf36-6362-dd4c-eec90878baf3/mzaf_3476371435970829242.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/nothing-without-you/1440871397?i=1440872291&uo=4"
      },
      {
        "id": "sb-16",
        "number": 16,
        "title": "All I Know (feat. Future)",
        "duration": "5:21",
        "durationSeconds": 321,
        "featuredArtists": [
          "Future"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d4/11/06/d41106c5-d995-ac56-a0f8-fe2888f0daf4/mzaf_17304802934228740907.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/all-i-know-feat-future/1440871397?i=1440872295&uo=4"
      },
      {
        "id": "sb-17",
        "number": 17,
        "title": "Die For You",
        "duration": "4:20",
        "durationSeconds": 260,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/50/50/1a/50501a86-bd74-e90d-8a56-68c9b5e6e7d6/mzaf_4588197682084244913.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/die-for-you/1440871397?i=1440872304&uo=4"
      },
      {
        "id": "sb-18",
        "number": 18,
        "title": "I Feel It Coming (feat. Daft Punk)",
        "duration": "4:29",
        "durationSeconds": 269,
        "featuredArtists": [
          "Daft Punk"
        ],
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/71/af/e0/71afe07f-aae7-c4f0-db02-c05be07591d2/mzaf_5960554915698764959.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/i-feel-it-coming-feat-daft-punk/1440871397?i=1440872309&uo=4"
      }
    ]
  },
  {
    "id": "mdm-2018",
    "eraId": "mdm",
    "eraLabel": "Chapter V · Solitary Interlude",
    "title": "My Dear Melancholy,",
    "releaseYear": "2018",
    "releaseDate": "March 30, 2018",
    "label": "XO / Republic Records",
    "catalogNo": "XO-005",
    "coverImage": "/images/albums/mdm.jpg",
    "accentColor": "#EA580C",
    "accentGradient": "radial-gradient(circle at 28% 22%, rgba(234, 88, 12, 0.28), rgba(14, 9, 8, 0.98) 72%)",
    "sonicDirection": "Unfiltered mid-tempo torch ballads, Gesaffelstein industrial synth drops, and austere nocturnal soul.",
    "visualAesthetic": "Warm burnt-amber shadow portraiture, unvarnished grain, and stark intimate stillness.",
    "loreNotes": "Released unannounced as a tightly wound six-track EP, My Dear Melancholy, stripped away stadium gloss to revisit the aching vulnerability of Abel's earliest nights.",
    "standoutSingles": [
      "Call Out My Name",
      "Try Me",
      "Wasted Times"
    ],
    "tracks": [
      {
        "id": "mdm-1",
        "number": 1,
        "title": "Call Out My Name",
        "duration": "3:48",
        "durationSeconds": 228,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/2f/3d/d12f3d43-a2e2-eba4-8db5-91f3f3c13f5a/mzaf_8470584399239689698.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/call-out-my-name/1363309866?i=1363310482&uo=4"
      },
      {
        "id": "mdm-2",
        "number": 2,
        "title": "Try Me",
        "duration": "3:41",
        "durationSeconds": 221,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fb/42/db/fb42db3d-3b48-422f-f1e6-67e38385155b/mzaf_5356443608289932095.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/try-me/1363309866?i=1363310493&uo=4"
      },
      {
        "id": "mdm-3",
        "number": 3,
        "title": "Wasted Times",
        "duration": "3:40",
        "durationSeconds": 220,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ec/5c/f1/ec5cf150-789e-2fee-49c7-e8cb3f5e1476/mzaf_3867942137269991957.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/wasted-times/1363309866?i=1363310495&uo=4"
      },
      {
        "id": "mdm-4",
        "number": 4,
        "title": "I Was Never There",
        "duration": "4:01",
        "durationSeconds": 241,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f5/af/de/f5afde85-49ec-d07a-94b8-561d6fd0695f/mzaf_1634234024178578725.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/i-was-never-there/1363309866?i=1363310498&uo=4"
      },
      {
        "id": "mdm-5",
        "number": 5,
        "title": "Hurt You",
        "duration": "3:50",
        "durationSeconds": 230,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7a/da/7a/7ada7ad4-7f0f-896e-c12e-2f7be89e8c2c/mzaf_14257907291307639228.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/hurt-you/1363309866?i=1363311373&uo=4"
      },
      {
        "id": "mdm-6",
        "number": 6,
        "title": "Privilege",
        "duration": "2:51",
        "durationSeconds": 171,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/07/77/9a/07779a47-17c0-0dc5-0ace-7d6e0538e7b6/mzaf_9110835710690378832.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/privilege/1363309866?i=1363311375&uo=4"
      }
    ]
  },
  {
    "id": "dawn-fm-2022",
    "eraId": "dawn-fm",
    "eraLabel": "Chapter VII · Purgatory Frequency",
    "title": "Dawn FM",
    "releaseYear": "2022",
    "releaseDate": "January 7, 2022",
    "label": "XO / Republic Records",
    "catalogNo": "XO-007",
    "coverImage": "/images/albums/dawn-fm.jpg",
    "accentColor": "#38BDF8",
    "accentGradient": "radial-gradient(circle at 30% 25%, rgba(56, 189, 248, 0.25), rgba(9, 11, 16, 0.98) 72%)",
    "sonicDirection": "Continuous gapless synth-pop broadcast, Italian disco pulse, city-pop chords, and spoken-word radio interludes.",
    "visualAesthetic": "Cold twilight cobalt mist, aged prosthetic portraiture, silver static frequencies, and a nocturnal tunnel waiting for sunrise.",
    "loreNotes": "Conceived as a 103.5 FM station broadcasting in limbo, Dawn FM pairs Jim Carrey's existential DJ monologues with euphoric electronic catharsis before the final curtain.",
    "standoutSingles": [
      "Take My Breath",
      "Sacrifice",
      "Out of Time",
      "Less Than Zero"
    ],
    "tracks": [
      {
        "id": "dfm-1",
        "number": 1,
        "title": "Dawn FM",
        "duration": "1:36",
        "durationSeconds": 96,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2e/04/9b/2e049b42-4a1a-a40b-c12a-03c85a3866cb/mzaf_14886440923588341464.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/dawn-fm/1603171516?i=1603171527&uo=4"
      },
      {
        "id": "dfm-2",
        "number": 2,
        "title": "Gasoline",
        "duration": "3:32",
        "durationSeconds": 212,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1e/29/e7/1e29e7cd-d33e-259d-c895-edf8df9869aa/mzaf_4064119182651673671.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/gasoline/1603171516?i=1603171529&uo=4"
      },
      {
        "id": "dfm-3",
        "number": 3,
        "title": "How Do I Make You Love Me?",
        "duration": "3:34",
        "durationSeconds": 214,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/71/d0/57/71d05777-c0e8-7f6e-93b0-777cdd27f3ab/mzaf_7530691182508642555.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/how-do-i-make-you-love-me/1603171516?i=1603171530&uo=4"
      },
      {
        "id": "dfm-4",
        "number": 4,
        "title": "Take My Breath",
        "duration": "5:39",
        "durationSeconds": 339,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/59/72/81/597281de-ddb3-a3b0-b839-fb3ea1262271/mzaf_15057665083856473917.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/take-my-breath/1603171516?i=1603171531&uo=4"
      },
      {
        "id": "dfm-5",
        "number": 5,
        "title": "Sacrifice",
        "duration": "3:09",
        "durationSeconds": 189,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3c/b0/c2/3cb0c297-74db-128a-7e8b-51d0b4878380/mzaf_5140696590097780982.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/sacrifice/1603171516?i=1603171533&uo=4"
      },
      {
        "id": "dfm-6",
        "number": 6,
        "title": "A Tale By Quincy",
        "duration": "1:36",
        "durationSeconds": 96,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/79/07/a279079a-b0ef-a5b8-c7bf-2c96cd36666b/mzaf_17121612636897179052.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/a-tale-by-quincy/1603171516?i=1603171534&uo=4"
      },
      {
        "id": "dfm-7",
        "number": 7,
        "title": "Out of Time",
        "duration": "3:34",
        "durationSeconds": 214,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/79/b8/43/79b84369-15c3-5a5a-fb72-2334b00826e6/mzaf_4381874253449656759.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/out-of-time/1603171516?i=1603171870&uo=4"
      },
      {
        "id": "dfm-8",
        "number": 8,
        "title": "Here We Go… Again (feat. Tyler, The Creator)",
        "duration": "3:30",
        "durationSeconds": 210,
        "featuredArtists": [
          "Tyler",
          "The Creator"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/32/6e/c1/326ec173-628a-3409-5cbf-06465490d8ea/mzaf_5813848807303973561.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/here-we-go-again-feat-tyler-the-creator/1603171516?i=1603171873&uo=4"
      },
      {
        "id": "dfm-9",
        "number": 9,
        "title": "Best Friends",
        "duration": "2:44",
        "durationSeconds": 164,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cc/41/53/cc415386-64f6-5942-634a-f49c20c1e81b/mzaf_2774085575462070094.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/best-friends/1603171516?i=1603171875&uo=4"
      },
      {
        "id": "dfm-10",
        "number": 10,
        "title": "Is There Someone Else?",
        "duration": "3:19",
        "durationSeconds": 199,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/70/05/2d/70052d8a-44e1-4fa2-8b24-504cf28d3506/mzaf_10428041991938795363.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/is-there-someone-else/1603171516?i=1603171893&uo=4"
      },
      {
        "id": "dfm-11",
        "number": 11,
        "title": "Starry Eyes",
        "duration": "2:28",
        "durationSeconds": 148,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/81/c3/0c81c386-c9dc-a7a0-0795-667487251f6e/mzaf_5966668238741918116.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/starry-eyes/1603171516?i=1603171895&uo=4"
      },
      {
        "id": "dfm-12",
        "number": 12,
        "title": "Every Angel is Terrifying",
        "duration": "2:47",
        "durationSeconds": 167,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ea/77/a6/ea77a600-4220-5555-c2cb-56219d3b6fd6/mzaf_1358691728234906544.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/every-angel-is-terrifying/1603171516?i=1603171957&uo=4"
      },
      {
        "id": "dfm-13",
        "number": 13,
        "title": "Don’t Break My Heart",
        "duration": "3:25",
        "durationSeconds": 205,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/82/17/cc/8217ccfb-7ea7-544a-c096-6dd66862ad7f/mzaf_16443182655640845165.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/dont-break-my-heart/1603171516?i=1603171963&uo=4"
      },
      {
        "id": "dfm-14",
        "number": 14,
        "title": "I Heard You’re Married (feat. Lil Wayne)",
        "duration": "4:24",
        "durationSeconds": 264,
        "featuredArtists": [
          "Lil Wayne"
        ],
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/de/59/ad/de59ad71-f661-8074-9ef4-747edb998a97/mzaf_10156603473341039118.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/i-heard-youre-married-feat-lil-wayne/1603171516?i=1603171968&uo=4"
      },
      {
        "id": "dfm-15",
        "number": 15,
        "title": "Less Than Zero",
        "duration": "3:32",
        "durationSeconds": 212,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c0/e2/7e/c0e27e45-d9bd-0d01-e977-68726d066fa0/mzaf_1415464860944209003.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/less-than-zero/1603171516?i=1603171970&uo=4"
      },
      {
        "id": "dfm-16",
        "number": 16,
        "title": "Phantom Regret by Jim",
        "duration": "3:00",
        "durationSeconds": 180,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/92/04/25/92042556-924c-a92e-cb16-c2c980e41dc6/mzaf_2129655096069748303.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/phantom-regret-by-jim/1603171516?i=1603171973&uo=4"
      }
    ]
  },
  {
    "id": "hurry-up-tomorrow-2025",
    "eraId": "hurry-up-tomorrow",
    "eraLabel": "Chapter VIII · The Final Curtain",
    "title": "Hurry Up Tomorrow",
    "releaseYear": "2025",
    "releaseDate": "January 31, 2025",
    "label": "XO / Republic Records",
    "catalogNo": "XO-008",
    "coverImage": "/images/albums/hurry-up-tomorrow.jpg",
    "accentColor": "#FBBF24",
    "accentGradient": "radial-gradient(circle at 30% 25%, rgba(251, 191, 36, 0.25), rgba(12, 10, 8, 0.98) 72%)",
    "sonicDirection": "Operatic synth-odyssey uniting Brazilian funk drums, Moroder-esque cosmic electronics, choral swells, and final trilogy callbacks.",
    "visualAesthetic": "Warm amber stage chiaroscuro, Ethiopian-inspired crimson robes, cathedral theater haze, and farewell rebirth.",
    "loreNotes": "The concluding chapter of the trilogy initiated by After Hours and Dawn FM—closing the persona of The Weeknd in a sweeping architectural finale.",
    "standoutSingles": [
      "Timeless",
      "São Paulo",
      "Cry for Me",
      "Open Hearts"
    ],
    "tracks": [
      {
        "id": "hut-1",
        "number": 1,
        "title": "Wake Me Up",
        "duration": "5:09",
        "durationSeconds": 309,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a8/fd/c2/a8fdc2de-05f7-68d8-5912-b02f6888f430/mzaf_4389000681867293831.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/wake-me-up/1793654348?i=1793654349&uo=4"
      },
      {
        "id": "hut-2",
        "number": 2,
        "title": "Cry For Me",
        "duration": "3:44",
        "durationSeconds": 224,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a0/25/12/a02512c3-6ecd-9d0a-5983-966fd59f9460/mzaf_8803940864628903622.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/cry-for-me/1793654348?i=1793654350&uo=4"
      },
      {
        "id": "hut-3",
        "number": 3,
        "title": "I Can't F*****g Sing",
        "duration": "0:12",
        "durationSeconds": 12,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/67/74/fa/6774fab2-a831-91ef-9c7a-947f5a55c7c2/mzaf_6896698711687534048.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/i-cant-f-g-sing/1793654348?i=1793654351&uo=4"
      },
      {
        "id": "hut-4",
        "number": 4,
        "title": "São Paulo",
        "duration": "5:02",
        "durationSeconds": 302,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ae/71/cf/ae71cfa5-b4ca-d1b3-0653-0b44f1cda1b4/mzaf_3194682384086323765.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/s%C3%A3o-paulo/1793654348?i=1793654352&uo=4"
      },
      {
        "id": "hut-5",
        "number": 5,
        "title": "Until We're Skin & Bones",
        "duration": "0:22",
        "durationSeconds": 22,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d7/86/99/d7869954-db4e-4f8a-3fa6-965637fa43f6/mzaf_15164592044002683825.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/until-were-skin-bones/1793654348?i=1793654354&uo=4"
      },
      {
        "id": "hut-6",
        "number": 6,
        "title": "Baptized In Fear",
        "duration": "3:52",
        "durationSeconds": 232,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a2/55/47/a2554790-550f-6596-032e-0b3798b1e568/mzaf_13705300379672259796.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/baptized-in-fear/1793654348?i=1793654357&uo=4"
      },
      {
        "id": "hut-7",
        "number": 7,
        "title": "Open Hearts",
        "duration": "3:55",
        "durationSeconds": 235,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b0/4a/fb/b04afba9-3f11-6048-a4ca-dd963056aba4/mzaf_16682125676512392317.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/open-hearts/1793654348?i=1793654358&uo=4"
      },
      {
        "id": "hut-8",
        "number": 8,
        "title": "Opening Night",
        "duration": "1:36",
        "durationSeconds": 96,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/34/bf/a9/34bfa925-e33f-d20e-14b9-ada777ea3a05/mzaf_17602579932331720048.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/opening-night/1793654348?i=1793654631&uo=4"
      },
      {
        "id": "hut-9",
        "number": 9,
        "title": "Reflections Laughing",
        "duration": "4:51",
        "durationSeconds": 291,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a8/f9/11/a8f91177-7bbf-edf1-0b88-904b746ac1f8/mzaf_7433221876130604419.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/reflections-laughing/1793654348?i=1793654633&uo=4"
      },
      {
        "id": "hut-10",
        "number": 10,
        "title": "Enjoy The Show",
        "duration": "5:01",
        "durationSeconds": 301,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0d/8f/b9/0d8fb989-e50d-7287-a656-c1ecf4fd9697/mzaf_2429056533255402784.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/enjoy-the-show/1793654348?i=1793654634&uo=4"
      },
      {
        "id": "hut-11",
        "number": 11,
        "title": "Given Up On Me",
        "duration": "5:55",
        "durationSeconds": 355,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/33/8d/be/338dbe68-4535-55c2-01ee-5824f6c2f41b/mzaf_16780781546198057447.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/given-up-on-me/1793654348?i=1793654637&uo=4"
      },
      {
        "id": "hut-12",
        "number": 12,
        "title": "I Can't Wait To Get There",
        "duration": "3:09",
        "durationSeconds": 189,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b8/a7/d0/b8a7d07d-891b-e2ef-5190-d2e8f8e49c98/mzaf_11593244673948523205.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/i-cant-wait-to-get-there/1793654348?i=1793654639&uo=4"
      },
      {
        "id": "hut-13",
        "number": 13,
        "title": "Timeless",
        "duration": "4:16",
        "durationSeconds": 256,
        "isSingle": true,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1c/97/a8/1c97a832-ca79-32e3-6206-33dc8fcd117f/mzaf_18344576353587129297.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/timeless/1793654348?i=1793654640&uo=4"
      },
      {
        "id": "hut-14",
        "number": 14,
        "title": "Niagara Falls",
        "duration": "4:37",
        "durationSeconds": 277,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/08/2c/1b/082c1b46-9cb0-0b8e-ffb6-67de362d559a/mzaf_7630829486744513045.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/niagara-falls/1793654348?i=1793654643&uo=4"
      },
      {
        "id": "hut-15",
        "number": 15,
        "title": "Take Me Back To LA",
        "duration": "4:14",
        "durationSeconds": 254,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/77/a3/5f/77a35f7f-b81e-87e0-1d98-9fe987a9da74/mzaf_2294823491095522908.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/take-me-back-to-la/1793654348?i=1793654644&uo=4"
      },
      {
        "id": "hut-16",
        "number": 16,
        "title": "Big Sleep",
        "duration": "3:45",
        "durationSeconds": 225,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/20/97/45/2097459a-667f-bf93-d68b-0b36f8bb791e/mzaf_12312843766798496177.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/big-sleep/1793654348?i=1793654645&uo=4"
      },
      {
        "id": "hut-17",
        "number": 17,
        "title": "Give Me Mercy",
        "duration": "3:36",
        "durationSeconds": 216,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1e/e5/78/1ee578b7-77b2-5d17-ad3a-256c4877f87f/mzaf_6559983556642426556.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/give-me-mercy/1793654348?i=1793654648&uo=4"
      },
      {
        "id": "hut-18",
        "number": 18,
        "title": "Drive",
        "duration": "3:09",
        "durationSeconds": 189,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/05/7b/f6/057bf6c5-8d6a-90c9-0637-b05033cae44e/mzaf_7029841231665634877.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/drive/1793654348?i=1793654649&uo=4"
      },
      {
        "id": "hut-19",
        "number": 19,
        "title": "The Abyss",
        "duration": "4:43",
        "durationSeconds": 283,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fe/60/94/fe609404-245c-c4c4-6614-f6df66728b73/mzaf_3828883311165693506.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/the-abyss/1793654348?i=1793654652&uo=4"
      },
      {
        "id": "hut-20",
        "number": 20,
        "title": "Red Terror",
        "duration": "3:52",
        "durationSeconds": 232,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/64/c5/f8/64c5f846-b03c-e184-7f51-e59d1ee6abef/mzaf_5801886982098259868.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/red-terror/1793654348?i=1793654654&uo=4"
      },
      {
        "id": "hut-21",
        "number": 21,
        "title": "Without a Warning",
        "duration": "4:58",
        "durationSeconds": 298,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/83/b8/85/83b88536-0c47-c1d6-3844-53dd67bac69a/mzaf_334781670421870640.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/without-a-warning/1793654348?i=1793654655&uo=4"
      },
      {
        "id": "hut-22",
        "number": 22,
        "title": "Hurry Up Tomorrow",
        "duration": "4:51",
        "durationSeconds": 291,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/73/81/47/73814745-d011-125e-7058-ceab6611d30b/mzaf_352041289695545775.plus.aac.p.m4a",
        "appleMusicUrl": "https://music.apple.com/us/album/hurry-up-tomorrow/1793654348?i=1793654656&uo=4"
      }
    ]
  }
];

export const FEATURED_SINGLES_INDEX: Array<{
  title: string;
  albumId: string;
  trackId: string;
  era: string;
  year: string;
  note: string;
}> = [
  {
    title: "House of Balloons",
    albumId: "trilogy-2011",
    trackId: "tr-3",
    era: "Trilogy",
    year: "2011",
    note: "Siouxsie-sampled nocturnal blueprint that launched the XO mythos.",
  },
  {
    title: "The Hills",
    albumId: "bbtm-2015",
    trackId: "bbtm-5",
    era: "Beauty Behind the Madness",
    year: "2015",
    note: "Subterranean distorted bass hooks colliding with stark stadium pop.",
  },
  {
    title: "Starboy",
    albumId: "starboy-2016",
    trackId: "sb-1",
    era: "Starboy",
    year: "2016",
    note: "Daft Punk electro-minimalism announcing a sharper, velvet-noir alter ego.",
  },
  {
    title: "After Hours",
    albumId: "after-hours-2020",
    trackId: "ah-13",
    era: "After Hours",
    year: "2020",
    note: "Six-minute centerpiece bridging haunted minimalism and synth-wave euphoria.",
  },
  {
    title: "Save Your Tears",
    albumId: "after-hours-2020",
    trackId: "ah-11",
    era: "After Hours",
    year: "2020",
    note: "Glistening 80s new-wave heartbreak wrapped in neon melancholy.",
  },
  {
    title: "Take My Breath",
    albumId: "dawn-fm-2022",
    trackId: "dfm-4",
    era: "Dawn FM",
    year: "2022",
    note: "High-voltage Giorgio Moroder pulse propelling purgatory FM into daylight.",
  },
];

export function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function getAlbumTotalDuration(tracks: Track[]): string {
  const total = tracks.reduce((sum, t) => sum + t.durationSeconds, 0);
  const hours = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m ${secs.toString().padStart(2, "0")}s`;
}
