export type PageRoute =
  | 'landing'
  | 'avatar'
  | 'pretest'
  | 'tutorial_map'
  | 'play_level'
  | 'posttest'
  | 'results'
  | 'appreciation'
  | 'about'
  | 'howto';

export type PlayerGender = 'male' | 'female';

export type GuideId = 'kak_abidah' | 'kak_clara' | 'kak_vina' | 'kak_maya';

export type CharacterExpression =
  | 'neutral'
  | 'happy'
  | 'sad'
  | 'worried'
  | 'brave'
  | 'sorry';

export type HairStyle =
  | 'short'
  | 'spiky'
  | 'parted'
  | 'curly'
  | 'bob'
  | 'ponytail'
  | 'hijab'
  | 'long_wavy'
  | 'curly_bob';

export type OutfitStyle = 'shirt_collar' | 'vest' | 'cardigan';

export type AccessoryType =
  | 'none'
  | 'glasses'
  | 'cap'
  | 'headband'
  | 'pin';

export interface AvatarConfig {
  gender?: PlayerGender;
  isFemale?: boolean;
  skinTone: string;
  hairStyle: HairStyle;
  hairColor: string;
  outfitStyle?: OutfitStyle;
  shirtColor: string;
  accessory: AccessoryType;
}

export interface GuideCharacter {
  id: GuideId;
  name: string;
  tagline: string;
  avatar: AvatarConfig;
}

export type ParticipantRole =
  | 'Defender'
  | 'Outsider'
  | 'Reinforcer'
  | 'Assistant';

export interface AssessmentItem {
  id: string;
  code: string;
  text: string;
  aspect: string;
}

export interface AssessmentResponse {
  itemId: string;
  score: number; // 1 to 5
}

export interface ChatMessage {
  id: string;
  sender: string;
  avatarColor: string;
  text: string;
  time: string;
  isBullying?: boolean;
  isSupport?: boolean;
  reactionEmoji?: string;
}

export interface NpcCharacter {
  id: string;
  name: string;
  roleLabel: string;
  avatar: AvatarConfig;
  expression: CharacterExpression;
}

export interface StrategyChoice {
  id: string;
  title: string;
  quote: string;
  categoryLabel: string;
  isSafeDefender: boolean;
  roleIllustrated: ParticipantRole;
  courageGain: number;
  feedbackTitle: string;
  outcomeNarrative: string;
  psychologicalWhy: string;
  guideMessage: string;
  vicariousCharacterName?: string;
  vicariousLine?: string;
  npcExpressionAfter: CharacterExpression;
  victimExpressionAfter: CharacterExpression;
  playerExpressionAfter: CharacterExpression;
}

export interface StorySceneBeat {
  id: string;
  subLabel?: string;
  backgroundKey: 'canteen' | 'classroom' | 'hallway';
  isGroupChatMode?: boolean;
  chatGroupName?: string;
  chatMessages?: ChatMessage[];
  introDialogues: Array<{
    speaker: 'narasi' | 'pemain' | 'korban' | 'pelaku' | 'teman' | 'guru' | 'pemandu';
    speakerName: string;
    text: string;
    victimExpr?: CharacterExpression;
    bullyExpr?: CharacterExpression;
    allyExpr?: CharacterExpression;
    playerExpr?: CharacterExpression;
  }>;
  decisionPrompt: string;
  choices: StrategyChoice[];
}

export interface ReflectionQuestion {
  id: string;
  question: string;
  options: Array<{
    id: string;
    label: string;
    affirmation: string;
  }>;
}

export interface StoryLevel {
  id: number;
  slug: 'level1' | 'level2' | 'level3';
  title: string;
  locationName: string;
  bullyingType: string;
  shortDesc: string;
  badgeName: string;
  victim: NpcCharacter;
  bully: NpcCharacter;
  ally: NpcCharacter;
  beats: StorySceneBeat[];
  reflection: ReflectionQuestion;
}

export interface SessionRecord {
  sessionId: string;
  participantCode: string;
  nickname: string;
  playerGender: PlayerGender;
  avatar: AvatarConfig;
  guideId: GuideId;
  startedAt: string;
  updatedAt: string;
  preTestResponses: AssessmentResponse[];
  preTestTotal: number | null;
  postTestResponses: AssessmentResponse[];
  postTestTotal: number | null;
  completedLevels: number[];
  courageMeter: number; // 0 to 100
  tutorialSeen: boolean;
  chosenStrategies: Array<{
    levelId: number;
    beatId: string;
    choiceId: string;
    isSafeDefender: boolean;
    timestamp: string;
  }>;
  reflectionAnswers: Record<number, string>;
  isCompleted: boolean;
}
