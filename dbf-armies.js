// dbf-armies.js — DBF Army Lists Library
window.DBF_BUILTIN_ARMIES = {
  "necromancer": {
    "id": "necromancer",
    "builtin": true,
    "name": "The Necromancer (200pts)",
    "armySize": "Normal Army Size",
    "era": "Somewhere in a desolate land, where a powerfull Mage use his dark power to use undead as fighter",
    "note": "the Necromancer is a being capable of raising armies of the dead. (Rulebook p56)",
    "freeNotes": "Special Rules : Undead, Barding, Fear  (cf DBF Rules Book).\n\nRitual Spell : Reanimation, difficulty  : target element cost (cf DBF Rules Book).\n",
    "limit": 200,
    "aggression": 4,
    "terrain": "Waste",
    "troops": [
      {
        "id": "necromancer",
        "mythic": true,
        "name": "Necromancer",
        "type": "Mage (Level 2), General (C-in-C), Fear",
        "min": 1,
        "max": 1,
        "cost": 19,
        "qty": 1,
        "subs": [
          {
            "id": "mage_lvl",
            "name": "Upgrade Mage (per Level, Mage level 2 to 5)",
            "type": "Mage Level Modifier (+1 per level)",
            "min": 0,
            "max": 3,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "lesser_necromancer",
        "mythic": true,
        "name": "Lesser Necromancer",
        "type": "Mage (Level 1), solid",
        "min": 0,
        "max": 3,
        "cost": 7,
        "qty": 0,
        "subs": [
          {
            "id": "mage_lvl",
            "name": "Upgrade Mage (per Level, Mage level 1 to 4 )",
            "type": "Mage Level Modifier (+1 per level)",
            "min": 0,
            "max": 3,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "mage_gen",
            "name": "Upgrade to General",
            "type": "General",
            "min": 0,
            "max": 3,
            "mod": 10,
            "qty": 0
          }
        ]
      },
      {
        "id": "zombies",
        "mythic": true,
        "name": "Zombies or Wraiths",
        "type": "Hordes, Undead",
        "min": 4,
        "max": 18,
        "cost": 3,
        "qty": 4,
        "subs": []
      },
      {
        "id": "skeleton_Ax",
        "mythic": true,
        "name": "Skeleton Warriors",
        "type": "Auxilia Ax (Solid), Undead",
        "min": 0,
        "max": 16,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "skeleton_cv",
            "name": "Mount on Skeleton steeds",
            "type": "Cavalry Cv (Solid), Undead",
            "min": 0,
            "max": 8,
            "mod": 0,
            "qty": 0
          }
        ]
      },
      {
        "id": "skeleton_bw",
        "mythic": true,
        "name": "Skeleton Archers",
        "type": "Bow (Solid), Undead",
        "min": 0,
        "max": 9,
        "cost": 4,
        "qty": 0,
        "subs": []
      },
      {
        "id": "ghouls",
        "mythic": true,
        "name": "Ghouls",
        "type": "Warband (Fast)",
        "min": 0,
        "max": 6,
        "cost": 4,
        "qty": 0,
        "subs": []
      },
      {
        "id": "dire_wolves",
        "mythic": true,
        "name": "Dire Wolves / Reanimated Beasts",
        "type": "Beasts (Fast),Undead",
        "min": 2,
        "max": 6,
        "cost": 4,
        "qty": 2,
        "subs": []
      },
      {
        "id": "bats",
        "mythic": true,
        "name": "Bat Swarms / Small Flying Beasts",
        "type": "Flyer (Fast), Unwieldly",
        "min": 0,
        "max": 6,
        "cost": 4,
        "qty": 0,
        "subs": []
      },
      {
        "id": "g_beasts",
        "mythic": true,
        "name": "Reanimated Great Beasts",
        "type": "Great Beasts (Solid), Unwieldly, Undead",
        "min": 1,
        "max": 3,
        "cost": 5,
        "qty": 1,
        "subs": [
          {
            "id": "behemoth",
            "name": "Upgrade to Reanimated Behemoth",
            "type": "Behemoth, (Solid), Unwieldly, Undead",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "vamp_kn",
        "mythic": true,
        "name": "Vampire / Necromancer Knights",
        "type": "Knights (Solid), Barding, Fear",
        "min": 1,
        "max": 6,
        "cost": 7,
        "qty": 1,
        "subs": []
      },
      {
        "id": "fl_beasts",
        "mythic": true,
        "name": "Reanimated Flying Beasts",
        "type": "Great Flyer (Solid), Unwieldly, Undead",
        "min": 0,
        "max": 1,
        "cost": 6,
        "qty": 0,
        "subs": []
      }
    ]
  },
  "necromancer_small": {
    "id": "necromancer_small",
    "builtin": true,
    "name": "The Necromancer (100pts)",
    "armySize": "Small Army Size",
    "era": "Somewhere in a desolate land, where a powerfull Mage use his dark power to use undead as fighter",
    "note": "the Necromancer is a being capable of raising armies of the dead. (Rulebook p56)",
    "freeNotes": "Special Rules : Undead, Barding, Fear  (cf DBF Rules Book).\n\nRitual Spell : Reanimation, difficulty  : target element cost (cf DBF Rules Book).\n",
    "limit": 100,
    "aggression": 4,
    "terrain": "Waste",
    "troops": [
      {
        "id": "necromancer",
        "mythic": true,
        "name": "Necromancer",
        "type": "Mage (Level 2), General (C-in-C), Fear",
        "min": 1,
        "max": 1,
        "cost": 19,
        "qty": 1,
        "subs": [
          {
            "id": "mage_lvl",
            "name": "Upgrade Mage (per Level, Mage level 2 to 5)",
            "type": "Mage Level Modifier (+1 per level)",
            "min": 0,
            "max": 3,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "lesser_necromancer",
        "mythic": true,
        "name": "Lesser Necromancer",
        "type": "Mage (Level 1), solid",
        "min": 0,
        "max": 1,
        "cost": 7,
        "qty": 0,
        "subs": [
          {
            "id": "mage_lvl",
            "name": "Upgrade Mage (per Level, Mage level 1 to 4)",
            "type": "Mage Level Modifier (+1 per level)",
            "min": 0,
            "max": 4,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "mage_gen",
            "name": "Upgrade to General",
            "type": "General",
            "min": 0,
            "max": 1,
            "mod": 10,
            "qty": 0
          }
        ]
      },
      {
        "id": "zombies",
        "mythic": true,
        "name": "Zombies or Wraiths",
        "type": "Hordes, Undead",
        "min": 1,
        "max": 7,
        "cost": 3,
        "qty": 1,
        "subs": []
      },
      {
        "id": "skeleton_Ax",
        "mythic": true,
        "name": "Skeleton Warriors",
        "type": "Auxilia Ax (Solid), Undead",
        "min": 0,
        "max": 6,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "skeleton_cv",
            "name": "Mount on Skeleton steeds",
            "type": "Cavalry Cv (Solid), Undead",
            "min": 0,
            "max": 3,
            "mod": 0,
            "qty": 0
          }
        ]
      },
      {
        "id": "skeleton_bw",
        "mythic": true,
        "name": "Skeleton Archers",
        "type": "Bow (Solid), Undead",
        "min": 0,
        "max": 3,
        "cost": 4,
        "qty": 0,
        "subs": []
      },
      {
        "id": "ghouls",
        "mythic": true,
        "name": "Ghouls",
        "type": "Warband (Fast)",
        "min": 0,
        "max": 2,
        "cost": 4,
        "qty": 0,
        "subs": []
      },
      {
        "id": "dire_wolves",
        "mythic": true,
        "name": "Dire Wolves / Reanimated Beasts",
        "type": "Beasts (Fast),Undead",
        "min": 1,
        "max": 2,
        "cost": 4,
        "qty": 1,
        "subs": []
      },
      {
        "id": "bats",
        "mythic": true,
        "name": "Bat Swarms / Small Flying Beasts",
        "type": "Flyer (Fast), Unwieldly",
        "min": 0,
        "max": 2,
        "cost": 4,
        "qty": 0,
        "subs": []
      },
      {
        "id": "g_beasts",
        "mythic": true,
        "name": "Reanimated Great Beasts",
        "type": "Great Beasts (Solid), Unwieldly, Undead",
        "min": 1,
        "max": 2,
        "cost": 5,
        "qty": 1,
        "subs": [
          {
            "id": "behemoth",
            "name": "Upgrade to Reanimated Behemoth",
            "type": "Behemoth, (Solid), Unwieldly, Undead",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "vamp_kn",
        "mythic": true,
        "name": "Vampire / Necromancer Knights",
        "type": "Knights (Solid), Barding, Fear",
        "min": 1,
        "max": 2,
        "cost": 7,
        "qty": 1,
        "subs": []
      },
      {
        "id": "fl_beasts",
        "mythic": true,
        "name": "Reanimated Flying Beasts",
        "type": "Great Flyer (Solid), Unwieldly, Undead",
        "min": 0,
        "max": 1,
        "cost": 6,
        "qty": 0,
        "subs": []
      }
    ]
  },
  "legendary_northmen_small": {
    "id": "legendary_northmen_small",
    "builtin": true,
    "name": "Legendary Northmen Small (100 pts)*",
    "armySize": "Small Army Size (100pts)",
    "era": "(from late 8th to 13th century)",
    "note": "This list covers the Northmen or Danes, more often called Vikings or Norsemen in our modern days.\nThey were both merchants, farmers, explorers and warriors who sometimes raided, pillaged and conquered settlements throughout principally from North to South of Europe.\nWith that list you can do DBA III/40 Viking armies and, with adding some parts in red, some fantastic and Northmen Mythology. Leidangs Armies (III/40c & d) agression value is 1. \nEric Delemer 01/05/2025.",
    "freeNotes": "(only if you choose a Mage in your list)\nUndead, Battle Frenzy (cf DBF Rules Book).\n\nRitual Spell : Fog Patch, difficulty 4. \nIf successful, It creates a patch of Fog entirely within 5BW of the Caster with no dimension larger than 3BW. The duration of the Fog depends on a Dice 6.\nThe characteristic of the Fog is like a Wood Terrain Feature (cf p 37-38), apart that all Ranged Combat inside the Fog Patch are impossible and all Close Combats \nentirely inside the Fog Patch will have a modifier of -2. The Spell can be cast only one time (successful or not) \n\nRitual Spell : Tumultuous Weather (or Thor Anger), difficulty  3 (cf DBF Rules Book p77).\n\nRitual Spell : Incite Frenzy, difficulty  3 / 5 (cf DBF Rules Book p64). \n\nRitual Spell : Wheel of Destiny, difficulty 5. \nIf successful, the selected Non-Undead Element, will have the possibility to re-roll his Ranged Combat dice or his Close Combat dice one time only.\nThis Spell cannot be cast again on the same element. \n\nRitual Spell : Heal my Wounds! Difficulty 4. \nIf successful, the selected Element will not be destroyed this turn as Gods have other ideas for him: converting Destroyed to Recoil. \nBut if the combat result is Fleeing, the element will be destroyed instead (Gods do not like Cowards!).\nThis Spell cannot be cast again on the same element. \n",
    "limit": 100,
    "aggression": 4,
    "terrain": "Littoral",
    "troops": [
      {
        "id": "jarl",
        "mythic": false,
        "name": "Jarl, noble chief",
        "type": "Blades (Solid), General (C-in-C)",
        "min": 0,
        "max": 1,
        "cost": 16,
        "qty": 1,
        "subs": [
          {
            "id": "jarl_hero",
            "name": "Upgrade to Mythic Hero",
            "type": "Hero (C-in-C)",
            "min": 0,
            "max": 1,
            "mod": 2,
            "qty": 0
          },
          {
            "id": "jarl_elite",
            "name": "Upgrade to Elite",
            "type": "Elite",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "jarl_lethal",
            "name": "Upgrade to Lethal",
            "type": "Lethal",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "housecarls",
        "mythic": false,
        "name": "Housecarls",
        "type": "Blades (Solid)",
        "min": 0,
        "max": 2,
        "cost": 6,
        "qty": 0,
        "subs": [
          {
            "id": "hc_gen",
            "name": "Upgrade to General",
            "type": "General",
            "min": 0,
            "max": 1,
            "mod": 10,
            "qty": 0
          },
          {
            "id": "hc_elite",
            "name": "Upgrade to Elite Warriors",
            "type": "Blades (Solid), Elite",
            "min": 0,
            "max": 1,
            "mod": 2,
            "qty": 0
          },
          {
            "id": "hc_berserk",
            "name": "Change to Berserks Warriors",
            "type": "Warbands Wb (Fast) Battle Frenzy",
            "min": 0,
            "max": 1,
            "mod": -2,
            "qty": 0
          },
          {
            "id": "hc_boendr",
            "name": "Change to Boendr Archers Skirmishers",
            "type": "Skirmishers",
            "min": 0,
            "max": 1,
            "mod": -3,
            "qty": 0
          }
        ]
      },
      {
        "id": "looters",
        "mythic": false,
        "name": "Undisciplined Looters Warriors",
        "type": "Blades (Fast)",
        "min": 5,
        "max": 10,
        "cost": 6,
        "qty": 5,
        "subs": [
          {
            "id": "loot_hirds",
            "name": "Upgrade to Hirds Warriors",
            "type": "Blades (Solid)",
            "min": 5,
            "max": 10,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "loot_hm",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "loot_poor",
            "name": "Downgrade to Enrolled Boendr Farmers, Poor",
            "type": "Blades (Solid), Poor",
            "min": 0,
            "max": 3,
            "mod": -1,
            "qty": 0
          },
          {
            "id": "loot_fin",
            "name": "Change to Fast Auxilias (in Finland only)",
            "type": "Auxilia (Fast)",
            "min": 0,
            "max": 6,
            "mod": -2,
            "qty": 0
          }
        ]
      },
      {
        "id": "boendr",
        "mythic": false,
        "name": "Boendr Archers",
        "type": "Bow (Solid)",
        "min": 0,
        "max": 2,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "ba_berserk",
            "name": "Change to Berserks Warriors: Warband with Battle Frenzy",
            "type": "Warbands Wb (Fast)",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "ba_skirm",
            "name": "Change to Boendr Archers Skirmishers",
            "type": "Skirmishers",
            "min": 0,
            "max": 2,
            "mod": -1,
            "qty": 0
          },
          {
            "id": "ba_fast",
            "name": "Change to Fast Boendr Archers",
            "type": "Bow (Fast)",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "ba_irish",
            "name": "Change to (if from Dublin or Manx) Irish Warriors",
            "type": "Auxiliary (Fast)",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "ba_merc",
            "name": "Change to Mercenaries Looters",
            "type": "Blades (Fast)",
            "min": 0,
            "max": 1,
            "mod": 2,
            "qty": 0
          },
          {
            "id": "ba_thrall",
            "name": "Change to Thralls Horde",
            "type": "Horde (Solid)",
            "min": 0,
            "max": 1,
            "mod": -1,
            "qty": 0
          }
        ]
      },
      {
        "id": "wolves",
        "mythic": true,
        "name": "Wolves",
        "type": "Beast (Fast), Battle Frenzy",
        "min": 0,
        "max": 2,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "wolves_dire",
            "name": "Change to Dire Wolves / Reanimated Beast",
            "type": "Beast, (Fast), Undead",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          }
        ]
      },
      {
        "id": "volva",
        "mythic": true,
        "name": "Völva woman Chaman",
        "type": "Cleric",
        "min": 0,
        "max": 1,
        "cost": 8,
        "qty": 0,
        "subs": [
          {
            "id": "volva_mage",
            "name": "Most Powerful Völva: Change to Mage",
            "type": "Mage (level 2)",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "volva_lvl",
            "name": "Upgrade or downgrade Mage (per Level, Mage level 1 to 5)",
            "type": "Mage Level Modifier (+1 / -1 per level)",
            "min": -1,
            "max": 3,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "valkyries",
        "mythic": true,
        "name": "Valkyries Knights",
        "type": "Paladin (solid), Mounted, Elite",
        "min": 0,
        "max": 1,
        "cost": 10,
        "qty": 0,
        "subs": [
          {
            "id": "valk_fly",
            "name": "Change to mounted Great Flyers",
            "type": "Great Flyers, Unwieldly, Lethal, Elite",
            "min": 0,
            "max": 1,
            "mod": 3,
            "qty": 0
          }
        ]
      },
      {
        "id": "boar",
        "mythic": true,
        "name": "Wild Geant Boar, Heavy Armor",
        "type": "Behemoth, Heavy Armor",
        "min": 0,
        "max": 1,
        "cost": 7,
        "qty": 0,
        "subs": []
      },
      {
        "id": "draugh",
        "mythic": true,
        "name": "Draugh Undead Warriors (Ghouls)",
        "type": "Blades (solid), Undead",
        "min": 0,
        "max": 2,
        "cost": 6,
        "qty": 0,
        "subs": []
      },
      {
        "id": "trolls",
        "mythic": true,
        "name": "Trolls",
        "type": "Great Beasts",
        "min": 0,
        "max": 2,
        "cost": 5,
        "qty": 0,
        "subs": []
      },
      {
        "id": "ravens",
        "mythic": true,
        "name": "Giant Ravens",
        "type": "Flyers",
        "min": 0,
        "max": 2,
        "cost": 4,
        "qty": 0,
        "subs": []
      }
    ]
  },
  "legendary_northmen": {
    "id": "legendary_northmen",
    "builtin": true,
    "name": "Legendary Northmen (200pts)*",
    "armySize": "Normal Army Size (200pts)",
    "era": "(from late 8th to 13th century)",
    "note": "This list covers the Northmen or Danes, more often called Vikings or Norsemen in our modern days.\nThey were both merchants, farmers, explorers and warriors who sometimes raided, pillaged and conquered settlements throughout principally from North to South of Europe.\nWith that list you can do DBA III/40 Viking armies and, with adding some parts in red, some fantastic and Northmen Mythology. Leidangs Armies (III/40c & d) agression value is 1. \nEric Delemer 01/05/2025.",
    "freeNotes": "(only if you choose a Mage in your list)\nUndead, Battle Frenzy (cf DBF Rules Book).\n\nRitual Spell : Fog Patch, difficulty 4. \nIf successful, It creates a patch of Fog entirely within 5BW of the Caster with no dimension larger than 3BW. The duration of the Fog depends on a Dice 6.\nThe characteristic of the Fog is like a Wood Terrain Feature (cf p 37-38), apart that all Ranged Combat inside the Fog Patch are impossible and all Close Combats \nentirely inside the Fog Patch will have a modifier of -2. The Spell can be cast only one time (successful or not) \n\nRitual Spell : Tumultuous Weather (or Thor Anger), difficulty  3 (cf DBF Rules Book p77).\n\nRitual Spell : Incite Frenzy, difficulty  3 / 5 (cf DBF Rules Book p64). \n\nRitual Spell : Wheel of Destiny, difficulty 5. \nIf successful, the selected Non-Undead Element, will have the possibility to re-roll his Ranged Combat dice or his Close Combat dice one time only.\nThis Spell cannot be cast again on the same element. \n\nRitual Spell : Heal my Wounds! Difficulty 4. \nIf successful, the selected Element will not be destroyed this turn as Gods have other ideas for him: converting Destroyed to Recoil. \nBut if the combat result is Fleeing, the element will be destroyed instead (Gods do not like Cowards!).\nThis Spell cannot be cast again on the same element. \n",
    "limit": 200,
    "aggression": 4,
    "terrain": "Littoral",
    "troops": [
      {
        "id": "jarl",
        "mythic": false,
        "name": "Jarl, noble chief",
        "type": "Blades (Solid), General (C-in-C)",
        "min": 0,
        "max": 1,
        "cost": 16,
        "qty": 1,
        "subs": [
          {
            "id": "jarl_hero",
            "name": "Upgrade to Mythic Hero",
            "type": "Hero (C-in-C)",
            "min": 0,
            "max": 1,
            "mod": 2,
            "qty": 0
          },
          {
            "id": "jarl_elite",
            "name": "Upgrade to Elite",
            "type": "Elite",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "jarl_lethal",
            "name": "Upgrade to Lethal",
            "type": "Lethal",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "housecarls",
        "mythic": false,
        "name": "Housecarls",
        "type": "Blades (Solid)",
        "min": 1,
        "max": 5,
        "cost": 6,
        "qty": 1,
        "subs": [
          {
            "id": "hc_gen",
            "name": "Upgrade to General",
            "type": "General",
            "min": 0,
            "max": 3,
            "mod": 10,
            "qty": 0
          },
          {
            "id": "hc_elite",
            "name": "Upgrade to Elite Warriors",
            "type": "Blades (Solid), Elite",
            "min": 0,
            "max": 2,
            "mod": 2,
            "qty": 0
          },
          {
            "id": "hc_berserk",
            "name": "Change to Berserks Warriors",
            "type": "Warbands Wb (Fast) Battle Frenzy",
            "min": 0,
            "max": 2,
            "mod": -2,
            "qty": 0
          },
          {
            "id": "hc_boendr",
            "name": "Change to Boendr Archers Skirmishers",
            "type": "Skirmishers",
            "min": 0,
            "max": 3,
            "mod": -3,
            "qty": 0
          }
        ]
      },
      {
        "id": "looters",
        "mythic": false,
        "name": "Undisciplined Looters Warriors",
        "type": "Blades (Fast)",
        "min": 10,
        "max": 20,
        "cost": 6,
        "qty": 10,
        "subs": [
          {
            "id": "loot_hirds",
            "name": "Upgrade to Hirds Warriors",
            "type": "Blades (Solid)",
            "min": 10,
            "max": 20,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "loot_hm",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 5,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "loot_poor",
            "name": "Downgrade to Enrolled Boendr Farmers, Poor",
            "type": "Blades (Solid), Poor",
            "min": 0,
            "max": 8,
            "mod": -1,
            "qty": 0
          },
          {
            "id": "loot_fin",
            "name": "Change to Fast Auxilias (in Finland only)",
            "type": "Auxilia (Fast)",
            "min": 0,
            "max": 16,
            "mod": -2,
            "qty": 0
          }
        ]
      },
      {
        "id": "boendr",
        "mythic": false,
        "name": "Boendr Archers",
        "type": "Bow (Solid)",
        "min": 1,
        "max": 5,
        "cost": 4,
        "qty": 1,
        "subs": [
          {
            "id": "ba_berserk",
            "name": "Change to Berserks Warriors: Warband with Battle Frenzy",
            "type": "Warbands Wb (Fast)",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "ba_skirm",
            "name": "Change to Boendr Archers Skirmishers",
            "type": "Skirmishers",
            "min": 1,
            "max": 5,
            "mod": -1,
            "qty": 0
          },
          {
            "id": "ba_fast",
            "name": "Change to Fast Boendr Archers",
            "type": "Bow (Fast)",
            "min": 1,
            "max": 5,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "ba_irish",
            "name": "Change to (if from Dublin or Manx) Irish Warriors",
            "type": "Auxiliary (Fast)",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "ba_merc",
            "name": "Change to Mercenaries Looters",
            "type": "Blades (Fast)",
            "min": 0,
            "max": 2,
            "mod": 2,
            "qty": 0
          },
          {
            "id": "ba_thrall",
            "name": "Change to Thralls Horde",
            "type": "Horde (Solid)",
            "min": 0,
            "max": 3,
            "mod": -1,
            "qty": 0
          }
        ]
      },
      {
        "id": "wolves",
        "mythic": true,
        "name": "Wolves",
        "type": "Beast (Fast), Battle Frenzy",
        "min": 0,
        "max": 2,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "wolves_dire",
            "name": "Change to Dire Wolves / Reanimated Beast",
            "type": "Beast, (Fast), Undead",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          }
        ]
      },
      {
        "id": "volva",
        "mythic": true,
        "name": "Völva woman Chaman",
        "type": "Cleric",
        "min": 0,
        "max": 1,
        "cost": 8,
        "qty": 0,
        "subs": [
          {
            "id": "volva_mage",
            "name": "Most Powerful Völva: Change to Mage",
            "type": "Mage (level 2)",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "volva_lvl",
            "name": "Upgrade or downgrade Mage (per Level, Mage level 1 to 5)",
            "type": "Mage Level Modifier (+1 / -1 per level)",
            "min": -1,
            "max": 3,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "valkyries",
        "mythic": true,
        "name": "Valkyries Knights",
        "type": "Paladin (solid), Mounted, Elite",
        "min": 0,
        "max": 2,
        "cost": 10,
        "qty": 0,
        "subs": [
          {
            "id": "valk_fly",
            "name": "Change to mounted Great Flyers",
            "type": "Great Flyers, Unwieldly, Lethal, Elite",
            "min": 0,
            "max": 2,
            "mod": 3,
            "qty": 0
          }
        ]
      },
      {
        "id": "boar",
        "mythic": true,
        "name": "Wild Geant Boar, Heavy Armor",
        "type": "Behemoth, Heavy Armor",
        "min": 0,
        "max": 1,
        "cost": 7,
        "qty": 0,
        "subs": []
      },
      {
        "id": "draugh",
        "mythic": true,
        "name": "Draugh Undead Warriors (Ghouls)",
        "type": "Blades (solid), Undead",
        "min": 0,
        "max": 4,
        "cost": 6,
        "qty": 0,
        "subs": []
      },
      {
        "id": "trolls",
        "mythic": true,
        "name": "Trolls",
        "type": "Great Beasts",
        "min": 0,
        "max": 6,
        "cost": 5,
        "qty": 0,
        "subs": []
      },
      {
        "id": "ravens",
        "mythic": true,
        "name": "Giant Ravens",
        "type": "Flyers",
        "min": 0,
        "max": 4,
        "cost": 4,
        "qty": 0,
        "subs": []
      },
      {
        "id": "fenrir",
        "mythic": true,
        "name": "Giant Wolf Fenrir",
        "type": "Great Beast, Lethal, Elite",
        "min": 0,
        "max": 1,
        "cost": 8,
        "qty": 0,
        "subs": []
      },
      {
        "id": "fafnir",
        "mythic": true,
        "name": "Red Dragon Fafnir",
        "type": "Dragon, Fear, Lethal",
        "min": 0,
        "max": 1,
        "cost": 17,
        "qty": 0,
        "subs": []
      }
    ]
  },
  "war_of_the_roses_king": {
    "id": "war_of_the_roses_king",
    "builtin": true,
    "name": "War of the Roses Fantasy - King*",
    "armySize": "Standard Army Size",
    "era": "(late 15th century)",
    "note": "The Wars of the Roses, known at the time and in the following centuries as the Civil Wars, were a series of armed confrontations, machinations, battles and campaigns fought for control of \nthe English throne from 1455 to 1487. The conflict was fought between supporters of the House of York (whose emblem was a white rose) and the House of Lancaster (whose emblem, by \n1485, was a red rose) two rival cadet branches of the royal House of Plantagenet. Men-at-Arms, Longbowmen, German Mercenary Pikemen & Elizabeth Woodville as a witch! \n(Tom Thomas).",
    "freeNotes": "Special Rules: \n\nCamp Mage: cannot leave Camp but functions as a Level 2 Mage. Adds +4 to Camp CF. \n\nInspiring Figure: may reroll Close Combat die roll with a +1 but a subsequent roll of “1” removes the Hero and counts a 1 Element lost \nand if a General that Ability is lost.",
    "limit": 100,
    "aggression": 1,
    "terrain": "Arable",
    "troops": [
      {
        "id": "king",
        "mythic": false,
        "name": "Lancastrian / Yorkist Commander",
        "type": "Knight (Solid), General (C-in-C), Barding",
        "min": 1,
        "max": 1,
        "cost": 17,
        "qty": 1,
        "subs": [
          {
            "id": "king_bd",
            "name": "Dismount as Blade)",
            "type": "Blade (C-in-C) (Barding when mounted), Dismount",
            "min": 0,
            "max": 1,
            "mod": 2,
            "qty": 0
          },
          {
            "id": "edward4",
            "name": "if Edward IV",
            "type": "Inspiring Figure (C-in-C)",
            "min": 0,
            "max": 1,
            "mod": 3,
            "qty": 0
          },
          {
            "id": "rich3",
            "name": "if Richard III",
            "type": "Lethal",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "henry7",
            "name": "if Henry Tudor (Henry VII)",
            "type": "High Morale",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "warwick",
            "name": "if Warwick, 1 Kn, 1 Billmen, 1 Bow must be an Ally",
            "type": "",
            "min": 0,
            "max": 1,
            "mod": -3,
            "qty": 0
          }
        ]
      },
      {
        "id": "loyal_vassal",
        "mythic": false,
        "name": "Loyal Vassal",
        "type": "Knight (General, Barding)",
        "min": 0,
        "max": 1,
        "cost": 17,
        "qty": 0,
        "subs": [
          {
            "id": "loyal_bd",
            "name": "Dismount as Blade",
            "type": "Blade (Solid)",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "rich_york",
            "name": "Richard of York (Richard III) only if Edward IV is C-in-C",
            "type": "Lethal",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "elisabeth",
            "name": "Elizabeth Woodville (Edward IV’s Queen) only if Edward IV is C-in-C",
            "type": "Camp Mage Level 2",
            "min": 0,
            "max": 1,
            "mod": -12,
            "qty": 0
          }
        ]
      },
      {
        "id": "wotr_kn",
        "mythic": false,
        "name": "Knights",
        "type": "Knights (Solid)",
        "min": 2,
        "max": 4,
        "cost": 6,
        "qty": 2,
        "subs": []
      },
      {
        "id": "wotr_currours",
        "mythic": false,
        "name": "Currours",
        "type": "Cavalry",
        "min": 2,
        "max": 4,
        "cost": 4,
        "qty": 2,
        "subs": []
      },
      {
        "id": "wotr_bow",
        "mythic": false,
        "name": "Archers",
        "type": "Warbows (Loose Order)",
        "min": 3,
        "max": 6,
        "cost": 5,
        "qty": 3,
        "subs": []
      },
      {
        "id": "wotr_bill",
        "mythic": false,
        "name": "Retinue Billmen",
        "type": "Blades (Solid)",
        "min": 2,
        "max": 6,
        "cost": 6,
        "qty": 3,
        "subs": []
      },
      {
        "id": "wotr_pike",
        "mythic": false,
        "name": "German Mercenary Pikemen",
        "type": "Pikes (Solid)",
        "min": 0,
        "max": 2,
        "cost": 5,
        "qty": 1,
        "subs": []
      },
      {
        "id": "wotr_witch",
        "mythic": true,
        "name": "Elizabeth Woodville (Witch)",
        "type": "Mage (Level 2)",
        "min": 0,
        "max": 1,
        "cost": 8,
        "qty": 1,
        "subs": [
          {
            "id": "wotr_witch_lvl",
            "name": "Upgrade or downgrade Mage (per Level)",
            "type": "Mage Level Modifier (+1 / -1)",
            "min": -1,
            "max": 3,
            "mod": 1,
            "qty": 0
          }
        ]
      }
    ]
  },
  "celts_of_legend_small": {
    "id": "celts_of_legend_small",
    "builtin": true,
    "name": "Celts of Legend Small (100pts)*",
    "armySize": "Small Army Size (100pts)",
    "era": "(Iron Age to Early Medieval Legend)",
    "note": "This list covers the multitudes of different Celtics tribes of Gaul, before and during Gallic Wars until the conquest of all Gauls by Julius Cesar \n(maybe not all, legend said that there is still a small village who resist to the Roman Invaders! ;) ), North of Italy Tribes and Celtic Britons. \nYou got two possibilities here : choose Gallic (DBA II/11) or Celtic Britons troops (II/53). Aggression note: Gallic : 3 before 225 BC then 0 (0 for Celtic Britons). Eric Delemer 22/04/2025.",
    "freeNotes": "(only if you choose a Mage in your list)\nSPECIAL RULES : Druids Mage use the Power of the Gods of Nature for their rituals, so they can only use Ritual Spell and not Standard Spell. \n\nRitual Spell : Nature’s Wrath : Difficulty 4 cf DBF Rules Book \n\nRitual Spell : Incite Frenzy : Difficulty  3 / 5 cf DBF Rules Book. \n\nRitual Spell : Avalanche : Difficulty 5 cf DBF Rules Book. \n\nRitual Spell : Taranis Tears : Difficulty 5 \nIf successful, it rains… a Lot! During <one die 6> turns. Could be spell one time a battle only (successful or not) \nIt turns all Fields to Muddy (rough going), Shooting range is reduced of 1 BW. (all Shooting ranges of 1 BW distance remains at 1 BW) \n-1 for all Ranged Combat Modifiers. (it does not affect Standard or Ritual Spells)\t\nRitual Spell : Magic Potion : (maybe It must cost additional point as it’s powerful?) :\tDifficulty 5 \nTo be able to cook the Magic Potion, the Druid must be within 4 BW of his side Camp, Hamlet, City or Castle \nand the Druid was not the target of a Ranged Combat or Close Combat in the precedent Turn.\t\nIf successful, for one turn only, all foot elements will have +2 at Combat factor for Close Combat!",
    "limit": 100,
    "aggression": 3,
    "terrain": "Arable",
    "troops": [
      {
        "id": "celt_chief",
        "mythic": false,
        "name": "Tribal Leader",
        "type": "Warband (Solid or Fast ; Celtic Britons are Fast), General (C-in-C), Lethal",
        "min": 0,
        "max": 1,
        "cost": 14,
        "qty": 1,
        "subs": [
          {
            "id": "celt_hero",
            "name": "Upgrade to Hero",
            "type": "Hero (C-in-C)",
            "min": 0,
            "max": 1,
            "mod": 10,
            "qty": 0
          },
          {
            "id": "elite_gen",
            "name": "Upgrade to Elite",
            "type": "Elite",
            "min": 0,
            "max": 1,
            "mod": 2,
            "qty": 0
          },
          {
            "id": "celt_cav_gen",
            "name": "Change to Cavalry or Chariot",
            "type": "Cavalry (solid)",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          }
        ]
      },
      {
        "id": "gal_cav",
        "mythic": false,
        "name": "Gallic Cavalry",
        "type": "Cavalry Cv (solid)",
        "min": 2,
        "max": 4,
        "cost": 4,
        "qty": 2,
        "subs": [
          {
            "id": "gal_char",
            "name": "Change to Chariots",
            "type": "Chariot (solid)",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "gal_dis_wb",
            "name": "Upgrade to Dismount Warbands",
            "type": "Dismount Warband Wb (all solid or all fast)",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "gal_wb",
            "name": "Change to Warbands",
            "type": "Warband Wb (all solid or all fast)",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "gal_wb",
        "mythic": false,
        "name": "Gallic Warbands",
        "type": "Warbands Wb (all solid or all fast)",
        "min": 2,
        "max": 8,
        "cost": 4,
        "qty": 2,
        "subs": [
          {
            "id": "fan_wb",
            "name": "Fanatic Warband",
            "type": "Warband Wb (fast), Battle Frenzy",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "gal_skirm",
        "mythic": false,
        "name": "Gallic Skirmishers (Bow, Javelins or Slingers",
        "type": "Skirmishers",
        "min": 0,
        "max": 2,
        "cost": 3,
        "qty": 0,
        "subs": []
      },
      {
        "id": "celt_lh",
        "mythic": false,
        "name": "Celtic Britons Light Cavalry",
        "type": "Light Cavalry LH (fast)",
        "min": 0,
        "max": 2,
        "cost": 3,
        "qty": 0,
        "subs": []
      },
      {
        "id": "celt_char",
        "mythic": false,
        "name": "Celtic Britons Chariots",
        "type": "Chariot (solid)",
        "min": 0,
        "max": 3,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "celt_dis_wb",
            "name": "Upgrade to Dismount Warbands",
            "type": "Dismount Warband Wb (fast)",
            "min": 0,
            "max": 3,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "celt_wb",
            "name": "Change to Warbands",
            "type": "Warband Wb (fast)",
            "min": 0,
            "max": 3,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "celt_skirm",
            "name": "Change to Slinger Skirmishers",
            "type": "Skirmishers",
            "min": 0,
            "max": 3,
            "mod": -1,
            "qty": 0
          },
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "celt_wb",
        "mythic": false,
        "name": "Celtic Britons Warbands",
        "type": "Warbands Wb (fast)",
        "min": 2,
        "max": 6,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "celt_ywb",
        "mythic": false,
        "name": "Celtic Britons Young Warbands",
        "type": "Warband Wb (fast)",
        "min": 0,
        "max": 1,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "celt_fan_wb",
            "name": "Fanatic Warbands",
            "type": "Warband Wb (fast), Battle Frenzy",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "celt_skirm",
            "name": "Change to Slinger Skirmishers",
            "type": "Skirmishers",
            "min": 0,
            "max": 1,
            "mod": -1,
            "qty": 0
          }
        ]
      },
      {
        "id": "celt_druid",
        "mythic": true,
        "name": "Druids",
        "type": "Cleric",
        "min": 0,
        "max": 1,
        "cost": 8,
        "qty": 0,
        "subs": [
          {
            "id": "celt_druid_mage",
            "name": "Change to Mage (Level 2)",
            "type": "Mage (Level 2)",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "celt_druid_lvl",
            "name": "Upgrade or Downgrade Mage (per Level 1 to 5)",
            "type": "Mage Level Modifier (+1 / -1 per level)",
            "min": -1,
            "max": 3,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "celt_druid_gen",
            "name": "Upgrade to General",
            "type": "Gen",
            "min": 0,
            "max": 1,
            "mod": 10,
            "qty": 0
          },
          {
            "id": "celt_martyr",
            "name": "Downgrade to Martyr Druids or Fanatics Women Hordes",
            "type": "Horde HD (solid) Battle Frenzy",
            "min": 0,
            "max": 1,
            "mod": -5,
            "qty": 0
          }
        ]
      }
    ]
  },
  "celts_of_legend": {
    "id": "celts_of_legend",
    "builtin": true,
    "name": "Celts of Legend (200pts)*",
    "armySize": "Normal Army Size (200pts)",
    "era": "(Iron Age to Early Medieval Legend)",
    "note": "This list covers the multitudes of different Celtics tribes of Gaul, before and during Gallic Wars until the conquest of all Gauls by Julius Cesar \n(maybe not all, legend said that there is still a small village who resist to the Roman Invaders! ;) ), North of Italy Tribes and Celtic Britons. \nYou got two possibilities here : choose Gallic (DBA II/11) or Celtic Britons troops (II/53). Aggression note: Gallic : 3 before 225 BC then 0 (0 for Celtic Britons). Eric Delemer 22/04/2025.",
    "freeNotes": "(only if you choose a Mage in your list)\nSPECIAL RULES : Druids Mage use the Power of the Gods of Nature for their rituals, so they can only use Ritual Spell and not Standard Spell. \n\nRitual Spell : Nature’s Wrath : Difficulty 4 cf DBF Rules Book \n\nRitual Spell : Incite Frenzy : Difficulty  3 / 5 cf DBF Rules Book. \n\nRitual Spell : Avalanche : Difficulty 5 cf DBF Rules Book. \n\nRitual Spell : Taranis Tears : Difficulty 5 \nIf successful, it rains… a Lot! During <one die 6> turns. Could be spell one time a battle only (successful or not) \nIt turns all Fields to Muddy (rough going), Shooting range is reduced of 1 BW. (all Shooting ranges of 1 BW distance remains at 1 BW) \n-1 for all Ranged Combat Modifiers. (it does not affect Standard or Ritual Spells)\t\nRitual Spell : Magic Potion : (maybe It must cost additional point as it’s powerful?) :\tDifficulty 5 \nTo be able to cook the Magic Potion, the Druid must be within 4 BW of his side Camp, Hamlet, City or Castle \nand the Druid was not the target of a Ranged Combat or Close Combat in the precedent Turn.\t\nIf successful, for one turn only, all foot elements will have +2 at Combat factor for Close Combat!",
    "limit": 200,
    "aggression": 3,
    "terrain": "Arable",
    "troops": [
      {
        "id": "celt_chief",
        "mythic": false,
        "name": "Tribal Leader",
        "type": "Warband (Solid or Fast ; Celtic Britons are Fast), General (C-in-C), Lethal",
        "min": 0,
        "max": 1,
        "cost": 14,
        "qty": 1,
        "subs": [
          {
            "id": "celt_hero",
            "name": "Upgrade to Hero",
            "type": "Hero (C-in-C)",
            "min": 0,
            "max": 1,
            "mod": 10,
            "qty": 0
          },
          {
            "id": "elite_gen",
            "name": "Upgrade to Elite",
            "type": "Elite",
            "min": 0,
            "max": 1,
            "mod": 2,
            "qty": 0
          },
          {
            "id": "celt_cav_gen",
            "name": "Change to Cavalry or Chariot",
            "type": "Cavalry (solid)",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          }
        ]
      },
      {
        "id": "gal_ncav",
        "mythic": false,
        "name": "Gallic Noble Cavalry",
        "type": "Cavalry Cv (solid)",
        "min": 0,
        "max": 2,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "ncav_gen",
            "name": "Upgrade to General",
            "type": "Gen",
            "min": 0,
            "max": 2,
            "mod": 10,
            "qty": 0
          },
          {
            "id": "ncav_elite",
            "name": "Upgrade to Elite",
            "type": "Elite",
            "min": 0,
            "max": 2,
            "mod": 2,
            "qty": 0
          },
          {
            "id": "ncav_char",
            "name": "Change to Chariots",
            "type": "Chariot (solid)",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "gal_cav",
        "mythic": false,
        "name": "Gallic Cavalry",
        "type": "Cavalry Cv (solid)",
        "min": 5,
        "max": 10,
        "cost": 4,
        "qty": 5,
        "subs": [
          {
            "id": "gal_char",
            "name": "Change to Chariots",
            "type": "Chariot (solid)",
            "min": 0,
            "max": 5,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "gal_dis_wb",
            "name": "Upgrade to Dismount Warbands",
            "type": "Dismount Warband Wb (all solid or all fast)",
            "min": 0,
            "max": 5,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "gal_wb",
            "name": "Change to Warbands",
            "type": "Warband Wb (all solid or all fast)",
            "min": 0,
            "max": 5,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "gal_wb",
        "mythic": false,
        "name": "Gallic Warbands",
        "type": "Warbands Wb (all solid or all fast)",
        "min": 6,
        "max": 20,
        "cost": 4,
        "qty": 6,
        "subs": [
          {
            "id": "fan_wb",
            "name": "Fanatic Warband",
            "type": "Warband Wb (fast), Battle Frenzy",
            "min": 0,
            "max": 6,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 6,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "gal_skirm",
        "mythic": false,
        "name": "Gallic Skirmishers (Bow, Javelins or Slingers",
        "type": "Skirmishers",
        "min": 2,
        "max": 4,
        "cost": 3,
        "qty": 2,
        "subs": []
      },
      {
        "id": "celt_lh",
        "mythic": false,
        "name": "Celtic Britons Light Cavalry",
        "type": "Light Cavalry LH (fast)",
        "min": 2,
        "max": 6,
        "cost": 3,
        "qty": 0,
        "subs": []
      },
      {
        "id": "celt_char",
        "mythic": false,
        "name": "Celtic Britons Chariots",
        "type": "Chariot (solid)",
        "min": 3,
        "max": 8,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "celt_dis_wb",
            "name": "Upgrade to Dismount Warbands",
            "type": "Dismount Warband Wb (fast)",
            "min": 0,
            "max": 8,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "celt_wb",
            "name": "Change to Warbands",
            "type": "Warband Wb (fast)",
            "min": 0,
            "max": 8,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "celt_skirm",
            "name": "Change to Slinger Skirmishers",
            "type": "Skirmishers",
            "min": 0,
            "max": 8,
            "mod": -1,
            "qty": 0
          },
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 3,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "celt_wb",
        "mythic": false,
        "name": "Celtic Britons Warbands",
        "type": "Warbands Wb (fast)",
        "min": 6,
        "max": 16,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 4,
            "mod": 1,
            "qty": 0
          }
        ]
      },
      {
        "id": "celt_ywb",
        "mythic": false,
        "name": "Celtic Britons Young Warbands",
        "type": "Warband Wb (fast)",
        "min": 0,
        "max": 3,
        "cost": 4,
        "qty": 0,
        "subs": [
          {
            "id": "celt_fan_wb",
            "name": "Fanatic Warbands",
            "type": "Warband Wb (fast), Battle Frenzy",
            "min": 0,
            "max": 3,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "high_morale",
            "name": "Upgrade to High Morale unit",
            "type": "High Morale",
            "min": 0,
            "max": 3,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "celt_skirm",
            "name": "Change to Slinger Skirmishers",
            "type": "Skirmishers",
            "min": 0,
            "max": 3,
            "mod": -1,
            "qty": 0
          }
        ]
      },
      {
        "id": "celt_druid",
        "mythic": true,
        "name": "Druids",
        "type": "Cleric",
        "min": 0,
        "max": 2,
        "cost": 8,
        "qty": 0,
        "subs": [
          {
            "id": "celt_druid_mage",
            "name": "Change to Mage (Level 2)",
            "type": "Mage (Level 2)",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "celt_druid_lvl",
            "name": "Upgrade or Downgrade Mage (per Level 1 to 5)",
            "type": "Mage Level Modifier (+1 / -1 per level)",
            "min": -2,
            "max": 6,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "celt_druid_gen",
            "name": "Upgrade to General",
            "type": "Gen",
            "min": 0,
            "max": 2,
            "mod": 10,
            "qty": 0
          },
          {
            "id": "celt_martyr",
            "name": "Downgrade to Martyr Druids or Fanatics Women Hordes",
            "type": "Horde HD (solid) Battle Frenzy",
            "min": 0,
            "max": 2,
            "mod": -5,
            "qty": 0
          }
        ]
      }
    ]
  },
  "sea_people_i_28": {
    "id": "sea_people_i_28",
    "builtin": true,
    "name": "Sea People I/28 (DBA 3.0)",
    "armySize": "Small Army Size",
    "era": "-1208 > -1176",
    "note": "As an example to show what it is possible, this army match the DBA 3.0 one, between 70 and 80 pts with all options for 12 stands",
    "freeNotes": "",
    "limit": 100,
    "aggression": 4,
    "terrain": "Littoral",
    "troops": [
      {
        "id": "id_y72t3ij",
        "mythic": false,
        "name": "General 4Bd",
        "type": "Blades (Solid), General (C-in-C)",
        "min": 1,
        "max": 1,
        "cost": 16,
        "qty": 1,
        "subs": [
          {
            "id": "id_fambxr2",
            "name": "Change to Light Chariot",
            "type": "Light Chariot (LCh)",
            "min": 0,
            "max": 1,
            "mod": -3,
            "qty": 0
          },
          {
            "id": "id_ibsvpcm",
            "name": "Change to Heavy Chariot",
            "type": "Heavy Chariot (HCh)",
            "min": 0,
            "max": 1,
            "mod": -1,
            "qty": 0
          }
        ]
      },
      {
        "id": "id_ooiq7y6",
        "mythic": false,
        "name": "Elite Troops",
        "type": "Blades (Solid)",
        "min": 0,
        "max": 2,
        "cost": 6,
        "qty": 2,
        "subs": [
          {
            "id": "id_fci5ixb",
            "name": "Upgrade to Elite",
            "type": "Elite",
            "min": 0,
            "max": 2,
            "mod": 2,
            "qty": 0
          }
        ]
      },
      {
        "id": "id_irz4te4",
        "mythic": false,
        "name": "Warriors",
        "type": "Blades (fast)",
        "min": 0,
        "max": 6,
        "cost": 6,
        "qty": 6,
        "subs": []
      },
      {
        "id": "id_iq6o7sz",
        "mythic": false,
        "name": "Light Support, Shekleshs or Tereshs",
        "type": "Auxilia (fast)",
        "min": 0,
        "max": 3,
        "cost": 4,
        "qty": 3,
        "subs": [
          {
            "id": "id_du2ebss",
            "name": "Change to Skirmishers",
            "type": "Skirmishers",
            "min": 0,
            "max": 3,
            "mod": -1,
            "qty": 0
          }
        ]
      }
    ]
  },
  "vampire_lords": {
    "id": "vampire_lords",
    "builtin": true,
    "name": "Vampire Lords",
    "armySize": "Normal Army Size",
    "era": "",
    "note": "Custom user-saved DBF army list.",
    "freeNotes": "",
    "limit": 200,
    "aggression": 4,
    "terrain": "Waste",
    "troops": [
      {
        "id": "id_slvb6ow",
        "mythic": true,
        "name": "Vampire Lord",
        "type": "Hero General C-in-C",
        "min": 1,
        "max": 1,
        "cost": 25,
        "qty": 1,
        "subs": [
          {
            "id": "id_xwh28oc",
            "name": "Upgrade to Reanimator",
            "type": "Reanimator",
            "min": 1,
            "max": 1,
            "mod": 1,
            "qty": 1
          },
          {
            "id": "id_609nudd",
            "name": "Upgrade to Aerial Hero",
            "type": "Hero (C-in-C)",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "id_gmgjv5g",
            "name": "Ride a Monstrous Mount",
            "type": "Lethal",
            "min": 0,
            "max": 1,
            "mod": 1,
            "qty": 1
          }
        ]
      },
      {
        "id": "id_u0mh8hq",
        "mythic": true,
        "name": "Vampire Noble",
        "type": "Hero",
        "min": 0,
        "max": 2,
        "cost": 15,
        "qty": 2,
        "subs": [
          {
            "id": "id_xjuex0b",
            "name": "Upgrade to Aerial Hero",
            "type": "Hero (C-in-C)",
            "min": 0,
            "max": 2,
            "mod": 2,
            "qty": 2
          },
          {
            "id": "id_htkaj0x",
            "name": "Upgrade to General",
            "type": "General",
            "min": 0,
            "max": 2,
            "mod": 10,
            "qty": 2
          }
        ]
      },
      {
        "id": "id_h59d6w0",
        "mythic": true,
        "name": "Thralls",
        "type": "Hordes (Solid)",
        "min": 3,
        "max": 9,
        "cost": 3,
        "qty": 3,
        "subs": [
          {
            "id": "id_iavqp1l",
            "name": "Undead",
            "type": "Undead",
            "min": 3,
            "max": 9,
            "mod": 0,
            "qty": 3
          }
        ]
      },
      {
        "id": "id_k8xg24o",
        "mythic": true,
        "name": "Skeletons Warriors",
        "type": "Auxilia (solid), Undead",
        "min": 3,
        "max": 12,
        "cost": 4,
        "qty": 8,
        "subs": [
          {
            "id": "id_xmcog1g",
            "name": "Change Auxillia to Elite Guard Blades ",
            "type": "Blades",
            "min": 0,
            "max": 4,
            "mod": 2,
            "qty": 4
          },
          {
            "id": "id_l2h24jq",
            "name": "Undead",
            "type": "Undead",
            "min": 3,
            "max": 12,
            "mod": 0,
            "qty": 4
          }
        ]
      },
      {
        "id": "id_0bb6zbk",
        "mythic": true,
        "name": "Ghouls",
        "type": "Warband Wb (Fast), Undead",
        "min": 0,
        "max": 6,
        "cost": 4,
        "qty": 2,
        "subs": [
          {
            "id": "id_bp7ztkk",
            "name": "Undead",
            "type": "Undead",
            "min": 0,
            "max": 6,
            "mod": 0,
            "qty": 2
          }
        ]
      },
      {
        "id": "id_e56vqrh",
        "mythic": true,
        "name": "Dire Wolves",
        "type": "Beast Bt (Fast)",
        "min": 0,
        "max": 6,
        "cost": 4,
        "qty": 2,
        "subs": [
          {
            "id": "id_8g2kw8j",
            "name": "Undead",
            "type": "Undead",
            "min": 0,
            "max": 6,
            "mod": 0,
            "qty": 2
          }
        ]
      },
      {
        "id": "id_3a2pnsz",
        "mythic": true,
        "name": "Evil Spirits",
        "type": "Hordes (Solid)",
        "min": 0,
        "max": 6,
        "cost": 3,
        "qty": 2,
        "subs": [
          {
            "id": "id_yzglfm3",
            "name": "Banshees",
            "type": "Warband",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "id_k4ieim8",
            "name": "Mounted Wraiths",
            "type": "Cavalry",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 0
          },
          {
            "id": "id_93ey4b4",
            "name": "Upgrade to Ethereal",
            "type": "Ethereal",
            "min": 0,
            "max": 6,
            "mod": 1,
            "qty": 2
          },
          {
            "id": "id_aygf9vh",
            "name": "Wraiths",
            "type": "Blades",
            "min": 0,
            "max": 2,
            "mod": 3,
            "qty": 2
          }
        ]
      },
      {
        "id": "id_jlolbxh",
        "mythic": true,
        "name": "Bat Swarms",
        "type": "Flyers Fl (Fast)",
        "min": 1,
        "max": 6,
        "cost": 4,
        "qty": 1,
        "subs": []
      },
      {
        "id": "id_gdb1gx1",
        "mythic": true,
        "name": "Giant Ghouls",
        "type": "Great Beasts GB (Solid)",
        "min": 0,
        "max": 3,
        "cost": 5,
        "qty": 1,
        "subs": [
          {
            "id": "id_qhhcdya",
            "name": "Undead",
            "type": "Undead",
            "min": 0,
            "max": 3,
            "mod": 0,
            "qty": 1
          }
        ]
      },
      {
        "id": "id_gpeqr5a",
        "mythic": true,
        "name": "Skeleton Knights",
        "type": "Knights (Solid)",
        "min": 1,
        "max": 6,
        "cost": 5,
        "qty": 2,
        "subs": [
          {
            "id": "id_iuddir8",
            "name": "Undead",
            "type": "Undead",
            "min": 1,
            "max": 6,
            "mod": 0,
            "qty": 1
          }
        ]
      },
      {
        "id": "id_q7drftf",
        "mythic": true,
        "name": "Vampire Knights",
        "type": "Knights (Solid)",
        "min": 1,
        "max": 3,
        "cost": 5,
        "qty": 2,
        "subs": [
          {
            "id": "id_ve3i8y9",
            "name": "Upgrade to Barding",
            "type": "Barding",
            "min": 1,
            "max": 3,
            "mod": 1,
            "qty": 2
          }
        ]
      },
      {
        "id": "id_jb0f3cz",
        "mythic": true,
        "name": "Reanimated Dragon",
        "type": "Dragon Dg (Solid)",
        "min": 0,
        "max": 1,
        "cost": 15,
        "qty": 0,
        "subs": [
          {
            "id": "id_fcygfbo",
            "name": "Undead",
            "type": "Undead",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          }
        ]
      },
      {
        "id": "id_06rxj65",
        "mythic": true,
        "name": "Necromantic Engine or Hearses",
        "type": "Infernal Machines IM (Solid)",
        "min": 0,
        "max": 2,
        "cost": 5,
        "qty": 1,
        "subs": [
          {
            "id": "id_u8z9zk5",
            "name": "Upgrade to Reanimator",
            "type": "Reanimator",
            "min": 0,
            "max": 2,
            "mod": 1,
            "qty": 1
          }
        ]
      }
    ]
  },
  "gallic_celts_dba": {
    "id": "gallic_celts_dba",
    "builtin": true,
    "name": "Gallic Celts - DBA",
    "armySize": "Normal Army Size",
    "era": "-400 > -50",
    "note": "As an example to show what it is possible, this army match the DBA 3.0, 57 points for 12 stands",
    "freeNotes": "",
    "limit": 100,
    "aggression": 0,
    "terrain": "Arable",
    "troops": [
      {
        "id": "id_aca8ot5",
        "mythic": false,
        "name": "Tribe Leader",
        "type": "General — Warband (Solid), C-in-C",
        "min": 1,
        "max": 1,
        "cost": 14,
        "qty": 1,
        "subs": [
          {
            "id": "id_j9v0zte",
            "name": "Change to Cavalry",
            "type": "Cavalry",
            "min": 0,
            "max": 1,
            "mod": 0,
            "qty": 0
          },
          {
            "id": "id_p8qx4di",
            "name": "Change to LCh",
            "type": "Light Mounted",
            "min": 0,
            "max": 1,
            "mod": -1,
            "qty": 0
          }
        ]
      },
      {
        "id": "id_0rxlocv",
        "mythic": false,
        "name": "Cavalry",
        "type": "Cavalry Cv (Solid)",
        "min": 0,
        "max": 2,
        "cost": 4,
        "qty": 2,
        "subs": [
          {
            "id": "id_gi0dsea",
            "name": "Change to LCh",
            "type": "Light Mounted",
            "min": 0,
            "max": 2,
            "mod": -1,
            "qty": 0
          }
        ]
      },
      {
        "id": "id_l5sjnj0",
        "mythic": false,
        "name": "Cavalry",
        "type": "Cavalry Cv (Solid)",
        "min": 0,
        "max": 2,
        "cost": 4,
        "qty": 2,
        "subs": [
          {
            "id": "id_7crmaot",
            "name": "Change Cavalry to Warband",
            "type": "Warband",
            "min": 0,
            "max": 2,
            "mod": 0,
            "qty": 0
          }
        ]
      },
      {
        "id": "id_o3atg4q",
        "mythic": false,
        "name": "Warbands",
        "type": "Warband Wb (Solid)",
        "min": 0,
        "max": 6,
        "cost": 4,
        "qty": 6,
        "subs": []
      },
      {
        "id": "id_lzmmnuo",
        "mythic": false,
        "name": "Skirmishers",
        "type": "Skirmishers Sk (Fast)",
        "min": 0,
        "max": 1,
        "cost": 3,
        "qty": 1,
        "subs": []
      }
    ]
  }
};
