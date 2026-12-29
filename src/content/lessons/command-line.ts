import type { LessonBody } from "../types";

export const commandLine: LessonBody = {
  essence: {
    en: "The command line lets you run a computer by typing. Agents work there because reading and writing text is what they do best.",
    zh: "命令行就是用打字来操作电脑。agent 最擅长读写文字，所以常在这里干活。",
  },
  sections: [
    {
      id: "why-a-black-window",
      kind: "idea",
      title: { en: "A window you type into", zh: "一个用来打字的窗口" },
      blocks: [
        { type: "p", text: { en: "You normally run a computer by pointing: open a folder, drag a file, press a button. There is an older way. You type a line, press Enter, and the computer answers with text. The window is often black, but that is only a colour setting.", zh: "平时用电脑，靠的是点：打开文件夹，拖动文件，按下按钮。还有一种更早的办法：打一行字，按回车，电脑用文字回答你。这种窗口常常是黑底的，其实那只是配色，可以换。" } },
        { type: "p", text: { en: "An **agent** is an AI that can take actions by itself to finish a task. The AI at its centre reads text and writes text, so typed commands suit it well. It can write a command, read the answer, and decide what to do next. It does not have to hunt for a button on the screen.", zh: "**agent** 是能自己动手完成任务的 AI。它的核心是一个读文字、写文字的 AI，用命令来操作电脑正合适：写一条命令，读一读结果，再决定下一步，不必在屏幕上找按钮。" } },
        {
          type: "terms",
          items: [
            { term: { en: "GUI", zh: "GUI（图形界面）" }, icon: "desktop", text: { en: "Graphical User Interface. Windows, icons and buttons: the way you use most apps.", zh: "Graphical User Interface 的缩写，指窗口、图标、按钮这一套。你平时用的软件大多是这样。" } },
            { term: { en: "CLI", zh: "CLI（命令行界面）" }, icon: "code", text: { en: "Command Line Interface. You use a program by typing commands. A program used this way is often called “a CLI”.", zh: "Command Line Interface 的缩写，指靠输入命令来使用程序。用这种方式操作的程序，也常直接叫“一个 CLI”。" } },
            { term: { en: "Terminal", zh: "终端" }, icon: "terminal", text: { en: "The window itself. It shows what you type and what comes back. On a Mac it is an app called Terminal.", zh: "就是那个窗口，显示你输入的内容和返回的结果。Mac 上自带的叫“终端”（Terminal）。" } },
            { term: { en: "Shell", zh: "Shell" }, icon: "chats", text: { en: "The program inside the window that reads your line, starts the right program and passes back the answer. Common ones are zsh, bash and PowerShell.", zh: "在窗口里工作的程序。它读懂你打的那行字，启动对应的程序，再把结果交回来。常见的有 zsh、bash 和 PowerShell。" } },
          ],
        },
        { type: "p", text: { en: "In daily talk people mix up “terminal”, “shell” and “command line”. That is fine. If an agent says “run this in your terminal”, it means: open that window, paste the line, press Enter.", zh: "平时聊天，“终端”“shell”“命令行”经常混着说，不用太计较。agent 让你“在终端里运行这条命令”，意思就是：打开那个窗口，粘贴这行字，按回车。" } },
      ],
    },
    {
      id: "files-and-paths",
      kind: "idea",
      title: { en: "Files, folders and paths", zh: "文件、文件夹和路径" },
      blocks: [
        { type: "p", text: { en: "A software project is a folder with files in it. Imagine a small café that keeps its website in a folder called `cafe`.", zh: "一个软件项目，说到底就是一个装着许多文件的文件夹。假设有家小咖啡馆，网站的文件都放在名为 `cafe` 的文件夹里。" } },
        { type: "code", lang: "bash", title: { en: "What is inside the folder", zh: "文件夹里有什么" }, code: "cafe/\n  menu.txt\n  menu-old.txt\n  photos/\n    latte.jpg" },
        { type: "p", text: { en: "A **path** is the address of a file. It names the folders on the way, with `/` between them.", zh: "**路径**就是文件的地址，把一路经过的文件夹依次写出来，中间用 `/` 隔开。" } },
        {
          type: "table",
          head: [{ en: "You see", zh: "你会看到" }, { en: "It means", zh: "意思是" }],
          rows: [
            [{ en: "`/Users/ana/cafe/menu.txt`", zh: "`/Users/ana/cafe/menu.txt`" }, { en: "The full address, starting from the top of the disk. It means the same from anywhere.", zh: "完整地址，从最顶层写起。在哪里用，指的都是同一个文件。" }],
            [{ en: "`photos/latte.jpg`", zh: "`photos/latte.jpg`" }, { en: "A short address, starting from the folder you are in now", zh: "简短地址，从你当前所在的文件夹算起" }],
            [{ en: "`.`", zh: "`.`" }, { en: "The folder you are in now", zh: "当前所在的文件夹" }],
            [{ en: "`..`", zh: "`..`" }, { en: "One level up", zh: "上一层文件夹" }],
            [{ en: "`~`", zh: "`~`" }, { en: "Your own home folder, such as `/Users/ana`", zh: "你自己的主文件夹，比如 `/Users/ana`" }],
          ],
        },
        { type: "p", text: { en: "A terminal is always “standing” in one folder. So is an agent: when you start it in `cafe`, short addresses begin there. Start it in the wrong folder and it will not see your project. These examples are for Mac and Linux. Windows usually writes paths with `\\`, such as `C:\\Users\\ana\\cafe`.", zh: "终端总是“站在”某一个文件夹里，agent 也一样。在 `cafe` 里启动它，简短地址就从 `cafe` 算起；启动的地方不对，它就看不到你的项目。这里的例子用的是 Mac 和 Linux 的写法，Windows 的路径通常用 `\\`，比如 `C:\\Users\\ana\\cafe`。" } },
      ],
    },
    {
      id: "read-a-command",
      kind: "mechanism",
      title: { en: "How to read a command", zh: "一条命令怎么读" },
      blocks: [
        { type: "p", text: { en: "A command is like a short order: what to do, how to do it, and to what. Spaces separate the pieces.", zh: "命令就像一句简短的吩咐：做什么，怎么做，对谁做。各部分之间用空格隔开。" } },
        { type: "code", lang: "bash", title: { en: "One command", zh: "一条命令" }, code: "ls -l photos" },
        {
          type: "table",
          head: [{ en: "Piece", zh: "部分" }, { en: "Name", zh: "叫什么" }, { en: "What it says", zh: "说的是什么" }],
          rows: [
            [{ en: "`ls`", zh: "`ls`" }, { en: "Program", zh: "程序" }, { en: "What to do: list what is in a folder", zh: "做什么：列出文件夹里的内容" }],
            [{ en: "`-l`", zh: "`-l`" }, { en: "Option, also called a flag", zh: "选项，也叫 flag" }, { en: "How: in the long form, with size and date", zh: "怎么做：列详细一点，带上大小和日期" }],
            [{ en: "`photos`", zh: "`photos`" }, { en: "Argument", zh: "参数" }, { en: "To what: the folder called photos", zh: "对谁做：名为 photos 的文件夹" }],
          ],
        },
        { type: "p", text: { en: "Options usually start with `-` or `--`. The same letter can mean different things in different programs, so do not guess. Paste the line to your agent and ask what each piece does.", zh: "选项一般以 `-` 或 `--` 开头。同一个字母，在不同程序里意思可能不一样，别靠猜。把整行贴给 agent，让它逐个解释就行。" } },
        { type: "p", text: { en: "After a command runs, two things come back. One is the **output**, the text on the screen. The other is the **exit code**, a number that is usually hidden. `0` means it worked. Any other number means the program reports a problem. The agent can use this number to tell whether a step worked.", zh: "命令跑完，会留下两样东西。一样是**输出**，也就是屏幕上的文字；另一样是**退出码**，一个平时不显示的数字。`0` 表示成功，其他数字表示程序认为出了问题。agent 可以靠它判断这一步成没成。" } },
        { type: "note", tone: "key", title: { en: "Silence is usually good news", zh: "没有动静，通常是好消息" }, text: { en: "Many commands print nothing when they succeed. If you move a file and see only a new empty line, it probably worked.", zh: "很多命令成功时什么都不说。移动了一个文件，屏幕上只多出一个空行，多半就是成了。" } },
      ],
    },
    {
      id: "watch-an-agent",
      kind: "example",
      title: { en: "Watch an agent use it", zh: "看 agent 用一次命令行" },
      blocks: [
        { type: "p", text: { en: "Ana asks an agent to tidy up the café folder. The first command fails. Watch what the agent does with the error.", zh: "Ana 让 agent 整理咖啡馆的文件夹。第一条命令失败了，注意看它怎么处理报错。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Move the old menu away", zh: "把旧菜单收起来" },
            cols: 4,
            rows: 1,
            nodes: [
              { id: "ana", label: { en: "Ana", zh: "Ana" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "agent", label: { en: "Agent", zh: "Agent" }, icon: "robot", tone: "harness", col: 2, row: 1 },
              { id: "shell", label: { en: "Shell", zh: "Shell" }, icon: "terminal", tone: "tool", col: 3, row: 1 },
              { id: "files", label: { en: "cafe folder", zh: "cafe 文件夹" }, icon: "folder", tone: "data", col: 4, row: 1 },
            ],
            edges: [["ana", "agent"], ["agent", "shell"], ["shell", "files"]],
            steps: [
              { title: { en: "Ana asks", zh: "提出要求" }, text: { en: "“Put `menu-old.txt` into the archive folder.” Plain words, no commands.", zh: "“把 `menu-old.txt` 放进 archive 文件夹。”说的是大白话，没有命令。" }, on: ["ana", "agent"], flow: [{ from: "ana", to: "agent", label: { en: "tidy up", zh: "整理一下" } }] },
              {
                title: { en: "It writes a command", zh: "写出命令" },
                text: { en: "The agent turns the request into one line. `mv` is short for move.", zh: "agent 把要求变成一行命令。`mv` 是 move 的缩写，意思是移动。" },
                on: ["agent", "shell"],
                flow: [{ from: "agent", to: "shell", label: { en: "mv", zh: "mv" } }],
                panel: { title: { en: "Terminal", zh: "终端" }, code: "$ mv menu-old.txt archive/" },
              },
              {
                title: { en: "It fails", zh: "失败了" },
                text: { en: "The shell runs it. There is no folder called archive, so the program reports a problem. Nothing was moved.", zh: "shell 执行了它。可是没有名为 archive 的文件夹，程序只好报错，文件没有动。" },
                on: ["shell", "agent", "files"],
                flow: [{ from: "shell", to: "agent", label: { en: "error", zh: "报错" } }],
                panel: { title: { en: "Terminal", zh: "终端" }, code: "$ mv menu-old.txt archive/\nmv: rename menu-old.txt to archive/:\n    No such file or directory\n\nexit code: 1" },
              },
              {
                title: { en: "It reads the error", zh: "读懂报错" },
                text: { en: "“No such file or directory” tells it what is missing. It makes the folder first (`mkdir`), then tries again.", zh: "“No such file or directory”意思是找不到这个文件或文件夹。于是它先用 `mkdir` 建好文件夹，再试一次。" },
                on: ["agent", "shell"],
                flow: [{ from: "agent", to: "shell", label: { en: "mkdir, then mv", zh: "先建再移" } }],
                panel: { title: { en: "Terminal", zh: "终端" }, code: "$ mkdir archive\n$ mv menu-old.txt archive/" },
              },
              {
                title: { en: "This time it works", zh: "这次成功了" },
                text: { en: "The file moves. No text comes back, and the exit code is 0.", zh: "文件移过去了。没有返回文字，退出码是 0。" },
                on: ["shell", "files"],
                flow: [{ from: "shell", to: "files", label: { en: "file moved", zh: "移动文件" } }],
                panel: { title: { en: "Terminal", zh: "终端" }, code: "$ mkdir archive\n$ mv menu-old.txt archive/\n\nexit code: 0" },
              },
              {
                title: { en: "It checks", zh: "检查一遍" },
                text: { en: "A careful agent looks at the folder before it says the job is done.", zh: "细心的 agent 会先看一眼文件夹，再说自己做完了。" },
                on: ["agent", "shell", "files"],
                flow: [{ from: "agent", to: "shell", label: { en: "ls archive", zh: "ls archive" } }],
                panel: { title: { en: "Terminal", zh: "终端" }, code: "$ ls archive\nmenu-old.txt" },
              },
              { title: { en: "It reports back", zh: "向你汇报" }, text: { en: "“Done. There was no archive folder, so I created one.” That second sentence matters: it tells Ana about something she did not ask for.", zh: "“好了。原来没有 archive 文件夹，我新建了一个。”后半句很要紧，Ana 没提过这件事，得让她知道。" }, on: ["agent", "ana"], flow: [{ from: "agent", to: "ana", label: { en: "done", zh: "做完了" } }] },
            ],
          },
        },
        { type: "p", text: { en: "A red or strange line in the middle of a run is normal. What matters is whether the agent noticed it and dealt with it. If you are unsure, ask: “What did this error mean, and is it solved?”", zh: "过程中冒出几行看不懂的报错，很正常。要看的是 agent 有没有注意到、有没有解决。拿不准就问一句：“这个报错是什么意思？解决了吗？”" } },
        {
          type: "table",
          head: [{ en: "Message", zh: "报错" }, { en: "In plain words", zh: "白话解释" }],
          rows: [
            [{ en: "`No such file or directory`", zh: "`No such file or directory`" }, { en: "Nothing exists at that address. Often a typing mistake or the wrong folder.", zh: "这个地址上什么都没有。常见原因是打错字，或者站错了文件夹。" }],
            [{ en: "`command not found`", zh: "`command not found`" }, { en: "The shell cannot find that program. It may not be installed.", zh: "shell 找不到这个程序，可能还没安装。" }],
            [{ en: "`Permission denied`", zh: "`Permission denied`" }, { en: "Your account is not allowed to do this.", zh: "你的账号没有权限这么做。" }],
          ],
        },
      ],
    },
    {
      id: "before-you-approve",
      kind: "practice",
      title: { en: "Before you say yes", zh: "点“同意”之前" },
      blocks: [
        { type: "p", text: { en: "Many agents stop and ask before they run a command that could change something. You do not have to understand every letter. Look for one thing: does this line only look, does it change, or does it delete?", zh: "很多 agent 在执行可能改动东西的命令之前，会停下来问你。不用每个字母都看懂，先分清一件事：这行命令只是看看，会改动东西，还是会删除东西？" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "An agent wants to run this in your café project. What do you do?", zh: "agent 想在咖啡馆项目里运行这条命令，你怎么办？" },
            bins: [
              { id: "fine", label: { en: "It only looks", zh: "只是看看" }, tone: "tool" },
              { id: "check", label: { en: "Changes things: check the names", zh: "会改动：核对名字" }, tone: "harness" },
              { id: "stop", label: { en: "Stop and ask why", zh: "先停下，问清楚" }, tone: "human" },
            ],
            items: [
              { label: { en: "ls photos", zh: "ls photos" }, bin: "fine", icon: "eye", why: { en: "It lists the names in a folder. Nothing changes.", zh: "只是列出文件夹里的名字，什么都不会变。" } },
              { label: { en: "rm -r photos", zh: "rm -r photos" }, bin: "stop", icon: "trash", why: { en: "`rm` removes and `-r` includes everything inside the folder. The files do not go to the bin, so ask what is in there and whether a copy exists.", zh: "`rm` 是删除，`-r` 表示连同里面的所有东西一起删，而且不进废纸篓。先问里面有什么，有没有备份。" } },
              { label: { en: "mv menu.txt menu-2026.txt", zh: "mv menu.txt menu-2026.txt" }, bin: "check", icon: "file", why: { en: "`mv` also renames. This is usually harmless, but if a file called `menu-2026.txt` already exists, it can be replaced.", zh: "`mv` 也用来改名。通常没事，但如果已经有一个 `menu-2026.txt`，它可能会被盖掉。" } },
              { label: { en: "cat menu.txt", zh: "cat menu.txt" }, bin: "fine", icon: "text", why: { en: "It shows the text in a file. Your file stays as it is. With a file full of passwords, though, looking is already a risk.", zh: "把文件里的文字显示出来，文件本身不变。不过，如果是存着密码的文件，光是看也有风险。" } },
              { label: { en: "sudo rm old.log", zh: "sudo rm old.log" }, bin: "stop", icon: "key", why: { en: "`sudo` runs a command with administrator power, past the usual limits. A small job in your own project rarely needs it.", zh: "`sudo` 是用管理员身份执行，平时的限制就挡不住了。在自己的项目里做点小事，很少用得上它。" } },
              { label: { en: "mkdir archive", zh: "mkdir archive" }, bin: "check", icon: "folder", why: { en: "It creates an empty folder. The risk is very low; just check that the name and place are right.", zh: "新建一个空文件夹，风险很低，看看名字和位置对不对就行。" } },
            ],
          },
        },
        { type: "p", text: { en: "Slow down when you see any of these:", zh: "看到下面这些，就慢一点：" } },
        {
          type: "list",
          items: [
            { en: "`rm`, above all with `-r` or `-f`. `-r` removes a whole folder, and `-f` means “do not ask me”.", zh: "`rm`，尤其是带 `-r` 或 `-f` 的。`-r` 会删掉整个文件夹，`-f` 的意思是“别问我，直接删”。" },
            { en: "`*`, which matches many names at once. `rm menu*` removes `menu.txt` and `menu-old.txt` together.", zh: "`*`，它能一次匹配很多名字。`rm menu*` 会把 `menu.txt` 和 `menu-old.txt` 一起删掉。" },
            { en: "`sudo`, which uses administrator power.", zh: "`sudo`，动用管理员权限。" },
            { en: "`curl ... | bash`, which downloads a script and runs it at once. Some official installers work this way. Do it only if you trust the address.", zh: "`curl ... | bash`，从网上下载一段脚本，马上执行。有些官方安装方式就是这样，但前提是你信得过那个网址。" },
            { en: "A path outside your project, such as `~` or `/`.", zh: "项目以外的路径，比如 `~` 或 `/`。" },
          ],
        },
        { type: "note", tone: "warn", title: { en: "Ask before you allow", zh: "先问，再同意" }, text: { en: "Try this: “Explain this command in one sentence. What will change, and can I undo it?” Also be careful with “do not ask again”. It covers later runs too, not only this one.", zh: "可以这样问：“用一句话解释这条命令。会改动什么？能撤销吗？”另外，“以后不再询问”要慎选，它管的不只是眼前这一次，以后再遇到也会直接放行。" } },
      ],
    },
    {
      id: "commands-worth-knowing",
      kind: "tools",
      title: { en: "Commands worth recognising", zh: "几条值得认识的命令" },
      blocks: [
        { type: "p", text: { en: "There is nothing to memorise. You only need to recognise these when an agent uses them. They are for Mac and Linux; Windows has its own set, and some names are the same.", zh: "不用背，agent 用到时你认得出来就行。这些是 Mac 和 Linux 上的命令，Windows 有自己的一套，部分名字相同。" } },
        {
          type: "table",
          head: [{ en: "Command", zh: "命令" }, { en: "Short for", zh: "来自" }, { en: "What it does", zh: "做什么" }],
          rows: [
            [{ en: "`pwd`", zh: "`pwd`" }, { en: "print working directory", zh: "print working directory" }, { en: "Shows which folder you are in", zh: "显示你现在在哪个文件夹" }],
            [{ en: "`ls`", zh: "`ls`" }, { en: "list", zh: "list" }, { en: "Lists what is in a folder", zh: "列出文件夹里的内容" }],
            [{ en: "`cd photos`", zh: "`cd photos`" }, { en: "change directory", zh: "change directory" }, { en: "Goes into a folder", zh: "进入某个文件夹" }],
            [{ en: "`cat menu.txt`", zh: "`cat menu.txt`" }, { en: "concatenate", zh: "concatenate" }, { en: "Shows the text in a file", zh: "显示文件里的文字" }],
            [{ en: "`mkdir archive`", zh: "`mkdir archive`" }, { en: "make directory", zh: "make directory" }, { en: "Creates a folder", zh: "新建文件夹" }],
            [{ en: "`cp a.txt b.txt`", zh: "`cp a.txt b.txt`" }, { en: "copy", zh: "copy" }, { en: "Makes a copy", zh: "复制一份" }],
            [{ en: "`mv a.txt b.txt`", zh: "`mv a.txt b.txt`" }, { en: "move", zh: "move" }, { en: "Moves or renames", zh: "移动或改名" }],
            [{ en: "`rm a.txt`", zh: "`rm a.txt`" }, { en: "remove", zh: "remove" }, { en: "Deletes, without the bin", zh: "删除，不进废纸篓" }],
          ],
        },
        { type: "p", text: { en: "**Claude Code is itself a CLI.** You go to your project folder, type `claude`, press Enter, and then talk to it in plain words. While it works, it runs commands like the ones above.", zh: "**Claude Code 本身就是一个 CLI。**进入项目文件夹，输入 `claude`，按回车，接下来用平常的话跟它说就行。它干活时，执行的就是上面这类命令。" } },
        { type: "code", lang: "bash", title: { en: "Start Claude Code in the café project", zh: "在咖啡馆项目里启动 Claude Code" }, code: "cd ~/cafe\nclaude" },
        { type: "p", text: { en: "If you prefer not to use a terminal, Claude Code also comes as a desktop app, on the web, and inside code editors. The window looks different, but it still runs commands. What you learned here helps you read them there too.", zh: "不想用终端也没关系，Claude Code 还有桌面版、网页版，也能装进代码编辑器。界面不一样了，背后照样在执行命令，这一课学到的在那里一样用得上。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude Code terminal guide", brand: "claude-code", url: "https://code.claude.com/docs/en/terminal-guide", text: { en: "Opening a terminal for the first time, step by step, for Mac, Linux and Windows.", zh: "一步一步教你第一次打开终端，Mac、Linux、Windows 都有。" } },
    { name: "tldr pages", url: "https://tldr.sh/", text: { en: "Short explanations of common commands, each with a few examples. Good for looking up a line you do not know.", zh: "常用命令的简短说明，每条都配几个例子。碰到不认识的命令，可以来这里查。" } },
  ],
  quiz: [
    { q: { en: "An agent runs `mkdir archive`. Nothing is printed and the exit code is 0. What happened?", zh: "agent 执行了 `mkdir archive`，屏幕上什么都没显示，退出码是 0。结果怎样？" }, options: [{ en: "It worked: the folder was created", zh: "成功了，文件夹已经建好" }, { en: "It failed without telling you", zh: "失败了，只是没告诉你" }, { en: "It is still waiting for an answer", zh: "它还在等你回答" }], answer: 0, why: { en: "Exit code 0 means success. Many commands stay silent when all is well.", zh: "退出码 0 表示成功。很多命令一切顺利时，什么都不说。" } },
    { q: { en: "Which command should make you stop and ask first?", zh: "下面哪条命令，应该先停下来问清楚？" }, options: [{ en: "`ls -l photos`", zh: "`ls -l photos`" }, { en: "`pwd`", zh: "`pwd`" }, { en: "`rm -rf photos`", zh: "`rm -rf photos`" }], answer: 2, why: { en: "`rm` deletes, `-r` takes the whole folder and `-f` skips the questions. The other two only show information.", zh: "`rm` 是删除，`-r` 连整个文件夹一起删，`-f` 跳过确认。另外两条只是显示信息。" } },
    { q: { en: "You start an agent, and it says it cannot find `menu.txt`. You know the file exists. What is a good first check?", zh: "启动 agent 后，它说找不到 `menu.txt`，可你知道文件明明在。先检查什么？" }, options: [{ en: "Change the window's colour", zh: "换一换窗口的颜色" }, { en: "See which folder the agent was started in", zh: "看看 agent 是在哪个文件夹里启动的" }, { en: "Write the file again", zh: "重新写一份文件" }], answer: 1, why: { en: "A short name like `menu.txt` is looked up from the current folder. In another folder, the same name leads nowhere.", zh: "`menu.txt` 这样的短名字，是从当前文件夹开始找的。换个文件夹，就找不到了。" } },
  ],
  sources: [
    { label: "MDN: Command line crash course", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line" },
    { label: "GNU Bash manual: Exit status", url: "https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html" },
    { label: "Claude Code docs: Overview", url: "https://code.claude.com/docs/en/overview" },
    { label: "Claude Code docs: Permissions", url: "https://code.claude.com/docs/en/permissions" },
  ],
};
