// Frozen public Ekoparty lineup; event 705 problem IDs verified December 8, 2026.
// Keep historical catalogs and private organizer materials out of this file.
export const EVENT_URL = "https://compete.metactf.com/705/"
export const JOIN_URL = "https://skbt.io/btvphilly26"
export const DISCORD_URL = "https://discord.gg/blueteamvillage"
export const GEOSINT_URL = "https://geosint.blueteamvillage.org/"

export const phillyChallenges = [
  {
    "id": 11,
    "scenario": "INC-000",
    "title": "Ghost in the shm",
    "track": "malware-forensics",
    "difficulty": "Beginner",
    "points": 100,
    "description": "Follow the captured process chain and shared-memory artifacts to reconstruct an attempted re-execution.",
    "environment": "Docker"
  },
  {
    "id": 12,
    "scenario": "INC-000",
    "title": "ID me baby, yeah!",
    "track": "malware-forensics",
    "difficulty": "Advanced",
    "points": 500,
    "description": "Attribute the activity on this host. Correlate process ancestry, ownership and on-disk artifacts until you can name the thing responsible with confidence.",
    "environment": "Docker"
  },
  {
    "id": 13,
    "scenario": "INC-002",
    "title": "Name that botnet",
    "track": "malware-forensics",
    "difficulty": "Advanced",
    "points": 100,
    "description": "The sample on this host belongs to a known family. Examine its indicators and behaviour, then match them against publicly documented malware families to identify it.",
    "environment": "Docker"
  },
  {
    "id": 24,
    "scenario": "INC-003",
    "title": "Preload path planted",
    "track": "malware-forensics",
    "difficulty": "Intermediate",
    "points": 100,
    "description": "Inspect the host’s loader configuration to trace a planted persistence mechanism, even where its payload is absent.",
    "environment": "Docker"
  },
  {
    "id": 9,
    "scenario": "INC-010",
    "title": "ASEP with a fake name",
    "track": "malware-forensics",
    "difficulty": "Beginner",
    "points": 100,
    "description": "One of this host's auto-start entries is impersonating something legitimate. Review the persistence mechanisms and pick out the one that does not belong.",
    "environment": "Docker"
  },
  {
    "id": 10,
    "scenario": "INC-010",
    "title": "Where does init point?",
    "track": "malware-forensics",
    "difficulty": "Beginner",
    "points": 100,
    "description": "Follow the boot and service configuration on this host and establish what actually gets executed at start-up.",
    "environment": "Docker"
  },
  {
    "id": 22,
    "scenario": "INC-019",
    "title": ".env of your nightmares",
    "track": "malware-forensics",
    "difficulty": "Beginner",
    "points": 100,
    "description": "Application configuration on this host was left somewhere it should not have been. Audit the configuration files and determine what was exposed.",
    "environment": "Docker"
  },
  {
    "id": 23,
    "scenario": "INC-019",
    "title": "Script that started it",
    "track": "malware-forensics",
    "difficulty": "Beginner",
    "points": 100,
    "description": "Work backwards from the activity on this host to the script that kicked it off, and establish how it was invoked.",
    "environment": "Docker"
  },
  {
    "id": 14,
    "scenario": "INC-020",
    "title": "Azazel control plane",
    "track": "malware-forensics",
    "difficulty": "Advanced",
    "points": 400,
    "description": "Analyze the recovered binary to understand the control interface used by an Azazel-derived rootkit.",
    "environment": "Docker"
  },
  {
    "id": 15,
    "scenario": "INC-022",
    "title": "Beacon that never lands",
    "track": "malware-forensics",
    "difficulty": "Advanced",
    "points": 500,
    "description": "An implant on this host keeps calling out and never gets an answer. Reconstruct its beaconing configuration from the artifacts it left behind.",
    "environment": "Docker"
  },
  {
    "id": 16,
    "scenario": "INC-030",
    "title": "F-01 · Baseline Drift: Quiet Beacon",
    "track": "incident-response",
    "difficulty": "TBA",
    "points": 100,
    "description": "Compare current activity against the environment's baseline and isolate the low-and-slow outbound traffic hiding inside normal network noise.",
    "environment": "Docker"
  },
  {
    "id": 17,
    "scenario": "INC-030",
    "title": "F-03 · Initial Access: Compromised User",
    "track": "incident-response",
    "difficulty": "TBA",
    "points": 100,
    "description": "Correlate identity and authentication evidence to establish which account the intruder took control of.",
    "environment": "Docker"
  },
  {
    "id": 18,
    "scenario": "INC-030",
    "title": "F-04 · Initial Access: First Success",
    "track": "incident-response",
    "difficulty": "TBA",
    "points": 100,
    "description": "Pin down the moment the attacker first got in. Separate the successful attempt from the noise around it and fix it on the timeline.",
    "environment": "Docker"
  },
  {
    "id": 19,
    "scenario": "INC-030",
    "title": "F-05 · Initial Access: Entry Vector",
    "track": "incident-response",
    "difficulty": "TBA",
    "points": 100,
    "description": "Establish how the intruder reached the environment in the first place — which exposed service or path carried them in.",
    "environment": "Docker"
  },
  {
    "id": 20,
    "scenario": "INC-030",
    "title": "F-06 · Foothold: Stager Hash",
    "track": "incident-response",
    "difficulty": "TBA",
    "points": 100,
    "description": "Recover the first-stage payload dropped on the compromised host and produce the identifier that uniquely fingerprints it.",
    "environment": "Docker"
  },
  {
    "id": 21,
    "scenario": "INC-030",
    "title": "F-13 · Movement: Lateral Method",
    "track": "incident-response",
    "difficulty": "TBA",
    "points": 100,
    "description": "Follow the intruder off the first host and determine the technique they used to reach the next one.",
    "environment": "Docker"
  },
  {
    "id": 1,
    "scenario": "OSINT",
    "title": "Drop Pin One",
    "track": "osint",
    "difficulty": "TBA",
    "points": 150,
    "description": "A pin has been dropped on a map. Use the panoramic imagery and environmental clues in the GEOSINT environment to work out where it is.",
    "environment": "Browser"
  },
  {
    "id": 2,
    "scenario": "OSINT",
    "title": "Drop Pin Two",
    "track": "osint",
    "difficulty": "TBA",
    "points": 150,
    "description": "A pin has been dropped on a map. Use the panoramic imagery and environmental clues in the GEOSINT environment to work out where it is.",
    "environment": "Browser"
  },
  {
    "id": 3,
    "scenario": "OSINT",
    "title": "Drop Pin Three",
    "track": "osint",
    "difficulty": "TBA",
    "points": 150,
    "description": "A pin has been dropped on a map. Use the panoramic imagery and environmental clues in the GEOSINT environment to work out where it is.",
    "environment": "Browser"
  },
  {
    "id": 4,
    "scenario": "OSINT",
    "title": "Drop Pin Four",
    "track": "osint",
    "difficulty": "TBA",
    "points": 150,
    "description": "A pin has been dropped on a map. Use the panoramic imagery and environmental clues in the GEOSINT environment to work out where it is.",
    "environment": "Browser"
  },
  {
    "id": 5,
    "scenario": "OSINT",
    "title": "Drop Pin Five",
    "track": "osint",
    "difficulty": "TBA",
    "points": 150,
    "description": "A pin has been dropped on a map. Use the panoramic imagery and environmental clues in the GEOSINT environment to work out where it is.",
    "environment": "Browser"
  },
  {
    "id": 6,
    "scenario": "OSINT",
    "title": "Drop Pin Six",
    "track": "osint",
    "difficulty": "TBA",
    "points": 150,
    "description": "A pin has been dropped on a map. Use the panoramic imagery and environmental clues in the GEOSINT environment to work out where it is.",
    "environment": "Browser"
  },
  {
    "id": 7,
    "scenario": "OSINT",
    "title": "Drop Pin Seven",
    "track": "osint",
    "difficulty": "TBA",
    "points": 150,
    "description": "A pin has been dropped on a map. Use the panoramic imagery and environmental clues in the GEOSINT environment to work out where it is.",
    "environment": "Browser"
  },
  {
    "id": 8,
    "scenario": "OSINT",
    "title": "Drop Pin Eight",
    "track": "osint",
    "difficulty": "TBA",
    "points": 150,
    "description": "A pin has been dropped on a map. Use the panoramic imagery and environmental clues in the GEOSINT environment to work out where it is.",
    "environment": "Browser"
  }
] as const
