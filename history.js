// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "From 'Vibe Check' to 'Main Character Energy': Decoding Today's Digital Lexicon",
    "date": "2026-10-15T17:53:48.254804",
    "duration_sec": 1324.01,
    "duration_min": 22.07,
    "video_file": "podcast_ep1_20261015_174130.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "Spill the Tea: Unpacking the Drama & Dialogue of Everyday Gossip",
    "date": "2026-10-16T17:34:13.346184",
    "duration_sec": 1307.42,
    "duration_min": 21.79,
    "video_file": "podcast_ep2_20261016_171452.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Beyond 'Lit': How to Sound Fresh with Next-Level Slang & Evolving Emojis",
    "date": "2026-10-17T16:24:57.819592",
    "duration_sec": 1380.29,
    "duration_min": 23.0,
    "video_file": "podcast_ep3_20261017_161328.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Ghosting, Simping & Red Flags: Navigating Modern Dating Lingo",
    "date": "2026-10-18T16:46:14.142852",
    "duration_sec": 1365.07,
    "duration_min": 22.75,
    "video_file": "podcast_ep4_20261018_162522.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "From 'IYKYK' to 'Bet': Mastering the Art of Implicit Communication in Urban Lingo",
    "date": "2026-10-19T19:22:13.709144",
    "duration_sec": 1352.47,
    "duration_min": 22.54,
    "video_file": "podcast_ep5_20261019_191010.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "That's a Whole Vibe: Unpacking the Nuances of 'Vibe' and Its Extended Universe",
    "date": "2026-10-20T18:08:24.219053",
    "duration_sec": 1405.89,
    "duration_min": 23.43,
    "video_file": "podcast_ep6_20261020_175123.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Flex Your Style: Decoding the Lingo of Fashion, Drip & Aesthetic",
    "date": "2026-10-21T18:17:09.629191",
    "duration_sec": 1333.49,
    "duration_min": 22.22,
    "video_file": "podcast_ep7_20261021_175723.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "From 'Boujee' to 'Snatched': Level Up Your Luxury & Style Vocabulary",
    "date": "2026-10-22T18:17:29.252239",
    "duration_sec": 1412.06,
    "duration_min": 23.53,
    "video_file": "podcast_ep8_20261022_175404.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "From 'Cap' to 'No Cap': Unpacking the Truths and Lies of Streetwise Authenticity",
    "date": "2026-10-23T18:02:36.213598",
    "duration_sec": 1312.41,
    "duration_min": 21.87,
    "video_file": "podcast_ep9_20261023_174802.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "From 'CEO of' to 'It's giving': Mastering the Meta-Lingo of Online Personas",
    "date": "2026-10-24T16:54:58.595587",
    "duration_sec": 1410.65,
    "duration_min": 23.51,
    "video_file": "podcast_ep10_20261024_162847.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "The Art of the Side-Eye: Reading Between the Lines with Subtle Slang",
    "date": "2026-10-25T17:26:48.522757",
    "duration_sec": 1409.16,
    "duration_min": 23.49,
    "video_file": "podcast_ep11_20261025_170021.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "From 'Snack' to 'Main Character': Mastering the Lingo of Attraction & Confidence",
    "date": "2026-10-26T19:31:42.362131",
    "duration_sec": 1350.36,
    "duration_min": 22.51,
    "video_file": "podcast_ep12_20261026_190511.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "The Real Talk: Unpacking 'The Lingo of Real Life' & How to Sound Legit",
    "date": "2026-10-27T19:32:43.694163",
    "duration_sec": 1396.65,
    "duration_min": 23.28,
    "video_file": "podcast_ep13_20261027_190352.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "The Shade Room Unlocked: Decoding Sarcasm, Wit, and the Art of the Subtle Burn",
    "date": "2026-10-28T19:06:36.436104",
    "duration_sec": 1303.68,
    "duration_min": 21.73,
    "video_file": "podcast_ep14_20261028_184307.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "The Unspoken Rules: Decoding Micro-Expressions and Body Language Lingo",
    "date": "2026-10-29T19:13:45.514733",
    "duration_sec": 1368.26,
    "duration_min": 22.8,
    "video_file": "podcast_ep15_20261029_185117.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "From 'Lowkey' to 'Highkey': Mastering the Art of Subtle & Bold Expression",
    "date": "2026-10-30T18:49:16.222554",
    "duration_sec": 1385.66,
    "duration_min": 23.09,
    "video_file": "podcast_ep16_20261030_182832.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "From 'Rent Free' to 'Living Rent Free': Unpacking Obsessive Thoughts & Social Media Stalking Lingo",
    "date": "2026-10-31T17:49:50.210951",
    "duration_sec": 1364.42,
    "duration_min": 22.74,
    "video_file": "podcast_ep17_20261031_173356.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "From 'It's Giving' to 'On God': Mastering the Nuances of Modern Affirmations & Authenticity",
    "date": "2026-11-01T18:38:04.841668",
    "duration_sec": 1306.8,
    "duration_min": 21.78,
    "video_file": "podcast_ep18_20261101_181939.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "Beyond the Drip: Decoding the Lingo of 'The Grind' & Hustle Culture",
    "date": "2026-11-02T22:32:17.826751",
    "duration_sec": 1345.56,
    "duration_min": 22.43,
    "video_file": "podcast_ep19_20261102_221349.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "From 'Bet' to 'Valid': Mastering the Nuances of Agreement and Acknowledgment in Urban English",
    "date": "2026-11-03T20:21:17.490442",
    "duration_sec": 1433.81,
    "duration_min": 23.9,
    "video_file": "podcast_ep20_20261103_200033.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "From 'Side Hustle' to 'Side Eye': Navigating the Nuances of Double Meanings in Urban English",
    "date": "2026-11-04T20:37:00.966313",
    "duration_sec": 1398.82,
    "duration_min": 23.31,
    "video_file": "podcast_ep21_20261104_202040.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "From 'IYKYK' to 'The Realness': Unpacking Authenticity & Real Talk in Urban Lingo",
    "date": "2026-11-05T20:50:34.816929",
    "duration_sec": 1370.06,
    "duration_min": 22.83,
    "video_file": "podcast_ep22_20261105_203046.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "From 'IYKYK' to 'Vibe Check': Navigating the Subtle Art of Social Cues",
    "date": "2026-11-06T20:13:44.498627",
    "duration_sec": 1346.86,
    "duration_min": 22.45,
    "video_file": "podcast_ep23_20261106_195412.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "Flex Your Flows: Mastering the Art of Smooth Talk & Impromptu Rhymes",
    "date": "2026-11-07T18:15:21.827961",
    "duration_sec": 1422.26,
    "duration_min": 23.7,
    "video_file": "podcast_ep24_20261107_175824.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "From 'Salty' to 'Shook': Mastering the Emotional Rollercoaster of Modern Reactions",
    "date": "2026-11-08T18:35:47.015821",
    "duration_sec": 1319.09,
    "duration_min": 21.98,
    "video_file": "podcast_ep25_20261108_181621.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "From 'IYKYK' to 'It's Giving': The Unwritten Rules of Internet Speak",
    "date": "2026-11-09T23:12:08.682779",
    "duration_sec": 1327.82,
    "duration_min": 22.13,
    "video_file": "podcast_ep26_20261109_225539.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "From 'Gaslight' to 'Girlboss': Unpacking the Power Dynamics of Modern Lingo",
    "date": "2026-11-10T20:39:12.326008",
    "duration_sec": 1286.45,
    "duration_min": 21.44,
    "video_file": "podcast_ep27_20261110_202128.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "From 'Main Character' to 'Villain Era': Mastering Your Narrative with Modern Self-Labeling",
    "date": "2026-11-11T20:24:31.617622",
    "duration_sec": 1353.34,
    "duration_min": 22.56,
    "video_file": "podcast_ep28_20261111_200439.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "From 'On Read' to 'Soft Launch': Decoding the Latest Relationship & Social Media Codes",
    "date": "2026-11-12T20:55:10.191500",
    "duration_sec": 1357.1,
    "duration_min": 22.62,
    "video_file": "podcast_ep29_20261112_204158.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "From 'Spill the Tea' to 'Take the L': Mastering the Lingo of Letting Go & Moving On",
    "date": "2026-11-13T20:39:01.919453",
    "duration_sec": 1292.16,
    "duration_min": 21.54,
    "video_file": "podcast_ep30_20261113_202421.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "From 'rizz' to 'delulu': Mastering the Art of Online Persona & Delusional Confidence",
    "date": "2026-11-14T18:57:35.551234",
    "duration_sec": 1373.57,
    "duration_min": 22.89,
    "video_file": "podcast_ep31_20261114_184104.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "From 'IYKYK' to 'Bet That': Mastering the Art of Subtle Agreements & Understated Confidence",
    "date": "2026-11-15T19:33:12.377645",
    "duration_sec": 1301.81,
    "duration_min": 21.7,
    "video_file": "podcast_ep32_20261115_191826.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "From 'Sus' to 'Big Yikes': Navigating the Nuances of Suspicion and Cringe in Urban English",
    "date": "2026-11-16T23:04:13.222437",
    "duration_sec": 1354.17,
    "duration_min": 22.57,
    "video_file": "podcast_ep33_20261116_224817.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "From 'FOMO' to 'JOMO': Mastering the Art of Digital Presence & Real-Life Balance",
    "date": "2026-11-17T21:52:28.052154",
    "duration_sec": 1333.2,
    "duration_min": 22.22,
    "video_file": "podcast_ep34_20261117_213646.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "From 'Ghosting' to 'Breadcrumbing': Navigating Modern Dating's Digital Minefield",
    "date": "2026-11-18T21:31:49.885139",
    "duration_sec": 1303.94,
    "duration_min": 21.73,
    "video_file": "podcast_ep35_20261118_211218.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "The Art of the 'Soft Launch' & Other Stealthy Social Moves",
    "date": "2026-11-19T21:34:11.478534",
    "duration_sec": 1268.23,
    "duration_min": 21.14,
    "video_file": "podcast_ep36_20261119_211600.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "From 'IYKYK' to 'It's Giving Vibes': Decoding the Unspoken Language of Cool",
    "date": "2026-11-20T21:14:41.311568",
    "duration_sec": 1303.65,
    "duration_min": 21.73,
    "video_file": "podcast_ep37_20261120_205843.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "From 'Simp' to 'Pick Me': Decoding Modern Relationship Dynamics & Labeling Lingo",
    "date": "2026-11-21T20:12:37.025965",
    "duration_sec": 1344.1,
    "duration_min": 22.4,
    "video_file": "podcast_ep38_20261121_195924.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "From 'Boujee' to 'Basic': Decoding the Spectrum of Lifestyle & Aspiration Lingo",
    "date": "2026-11-22T20:32:18.231830",
    "duration_sec": 1372.37,
    "duration_min": 22.87,
    "video_file": "podcast_ep39_20261122_201338.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "From 'Cap' to 'No Cap': Mastering Authenticity in the Age of Authenticity",
    "date": "2026-11-24T00:55:09.280714",
    "duration_sec": 1314.12,
    "duration_min": 21.9,
    "video_file": "podcast_ep40_20261124_003941.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "From 'Vibe Check' to 'Spill the Tea': Navigating the Nuances of Social Dynamics & Gossip",
    "date": "2026-11-24T23:13:44.547845",
    "duration_sec": 1321.49,
    "duration_min": 22.02,
    "video_file": "podcast_ep41_20261124_225750.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "Slang Natives Use That Textbooks Ignore",
    "date": "2026-11-25T22:30:05.476676",
    "duration_sec": 1352.95,
    "duration_min": 22.55,
    "video_file": "podcast_ep42_20261125_221450.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "From 'No Hard Feelings' to 'Zero Chill': Navigating the Spectrum of Reactions",
    "date": "2026-11-26T22:22:49.165035",
    "duration_sec": 1273.44,
    "duration_min": 21.22,
    "video_file": "podcast_ep43_20261126_221122.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 44,
    "topic": "From 'Glow Up' to 'Self-Care Era': Mastering the Language of Personal Transformation",
    "date": "2026-11-27T22:06:43.348278",
    "duration_sec": 1280.69,
    "duration_min": 21.34,
    "video_file": "podcast_ep44_20261127_215128.mp4",
    "platform": "None"
  },
  {
    "episode": 45,
    "topic": "From 'IYKYK' to 'Spill the Authenticity': Unpacking the Nuances of Truth and White Lies in Urban English",
    "date": "2026-11-28T21:00:47.918101",
    "duration_sec": 1273.41,
    "duration_min": 21.22,
    "video_file": "podcast_ep45_20261128_204856.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "From 'Main Character' to 'Main Event': Owning Your Narrative & Making Your Mark",
    "date": "2026-11-29T21:27:48.104420",
    "duration_sec": 1379.38,
    "duration_min": 22.99,
    "video_file": "podcast_ep46_20261129_211212.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "From 'Chef's Kiss' to 'Low-Key Flex': Mastering Subtle Compliments & Understated Brags",
    "date": "2026-12-01T04:00:17.855248",
    "duration_sec": 1445.59,
    "duration_min": 24.09,
    "video_file": "podcast_ep47_20261201_034015.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "From 'Rent Free' to 'Living Your Best Life': Mastering the Lingo of Mindset & Manifestation",
    "date": "2026-12-02T11:56:40.188359",
    "duration_sec": 1344.48,
    "duration_min": 22.41,
    "video_file": "podcast_ep48_20261202_114140.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "The Most Ridiculous English Idioms",
    "date": "2026-12-03T15:57:51.690951",
    "duration_sec": 1358.23,
    "duration_min": 22.64,
    "video_file": "podcast_ep49_20261203_154336.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "From 'Unalive' to 'Era': Decoding the Language of Modern Exaggeration & Dramatic Narratives",
    "date": "2026-12-04T21:41:31.730003",
    "duration_sec": 1439.54,
    "duration_min": 23.99,
    "video_file": "podcast_ep50_20261204_212508.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "From 'Bet' to 'Big Mood': Mastering the Art of Understated Affirmation & Relatable Vibes",
    "date": "2026-12-05T21:32:15.277838",
    "duration_sec": 1450.2,
    "duration_min": 24.17,
    "video_file": "podcast_ep51_20261205_211235.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "From 'Catch Flights' to 'Catching Feelings': Navigating the Lingo of Journeys, Both Literal and Emotional",
    "date": "2026-12-06T21:28:30.336923",
    "duration_sec": 1368.65,
    "duration_min": 22.81,
    "video_file": "podcast_ep52_20261206_210931.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "From 'Situationship' to 'Situationship-Proof': Navigating the Gray Areas of Modern Romance",
    "date": "2026-12-08T03:02:13.846936",
    "duration_sec": 1437.36,
    "duration_min": 23.96,
    "video_file": "podcast_ep53_20261208_025052.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "From 'IYKYK' to 'No BS': Decoding the Art of Honest & Understated Communication",
    "date": "2026-12-09T00:16:53.873177",
    "duration_sec": 1392.6,
    "duration_min": 23.21,
    "video_file": "podcast_ep54_20261208_235802.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "From 'Bougie' to 'Basic Bitch': Navigating the Lingo of Lifestyle & Social Climbing",
    "date": "2026-12-10T04:17:50.011397",
    "duration_sec": 1286.83,
    "duration_min": 21.45,
    "video_file": "podcast_ep55_20261210_035918.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "From 'It's Giving Vibes' to 'That's Wild': Decoding the Spectrum of Reactions and Unfiltered Opinions",
    "date": "2026-12-11T06:48:01.750699",
    "duration_sec": 1445.57,
    "duration_min": 24.09,
    "video_file": "podcast_ep56_20261211_062806.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "From 'Main Character Energy' to 'Director's Cut': Owning Your Narrative & Scripting Your Success",
    "date": "2026-12-12T06:43:08.441630",
    "duration_sec": 1255.63,
    "duration_min": 20.93,
    "video_file": "podcast_ep57_20261212_062527.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "From 'Gaslight' to 'Gatekeep': Unpacking the Darker Side of Internet Lingo",
    "date": "2026-12-13T05:26:43.136564",
    "duration_sec": 1354.27,
    "duration_min": 22.57,
    "video_file": "podcast_ep58_20261213_050730.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "From 'Side Eye' to 'Spill It': Mastering the Art of Nuanced Social Cues & Undercover Gossip",
    "date": "2026-12-14T04:34:02.709467",
    "duration_sec": 1396.85,
    "duration_min": 23.28,
    "video_file": "podcast_ep59_20261214_041417.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "From 'Bet' to 'Bussin': Mastering the Language of Approval & Deliciousness",
    "date": "2026-12-15T10:54:57.551653",
    "duration_sec": 1372.34,
    "duration_min": 22.87,
    "video_file": "podcast_ep60_20261215_104034.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "From 'Late Bloomer' to 'Level Up': Mastering the Pace of Personal Growth",
    "date": "2026-12-16T06:35:23.715711",
    "duration_sec": 1233.12,
    "duration_min": 20.55,
    "video_file": "podcast_ep61_20261216_062357.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "From 'It's Giving' to 'It's Giving Everything': Mastering the Art of Nuanced Expression",
    "date": "2026-12-16T22:02:09.708666",
    "duration_sec": 1400.78,
    "duration_min": 23.35,
    "video_file": "podcast_ep62_20261216_214915.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "From 'Drip' to 'Snatched': Mastering the Lingo of Style, Confidence, and Instant Impact",
    "date": "2026-12-17T18:31:31.577272",
    "duration_sec": 1330.65,
    "duration_min": 22.18,
    "video_file": "podcast_ep63_20261217_181600.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "From 'The Timeline' to 'In My Bag': Mastering Your Digital Reputation & Personal Power",
    "date": "2026-12-18T18:15:58.577152",
    "duration_sec": 1322.64,
    "duration_min": 22.04,
    "video_file": "podcast_ep64_20261218_180106.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "From 'Touch Grass' to 'Unplugged': Reclaiming Your Real Life in a Digital World",
    "date": "2026-12-19T17:43:37.746857",
    "duration_sec": 1229.16,
    "duration_min": 20.49,
    "video_file": "podcast_ep65_20261219_172952.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "City Life & Subway Etiquette",
    "date": "2026-12-20T17:53:27.597381",
    "duration_sec": 1355.86,
    "duration_min": 22.6,
    "video_file": "podcast_ep66_20261220_173900.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "From 'Main Character' to 'Underdog Arc': Navigating Success, Setbacks, and the Comeback",
    "date": "2026-12-21T21:50:27.840968",
    "duration_sec": 1247.18,
    "duration_min": 20.79,
    "video_file": "podcast_ep67_20261221_213239.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "From 'It's Giving Vibes' to 'That's a Mood': Decoding Today's Emotional Lexicon",
    "date": "2026-12-22T20:09:21.773320",
    "duration_sec": 1271.76,
    "duration_min": 21.2,
    "video_file": "podcast_ep68_20261222_195109.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "From 'Simp' to 'King': Navigating the Shifting Sands of Respect & Relationships",
    "date": "2026-12-23T19:51:25.174626",
    "duration_sec": 1356.0,
    "duration_min": 22.6,
    "video_file": "podcast_ep69_20261223_193215.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "From 'It's Giving Ghosted' to 'The ick': Navigating Modern Dating's Wildest Turns",
    "date": "2026-12-24T19:41:40.278457",
    "duration_sec": 1278.91,
    "duration_min": 21.32,
    "video_file": "podcast_ep70_20261224_192712.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "From 'Ghosted' to 'The ick': Navigating Modern Dating's Wildest Turns",
    "date": "2026-12-25T19:32:42.717617",
    "duration_sec": 1304.38,
    "duration_min": 21.74,
    "video_file": "podcast_ep71_20261225_191433.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "From 'NPC' to 'Woke': Decoding Digital Archetypes & Real-World Reactions",
    "date": "2026-12-26T18:13:03.712928",
    "duration_sec": 1407.31,
    "duration_min": 23.46,
    "video_file": "podcast_ep72_20261226_175716.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "From 'It's Giving ✨' to 'That's a Vibe Check' ✅: Mastering the Art of Expressing Subtle Approval & Disapproval",
    "date": "2026-12-27T18:41:23.278411",
    "duration_sec": 1349.35,
    "duration_min": 22.49,
    "video_file": "podcast_ep73_20261227_182348.mp4",
    "platform": "None"
  },
  {
    "episode": 74,
    "topic": "From 'Cap' to 'No Cap': Navigating Truth, Lies, and the Art of the Real Talk",
    "date": "2026-12-28T23:36:11.897622",
    "duration_sec": 1339.8,
    "duration_min": 22.33,
    "video_file": "podcast_ep74_20261228_232101.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "From 'Delulu' to 'Manifesting Magic': Mastering the Art of Positive Delusion & Reality Bending",
    "date": "2026-12-29T20:59:48.857016",
    "duration_sec": 1303.87,
    "duration_min": 21.73,
    "video_file": "podcast_ep75_20261229_204019.mp4",
    "platform": "None"
  },
  {
    "episode": 76,
    "topic": "From 'Era' to 'Era-Defining': Mastering the Lingo of Personal Journeys & Milestones",
    "date": "2026-12-30T22:12:38.263142",
    "duration_sec": 1367.49,
    "duration_min": 22.79,
    "video_file": "podcast_ep76_20261230_215740.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "From 'IYKYK' to 'Bet': Mastering Understated Confidence & The Art of the Subtle Win",
    "date": "2026-12-31T20:42:25.919576",
    "duration_sec": 1392.12,
    "duration_min": 23.2,
    "video_file": "podcast_ep77_20261231_202737.mp4",
    "platform": "None"
  },
  {
    "episode": 78,
    "topic": "From 'Sus' to 'Slay': Decoding the Nuances of Modern Approval and Suspicion",
    "date": "2027-01-01T20:55:14.019215",
    "duration_sec": 1354.56,
    "duration_min": 22.58,
    "video_file": "podcast_ep78_20270101_204323.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
