/**
 * lunarSilverStar.js
 * Credits data for the Lunar: The Silver Star documentary.
 *
 * Requires credits.js (helpers: setVideoName, addSubheader, addCreditToSection)
 */

/* global setVideoName, addSubheader, addCreditToSection */

(function initLunarSilverStarCredits() {
  // Header title shown under ATRYS.YT
  setVideoName("LUNAR: THE SILVER STAR — Sources & Credits");

  /* =========================
     On-screen credits section
     ========================= */

  addCreditToSection("on-screen", {
    title: "A Documentary by ATRYS.YT",
    description: "Independent video essay and historical breakdown.",
    attributionText:
      "All third‑party materials are used for commentary, criticism, education, and historical analysis. All trademarks and copyrights remain the property of their respective owners.",
    source: "https://www.youtube.com/@ATRYSYT",
  });

  addCreditToSection("on-screen", {
    title: "Written, Researched & Narrated by",
    description: "ATRYS.YT",
    attributionText: "Script, research, and voiceover performed by ATRYS.YT.",
    source: "https://www.youtube.com/@ATRYSYT",
  });

  addCreditToSection("on-screen", {
    title: "Edited & Produced by",
    description: "ATRYS.YT",
    attributionText: "Editing, assembly, and final production by ATRYS.YT.",
    source: "https://www.youtube.com/@ATRYSYT",
  });

  addSubheader(
    "on-screen",
    "Fair Use Materials (Commentary, Criticism, Education)"
  );

  addCreditToSection("on-screen", {
    title: "Magazine scans, manuals, and strategy guide excerpts",
    description:
      "Limited cropped excerpts shown for analysis of historical context, marketing, reviews, and development commentary.",
    attributionText:
      "Excerpts are presented in limited portions and are transformed through narration and editing. Original print/scan copyrights remain with their respective rights holders.",
    source: "https://segaretro.org/Lunar:_The_Silver_Star/Magazine_articles",
  });

  addCreditToSection("on-screen", {
    title: "Game cover art and product imagery",
    description:
      "Box art / cover images shown to identify releases and editions being discussed (Sega CD/Mega CD, Saturn, PlayStation, GBA, PSP, etc.).",
    attributionText:
      "Cover art is used as identification and historical reference under fair use for commentary/education; all rights remain with the original rights holders.",
    source:
      "https://gamesdb.launchbox-app.com/games/images/4798-lunar-the-silver-star",
  });

  addCreditToSection("on-screen", {
    title: "In-game footage & disc bonus features",
    description:
      "Gameplay clips and bonus feature footage captured for analysis and historical documentation.",
    attributionText:
      "Captured/ripped from retail game discs and hardware/software playback for commentary, criticism, education, and archival reference. No third‑party enhancement uploaders are credited; all underlying rights remain with the original rights holders.",
    source: "https://segaretro.org/Lunar:_The_Silver_Star/Magazine_articles",
  });

  addCreditToSection("on-screen", {
    title: "Archival promotional video excerpts",
    description:
      "Sega Mega CD promotional video footage used to illustrate era marketing and platform positioning.",
    attributionText:
      "Short excerpts are used for commentary and historical documentation; rights remain with their respective owners.",
    source: "https://archive.org/details/Sega-MegaCD-Promo-Video-1993",
  });

  addCreditToSection("on-screen", {
    title: "Commercial excerpts (Dragon Quest & Final Fantasy)",
    description:
      "Japanese commercial clips shown briefly for historical comparison and discussion of the era’s RPG marketing.",
    attributionText:
      "Short portions are used for commentary and education; all rights remain with their respective owners.",
    source: "https://archive.org/details/square-enix-commercial-pack",
  });

  addCreditToSection("on-screen", {
    title: "In-game and bonus disc footage ('Making Of' feature)",
    description:
      "Footage captured directly from original game discs and bonus materials for analysis and historical documentation.",
    attributionText:
      "Captured from original retail game/bonus discs. No third-party enhancement source is credited, as the underlying footage remains copyrighted and enhancement alone does not constitute original authorship. Used under fair use for commentary, criticism, and education.",
    source: "Original retail game media (disc capture)",
  });

  addSubheader("on-screen", "Logos (Trademark / Identifier Use)");

  addCreditToSection("on-screen", {
    title: "Lunar series logo",
    description: "Series identifier shown during discussion of the franchise.",
    attributionText:
      "Logo used for identification and commentary; trademark remains with its owner.",
    source: "https://en.wikipedia.org/w/index.php?curid=20689780",
  });

  addCreditToSection("on-screen", {
    title: "Sega CD / Mega CD logos",
    description:
      "Platform identifier logos used to label the add-on being discussed.",
    attributionText:
      "Logos used as identifiers; trademarks remain with their respective owners. Where applicable, the original file page includes the stated license and/or source attribution.",
    source: "https://commons.wikimedia.org/w/index.php?curid=118121084",
  });

  addCreditToSection("on-screen", {
    title: "Game Arts / Studio Alex / Working Designs logos",
    description:
      "Company identifiers used when discussing development, publishing, and localization.",
    attributionText:
      "Logos used as identifiers; trademarks remain with their respective owners. Wikimedia Commons items follow the license shown on the file page.",
    source: "https://segaretro.org/File:WorkingDesigns_logo.png",
  });

  addSubheader("on-screen", "Notes");

  addCreditToSection("on-screen", {
    title: "Corrections / Rights Holder Requests",
    description:
      "If you are a rights holder and would like a correction, additional credit, or removal of a specific asset, please contact ATRYS.YT.",
    attributionText:
      "This page documents sources used in the video; it is not legal advice.",
    source: "https://www.youtube.com/@ATRYSYT",
  });

  /* =========================
     Information sources section
     ========================= */

  addSubheader("information", "Magazine Articles & Reviews (Scans)");

  addCreditToSection("information", {
    title: "Lunar Article Scans Index (Sega Retro)",
    description:
      "Compilation page used to locate magazine references for Lunar: The Silver Star.",
    attributionText:
      "Reference index used to find specific issues/pages cited in the video.",
    source: "https://segaretro.org/Lunar:_The_Silver_Star/Magazine_articles",
  });

  addCreditToSection("information", {
    title: "BEEP! Mega Drive (JP) — July 1992",
    description:
      "Column noting release context; includes developer scoring / impressions.",
    attributionText:
      "Used for historical contemporaneous commentary and scoring references.",
    source:
      "https://segaretro.org/index.php?title=File:BeepMD_JP_1992-07.pdf&page=35",
  });

  addCreditToSection("information", {
    title: "GamePro Issue 53 (US)",
    description: "Preview article.",
    attributionText:
      "Used as a contemporaneous English-language preview reference.",
    source:
      "https://segaretro.org/index.php?title=File:GamePro_US_053.pdf&page=107",
  });

  addCreditToSection("information", {
    title: "GamePro Issue 54 (US)",
    description: "Two-page review.",
    attributionText:
      "Used as a contemporaneous English-language review reference.",
    source:
      "https://segaretro.org/index.php?title=File:GamePro_US_054.pdf&page=258",
  });

  addCreditToSection("information", {
    title: "Sega Zone (UK) — Feb 1994, Issue 16",
    description: "Three-page review.",
    attributionText: "Used as a UK-region review reference (scan).",
    source: "https://segaretro.org/File:SegaZone_UK_16.pdf",
  });

  addCreditToSection("information", {
    title: "Mean Machines Sega (UK) — Issue 17",
    description: "Three-page review.",
    attributionText: "Used as a UK-region review reference (scan).",
    source: "https://segaretro.org/File:MeanMachinesSega17UK.pdf",
  });

  addCreditToSection("information", {
    title: "Game Players (US) — Feb 1994",
    description: "One-page review.",
    attributionText: "Used as a US-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:GamePlayers_US_0702.pdf&page=85",
  });

  addCreditToSection("information", {
    title: "Video Games (US) — Issue 61",
    description: "One-page review.",
    attributionText: "Used as a US-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:VideoGames_US_61.pdf&page=62",
  });

  addCreditToSection("information", {
    title: "Sega Power (UK) — March 1994, Issue 52",
    description: "Two-page review.",
    attributionText: "Used as a UK-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:SegaPower_UK_52.pdf&page=62",
  });

  addCreditToSection("information", {
    title: "Mega (UK) — March 1994, Issue 18",
    description: "Two-page review.",
    attributionText: "Used as a UK-region review reference (scan).",
    source: "https://segaretro.org/index.php?title=File:Mega_UK_18.pdf&page=37",
  });

  addCreditToSection("information", {
    title: "Mega Power (UK) — March 1994, Issue 8",
    description: "Two-page review.",
    attributionText: "Used as a UK-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:MegaPower_UK_08.pdf&page=78",
  });

  addCreditToSection("information", {
    title: "Mega Tech (UK) — March 1994, Issue 27",
    description: "Three-page review.",
    attributionText: "Used as a UK-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:MegaTech_UK_27.pdf&page=38",
  });

  addCreditToSection("information", {
    title: "Video Games (DE) — March 1994",
    description: "One-page review.",
    attributionText: "Used as a German-region review reference (scan).",
    source: "https://segaretro.org/File:VideoGames_DE_1994-03.pdf",
  });

  addCreditToSection("information", {
    title: "Edge (UK) — April 1994, Issue 7",
    description: "One-page review.",
    attributionText: "Used as a UK-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:Edge_UK_007.pdf&page=75",
  });

  addCreditToSection("information", {
    title: "Game Informer — March/April 1994, Issue 15",
    description: "Two-page review.",
    attributionText: "Used as a US-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:GameInformer_US_015.pdf&page=18",
  });

  addCreditToSection("information", {
    title: "Consoles+ (FR) — April 1994, Issue 31",
    description: "Small review callout.",
    attributionText: "Used as a French-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:ConsolesPlus_FR_031.pdf&page=144",
  });

  addCreditToSection("information", {
    title: "Joypad (FR) — June 1994, Issue 32",
    description: "One-page review.",
    attributionText: "Used as a French-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:Joypad_FR_032.pdf&page=59",
  });

  addCreditToSection("information", {
    title: "Wiz (IL) — May 1994, Issue 38",
    description: "One-page review.",
    attributionText: "Used as an Israel-region review reference (scan).",
    source: "https://segaretro.org/index.php?title=File:Wiz_IL_038.pdf&page=1",
  });

  addCreditToSection("information", {
    title: "Mega Force (FR) — July 1994, Issue 30",
    description: "Two-page review.",
    attributionText: "Used as a French-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:MegaForce_FR_30.pdf&page=90",
  });

  addCreditToSection("information", {
    title: "Super Game Power (BR) — October 1994, Issue 7",
    description: "Six-page review.",
    attributionText: "Used as a Brazil-region review reference (scan).",
    source:
      "https://segaretro.org/index.php?title=File:SuperGamePower_BR_007.pdf&page=68",
  });

  addSubheader("information", "Manuals & Strategy Guides");

  addCreditToSection("information", {
    title: "Japan Mega CD Manual",
    description: "Game manual scan / PDF (archival reference).",
    attributionText:
      "Used for original Japanese documentation, comparison, and credits/context.",
    source: "https://segaretro.org/File:LunarTheSilverStar_MCD_JP_manual.pdf",
  });

  addCreditToSection("information", {
    title: "Official Working Designs Strategy Guide (English version)",
    description: "Official guide / scan (archival reference).",
    attributionText:
      "Used for documentation details and reference to localization-era materials.",
    source:
      "https://archive.org/details/LunarSilverStarStoryCompleteWorkingDesignsOfficialGuide",
  });

  addCreditToSection("information", {
    title: "Lunar — Silver Star Story Complete Manual (USA)",
    description: "Manual scan / PDF including interviews and color images.",
    attributionText:
      "Used for manual text, interviews, and release documentation details.",
    source:
      "https://www.videogamemanual.com/ps1/Lunar%20-%20Silver%20Star%20Story%20Complete%20(USA).pdf",
  });

  addCreditToSection("information", {
    title:
      "Silver Star Story Complete Manual (scan, easier-to-read interviews)",
    description:
      "Alternate manual scan used for readability of interview pages.",
    attributionText:
      "Used to read and quote interview excerpts accurately (scan quality reference).",
    source: "https://archive.org/details/img-20221007-0007",
  });

  addCreditToSection("information", {
    title: "Silver Star Harmony — Prima Official Guide (PSP)",
    description: "Guide scan used for brief, cropped, transformative excerpts.",
    attributionText:
      "Shown in limited portions for commentary and education; original rights remain with the rights holder.",
    source:
      "https://archive.org/details/lunarsilverstarharmonyprimaofficialguidepsp/page/n37/mode/2up",
  });

  addSubheader("information", "Interviews & Profiles");

  addCreditToSection("information", {
    title: "Game Preservation Society — Yoichi Miyaji Profile",
    description:
      "Profile page used for biographical context and career statements.",
    attributionText:
      "Used as a reference for Miyaji’s background and work history details.",
    source: "https://www.gamepres.org/en/media/honorary/miyaji/",
  });

  addCreditToSection("information", {
    title: "Shmuplations — July 1992 Interview Translation (BEEP! Mega Drive)",
    description:
      "English translation of a Japanese interview (BEEP! Mega Drive, July 1992).",
    attributionText:
      "Used for translated quotes and development commentary reference.",
    source: "https://shmuplations.com/lunar/",
  });

  addCreditToSection("information", {
    title: "Toshiyuki Kubooka Interview (Lunar-Net, Aug 2005)",
    description:
      "Interview discussing art/design background and perspective around the Dragon Song era.",
    attributionText: "Used for creator commentary and retrospective context.",
    source: "https://www.lunar-net.com/interviews/kubooka.php",
  });

  addCreditToSection("information", {
    title: "Carpe Ludum — Lunar 30th Anniversary Interview (Kei Shigema)",
    description:
      "Interview used for development insights and narrative/worldbuilding perspective.",
    attributionText:
      "Used for direct developer commentary and retrospective context.",
    source: "https://www.carpeludum.com/lunar-30th-interview-1-kei-shigema/",
  });

  addCreditToSection("information", {
    title: "Carpe Ludum — Lunar 30th Anniversary Interview (Noriyuki Iwadare)",
    description:
      "Interview used for music/composition insights and series history perspective.",
    attributionText:
      "Used for direct composer commentary and retrospective context.",
    source:
      "https://www.carpeludum.com/lunar-30th-interview-2-noriyuki-iwadare/",
  });

  addCreditToSection("information", {
    title: "Original game footage source note",
    description:
      "Clarification regarding in-game and bonus feature footage used throughout the documentary.",
    attributionText:
      "All gameplay, cutscene, and bonus feature footage was ripped directly from original retail game discs by the creator for purposes of analysis and documentation. No third-party uploaders are credited.",
    source: "Original retail game media (disc capture)",
  });

  addSubheader(
    "information",
    "General Reference (CC BY-SA / Site Licenses Apply)"
  );

  addCreditToSection("information", {
    title: "Studio Alex (Wikipedia)",
    description:
      "Background reference for company history and legal disputes referenced in the documentary.",
    attributionText:
      "Wikipedia content is available under the Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0) license; used here as a high-level reference with attribution to the article and its revision history.",
    source: "https://en.wikipedia.org/wiki/Studio_Alex",
  });

  addCreditToSection("information", {
    title: "Working Designs (Wikipedia)",
    description:
      "Company background reference for localization/publishing context.",
    attributionText:
      "Wikipedia content is available under the Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0) license; used here as a high-level reference with attribution to the article and its revision history.",
    source: "https://en.wikipedia.org/wiki/Working_Designs",
  });

  addSubheader("information", "Reviews, Lists, and Databases");

  addCreditToSection("information", {
    title: "IGN — Top 25 Games of All Time (June 2000)",
    description: "Referenced as a contemporary-style list context source.",
    attributionText:
      "Used as a citation for list placement/context; all rights remain with IGN.",
    source:
      "https://www.ign.com/articles/2000/06/06/top-25-games-of-all-time-21-25",
  });

  addCreditToSection("information", {
    title: "RPGFan — Lunar Legend Review",
    description: "Review reference for Lunar Legend (GBA).",
    attributionText:
      "Used as a review citation; all rights remain with RPGFan.",
    source: "https://www.rpgfan.com/review/lunar-legend-2/",
  });

  addCreditToSection("information", {
    title: "RPGFan — Lunar: Silver Star Harmony Review",
    description: "Review reference for Silver Star Harmony (PSP).",
    attributionText:
      "Used as a review citation; all rights remain with RPGFan.",
    source: "https://www.rpgfan.com/review/lunar-silver-star-harmony-2/",
  });

  addCreditToSection("information", {
    title: "RPGamer — Lunar: Silver Star Harmony Review",
    description: "Review reference for Silver Star Harmony (PSP).",
    attributionText:
      "Used as a review citation; all rights remain with RPGamer.",
    source:
      "https://archive.rpgamer.com/games/lunar/lunarhotss/reviews/lunarhotssstrev1.html",
  });

  addSubheader("information", "Images & Box Art (Identification / Fair Use)");

  addCreditToSection("information", {
    title: "Sonic CD — US Cover Art",
    description:
      "Cover art used as a visual identifier during Sega CD context discussion.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners. Images hosted by LaunchBox Games Database.",
    source: "https://gamesdb.launchbox-app.com/games/images/125-sonic-cd",
  });

  addCreditToSection("information", {
    title: "Lunar: The Silver Star — Sega CD / Mega CD Cover Art",
    description:
      "Cover art used as a visual identifier for the original release.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners. Images hosted by LaunchBox Games Database.",
    source:
      "https://gamesdb.launchbox-app.com/games/images/4798-lunar-the-silver-star",
  });

  addCreditToSection("information", {
    title: "Lunar: Eternal Blue — Box Art",
    description:
      "Cover art used as a visual identifier for the sequel being referenced.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners. Images hosted by LaunchBox Games Database.",
    source:
      "https://gamesdb.launchbox-app.com/games/details/4797-lunar-eternal-blue",
  });

  addCreditToSection("information", {
    title:
      "Lunar: The Silver Star Story Complete — PS1 Cover (The Cover Project)",
    description: "Jewel case cover image used as a release identifier.",
    attributionText:
      "Cover image used under fair use for commentary/education; all rights remain with their owners.",
    source: "https://www.thecoverproject.net/view.php?game_id=6696",
  });

  addCreditToSection("information", {
    title: "Phantasy Star series — Box Art (US)",
    description: "Box art used for brief historical comparison/context.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners.",
    source: "https://segaretro.org/File:PhantasyStar_SMS_US_cover.jpg",
  });

  addCreditToSection("information", {
    title: "Phantasy Star II — Box Art",
    description: "Box art used for brief historical comparison/context.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners. Images hosted by LaunchBox Games Database.",
    source:
      "https://gamesdb.launchbox-app.com/games/images/655-phantasy-star-ii",
  });

  addCreditToSection("information", {
    title: "Phantasy Star III — Box Art",
    description: "Box art used for brief historical comparison/context.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners. Images hosted by LaunchBox Games Database.",
    source:
      "https://gamesdb.launchbox-app.com/games/images/656-phantasy-star-iii-generations-of-doom",
  });

  addCreditToSection("information", {
    title: "Lunar — Sega Saturn Box Art",
    description:
      "Cover image used as a release identifier for the Saturn version.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners. Images hosted by LaunchBox Games Database.",
    source:
      "https://gamesdb.launchbox-app.com/games/images/96543-lunar-silver-star-story",
  });

  addCreditToSection("information", {
    title: "Lunar — Sega Saturn (MPEG Enhanced) release page (Sega Retro)",
    description: "Reference page used for version/edition context.",
    attributionText: "Used as an informational reference and cross-check.",
    source: "https://segaretro.org/Lunar_Silver_Star_Story",
  });

  addCreditToSection("information", {
    title: "Lunar: Silver Star Story Complete — PS1 (JP) Box Art",
    description:
      "Cover image used as a release identifier for the Japanese PlayStation release.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners. Images hosted by LaunchBox Games Database.",
    source:
      "https://gamesdb.launchbox-app.com/games/images/11779-lunar-silver-star-story-complete",
  });

  addCreditToSection("information", {
    title: "Lunar Legend — Game Boy Advance Box Art",
    description:
      "Cover image used as a release identifier for the GBA version.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners. Images hosted by LaunchBox Games Database.",
    source: "https://gamesdb.launchbox-app.com/games/images/3568-lunar-legend",
  });

  addCreditToSection("information", {
    title: "Lunar: Silver Star Harmony — PSP Box Art",
    description:
      "Cover image used as a release identifier for the PSP version.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners. Images hosted by LaunchBox Games Database.",
    source:
      "https://gamesdb.launchbox-app.com/games/images/6802-lunar-silver-star-harmony",
  });

  addCreditToSection("information", {
    title: "Lunar Remastered Collection — Box Art",
    description:
      "Cover image used as an identifier when discussing the remastered collection.",
    attributionText:
      "Cover art used under fair use for commentary/education; all rights remain with their owners. Images hosted by LaunchBox Games Database.",
    source:
      "https://gamesdb.launchbox-app.com/games/details/422821-lunar-remastered-collection",
  });

  addCreditToSection("information", {
    title: "Image: Making of Silver Star Story Complete Disc (MobyGames)",
    description: "Disc image used as a historical/pack-in identifier.",
    attributionText:
      "Image used under fair use for commentary/education; all rights remain with their owners.",
    source:
      "https://www.mobygames.com/game/3903/lunar-silver-star-story-complete/cover/group-7606/cover-35014/",
  });

  addCreditToSection("information", {
    title: 'Footage: "Making Of" Silver Star Story Complete (bonus feature)',
    description:
      "Bonus featurette footage captured from the retail game’s included disc content for educational commentary.",
    attributionText:
      "Ripped/captured directly from the game/disc for analysis and critique. No third‑party enhancement uploaders are credited; all rights remain with the original rights holders.",
    source:
      "https://www.videogamemanual.com/ps1/Lunar%20-%20Silver%20Star%20Story%20Complete%20(USA).pdf",
  });

  addCreditToSection("information", {
    title: "Image: Yoichi Miyaji (MobyGames)",
    description: "Portrait used to identify the creator being discussed.",
    attributionText:
      "Image used under fair use for commentary/education; all rights remain with their owners.",
    source: "https://www.mobygames.com/person/528599/yoichi-miyaji/",
  });

  addSubheader("information", "Platform Logos (File Page Licenses Apply)");

  addCreditToSection("information", {
    title: "Mega CD Logo (Wikimedia Commons file page)",
    description: "Logo used as a platform identifier in the documentary.",
    attributionText:
      "Used under the license shown on the Wikimedia Commons file page.",
    source: "https://commons.wikimedia.org/w/index.php?curid=72668961",
  });

  addCreditToSection("information", {
    title: "PSOne Logo (Wikimedia Commons file page)",
    description: "Logo used as a platform identifier in the documentary.",
    attributionText:
      "Used under the license shown on the Wikimedia Commons file page.",
    source: "https://commons.wikimedia.org/w/index.php?curid=7316702",
  });

  addCreditToSection("information", {
    title: "PSP Logo (Wikimedia Commons file page)",
    description: "Logo used as a platform identifier in the documentary.",
    attributionText:
      "Used under the license shown on the Wikimedia Commons file page.",
    source: "https://commons.wikimedia.org/w/index.php?curid=7329127",
  });

  addCreditToSection("information", {
    title: "GBA Logo (Wikimedia Commons file page)",
    description: "Logo used as a platform identifier in the documentary.",
    attributionText:
      "Used under the license shown on the Wikimedia Commons file page.",
    source: "https://commons.wikimedia.org/w/index.php?curid=112561857",
  });

  addCreditToSection("information", {
    title: "Sega Saturn Logo (Japan) (Wikimedia Commons file page)",
    description: "Logo used as a platform identifier in the documentary.",
    attributionText:
      "Used under the license shown on the Wikimedia Commons file page.",
    source: "https://commons.wikimedia.org/w/index.php?curid=118119311",
  });

  addSubheader("information", "Additional Reading / Archives");

  addCreditToSection("information", {
    title: "Mega CD Promotional Pamphlet (Internet Archive)",
    description:
      "Promotional pamphlet used as a historical marketing reference (visual excerpts).",
    attributionText:
      "Used for historical documentation and commentary; rights remain with their owners.",
    source: "https://archive.org/details/sega_mega_cd_pamphlet/mode/2up",
  });

  addCreditToSection("information", {
    title:
      "GamePro Issue 170 (Nov 2002) — Cover & Lunar Legend article (RetroMags)",
    description:
      "Issue reference used for later-series coverage context (GBA era).",
    attributionText:
      "Used for citation and limited excerpts for commentary; all rights remain with their owners.",
    source:
      "https://www.retromags.com/files/file/4146-gamepro-issue-170-november-2002/",
  });
})();
