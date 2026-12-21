const DECKS = [
	`# ST01 Heroic Beginnings (BW)
2 ST01-001 Gundam
4 ST01-002 Gundam (MA Form)
4 ST01-003 Guncannon
3 ST01-004 Guntank
3 ST01-005 GM
2 ST01-006 Gundam Aerial (Permet Score Six)
4 ST01-007 Gundam Aerial (Bit on Form)
3 ST01-008 Demi Trainer
3 ST01-009 Zowort
4 ST01-010 Amuro Ray
4 ST01-011 Suletta Mercury
3 ST01-012 Thoroughly Damaged
3 ST01-013 Kai's Resolve
2 ST01-014 Unforeseen Incident
3 ST01-015 White Base
3 ST01-016 Asticassia School of Technology, Earth House`,
	`# ST02 Wings of Advance (BG)
2 ST02-001 Wing Gundam
4 ST02-002 Wing Gundam (Bird Mode)
4 ST02-003 Gundam Heavyarms
3 ST02-004 Gundam Sandrock
3 ST02-005 Maganac
2 ST02-006 Tallgeese
4 ST02-007 Leo
3 ST02-008 Aries
3 ST02-009 Tragos
4 ST02-010 Heero Yuy
4 ST02-011 Zechs Merquise
3 ST02-012 Simultaneous Fire
3 ST02-013 Peaceful Timbre
2 ST02-014 Siege Ploy
3 ST02-015 Saint Gabriel Institute
3 ST02-016 Corsica Base`,
	`# Fixed Wings of Advance (BG)
4 ST02-001 Wing Gundam
4 ST02-002 Wing Gundam (Bird Mode)
4 ST02-003 Gundam Heavyarms
4 ST02-004 Gundam Sandrock
4 ST02-005 Maganac
4 ST02-006 Tallgeese
4 ST02-007 Leo
3 ST02-008 Aries
3 ST02-009 Tragos
4 ST02-010 Heero Yuy
3 ST02-011 Zechs Merquise
0 ST02-012 Simultaneous Fire
3 ST02-013 Peaceful Timbre
0 ST02-014 Siege Ploy
4 ST02-015 Saint Gabriel Institute
2 ST02-016 Corsica Base`,
	`# ST03 Zeon's Rush (GR)
2 ST03-001 Sinanju
4 ST03-002 Angelo's Geara Zulu
4 ST03-003 Geara Zulu
3 ST03-004 Gaza D (Sleeves)
3 ST03-005 Dra-C (Sleeves)
2 ST03-006 Char's Zaku Ⅱ
3 ST03-007 Zaku Ⅰ
4 ST03-008 Zaku Ⅱ
3 ST03-009 Gouf
4 ST03-010 Full Frontal
4 ST03-011 Char Aznable
3 ST03-012 Indignation
3 ST03-013 Close Combat
2 ST03-014 The Blue Giant
3 ST03-015 Rewloola
3 ST03-016 Falmel`,
	`# ST04 SEED Strike (RW)
2 ST04-001 Aile Strike Gundam
4 ST04-002 Strike Gundam
4 ST04-003 Moebius Zero
3 ST04-004 Moebius
3 ST04-005 Strike Dagger
2 ST04-006 Aegis Gundam
4 ST04-007 Aegis Gundam (MA Mode)
3 ST04-008 Ginn
3 ST04-009 Miguel's Ginn
4 ST04-010 Kira Yamato
4 ST04-011 Athrun Zala
3 ST04-012 Striker Pack
3 ST04-013 Hawk of Endymion
2 ST04-014 The Magic Bullet of Dusk
3 ST04-015 Archangel
3 ST04-016 Vesalius`,
	`# ST05 Iron Bloom (PW)
2 ST01-014 Unforeseen Incident
2 ST05-001 Gundam Barbatos 4th Form
4 ST05-002 Gundam Barbatos 2nd Form
4 ST05-003 CGS Mobile Worker
4 ST05-004 Graze Custom
4 ST05-005 Gundam Gusion Rebake
3 ST05-006 Hyakuren
2 ST05-007 McGillis' Schwalbe Graze
4 ST05-008 Graze Commander Type
3 ST05-009 Graze
4 ST05-010 Mikazuki Augus
3 ST05-011 Akihiro Altland
3 ST05-012 McGillis Fareed
2 ST05-013 With Iron and Blood
2 ST05-014 Fatal Strike
4 ST05-015 Isaribi`,
	`# Fixed Iron Bloom (PW)
0 ST01-014 Unforeseen Incident
4 ST05-001 Gundam Barbatos 4th Form
4 ST05-002 Gundam Barbatos 2nd Form
2 ST05-003 CGS Mobile Worker
4 ST05-004 Graze Custom
4 ST05-005 Gundam Gusion Rebake
4 ST05-006 Hyakuren
4 ST05-007 McGillis' Schwalbe Graze
4 ST05-008 Graze Commander Type
0 ST05-009 Graze
4 ST05-010 Mikazuki Augus
3 ST05-011 Akihiro Altland
1 ST05-012 McGillis Fareed
4 ST05-013 With Iron and Blood
4 ST05-014 Fatal Strike
4 ST05-015 Isaribi`,
	`# ST06 Clan Unity (GR)
2 ST03-013 Close Combat  # Listed last on https://x.com/GUNDAM_GCG_ENG/status/1976623748871811321/photo/1
2 ST06-001 GQuuuuuuX (Omega Psycommu)
4 ST06-002 GQuuuuuuX (Omega Psycommu)
4 ST06-003 Gaia's Rick Dom (GQ)
4 ST06-004 Gelgoog (GQ)
2 ST06-005 Red Gundam
4 ST06-006 Red Gundam
4 ST06-007 Ortega's Rick Dom (GQ)
4 ST06-008 Sugai's Gelgoog (GQ)
4 ST06-009 Amate Yuzuriha (Machu)
4 ST06-010 Shuji Itō
2 ST06-011 Ruthless Tactics
4 ST06-012 Schoolgirl and Smuggler
2 ST06-013 Fierce Unity
2 ST06-014 Clan Battle
2 ST06-015 Kaneban Co., Ltd.`,
	`# ST07 Celestial Drive (GP)
2 ST07-001 Gundam Exia
4 ST07-002 Gundam Exia
4 ST07-003 Gundam Virtue
3 ST07-004 Gundam Virtue
2 ST07-005 Gundam Dynames
4 ST07-006 Gundam Dynames
3 ST07-007 Gundam Kyrios
4 ST07-008 Gundam Kyrios (Flight Mode)
3 ST07-009 Setsuna F. Seiei
3 ST07-010 Tieria Erde
3 ST07-011 Lockon Stratos (Neil)
3 ST07-012 Allelujah Haptism
2 ST07-013 Armed Intervention
4 ST07-014 Tactical Visionary
4 ST07-015 Ptolemaios
2 ST05-014 Fatal Strike`,
	`# ST08 Flash of Radiance (BR)
January 16, 2026. ＄15.99
2 ST08-001 Ξ Gundam
4 ST08-002 Ξ Gundam
3 ST08-003 Messer (Type-F Naked) (Commander Type)
4 ST08-004 Messer Type-F01
3 ST08-005 Messer Type-F02 Minelayer
2 ST08-006 Penelope
4 ST08-007 Penelope
4 ST08-008 Gustav Karl Type-00
3 ST08-009 Jegan Ground Type-A (Man Hunter)
4 ST08-010 Hathaway Noa
4 ST08-011 Lane Aim
3 ST08-012 Words for Hathaway
3 ST08-013 Lady Luck
3 ST08-014 Valiant
2 ST08-015 Davao
2 ST02-014 Siege Ploy`,
	`# ST09 Destiny Ignition (PR)
2 ST09-001 Impulse Gundam
2 ST09-002 Force Impulse Gundam
4 ST09-005 Zaku Warrior
4 ST09-006 Sword Impulse Gundam
4 ST09-007 Blast Impulse Gundam
4 ST09-008 Shinn Asuka
2 ST09-009 Giant Killing
4 ST09-010 Minerva
2 GD02-110 Awakened Power

4 ST04-007 Aegis Gundam (MA Mode)
4 ST04-011 Athrun Zala
2 ST04-016 Vesalius
2 ST09-003 Saviour Gundam
3 GD01-049 Blitz Gundam
4 GD01-054 Duel Gundam
3 GD01-111 Battle of Aces`,
	`# ST09 Destiny Ignition (PW)
March 27, 2026. $39.99; 28P+22W+22R & 5 purple D6. EXR-002 R-030 EXB-002
3 ST01-014 Unforeseen Incident
4 ST04-002 Strike Gundam
4 ST04-010 Kira Yamato
2 ST04-015 Archangel
2 ST09-004 Freedom Gundam
3 GD01-118 Overflowing Affection
4 GD02-076 Buster Gundam

2 ST09-001 Impulse Gundam
2 ST09-002 Force Impulse Gundam
4 ST09-005 Zaku Warrior
4 ST09-006 Sword Impulse Gundam
4 ST09-007 Blast Impulse Gundam
4 ST09-008 Shinn Asuka
2 ST09-009 Giant Killing
4 ST09-010 Minerva
2 GD02-110 Awakened Power`,
	`# ST10 Generation Pulse (BW)
Released 2026-06-26
4 ST10-016 Luna Mana & Carry Base
2 ST10-015 Diffuse Beam Cannon
2 ST10-013 Tactical Training
2 ST10-014 Unlocking the Development Diagram
4 ST10-011 Kamille Bidan
4 ST10-012 Mark Guilder
4 ST10-005 Nemo
4 ST10-003 Gundam Mk-II (AEUG)
3 ST10-010 Mobile Worker (Tekkadan)
4 ST10-009 Graze Duel Type
4 ST10-008 Gundam Barbatos 1st Form
3 ST10-004 Super Gundam
2 ST10-006 Phoenix Gundam (Power Unleashed) (EX)
3 ST10-002 Zeta Gundam
3 ST10-007 Gundam Barbatos 4th Form
2 ST10-001 Zeta Gundam (EX)`,
	`# ST11 Aquatic Assault (BP)
Released 2026-09-25
2 ST11-001 Char's Z'Gok
3 ST11-002 Acguy
3 ST11-003 Zock
4 ST11-004 ZnO
3 ST11-005 ASH
2 ST11-006 Shamblo
3 ST11-007 Gundam Leopard
4 ST11-008 Daughseat
4 ST11-009 Kapool
3 ST11-010 Abyss Gundam
4 ST11-011 Char Aznable
4 ST11-012 Loni Garvey
2 ST11-013 Poorly Planned Offensive
3 ST11-014 The Orca of Red Sea
2 ST11-015 A Twinkle from the Abyss
4 ST11-016 Mad Angler`,
	`# ST12 Raging Onslaught (PR)
Released 2026-09-25
4 ST12-016 RL3C1 Libra
3 ST12-014 PL3C1 Wise Leader's Pride
2 ST12-015 PL4C1 Two Unicorns
2 ST12-013 RL6C2 The Final Victor
4 ST12-012 PL4C1 Ple-Twelve
4 ST12-011 RL5C1 Milliardo Peacecraft
3 ST12-010 PL2C1 Slash Zaku Phantom
4 ST12-007 PL2C2 Gyan
4 ST12-005 RL3C2 GQuuuuuuX (Omega Psycommu)
3 ST12-008 PL4C2 Efreet Schneid
3 ST12-004 RL4C3 Gundam Exia
4 ST12-009 PL4C3 Unicorn Gundam 02 Banshee (Unicorn Mode)
2 ST12-002 RL5C4 Shining Gundam
4 ST12-003 RL5C4 Tallgeese Ⅲ
2 ST12-006 PL6C5 Unicorn Gundam 02 Banshee (Destroy Mode)
2 ST12-001 RL7C6 Gundam Epyon`,
	`# ST13 Silent Barrage (GR)
Released 2026-09-25
4 ST13-016 GL2C1 Sodon
3 ST13-013 GL4C1 I'm a Newtype
3 ST13-015 RL4C2 Operation to Intercept Solomon
2 ST13-014 RL6C2 Final Duty
4 ST13-012 RL4C1 Suletta Mercury
4 ST13-011 GL6C1 Haman Karn
3 ST13-004 GL2C2 GX-Bit
3 ST13-005 GL3C2 GFreD
4 ST13-009 RL3C2 Gundam Pharact
3 ST13-008 RL3C2 Gundam Throne Zwei
4 ST13-003 GL4C2 Bertigo
3 ST13-002 GL4C3 Elmeth
2 ST13-007 RL4C3 Gyunei's Jagd Doga
4 ST13-010 RL5C4 Red Gundam (0079)
2 ST13-006 RL6C5 Gundam Aerial
2 ST13-001 GL7C5 Qubeley`,
	`# ST14 Heavy Dominion (GW)
Released 2026-09-25
4 ST14-016 WL3C1 Gryphios 2
3 ST14-013 WL4C2 Natural Talent
2 ST14-015 GL4C4 Battlefield Emotions
3 ST14-014 WL5C1 Blazing Mobile Suit Rider
4 ST14-012 GL4C1 Banagher Links
4 ST14-011 WL4C1 Paptimus Scirocco
4 ST14-004 WL1C1 Geara Doga (Heavy Armed Type)
4 ST14-009 GL3C3 Duel Gundam (Assault Shroud)
3 ST14-010 GL4C2 Perfect Strike Gundam
3 ST14-003 WL4C3 Palace Athene
4 ST14-007 GL5C3 Full Armor Unicorn Gundam (Unicorn Mode)
3 ST14-002 WL5C4 Gundam NT-1 Full Armor
3 ST14-008 GL6C4 Gundam Heavyarms Custom (EW)
2 ST14-005 WL7C6 G-Falcon DX
2 ST14-006 GL8C6 Full Armor Unicorn Gundam (Destroy Mode)
2 ST14-001 WL9C8 The-O`,
	`# Blurple winner of nats (BP)
https://exburst.dev/gundam/deck/152946
4 ST02-016 Corsica Base
4 ST05-014 Fatal Strike
2 GD01-100 A Show of Resolve
4 ST01-010 Amuro Ray
4 ST05-010 Mikazuki Augus
4 ST05-004 Graze Custom
4 GD01-008 Guntank
4 GD02-013 Hizack
4 GD02-054 Gundam Barbatos 1st Form
4 GD01-018 ReZEL
4 GD03-056 Gundam Barbatos Adapt
4 ST01-001 Gundam
2 GD02-055 Gundam Gusion Rebake
2 GD03-001 Gundam NT-1`,
	`# Some top (BW)
4 GD04-121 Reineforce Jr.
3 GD01-118 Overflowing Affection
2 GD01-100 A Show of Resolve
4 ST01-010 Amuro Ray
3 GD04-098 Riddhe Marcenas
4 GD04-081 Üso Ewin
4 GD04-016 Zoloat (League Militaire)
2 GD04-077 Flat (Militia)
2 GD04-015 Gun EZ
3 GD01-086 Gundam Lfrith
2 GD04-013 Core Fighter
2 GD01-006 Delta Plus
3 ST01-001 Gundam
4 GD04-003 Victory Gundam
4 GD04-006 V-Dash Gundam
4 GD04-065 Unicorn Gundam 02 Banshee Norn (Destroy Mode)`,
	`# Cees's Academy (G)
3 GD04-124 9th Tactical Testing Sector
2 GD04-123 A Baoa Qu
3 GD04-108 Witches from Earth
2 GD04-085 Suletta Mercury
1 GD04-106 Indiscriminate Violence
2 GD04-087 Elan Ceres (Enhanced Person Number 5)
0 GD05-109 Felsi's Plea
0 GD05-108 Overcoming Hardships
4 ST03-007 Zaku Ⅰ
4 GD04-031 Heindree
4 GD04-028 Zakrello
1 GD05-032 Desultor
1 GD05-025 Demi Barding
0 GD05-031 Guel's Dilanza
4 GD04-030 Chuchu's Demi Trainer
4 GD04-025 Gundvölva
4 GD04-020 Gundam Lfrith Ur
4 GD04-021 Gundam Lfrith Thorn
3 GD04-018 Gundam Pharact
4 GD04-024 Gundam Aerial Rebuild
0 GD05-018 Gundam Calibarn`,
	`# Cees's AI Academy (GW)
0 EB01-088
0 GD01-067
0 GD01-070
0 GD01-071
0 GD01-074
4 GD01-075
4 GD01-076
0 GD01-082
0 GD01-083
1 GD01-084
4 GD01-085
0 GD01-097
0 GD01-098
0 GD01-119
0 GD01-122
4 GD01-130
0 GD02-074
4 GD02-078
0 GD02-084
3 GD04-018
0 GD04-020
4 GD04-021
3 GD04-024
0 GD04-025
0 GD04-030
4 GD04-031
3 GD04-085
1 GD04-087
0 GD04-106
0 GD04-108
0 GD04-124
0 GD05-018
0 GD05-022
0 GD05-025
0 GD05-030
0 GD05-031
0 GD05-087
0 GD05-108
0 GD05-109
0 ST01-006
4 ST01-007
0 ST01-008
3 ST01-009
4 ST01-011
0 ST01-016
0 ST02-015`,
	`# Cees's AI CB (GP)
0 ST07-014 GL1C1 Tactical Visionary
0 ST07-012 GL3C1 Allelujah Haptism
4 ST07-011 GL4C1 Lockon Stratos (Neil)
3 ST07-008 GL2C2 Gundam Kyrios (Flight Mode)
4 ST07-006 GL3C2 Gundam Dynames
0 GD04-029 GL3C2 Gundam Dynames (GN Full Shield)
0 ST07-007 GL3C2 Gundam Kyrios
0 GD03-030 GL3C3 Gundam Kyrios (Tail Unit Flight Mode)
0 ST07-005 GL4C3 Gundam Dynames
4 GD03-026 GL5C3 Gundam Dynames
0 GD03-022 GL5C3 Gundam Kyrios
0 GD04-023 GL5C4 Gundam Kyrios (Tail Booster)
2 GD04-019 GL6C5 GN Armor Type-D (Trans-Am)
4 ST07-015 PL2C1 Ptolemaios
0 ST07-013 PL4C1 Armed Intervention
0 ST07-009 PL4C1 Setsuna F. Seiei
0 ST07-010 PL4C1 Tieria Erde
4 GD03-063 PL2C1 0 Gundam
4 GD05-050 PL2C1 Gundam Exia Repair
1 GD04-064 PL2C2 Gundam Exia
4 ST07-004 PL3C2 Gundam Virtue
1 GD04-063 PL4C2 GN Armor Type-E
4 ST07-002 PL4C2 Gundam Exia
3 GD04-057 PL4C3 Gundam Nadleeh
4 ST07-003 PL5C3 Gundam Virtue
0 ST07-001 PL5C4 Gundam Exia
0 GD03-052 PL5C4 Gundam Virtue
4 GD03-057 PL6C4 GN Armor (Type-E)
0 GD04-054 PL7C5 Gundam Virtue (Trans-Am)
0 GD03-049 PL7C6 Gundam Exia (Trans-Am)`,
	`# Cees's AI CB (PR)
0 ST07-015 PL2C1 Ptolemaios
0 ST07-013 PL4C1 Armed Intervention
0 ST07-009 PL4C1 Setsuna F. Seiei
0 ST07-010 PL4C1 Tieria Erde
3 GD03-063 PL2C1 0 Gundam
3 GD05-050 PL2C1 Gundam Exia Repair
1 GD04-064 PL2C2 Gundam Exia
4 ST07-004 PL3C2 Gundam Virtue
4 GD04-063 PL4C2 GN Armor Type-E
4 ST07-002 PL4C2 Gundam Exia
4 GD04-057 PL4C3 Gundam Nadleeh
4 ST07-003 PL5C3 Gundam Virtue
0 ST07-001 PL5C4 Gundam Exia
0 GD03-052 PL5C4 Gundam Virtue
0 GD03-057 PL6C4 GN Armor (Type-E)
0 GD04-054 PL7C5 Gundam Virtue (Trans-Am)
0 GD03-049 PL7C6 Gundam Exia (Trans-Am)
0 GD04-111 Trinity
4 GD04-125 RL4C1 Trinity Warship
0 GD04-090 RL4C1 Hallelujah Haptism
0 GD04-092 RL4C1 Michael Trinity
0 GD04-089 RL4C1 Nena Trinity
4 GD04-047 RL3C1 Gundam Virtue
1 GD04-038 RL3C2 Gundam Exia
0 GD05-048 RL3C2 Gundam Kyrios (Flight Mode)
0 GD04-034 RL4C3 Gundam Kyrios
1 GD04-045 RL4C3 Gundam Throne Zwei
4 GD04-041 RL5C2 Gundam Throne Drei
3 GD04-046 RL5C4 Gundam Dynames
4 GD04-036 RL6C4 Gundam Throne Eins
0 GD04-037 RL6C5 Gundam Kyrios (Trans-Am)
2 GD05-038 RL7C5 Gundam Throne Eins (GN High Mega Launcher)`,
	`# Cees's AI (B)
2 ST11-016 BL3C1 Mad Angler
1 ST02-016 BL3C3 Corsica Base
1 GD01-104 BL3C2 Signs of a Revolution
3 GD06-081 BL4C1 Amate Yuzuriha (Machu)
4 GD06-082 BL5C1 Athrun Zala
4 GD05-081 BL5C1 Kira Yamato
1 GD03-084 BL5C1 Paptimus Scirocco
1 ST01-005 BL2C1 GM
1 EB01-014 BL3C2 Gouf Vijayanta
4 GD01-018 BL3C2 ReZEL
1 EB01-016 BL3C2 Tornado Gundam
1 ST11-003 BL3C2 Zock
1 GD04-010 BL4C2 Gaplant
2 GD05-009 BL4C2 Gun Blaster
2 GD06-004 BL4C2 Gundam GP01
2 GD05-010 BL4C2 Kira's Strike Rouge
3 GD02-019 BL4C2 Raider Gundam (MA Mode)
2 GD06-012 BL4C2 Z'Gok
4 GD02-006 BL5C3 Forbidden Gundam
4 ST08-007 BL5C3 Penelope
3 GD03-005 BL6C5 Kshatriya Besserung
2 GD06-007 BL7C5 Kikeroga (MS Mode) (GQ)
1 GD05-002 BL8C6 Strike Freedom Gundam`,
	`# Cees's AI (BG)
1 ST11-013 BL4C2 Poorly Planned Offensive
1 ST10-014 BL4C4 Unlocking the Development Diagram
4 GD06-101 BL6C2 The Gundam Says
3 GD06-082 BL5C1 Athrun Zala
2 GD01-088 BL5C1 Banagher Links
1 GD02-090 GL5C1 Challia Bull (GQ)
1 GD06-085 GL5C1 Gym Ghingnham
1 GD03-084 BL5C1 Paptimus Scirocco
4 ST13-011 GL6C1 Haman Karn
2 GD04-028 GL3C1 Zakrello
1 ST03-006 GL3C2 Char's Zaku Ⅱ
4 GD06-030 GL3C2 Mahiroo
1 GD01-018 BL3C2 ReZEL
2 GD05-032 GL4C2 Desultor
2 GD04-010 BL4C2 Gaplant
1 GD01-031 GL4C2 Gelgoog
3 EB01-026 GL4C2 Gundam Astaroth Origin
2 GD01-033 GL4C2 Gundam Deathscythe
4 ST13-002 GL4C3 Elmeth
1 GD04-021 GL5C3 Gundam Lfrith Thorn
4 GD04-032 GL5C3 Xavier's Gyan Hakuji-Packs (GQ)
1 GD05-001 BL6C4 V2 Gundam
1 GD06-007 BL7C5 Kikeroga (MS Mode) (GQ)
3 GD06-002 BL7C6 Infinite Justice Gundam`,
	`# Cees's AI (BP)
1 GD06-115 PL4C3 Teaching New Techniques
4 GD06-082 BL5C1 Athrun Zala
3 GD01-088 BL5C1 Banagher Links
4 GD06-083 BL5C1 Challia Bull (GQ)
1 GD05-081 BL5C1 Kira Yamato
2 GD03-094 PL5C1 Zeheart Galette
1 ST11-007 PL3C2 Gundam Leopard
1 ST05-006 PL3C2 Hyakuren
2 GD01-018 BL3C2 ReZEL
3 ST11-004 BL3C3 ZnO
4 GD02-068 PL4C2 Gundam Barbatos 3rd Form
1 GD02-019 BL4C2 Raider Gundam (MA Mode)
1 GD06-012 BL4C2 Z'Gok
2 ST09-007 PL5C3 Blast Impulse Gundam
1 GD02-006 BL5C3 Forbidden Gundam
1 GD03-016 BL5C3 Full Armor Unicorn Gundam (Unicorn Mode)
2 ST07-003 PL5C3 Gundam Virtue
3 GD04-055 PL5C3 Heine's Gouf Ignited
3 ST08-007 BL5C3 Penelope
4 GD05-001 BL6C4 V2 Gundam
1 GD06-005 BL6C5 Akatsuki (Shiranui)
3 GD06-007 BL7C5 Kikeroga (MS Mode) (GQ)
2 GD06-002 BL7C6 Infinite Justice Gundam`,
	`# Cees's AI (BR)
1 GD04-109 RL5C3 Overwhelming Pressure
1 GD06-113 RL5C4 Unsanctioned Ordnance
1 GD04-092 RL4C1 Michael Trinity
1 GD03-092 RL4C1 Nyaan
1 GD03-086 BL4C1 Yazan Gable
1 GD06-082 BL5C1 Athrun Zala
3 GD05-081 BL5C1 Kira Yamato
3 ST12-011 RL5C1 Milliardo Peacecraft
3 GD03-084 BL5C1 Paptimus Scirocco
1 GD05-089 RL6C1 Master Asia
1 GD06-016 BL3C2 Dom Trooper
4 GD01-018 BL3C2 ReZEL
4 ST11-004 BL3C3 ZnO
2 GD04-010 BL4C2 Gaplant
3 GD05-009 BL4C2 Gun Blaster
1 ST08-003 RL4C2 Messer (Type-F Naked) (Commander Type)
2 GD02-046 RL4C2 Sayla's Light-Type Guncannon
4 GD02-006 BL5C3 Forbidden Gundam
1 GD03-016 BL5C3 Full Armor Unicorn Gundam (Unicorn Mode)
1 GD03-035 RL6C4 GFreD
2 ST13-006 RL6C5 Gundam Aerial
4 GD06-007 BL7C5 Kikeroga (MS Mode) (GQ)
1 GD06-002 BL7C6 Infinite Justice Gundam
3 GD03-010 BL8C6 Full Armor Unicorn Gundam (Destroy Mode)
1 GD03-034 RL8C7 GQuuuuuuX (Omega Psycommu)`,
	`# Cees's AI (BW)
2 GD03-101 BL3C1 A Healthy Curiosity
4 ST04-012 WL4C2 Striker Pack
4 GD01-100 BL4C3 A Show of Resolve
1 ST10-014 BL4C4 Unlocking the Development Diagram
2 GD01-117 WL5C2 The Witch and the Bride
4 GD06-082 BL5C1 Athrun Zala
4 GD01-088 BL5C1 Banagher Links
2 GD06-083 BL5C1 Challia Bull (GQ)
4 GD05-081 BL5C1 Kira Yamato
2 GD01-018 BL3C2 ReZEL
3 GD06-075 WL3C2 Serpent
4 GD06-064 WL3C3 Altron Gundam (EW)
1 ST01-001 BL4C3 Gundam
4 GD03-016 BL5C3 Full Armor Unicorn Gundam (Unicorn Mode)
2 GD06-007 BL7C5 Kikeroga (MS Mode) (GQ)
3 GD06-002 BL7C6 Infinite Justice Gundam
4 GD03-010 BL8C6 Full Armor Unicorn Gundam (Destroy Mode)`,
	`# Cees's AI (G)
1 ST13-016 GL2C1 Sodon
3 GD06-105 GL5C3 Grace Under Pressure
3 GD06-087 GL4C1 Merrybell Gadget
4 GD05-085 GL5C1 Amuro Ray
4 GD05-088 GL5C1 Prospera Mercury
1 GD04-085 GL5C1 Suletta Mercury
3 ST13-011 GL6C1 Haman Karn
1 GD02-035 GL2C1 Police Zaku (Armored RRU Type)
1 GD04-028 GL3C1 Zakrello
1 EB01-035 GL3C2 Gundam Lfrith Thorn
4 GD06-030 GL3C2 Mahiroo
1 GD01-030 GL3C2 Rick Dom
1 GD01-031 GL4C2 Gelgoog
1 EB01-026 GL4C2 Gundam Astaroth Origin
1 ST06-006 GL4C2 Red Gundam
4 GD04-027 GL5C3 Bigro
2 GD03-026 GL5C3 Gundam Dynames
1 GD04-021 GL5C3 Gundam Lfrith Thorn
3 GD04-032 GL5C3 Xavier's Gyan Hakuji-Packs (GQ)
1 GD05-021 GL6C5 Gundam AGE-2 Double Bullet
1 GD04-017 GL6C5 Zeong
4 GD01-027 GL7C5 Big Zam
3 GD04-024 GL7C5 Gundam Aerial Rebuild
1 GD03-018 GL8C6 Altron Gundam`,
	`# Cees's AI (GP)
2 ST03-016 GL3C2 Falmel
1 ST05-010 PL4C1 Mikazuki Augus
3 GD05-085 GL5C1 Amuro Ray
4 GD05-093 PL5C1 Char Aznable
2 GD03-094 PL5C1 Zeheart Galette
4 ST13-011 GL6C1 Haman Karn
3 ST05-006 PL3C2 Hyakuren
4 GD06-030 GL3C2 Mahiroo
4 GD02-062 PL4C2 Amida's Hyakuren
2 GD02-068 PL4C2 Gundam Barbatos 3rd Form
1 GD03-056 PL4C2 Gundam Barbatos Adapt
1 ST09-007 PL5C3 Blast Impulse Gundam
1 GD05-026 GL5C3 Gundam Aerial Rebuild
2 GD04-055 PL5C3 Heine's Gouf Ignited
4 GD04-032 GL5C3 Xavier's Gyan Hakuji-Packs (GQ)
1 GD02-055 PL5C4 Gundam Gusion Rebake
4 GD04-017 GL6C5 Zeong
1 ST13-001 GL7C5 Qubeley
4 GD03-050 PL7C6 Gundam Barbatos Lupus
1 GD05-054 PL8C7 Alpha Azieru
1 GD06-019 GL8C7 Turn X`,
	`# Cees's AI (GR)
3 ST13-016 GL2C1 Sodon
3 ST13-015 RL4C2 Operation to Intercept Solomon
2 GD04-109 RL5C3 Overwhelming Pressure
4 GD06-113 RL5C4 Unsanctioned Ordnance
1 EB01-067 GL4C1 Asuna Elmarit
2 GD05-085 GL5C1 Amuro Ray
3 GD06-088 RL5C1 Judau Ashta
1 GD06-045 RL3C2 Core Base
3 GD06-030 GL3C2 Mahiroo
1 ST08-005 RL3C2 Messer Type-F02 Minelayer
3 GD03-047 RL4C2 DINN (Commander Type)
1 GD03-048 RL4C2 GFreD
4 ST13-002 GL4C3 Elmeth
1 ST06-001 RL5C3 GQuuuuuuX (Omega Psycommu)
4 GD04-032 GL5C3 Xavier's Gyan Hakuji-Packs (GQ)
1 ST02-001 GL6C4 Wing Gundam
2 ST13-006 RL6C5 Gundam Aerial
4 GD04-017 GL6C5 Zeong
1 GD03-041 RL7C6 Patulia
4 GD03-034 RL8C7 GQuuuuuuX (Omega Psycommu)
2 GD06-019 GL8C7 Turn X`,
	`# Cees's AI (GW)
2 ST03-016 GL3C2 Falmel
4 ST04-012 WL4C2 Striker Pack
1 GD06-105 GL5C3 Grace Under Pressure
1 EB01-068 GL4C1 Chall Acustica
4 GD05-085 GL5C1 Amuro Ray
2 GD05-088 GL5C1 Prospera Mercury
3 GD04-085 GL5C1 Suletta Mercury
3 ST13-011 GL6C1 Haman Karn
1 GD01-075 WL3C2 Darilbalde
4 GD06-030 GL3C2 Mahiroo
3 GD06-064 WL3C3 Altron Gundam (EW)
1 ST03-009 GL3C3 Gouf
2 GD02-073 WL4C3 Carta's Graze Ritter (Ground Type)
1 GD03-026 GL5C3 Gundam Dynames
2 GD02-072 WL5C3 Hyaku-Shiki
1 GD01-068 WL5C3 Perfect Strike Gundam
1 GD04-032 GL5C3 Xavier's Gyan Hakuji-Packs (GQ)
1 GD06-067 WL5C4 Gundam Sandrock Custom (EW)
1 GD06-065 WL6C4 SUMO Gold Type
2 GD02-027 GL7C4 Gundam AGE-1 Titus
3 GD01-066 WL7C5 Justice Gundam
4 EB01-041 WL7C6 Strike Freedom Gundam (EX)
2 GD03-076 WL8C6 Freedom Gundam (METEOR)
1 GD06-019 GL8C7 Turn X`,
	`# Cees's AI (P)
1 ST09-009 PL4C3 Giant Killing
2 GD02-111 PL5C4 Decisive Last Resort
1 ST12-012 PL4C1 Ple-Twelve
4 GD05-093 PL5C1 Char Aznable
4 GD03-094 PL5C1 Zeheart Galette
1 GD03-068 PL3C2 Gundam Hajiroboshi
2 GD06-062 PL3C2 Gyan Hakuji-Packs (GQ)
4 ST05-006 PL3C2 Hyakuren
4 GD02-062 PL4C2 Amida's Hyakuren
4 GD02-068 PL4C2 Gundam Barbatos 3rd Form
3 ST09-007 PL5C3 Blast Impulse Gundam
4 GD03-066 PL5C3 Gundam Barbatos 5th Form (Ground Type)
3 ST07-003 PL5C3 Gundam Virtue
4 GD04-055 PL5C3 Heine's Gouf Ignited
1 GD06-053 PL5C3 Xavier's Gyan Hakuji-Packs (GQ)
4 ST09-002 PL5C4 Force Impulse Gundam
4 GD03-050 PL7C6 Gundam Barbatos Lupus`,
	`# Cees's AI (PR)
1 GD06-115 PL4C3 Teaching New Techniques
1 GD04-109 RL5C3 Overwhelming Pressure
4 GD06-113 RL5C4 Unsanctioned Ordnance
2 GD03-095 PL4C1 Azee Gurumin
2 ST05-010 PL4C1 Mikazuki Augus
4 GD03-094 PL5C1 Zeheart Galette
1 ST03-010 RL6C1 Full Frontal
1 GD05-039 RL3C2 Chaos Gundam
4 ST05-006 PL3C2 Hyakuren
4 ST08-005 RL3C2 Messer Type-F02 Minelayer
2 GD02-062 PL4C2 Amida's Hyakuren
2 ST05-002 PL4C2 Gundam Barbatos 2nd Form
4 GD02-068 PL4C2 Gundam Barbatos 3rd Form
2 GD06-040 RL4C2 Gundam Mk-Ⅱ
1 GD01-051 RL4C2 Kshatriya
1 GD05-035 RL5C3 Dragon Gundam
3 GD03-066 PL5C3 Gundam Barbatos 5th Form (Ground Type)
4 GD03-035 RL6C4 GFreD
4 GD03-050 PL7C6 Gundam Barbatos Lupus
3 GD03-034 RL8C7 GQuuuuuuX (Omega Psycommu)`,
	`# Cees's AI (PW)
4 ST04-012 WL4C2 Striker Pack
1 ST09-009 PL4C3 Giant Killing
3 GD02-094 PL4C1 Garrod Ran & Tiffa Adill
1 GD05-093 PL5C1 Char Aznable
1 GD06-097 WL5C1 Harry Ord
3 GD03-094 PL5C1 Zeheart Galette
1 GD01-075 WL3C2 Darilbalde
2 EB01-054 WL3C2 Gaplant TR-5 "Hrairoo" Unit 1
4 ST05-006 PL3C2 Hyakuren
3 GD06-064 WL3C3 Altron Gundam (EW)
4 GD02-062 PL4C2 Amida's Hyakuren
4 GD02-068 PL4C2 Gundam Barbatos 3rd Form
3 ST09-007 PL5C3 Blast Impulse Gundam
1 GD03-066 PL5C3 Gundam Barbatos 5th Form (Ground Type)
4 GD01-066 WL7C5 Justice Gundam
4 GD03-050 PL7C6 Gundam Barbatos Lupus
4 EB01-041 WL7C6 Strike Freedom Gundam (EX)
3 GD03-077 WL8C7 Justice Gundam (METEOR)`,
	`# Cees's AI (R)
3 GD02-126 RL3C1 Shuji's Hideout
1 ST03-015 RL3C2 Rewloola
3 GD06-113 RL5C4 Unsanctioned Ordnance
3 ST13-012 RL4C1 Suletta Mercury
4 GD02-091 RL5C1 Haman Karn
4 ST03-010 RL6C1 Full Frontal
1 GD05-040 RL3C2 Abyss Gundam
4 GD01-056 RL3C2 Geara Doga (Sleeves)
3 GD03-047 RL4C2 DINN (Commander Type)
2 GD01-051 RL4C2 Kshatriya
4 GD04-040 RL4C2 Schuzrum-Galluss
2 GD05-035 RL5C3 Dragon Gundam
4 GD03-035 RL6C4 GFreD
3 ST13-006 RL6C5 Gundam Aerial
1 ST03-001 RL6C5 Sinanju
2 GD03-033 RL7C5 Providence Gundam
1 GD03-034 RL8C7 GQuuuuuuX (Omega Psycommu)
1 GD04-033 RL9C8 Neo Zeong
4 GD06-033 RL9C8 ZZ Gundam`,
	`# Cees's AI (RW)
4 ST04-012 WL4C2 Striker Pack
4 GD06-113 RL5C4 Unsanctioned Ordnance
2 GD04-098 WL4C1 Riddhe Marcenas
1 ST01-011 WL4C1 Suletta Mercury
3 GD06-088 RL5C1 Judau Ashta
3 ST12-011 RL5C1 Milliardo Peacecraft
2 EB01-056 WL3C2 Gundam Geminass 01
4 ST08-005 RL3C2 Messer Type-F02 Minelayer
2 GD06-064 WL3C3 Altron Gundam (EW)
1 GD03-047 RL4C2 DINN (Commander Type)
2 GD06-040 RL4C2 Gundam Mk-Ⅱ
4 GD01-051 RL4C2 Kshatriya
1 GD02-046 RL4C2 Sayla's Light-Type Guncannon
2 GD01-077 WL4C2 Strike Gundam
2 GD01-068 WL5C3 Perfect Strike Gundam
1 GD06-042 RL6C6 Destroy Gundam (MA Mode)
4 GD01-066 WL7C5 Justice Gundam
4 EB01-041 WL7C6 Strike Freedom Gundam (EX)
4 GD03-034 RL8C7 GQuuuuuuX (Omega Psycommu)`,
	`# Cees's AI (W)
4 ST04-012 WL4C2 Striker Pack
1 ST10-012 WL4C1 Mark Guilder
3 EB01-072 WL4C1 Yuu Kajima
2 GD06-097 WL5C1 Harry Ord
4 GD02-097 WL5C1 Kamille Bidan
1 GD06-077 WL3C2 Cannon Illfuto
1 GD01-075 WL3C2 Darilbalde
3 EB01-054 WL3C2 Gaplant TR-5 "Hrairoo" Unit 1
2 EB01-056 WL3C2 Gundam Geminass 01
1 GD02-079 WL3C2 Rick Dias
1 EB01-046 WL3C2 Striker Custom (EX)
4 GD06-064 WL3C3 Altron Gundam (EW)
4 ST01-007 WL4C2 Gundam Aerial (Bit on Form)
3 GD02-072 WL5C3 Hyaku-Shiki
2 GD01-068 WL5C3 Perfect Strike Gundam
4 EB01-050 WL6C6 Saikoro Gundam
4 GD01-066 WL7C5 Justice Gundam
4 EB01-041 WL7C6 Strike Freedom Gundam (EX)
2 EB01-042 WL8C7 Psycho Haro (EX)`,
	`# Cees's AI Titans (B)
3 GD03-123 Jupitris
3 GD04-122 Jaburo
0 GD03-104 Reccoa's Shadow
0 GD03-102 Privileged Position
4 GD03-084 Paptimus Scirocco
4 GD03-013 Hizack
4 GD03-086 Yazan Gable
4 GD03-014 Hizack Custom
4 GD03-012 Messala (MA Mode)
4 GD03-008 Bolinoak Sammahn
4 GD04-010 Gaplant
4 GD03-009 Palace Athene
4 GD03-004 Hambrabi
4 GD03-003 Messala
4 GD03-015 Baund Doc`,
	`# Cees's AI Vulture (P)
2 GD02-127 PL2C1 Freeden
0 GD04-094 PL3C1 Pala Sys
4 GD04-096 PL4C1 Ennil El
4 GD02-094 PL4C1 Garrod Ran & Tiffa Adill
1 GD03-096 PL4C1 Jamil Neate
0 GD02-065 PL1C1 Jenice Custom
2 GD04-059 PL2C2 Daughtress High Mobility Command Wise Wallaby
4 GD04-061 PL2C2 G-Falcon
4 GD02-063 PL3C2 Gundam Airmaster (Fighter Mode)
4 GD02-059 PL4C3 Gundam Airmaster
3 GD02-056 PL4C3 Gundam X
1 GD02-060 PL5C4 Gundam Leopard
4 GD02-064 PL5C4 Gundam Leopard
4 GD04-052 PL6C4 Gundam Leopard Destroy
0 GD03-051 PL6C4 Gundam X Divider
4 GD02-053 PL7C5 Gundam X
4 GD04-049 PL8C7 Gundam DX
0 GD02-115 PL2C1 Familial Devotion
0 GD02-116 PL3C1 Comrades Come First
4 GD03-062 PL4C2 GX-Bit
0 GD04-051 Gundam Airmaster Burst
0 GD04-058 Jamil's Gundam X
0 GD04-060 Esperansa
1 GD04-127 Freeden Ⅱ`,
	`# Cees's AI Zeon (GP)
0 GD01-023
0 GD01-026
1 GD01-027
4 GD01-030
3 GD01-031
0 GD01-032
4 GD01-035
3 GD01-036
1 GD01-037
0 GD01-038
0 GD01-039
0 GD01-092
0 GD01-106
0 GD01-125
0 GD02-020
0 GD02-032
0 GD02-033
0 GD02-034
0 GD02-089
0 GD02-090
0 GD02-105
0 GD02-123
0 GD03-017
0 GD03-020
1 GD03-024
1 GD03-027
0 GD03-089
0 GD03-090
0 GD03-107
0 GD03-108
0 GD03-126
1 GD04-017
0 GD04-022
0 GD04-026
1 GD04-027
4 GD04-028
1 GD04-032
0 GD04-086
0 GD04-088
2 GD04-123
4 ST03-006
0 ST03-007
0 ST03-008
3 ST03-009
0 ST03-011
0 ST03-014
4 ST03-016
0 GD05-049
0 GD05-052
1 GD05-053
1 GD05-054
4 GD05-056
0 GD05-057
3 GD05-061
0 GD05-062
0 GD05-063
3 GD05-093
0 GD05-094
0 GD05-095
0 GD05-115
0 GD05-116
0 GD05-129`,
	`# Cees's AI Zeon (PR)
0 GD05-049
0 GD05-052
4 GD05-053
0 GD05-054
2 GD05-056
0 GD05-057
1 GD05-061
4 GD05-062
0 GD05-063
1 GD05-093
0 GD05-094
0 GD05-095
0 GD05-115
0 GD05-116
2 GD05-129
0 GD01-044
0 GD01-047
0 GD01-048
4 GD01-051
1 GD01-052
1 GD01-053
4 GD01-056
2 GD01-057
0 GD01-058
0 GD01-059
0 GD01-060
2 GD01-093
0 GD01-112
0 GD01-114
0 GD01-115
3 GD01-128
0 GD02-036
0 GD02-039
0 GD02-047
0 GD02-048
3 GD02-050
0 GD02-091
0 GD02-125
4 GD03-035
3 GD03-048
3 GD03-092
0 GD04-033
0 GD04-039
3 GD04-040
0 GD04-043
0 ST03-001
0 ST03-002
0 ST03-003
0 ST03-004
2 ST03-005
1 ST03-010
0 ST03-012
0 ST03-015
0 ST06-004`,
	`# Cees's AI Zeon (GR)
0 GD01-023
0 GD01-026
0 GD01-027
3 GD01-030
1 GD01-031
0 GD01-032
1 GD01-035
3 GD01-036
3 GD01-037
0 GD01-038
0 GD01-039
0 GD01-092
0 GD01-106
0 GD01-125
0 GD02-020
0 GD02-032
0 GD02-033
0 GD02-034
1 GD02-089
1 GD02-090
0 GD02-105
0 GD02-123
0 GD03-017
0 GD03-020
0 GD03-024
1 GD03-027
0 GD03-089
0 GD03-090
0 GD03-107
0 GD03-108
0 GD03-126
0 GD04-017
0 GD04-022
0 GD04-026
2 GD04-027
4 GD04-028
3 GD04-032
0 GD04-086
0 GD04-088
2 GD04-123
4 ST03-006
0 ST03-007
1 ST03-008
0 ST03-009
0 ST03-011
0 ST03-014
3 ST03-016
0 GD01-044
0 GD01-047
0 GD01-048
1 GD01-051
2 GD01-052
0 GD01-053
3 GD01-056
1 GD01-057
0 GD01-058
0 GD01-059
0 GD01-060
0 GD01-093
0 GD01-112
0 GD01-114
0 GD01-115
0 GD01-128
0 GD02-036
0 GD02-039
0 GD02-047
0 GD02-048
1 GD02-050
0 GD02-091
0 GD02-125
3 GD03-035
0 GD03-048
3 GD03-092
0 GD04-033
0 GD04-039
1 GD04-040
0 GD04-043
1 ST03-001
0 ST03-002
0 ST03-003
0 ST03-004
0 ST03-005
0 ST03-010
0 ST03-012
1 ST03-015
0 ST06-004`,
	`# Cees's CB (GR)
4 GD03-125 Peacemillion
2 ST07-012 Allelujah Haptism*
1 GD04-090 Hallelujah Haptism*
3 ST07-011 Lockon Stratos (Neil)
4 ST07-008 Gundam Kyrios (Flight Mode)
4 GD03-028 Auda's Maganac
4 ST07-006 Gundam Dynames
3 GD04-029 Gundam Dynames (GN Full Shield)
2 ST07-007 Gundam Kyrios
4 GD03-030 Gundam Kyrios (Tail Unit Flight Mode)
2 ST02-004 Gundam Sandrock
2 ST07-005 Gundam Dynames
4 GD03-026 Gundam Dynames
4 ST02-003 Gundam Heavyarms
0 GD04-023 Gundam Kyrios (Tail Booster)
2 GD04-046 Gundam Dynames
4 GD04-019 GN Armor Type-D (Trans-Am)
0 GD03-029 Gundam Heavyarms Custom
1 GD04-037 Gundam Kyrios (Trans-Am)`,
	`# Cees's GD05 prerelease (BGPRW)
1 GD05-130 Presidential Office
1 GD05-124 White Ark
1 GD05-125 Ra Cailum
1 GD05-126 Quiet Zero
1 GD05-117 Become a Shield
1 GD05-113 Rose Screamer
1 GD05-112 Hoka Kyoten Juzetsujin
1 GD05-114 Widespread Annihilation
1 GD05-096 Chad Chadan
1 GD05-086 Kayra Su
1 GD05-094 Quess Paraya
1 GD05-090 Stellar Loussier
1 GD05-091 Sting Oakley
1 GD05-082 Andrew Waldfeld
1 GD05-095 Gyunei Guss
1 GD05-014 Javelin
1 GD05-027 Jegan
1 GD05-065 Landman Rodi
1 GD05-075 Royal Gundam
1 GD05-080 Gavane's Borjarnon
1 GD05-039 Chaos Gundam
1 GD05-047 Exass
1 GD05-044 Gundam Rose
1 GD05-063 Gyunei's Jagd Doga
1 GD05-028 Kayra's Jegan
1 GD05-029 Kayra's Re-GZ
1 GD05-003 Waldfeld's Murasame
1 GD05-064 Force Impulse Gundam
1 GD05-041 Gaia Gundam (MA Mode)
2 GD05-057 Gyunei's Jagd Doga
1 GD05-058 Shiden Custom (Ryusei-Go)
2 GD05-005 Strike Rouge (Ootori)
2 GD05-011 Calamity Gundam & Raider Gundam
1 GD05-060 Gundam Flauros (Ryusei-Go)
1 GD05-052 Sazabi
1 GD05-059 Gundam Barbatos Lupus
1 GD05-037 Destroy Gundam`,
	`# Cees's Minerva (PR)
3 ST09-010 Minerva
0 ST04-016 Vesalius
1 GD04-128 Armory One
0 GD04-113 Damage Control
0 ST09-009 Giant Killing
0 GD02-110 Awakened Power
1 GD04-115 Backup
1 GD04-116 Reliable Big Brother
3 GD04-095 Lunamaria Hawke
2 GD04-093 Rey Za Burrel # 3 > GD04-050
4 ST09-008 Shinn Asuka
4 ST09-005 Zaku Warrior
2 ST09-001 Impulse Gundam # 3 > 4 ST09-006
4 GD04-062 Lunamaria's Gunner Zaku Warrior
2 ST05-006 Hyakuren
0 ST04-007 Aegis Gundam (Ma Mode)
1 GD01-054 Duel Gundam
1 GD04-109 Overwhelming Pressure # 2 > 4 GD04-062
4 ST09-006 Sword Impulse Gundam
1 GD04-056 Sword Impulse Gundam
2 GD04-053 Rey's Blaze Zaku Phantom
4 ST09-007 Blast Impulse Gundam
3 GD04-055 Heine's Gouf Ignited
2 ST09-002 Force Impulse Gundam
1 GD05-064 Force Impulse Gundam
2 GD04-050 Destiny Gundam
2 ST09-003 Saviour Gundam`,
	`# Cees's Red CB (PR)
0 GD04-090 Hallelujah Haptism
0 GD04-043 Zssa (sleeves)
0 GD04-037 Gundam Kyrios (Trans-Am)
0 GD04-038 Gundam Exia
0 GD04-126 Izuma Colony
4 ST07-015 Ptolemaios
4 GD04-125 Trinity Warship
0 GD01-111 Battle of Aces
0 GD04-089 Nena Trinity
1 GD04-092 Michael Trinity
0 GD04-111 Trinity
3 ST07-009 Setsuna F. Seiei
3 ST07-010 Tieria Erde
4 GD03-063 0 Gundam
0 GD04-064 Gundam Exia
4 GD04-047 Gundam Virtue
3 GD04-038 Gundam Exia
3 ST07-004 Gundam Virtue
0 GD04-063 GN Armor Type-E
4 ST07-002 Gundam Exia
2 GD04-057 Gundam Nadleeh
4 GD04-045 Gundam Throne Zwei
3 GD04-041 Gundam Throne Drei
4 ST07-003 Gundam Virtue
2 ST07-001 Gundam Exia
2 GD04-036 Gundam Throne Eins
0 GD04-054 Gundam Virtue (Trans-Am)`,
	`# Cees's Titans (B)
3 GD03-123 Jupitris
1 GD04-122 Jaburo
4 GD03-104 Reccoa's Shadow
4 GD03-102 Privileged Position
4 GD03-084 Paptimus Scirocco
4 GD03-013 Hizack
1 GD03-086 Yazan Gable
3 GD03-014 Hizack Custom
4 GD03-012 Messala (MA Mode)
4 GD03-008 Bolinoak Sammahn
4 GD04-010 Gaplant
4 GD03-009 Palace Athene
3 GD03-004 Hambrabi
3 GD03-003 Messala
4 GD03-015 Baund Doc`,
	`# Cees's Vulture (P)
4 GD04-127 Freeden Ⅱ
0 ST05-013 With Iron and Blood
0 GD04-115 Backup
1 ST09-009 Giant Killing
0 GD04-113 Damage Control
3 ST05-014 Fatal Strike
0 GD04-094 Pala Sys
4 GD04-096 Ennil El
1 GD03-096 Jamil Neate
1 GD03-097 Wistario Afam
4 GD04-059 Daughtress High Mobility Command Wise Wallaby
4 GD04-061 G-Falcon
4 GD04-060 Esperansa
4 GD03-068 Gundam Hajiroboshi
4 GD04-058 Jamil's Gundam X
1 GD04-062 Lunamaria's Gunner Zaku Warrior
4 GD03-062 GX-Bit
2 GD03-055 Gundam Hajiroboshi (2nd Form)
1 GD04-056 Sword Impulse Gundam
1 GD03-066 Gundam Barbatos 5th Form (Ground Type)
0 GD04-055 Heine's Gouf Ignited
2 GD04-051 Gundam Airmaster Burst
3 GD04-052 Gundam Leopard Destroy
2 GD04-049 Gundam DX`,
	`# Cees's AI UN (W)
0 GD03-069
2 GD03-074
4 GD03-078
4 GD03-081
4 GD03-082
4 GD03-083
0 GD03-098
0 GD03-100
0 GD03-120
0 GD03-122
4 GD04-070
0 GD04-071
4 GD04-075
4 GD04-079
0 GD04-080
0 GD04-099
0 GD02-069
0 GD02-071
4 GD02-072
0 GD02-075
4 GD02-079
4 GD02-080
0 GD02-081
0 GD02-097
0 GD02-098
0 GD02-117
0 GD02-120
1 GD02-129
4 GD03-071
0 GD03-075
1 GD03-079
0 GD03-099
0 GD03-121
2 GD03-132
0 GD04-118`,
	`# Cees's UN (W)
0 GD04-130 Industrial 7
4 GD03-132 Radish
0 GD03-071 Z
0 GD04-098 RM
0 GD04-118 World Distortion
0 GD05-110 Incendiary Spark
0 GD04-117 Graceful Deameanor
3 GD03-100 Soma Peries
0 GD03-119 Awkward Approach
2 GD03-098 Graham Aker
0 GD04-070 Al ET
0 GD03-121 Unheralded Attack
3 GD03-120 Immortal Colasour
0 GD03-122 Veteran Tactics
4 GD04-099 Ali al-Saachez
1 GD03-118 Awakened Potential
0 GD03-099 Emma Sheen
0 GD03-079 G-Defenser
4 GD03-083 AEU Hellion
4 GD03-081 AEU Enact Demonstration Color
4 GD03-078 Tieren High Mobility Type
3 GD03-074 Tieren Taozi  # 4 > GD04-099/GD03-132/GD03-078
4 GD03-082 Union Flag
4 GD04-080 Alvatore
3 GD04-075 GN-X
4 GD04-079 Agrissa
2 GD04-071 Graham's Union Flag Custom Ⅱ (GN Flag)
1 GD03-075 Super Gundam`,
	`# Cees's Zeon (G)
4 ST03-016 Falmel
1 GD04-123 A Baoa Qu
4 GD03-108 How Many Miles to the Battlefield?
4 ST03-014 The Blue Giant
3 GD03-090 Mikhail Kaminsky
0 GD02-090 Challia Bull (GQ)
1 GD04-088 Tokwan
2 GD03-089 Bernard W
1 GD03-032 Zaku (Four Snake Eyes') [YETI] (GQ)
4 ST03-008 Zaku Ⅱ
0 GD03-020 Zaku II FZ
4 GD04-028 Zakrello
4 GD03-024 Hy-Gogg
4 GD03-027 Z’Gok E
4 ST03-009 Gouf
3 GD04-027 Bigro
4 GD04-032 Xavier's Gyan Hakuji-Packs (GQ)
1 GD04-017 Zeong
1 GD04-022 Kikeroga (MS Mode) (GQ)
1 GD01-027 Big Zam`,
	`# Geicokiller's GundamFighter (RW)
# tcgtopdecks-hq.com
4 GD05-128 Gundam Fight
4 GD05-111 Airframe​ Seizure
4 GD01-118 Overflowing Affection
4 GD05-121 Cyclone Punch
4 GD05-110 Darkness Finger
2 GD05-120 Shining Finger
4 GD05-097 Domon Kasshu
4 GD05-089 Master Asia
4 GD05-042 Shining Gundam
4 GD05-069 Gundam Maxter
4 GD05-072 Rising Gundam
4 GD05-066 Shining Gundam
4 GD05-033 Master Gundam`,
	`# Roemer's Zeon (GR)
2 ST03-016 Falmel
2 GD01-125 Zanzibar
4 ST03-011 Char Aznable
3 GD01-092 M'Quve
4 GD03-092 Nyaan
2 GD01-039 Dopp
4 ST03-008 Zaku Ⅱ
4 GD01-035 Zaku Ⅱ
3 ST03-006 Char's Zaku Ⅱ
4 GD01-026 Char's Zaku Ⅱ
4 GD01-030 Rick Dom
3 GD03-048 GFreD
4 GD01-031 Gelgoog
3 GD01-023 Char's Gelgoog
2 GD03-035 GFreD
2 GD04-017 Zeong`,
	`# Roemer's Zeon (GR, AI)
4 ST03-016 Falmel
1 GD01-125 Zanzibar
4 ST03-011 Char Aznable
4 GD01-092 M'Quve
4 GD03-092 Nyaan
0 GD01-039 Dopp
4 ST03-008 Zaku Ⅱ
4 GD01-035 Zaku Ⅱ
4 ST03-006 Char's Zaku Ⅱ
4 GD01-026 Char's Zaku Ⅱ
4 GD01-030 Rick Dom
4 GD03-048 GFreD
4 GD01-031 Gelgoog
0 GD01-023 Char's Gelgoog
4 GD03-035 GFreD
1 GD04-017 Zeong`,
]

export { DECKS }