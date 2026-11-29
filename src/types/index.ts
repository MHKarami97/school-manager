export type LevelId = "elementary" | "lower_secondary" | "upper_secondary";

export type ShiftId = "morning" | "noon";

export type SpecialRule = "quran-first" | "sport-fixed" | "none";

export type TeacherGender = "male" | "female";

export interface Level {
  id: LevelId;
  name: string;
  grades: number[];
  schedulingMode: "single-teacher" | "subject-teachers";
}

export interface CourseDefinition {
  id: string;
  name: string;
  specialRule: SpecialRule;
  color: string;
  isCustom?: boolean;
}

export type CurriculumMap = Record<
  string,
  Record<number, Record<string, number>>
>;

export interface ShiftTimeConfig {
  id: ShiftId;
  name: string;
  startTime: string;
  endTime: string;
  lessonDurationMinutes: number;
  breakDurationMinutes: number;
  hasLunchBreak: boolean;
  lunchDurationMinutes: number;
  lunchAfterPeriod: number;
  periodsCount: number;
}

export interface TeacherAvailabilitySlot {
  dayIndex: number;
  startTime: string;
  endTime: string;
}

export interface Teacher {
  id: string;
  name: string;
  gender: TeacherGender | null;
  courseIds: string[];
  weeklyHoursByCourse?: Record<string, number>;
  availability?: TeacherAvailabilitySlot[];
  maxWeeklyHours?: number;
  levelIds?: LevelId[];
  createdAt: number;
  allowedGrades?: number[];
  maxDailyHours?: number;
  blockedSlots?: TeacherBlockedSlot[];
}

export type Audience = "self" | "school";

export interface LessonCell {
  dayIndex: number;
  periodIndex: number;
  courseId: string | null;
  teacherId: string | null;
  secondaryCourseId?: string | null;
  secondaryTeacherId?: string | null;
  isLocked?: boolean;
}

export interface RuleToggles {
  noSameDayRepeat: boolean;
  noSameColumnRepeat: boolean;
  quranAlwaysFirstPeriod: boolean;
  persianWritingAdjacency: boolean;
}

export interface WizardState {
  step: number;
  audience: Audience | null;
  schoolName: string;
  levelId: LevelId | null;
  selectedGrades: number[];
  shiftId: ShiftId;
  shiftConfigs: Record<ShiftId, ShiftTimeConfig>;
  teacherSelections: Record<string, string[]>;
  lockedSportCells: Record<number, LessonCell[]>;
  ruleToggles: RuleToggles;
  updatedAt: number;
}

export interface GradeSchedule {
  grade: number;
  levelId: LevelId;
  shiftId: ShiftId;
  cells: LessonCell[];
}

export interface SavedSchedule {
  id: string;
  title: string;
  audience: Audience;
  levelId: LevelId;
  schoolName?: string;
  shiftId: ShiftId;
  shiftConfig: ShiftTimeConfig;
  grades: GradeSchedule[];
  teachers: Teacher[];
  ruleToggles: RuleToggles;
  createdAt: number;
  updatedAt: number;
}

export const WEEK_DAYS = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
] as const;

export type Gender = "male" | "female";
export type ElementaryGpaBand =
  | "excellent"
  | "good"
  | "acceptable"
  | "needs-effort";

export interface StudentYearlyRecord {
  year: number;
  grade: number;
  gpa: number | null;
  gpaBand: ElementaryGpaBand | null;
  disciplineScore: number | null;
  teacherId: string | null;
  groupId: string | null;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  grade: number;
  levelId: LevelId;
  gpa: number | null;
  gpaBand: ElementaryGpaBand | null;
  disciplineScore: number | null;
  isAcademicallyWeak: boolean;
  isDisruptive: boolean;
  statusTags: string[];
  currentGroupId: string | null;
  yearlyRecords: StudentYearlyRecord[];
  createdAt: number;
  updatedAt: number;
}

export interface StudentGroup {
  id: string;
  title: string;
  grade: number;
  levelId: LevelId;
  gender: Gender;
  capacity: number;
  teacherId: string | null;
  teacherStrengthScore: number;
  studentIds: string[];
  createdAt: number;
  updatedAt: number;
}

export interface GroupingRuleConfig {
  ruleId: string;
  label: string;
  description: string;
  weight: number;
  enabled: boolean;
}

export interface GroupingRequest {
  grade: number;
  levelId: LevelId;
  gender: Gender;
  groupCount: number;
  maxCapacity: number;
}

export type LessonPlanStatus = "draft" | "final" | "executed";

export interface LessonPlanBlock {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
}

export interface LessonPlanHistoryEntry {
  versionNumber: number;
  savedAt: number;
  snapshot: LessonPlanSnapshot;
}

export interface LessonPlanSnapshot {
  title: string;
  teacherId: string;
  courseId: string;
  grade: number;
  levelId: LevelId;
  sessionDate: string;
  weekNumber: number;
  chapter?: string;
  lessonName?: string;
  objectives: string;
  teachingMethod: string;
  resources: string;
  assessment: string;
  blocks: LessonPlanBlock[];
  status: LessonPlanStatus;
}

export interface LessonPlan extends LessonPlanSnapshot {
  id: string;
  history: LessonPlanHistoryEntry[];
  createdAt: number;
  updatedAt: number;
}

export interface SportFacility {
  id: string;
  name: string;
  concurrentCapacity: number;
  createdAt: number;
}

export interface SportClassDefinition {
  id: string;
  grade: number;
  label: string;
}

export interface SportSlot {
  classId: string;
  dayIndex: number;
  periodIndex: number;
  teacherId: string | null;
  facilityId: string | null;
  isLocked?: boolean;
}

export interface SportPlan {
  id: string;
  title: string;
  levelId: LevelId;
  grades: number[];
  classes: SportClassDefinition[];
  periodsPerWeekByClass: Record<string, number>;
  shiftId: ShiftId;
  shiftConfig: ShiftTimeConfig;
  slots: SportSlot[];
  teachers: Teacher[];
  facilities: SportFacility[];
  createdAt: number;
  updatedAt: number;
}

export interface SportWizardState {
  step: number;
  levelId: LevelId | null;
  selectedGrades: number[];
  classesPerGrade: Record<number, number>;
  shiftId: ShiftId;
  shiftConfigs: Record<ShiftId, ShiftTimeConfig>;
  selectedTeacherIds: string[];
  selectedFacilityIds: string[];
  updatedAt: number;
  noConsecutiveSportPeriods: boolean;
}

export type CelebrationStatus = "planned" | "in-progress" | "held";

export type CelebrationTaskStatus = "todo" | "in-progress" | "done";

export interface CelebrationTask {
  id: string;
  celebrationId: string;
  title: string;
  assignee: string;
  dueDate: string;
  status: CelebrationTaskStatus;
}

export interface CelebrationBudget {
  estimatedCost: number;
  actualCost: number;
}

export interface Celebration {
  id: string;
  title: string;
  date: string;
  location: string;
  organizer: string;
  status: CelebrationStatus;
  tasks: CelebrationTask[];
  budget: CelebrationBudget;
  createdAt: number;
  updatedAt: number;
}

export type ElectionType = "student-council" | "parent-association";
export type ElectionStatus = "candidacy" | "voting" | "counting" | "completed";
export type CandidateType = "student" | "parent";

export interface Candidate {
  id: string;
  electionId: string;
  name: string;
  type: CandidateType;
  gradeOrClass: string;
  statement: string;
  photoDataUrl: string | null;
  voteCount: number;
}

export interface Election {
  id: string;
  title: string;
  type: ElectionType;
  academicYear: string;
  votingStartDate: string;
  votingEndDate: string;
  status: ElectionStatus;
  seatsCount: number;
  candidates: Candidate[];
  createdAt: number;
  updatedAt: number;
}

// extra class

export type ExtraClassType = "reinforcement" | "extracurricular";
export type EnrollmentStatus = "active" | "cancelled";

export interface ExtraClass {
  id: string;
  title: string;
  type: ExtraClassType;
  relatedCourseId: string | null;
  teacherId: string | null;
  capacity: number;
  dayIndexes: number[];
  startTime: string;
  endTime: string;
  startDate: string;
  endDate: string;
  allowedGrades: number[];
  cost: number;
  createdAt: number;
  updatedAt: number;
}

export interface Enrollment {
  id: string;
  extraClassId: string;
  studentId: string;
  enrollmentDate: string;
  status: EnrollmentStatus;
  waitlisted: boolean;
  createdAt: number;
  updatedAt: number;
}

// transaction

export type AnnualPlanStatus = "active" | "closed";
export type TransactionType = "expense" | "income";

export interface AnnualPlan {
  id: string;
  academicYear: string;
  totalBudget: number;
  status: AnnualPlanStatus;
  createdAt: number;
  updatedAt: number;
}

export interface BudgetCategory {
  id: string;
  planId: string;
  title: string;
  annualBudget: number;
  createdAt: number;
  updatedAt: number;
}

export interface Transaction {
  id: string;
  planId: string;
  categoryId: string;
  type: TransactionType;
  amount: number;
  date: string;
  description: string;
  attachmentDataUrl: string | null;
  createdAt: number;
  updatedAt: number;
}

// question
export type QuestionType =
  | "multiple-choice"
  | "essay"
  | "fill-blank"
  | "true-false";
export type DifficultyLevel = "easy" | "medium" | "hard";

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options: string[];
  correctAnswer: string;
  courseId: string;
  grade: number;
  difficulty: DifficultyLevel;
  tags: string[];
  suggestedScore: number;
  createdAt: number;
  updatedAt: number;
}

export interface ExamQuestionRef {
  questionId: string;
  score: number;
  order: number;
}

export interface Exam {
  id: string;
  title: string;
  courseId: string;
  grade: number;
  date: string;
  durationMinutes: number;
  questionRefs: ExamQuestionRef[];
  createdAt: number;
  updatedAt: number;
}

export interface QuestionAnswerRecord {
  questionId: string;
  questionText: string;
  courseId: string;
  grade: number;
  difficulty: DifficultyLevel;
  selectedOption: string;
  correctOption: string;
  isCorrect: boolean;
  durationSeconds: number; // مدت زمان پاسخگویی به ثانیه با دقت اعشاری
  timestamp: number;
}

export interface GameHistorySession {
  id: string;
  studentId?: string;
  studentName?: string;
  gameType: "rocket" | "tower-defense" | string;
  gameTitle: string;
  heroId: string;
  heroName: string;
  grade: number;
  season?: "autumn" | "winter" | "spring" | "summer";
  stageId?: string;
  selectedCourses: string[];
  startedAt: number;
  endedAt: number;
  totalDurationSeconds: number; // مدت زمان کل بازی به ثانیه
  score: number;
  wavesCleared: number;
  shotsFired: number;
  shotsHit: number;
  accuracyPercentage: number;
  totalQuestionsAnswered: number;
  correctAnswersCount: number;
  answers: QuestionAnswerRecord[];
}

export type GameSeasonKey = "autumn" | "winter" | "spring" | "summer";

export interface StudentGameProfile {
  id: string;
  name: string;
  grade: number;
  avatar: string;
  colorTheme?: string;
  createdAt: number;
  lastActiveAt: number;
  totalScore: number;
  currentStreak: number;
  lastPlayedDate?: string;
  unlockedMedalIds: string[];
  completedChallengeIds: string[];
  stageProgress: Record<string, { stars: number; bestScore: number; clearedAt: number }>;
}

export interface GameStage {
  id: string;
  season: GameSeasonKey;
  stageNumber: number;
  title: string;
  description: string;
  targetScore: number;
  wavesCount: number;
  recommendedCourses: string[];
  themeKey: string;
}

export interface GameMedal {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "accuracy" | "speed" | "defense" | "streak" | "season" | "curriculum";
  requirementText: string;
  rewardScore: number;
}

export interface DailyChallenge {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  description: string;
  icon: string;
  targetCount: number;
  currentCount: number;
  isCompleted: boolean;
  rewardScore: number;
  type: "questions" | "waves" | "speed" | "course" | "perfect";
}

export interface MotivationalQuote {
  id: string;
  text: string;
  author?: string;
  category: "courage" | "science" | "effort" | "learning";
  icon: string;
}

export interface ExamTemplateRule {
  id: string;
  difficulty: DifficultyLevel;
  count: number;
  tag: string | null;
}

export interface ExamTemplate {
  id: string;
  title: string;
  courseId: string;
  grade: number;
  rules: ExamTemplateRule[];
  createdAt: number;
  updatedAt: number;
}

export interface ExamVersion {
  id: string;
  examId: string;
  label: string;
  questionOrder: string[];
  optionOrders: Record<string, number[]>;
  createdAt: number;
}

//Invitation
export type InvitationType =
  | "parent-meeting"
  | "ceremony"
  | "election"
  | "report-card"
  | "field-trip"
  | "general";
export type InvitationAudience =
  | "parents"
  | "teachers"
  | "students"
  | "general";
export type InvitationTheme =
  | "classic"
  | "modern"
  | "festive"
  | "floral-rose"
  | "floral-spring"
  | "floral-botanical"
  | "tazhib"
  | "royal-gold"
  | "kids-joy";
export type InvitationOrnament =
  | "auto"
  | "none"
  | "flower-top"
  | "flower-bottom"
  | "flower-both"
  | "flower-corners"
  | "tazhib"
  | "stars";
export type InvitationStatus = "draft" | "sent" | "closed";
export type InvitationPageLayout = "full" | "half" | "quarter" | "sixth" | "eighth";
export type RsvpStatus = "pending" | "attending" | "declined";

export interface InvitationRecipient {
  id: string;
  kind: "student" | "teacher" | "custom";
  refId: string | null;
  name: string;
  grade: number | null;
  rsvp: RsvpStatus;
  guestsCount: number;
  note: string;
}

export interface Invitation {
  id: string;
  title: string;
  schoolName: string;
  type: InvitationType;
  audience: InvitationAudience;
  theme: InvitationTheme;
  ornament?: InvitationOrnament;
  status: InvitationStatus;
  body: string;
  agenda: string[];
  requirements: string[];
  eventDate: string;
  eventTime: string;
  location: string;
  rsvpDeadline: string;
  contactPhone: string;
  senderName: string;
  senderTitle: string;
  targetGrades: number[];
  requireRsvp: boolean;
  showRsvpSlip: boolean;
  recipients: InvitationRecipient[];
  sentDate: string;
  createdAt: number;
  updatedAt: number;
}

//Seating
export type SeatingStrategy = "spread" | "random" | "alphabetical";
export type SeatSpacing = "none" | "checkerboard" | "skip-columns";
export type SeatAdjacency = "side" | "cross" | "all";

export interface ExamRoom {
  id: string;
  name: string;
  rows: number;
  cols: number;
  blockedSeats: string[];
  createdAt: number;
  updatedAt: number;
}

export interface SeparationPair {
  id: string;
  studentAId: string;
  studentBId: string;
}

export interface SeatAssignment {
  examSessionId: string;
  studentId: string;
  roomId: string;
  row: number;
  col: number;
}

export interface SeatingSettings {
  strategy: SeatingStrategy;
  spacing: SeatSpacing;
  adjacency: SeatAdjacency;
  avoidSameClass: boolean;
  seed: number;
}

export interface ExamSession {
  id: string;
  title: string;
  courseId: string;
  date: string;
  time: string;
  roomIds: string[];
  participantIds: string[];
  separationPairs: SeparationPair[];
  settings: SeatingSettings;
  assignments: SeatAssignment[];
  unseatedIds: string[];
  generatedAt: number | null;
  createdAt: number;
  updatedAt: number;
}

//Teacher
export interface TeacherBlockedSlot {
  id: string;
  dayIndex: number;
  startTime: string;
  endTime: string;
  reason: string;
  fromDate: string;
  toDate: string;
}

export interface TeachingClass {
  id: string;
  grade: number;
  label: string;
}

export interface TeachingSlot {
  classId: string;
  dayIndex: number;
  periodIndex: number;
  courseId: string;
  teacherId: string | null;
  isLocked?: boolean;
}

export interface TeachingPlan {
  id: string;
  title: string;
  levelId: LevelId;
  grades: number[];
  classCounts: Record<number, number>;
  classes: TeachingClass[];
  shiftId: ShiftId;
  shiftConfig: ShiftTimeConfig;
  effectiveFrom: string;
  effectiveTo: string;
  curriculum: Record<number, Record<string, number>>;
  teacherIds: string[];
  slots: TeachingSlot[];
  generatedAt: number | null;
  createdAt: number;
  updatedAt: number;
}

// ───────────── حضور و غیاب ─────────────

export type AttendanceStatus = "present" | "absent" | "late" | "excused";
export type AttendanceSource = "manual" | "nfc" | "qr";
export type FollowUpStatus = "none" | "called" | "no-answer";
export type AuditAction = "create" | "update" | "exit-set" | "exit-remove";

export interface Classroom {
  id: string;
  name: string;
  grade: number;
  academicYear: string;
  shift: string;
  teacherId: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface ClassroomMember {
  id: string;
  classroomId: string;
  studentId: string;
  createdAt: number;
}

export interface ParentContact {
  phone: string;
  relation: string;
}

export interface StudentAttendanceProfile {
  studentId: string;
  guid: string;
  nfcSerial?: string;
  primaryParent: ParentContact;
  secondaryParent?: ParentContact;
  createdAt: number;
  updatedAt: number;
}

export interface ExitInfo {
  time: string;
  reason: string;
  receiver: string;
}

export interface AttendanceRecord {
  id: string;
  classroomId: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
  arrivalTime: string;
  excuseReason: string;
  source: AttendanceSource;
  exit: ExitInfo | null;
  createdAt: number;
  updatedAt: number;
}

export interface FollowUp {
  id: string;
  classroomId: string;
  studentId: string;
  date: string;
  status: FollowUpStatus;
  note: string;
  updatedAt: number;
}

export interface AttendanceSnapshot {
  status: AttendanceStatus;
  arrivalTime: string;
  excuseReason: string;
  exit: ExitInfo | null;
}

export interface AuditEntry {
  id: string;
  classroomId: string;
  studentId: string;
  date: string;
  at: number;
  actor: string;
  action: AuditAction;
  before: AttendanceSnapshot | null;
  after: AttendanceSnapshot | null;
}

export interface DraftEntry {
  status: AttendanceStatus | null;
  arrivalTime: string;
  excuseReason: string;
}

export type StudentIdentifierKind = "student-id" | "guid" | "nfc-serial";

export interface StudentIdentifier {
  kind: StudentIdentifierKind;
  value: string;
}

export interface MarkResult {
  ok: boolean;
  studentId?: string;
  reason?: "not-found" | "not-in-class" | "no-sheet";
}

export type TrendGranularity = "day" | "week" | "month";

export interface DateRange {
  from: string;
  to: string;
}

export type PrintMode = "summary" | "absentees" | "student";

export interface PrintSummaryRow {
  name: string;
  present: number;
  absent: number;
  late: number;
  excused: number;
  exits: number;
  rateText: string;
}

export interface PrintAbsenteeRow {
  date: string;
  className: string;
  name: string;
  phones: { phone: string; relation: string }[];
  followUpText: string;
  note: string;
}

export interface PrintStudentRow {
  date: string;
  statusText: string;
  detail: string;
}

export interface PrintPayload {
  mode: PrintMode;
  title: string;
  subtitle: string;
  teacherName: string;
  summaryRows: PrintSummaryRow[];
  summaryTotals: PrintSummaryRow | null;
  absenteeRows: PrintAbsenteeRow[];
  studentRows: PrintStudentRow[];
  studentTotals: PrintSummaryRow | null;
}

export interface BarItem {
  label: string;
  value: number;
  display?: string;
}

// ───────────── سرویس مدارس ─────────────

export type VehicleKind = "sedan" | "van" | "minibus" | "other";
export type DriverGender = "male" | "female";
export type ServicePlanStatus = "draft" | "final";
export type AssignmentStatus = "draft" | "confirmed";
export type PaymentMethod = "cash" | "card" | "transfer" | "other";
export type AssignMode = "smart" | "region" | "location";

export interface GeoPoint {
  lat: number;
  lng: number;
}

/** ردیف‌ها از جلو به عقب؛ هر عدد = تعداد صندلی دانش‌آموزی همان ردیف (بدون راننده). ردیف صفر کنار راننده است. */
export interface SeatLayout {
  rows: number[];
}

export interface ServiceDriver {
  id: string;
  fullName: string;
  gender: DriverGender;
  phone: string;
  vehicleKind: VehicleKind;
  vehicleModel: string;
  vehicleYear: number | null;
  vehicleColor: string;
  plate: string;
  seatLayout: SeatLayout;
  coverageRegions: string[];
  baseLocation: GeoPoint | null;
  note: string;
  isActive: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface ServiceAddress {
  province: string;
  city: string;
  region: string;
  street: string;
  alley: string;
  building: string;
  plaque: string;
  unit: string;
  landmark: string;
}

export interface ServiceStudentProfile {
  studentId: string;
  isEnrolled: boolean;
  address: ServiceAddress;
  location: GeoPoint | null;
  pickupTime: string;
  returnAddressNote: string;
  receiverName: string;
  receiverPhone: string;
  note: string;
  createdAt: number;
  updatedAt: number;
}

export interface ServicePlan {
  id: string;
  academicYear: string;
  title: string;
  status: ServicePlanStatus;
  months: string[];
  defaultMonthlyFee: number;
  createdAt: number;
  updatedAt: number;
}

export interface ServiceAssignment {
  id: string;
  planId: string;
  studentId: string;
  driverId: string;
  seatId: string | null;
  status: AssignmentStatus;
  monthlyFee: number;
  createdAt: number;
  updatedAt: number;
}

export interface ServiceDriverState {
  id: string;
  planId: string;
  driverId: string;
  status: AssignmentStatus;
  confirmedAt: number | null;
}

export interface ServicePayment {
  id: string;
  planId: string;
  studentId: string;
  month: string;
  amount: number;
  paidAt: string;
  method: PaymentMethod;
  note: string;
  createdAt: number;
}
