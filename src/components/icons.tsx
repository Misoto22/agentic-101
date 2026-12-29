import {
  ArrowsClockwiseIcon, CaretLeftIcon, CaretRightIcon, MinusIcon, PlusIcon, ArrowsMergeIcon, BooksIcon, BracketsCurlyIcon, BrainIcon, ChartLineUpIcon, ChatCircleTextIcon, ChatsCircleIcon, CheckCircleIcon, CloudIcon, CodeIcon,
  CompassIcon, CpuIcon, CubeIcon, CurrencyDollarIcon, DatabaseIcon, DesktopIcon, EyeIcon, FileTextIcon, FlagIcon, FlaskIcon, FolderOpenIcon, FunnelIcon, GaugeIcon, GitBranchIcon, GlobeIcon, GraduationCapIcon,
  GameControllerIcon, HammerIcon, HandPalmIcon, HardDrivesIcon, HourglassIcon, KeyIcon, LightbulbIcon, ListChecksIcon, LockIcon, MagnifyingGlassIcon, MapTrifoldIcon, MemoryIcon, NotebookIcon, PackageIcon, PlugsConnectedIcon,
  PuzzlePieceIcon, RobotIcon, RocketLaunchIcon, RulerIcon, ScalesIcon, ScissorsIcon, ShieldCheckIcon, SlidersIcon, SparkleIcon, StackIcon, StairsIcon, SteeringWheelIcon, TargetIcon, TerminalWindowIcon, TextTIcon, TimerIcon, TrashIcon, TreeStructureIcon,
  UserIcon, UsersThreeIcon, WarningIcon, WebhooksLogoIcon, WrenchIcon, XCircleIcon,
} from "@phosphor-icons/react/dist/ssr";

export const icons = {
  left: CaretLeftIcon, right: CaretRightIcon, plus: PlusIcon, minus: MinusIcon,
  loop: ArrowsClockwiseIcon, merge: ArrowsMergeIcon, books: BooksIcon, json: BracketsCurlyIcon, brain: BrainIcon, chart: ChartLineUpIcon, message: ChatCircleTextIcon, chats: ChatsCircleIcon, check: CheckCircleIcon, cloud: CloudIcon, code: CodeIcon,
  compass: CompassIcon, chip: CpuIcon, cube: CubeIcon, money: CurrencyDollarIcon, database: DatabaseIcon, desktop: DesktopIcon, eye: EyeIcon, file: FileTextIcon, flag: FlagIcon, flask: FlaskIcon, folder: FolderOpenIcon, funnel: FunnelIcon, gauge: GaugeIcon, branch: GitBranchIcon, globe: GlobeIcon, graduate: GraduationCapIcon,
  game: GameControllerIcon, hammer: HammerIcon, hand: HandPalmIcon, server: HardDrivesIcon, hourglass: HourglassIcon, key: KeyIcon, idea: LightbulbIcon, checklist: ListChecksIcon, lock: LockIcon, search: MagnifyingGlassIcon, map: MapTrifoldIcon, memory: MemoryIcon, notebook: NotebookIcon, package: PackageIcon, plug: PlugsConnectedIcon,
  puzzle: PuzzlePieceIcon, robot: RobotIcon, rocket: RocketLaunchIcon, ruler: RulerIcon, scales: ScalesIcon, scissors: ScissorsIcon, shield: ShieldCheckIcon, sliders: SlidersIcon, sparkle: SparkleIcon, stack: StackIcon, stairs: StairsIcon, harness: SteeringWheelIcon, target: TargetIcon, terminal: TerminalWindowIcon, text: TextTIcon, timer: TimerIcon, trash: TrashIcon, tree: TreeStructureIcon,
  user: UserIcon, team: UsersThreeIcon, warning: WarningIcon, hook: WebhooksLogoIcon, tool: WrenchIcon, wrong: XCircleIcon,
};
export type IconName = keyof typeof icons;

/** Icon for every concept in the job data. */
export const conceptIcons: Record<string, IconName> = {
  "tool-calling": "tool", mcp: "plug", rag: "search", evals: "flask", orchestration: "tree", context: "memory", prompting: "message", guardrails: "shield", "human-review": "hand",
  observability: "eye", "cost-latency": "gauge", "fine-tuning": "sliders", "ai-coding": "code", delivery: "rocket",
};
export function Icon({ name, className, weight = "duotone" }: { name: IconName; className?: string; weight?: "duotone" | "bold" | "fill" | "regular" }) {
  const Glyph = icons[name];
  return <Glyph aria-hidden weight={weight} className={className ?? "size-5"} />;
}
