import type { LessonBody } from "../types";

export const commandLine: LessonBody = {
  essence: {
    en: "The command line lets you run a computer by typing. Agents work there because reading and writing text is what they do best.",
    zh: "命令行让你通过输入文字来操作电脑。agent 最擅长读写文字，所以常在这里工作。",
  },
  sections: [
    {
      id: "why-a-black-window",
      kind: "idea",
      title: { en: "A window you type into", zh: "一个输入文字的窗口" },
      blocks: [
        { type: "p", text: { en: "You normally run a computer by pointing: open a folder, drag a file, press a button. There is an older way. You type a line, press Enter, and the computer answers with text. The window is often black, but that is only a colour setting.", zh: "平时操作电脑靠点击：打开文件夹，拖动文件，按下按钮。还有一种更早的方式：输入一行文字，按回车，电脑用文字回答。这种窗口常常是黑底的，但那只是配色设置。" } },
        { type: "p", text: { en: "An **agent** is an AI that can take actions by itself to finish a task. The AI at its centre reads text and writes text, so typed commands suit it well. It can write a command, read the answer, and decide what to do next. It does not have to hunt for a button on the screen.", zh: "**agent** 是能自己采取行动来完成任务的 AI。它的核心是一个读文字、写文字的 AI，很适合用命令操作电脑：写一条命令，读取结果，再决定下一步，不必在屏幕上找按钮。" } },
        {
          type: "terms",
          items: [
            { term: { en: "GUI", zh: "GUI（图形界面）" }, icon: "desktop", text: { en: "Graphical User Interface. Windows, icons and buttons: the way you use most apps.", zh: "Graphical User Interface 的缩写，指由窗口、图标和按钮组成的界面。你平时用的软件大多是这样。" } },
            { term: { en: "CLI", zh: "CLI（命令行界面）" }, icon: "code", text: { en: "Command Line Interface. You use a program by typing commands. A program used this way is often called “a CLI”.", zh: "Command Line Interface 的缩写，指靠输入命令来使用程序。用这种方式操作的程序，也常直接叫“一个 CLI”。" } },
            { term: { en: "Terminal", zh: "终端" }, icon: "terminal", text: { en: "The window you type commands into. It shows what you type and what comes back. On a Mac it is an app called Terminal.", zh: "用来输入命令的那个窗口，显示你输入的内容和返回的结果。Mac 自带的那个就叫“终端”（Terminal）。" } },
            { term: { en: "Shell", zh: "Shell" }, icon: "chats", text: { en: "The program inside the terminal that reads your line, starts the right program and passes back the answer. Common ones are zsh, bash and PowerShell.", zh: "在终端里工作的程序。它读取你输入的那行文字，启动对应的程序，再返回结果。常见的有 zsh、bash 和 PowerShell。" } },
          ],
        },
        { type: "p", text: { en: "In daily talk people mix up “terminal”, “shell” and “command line”. That is fine. If an agent says “run this in your terminal”, it means: open that window, paste the line, press Enter.", zh: "日常交流中，“终端”“shell”“命令行”经常混用，这没有关系。agent 让你“在终端里运行这条命令”，意思就是：打开那个窗口，粘贴这行字，按回车。" } },
      ],
    },
    {
      id: "files-and-paths",
      kind: "idea",
      title: { en: "Files, folders and paths", zh: "文件、文件夹和路径" },
      blocks: [
        { type: "p", text: { en: "A software project is a folder with files in it. Imagine a small café that keeps its website in a folder called `cafe`.", zh: "一个软件项目就是一个装着许多文件的文件夹。假设有一家小咖啡馆，网站的文件都放在名为 `cafe` 的文件夹里。" } },
        { type: "code", lang: "text", title: { en: "What is inside the folder", zh: "文件夹里有什么" }, code: "cafe/\n  menu.txt\n  menu-old.txt\n  photos/\n    latte.jpg" },
        { type: "p", text: { en: "A **path** is the address of a file. It names the folders on the way, with `/` between them.", zh: "**路径**是文件的地址，依次写出途经的文件夹，中间用 `/` 隔开。" } },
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
        { type: "p", text: { en: "A terminal is always “standing” in one folder. So is an agent: when you start it in `cafe`, short addresses begin there. Start it in the wrong folder and it will not see your project. These examples are for Mac and Linux. Windows usually writes paths with `\\`, such as `C:\\Users\\ana\\cafe`.", zh: "终端总是“站在”某一个文件夹里，agent 也一样。在 `cafe` 里启动它，简短地址就从 `cafe` 算起；如果在错误的文件夹里启动，它就看不到你的项目。这里的例子用的是 Mac 和 Linux 的写法，Windows 的路径通常用 `\\`，比如 `C:\\Users\\ana\\cafe`。" } },
      ],
    },
    {
      id: "read-a-command",
      kind: "mechanism",
      title: { en: "How to read a command", zh: "怎样读一条命令" },
      blocks: [
        { type: "p", text: { en: "A command is like a short order: what to do, how to do it, and to what. Spaces separate the pieces.", zh: "命令就像一条简短的指示：做什么，怎么做，对谁做。各部分之间用空格隔开。" } },
        { type: "code", lang: "bash", title: { en: "One command", zh: "一条命令" }, code: "ls -l photos" },
        {
          type: "table",
          head: [{ en: "Piece", zh: "部分" }, { en: "Name", zh: "名称" }, { en: "What it says", zh: "含义" }],
          rows: [
            [{ en: "`ls`", zh: "`ls`" }, { en: "Program", zh: "程序" }, { en: "What to do: list what is in a folder", zh: "做什么：列出文件夹里的内容" }],
            [{ en: "`-l`", zh: "`-l`" }, { en: "Option, also called a flag", zh: "选项，也叫 flag" }, { en: "How: in the long form, with size and date", zh: "怎么做：列出详细信息，包括大小和日期" }],
            [{ en: "`photos`", zh: "`photos`" }, { en: "Argument", zh: "参数" }, { en: "To what: the folder called photos", zh: "对谁做：名为 photos 的文件夹" }],
          ],
        },
        { type: "p", text: { en: "Options usually start with `-` or `--`. The same letter can mean different things in different programs, so do not guess. Paste the line to your agent and ask what each piece does.", zh: "选项一般以 `-` 或 `--` 开头。同一个字母，在不同程序里意思可能不同，不要靠猜测。可以把整行粘贴给 agent，请它逐项解释。" } },
        { type: "p", text: { en: "After a command runs, two things come back. One is the **output**, the text on the screen. The other is the **exit code**, a number that is usually hidden. `0` means it worked. Any other number means the program reports a problem. The agent can use this number to tell whether a step worked.", zh: "命令运行结束后，会返回两项内容。一项是**输出**，也就是屏幕上的文字；另一项是**退出码**，一个平时不显示的数字。`0` 表示成功，其他数字表示程序认为出了问题。agent 可以根据它判断这一步是否成功。" } },
        { type: "note", tone: "key", title: { en: "Silence is usually good news", zh: "没有输出，通常表示成功" }, text: { en: "Many commands print nothing when they succeed. If you move a file and see only a new empty line, it probably worked.", zh: "很多命令成功时不显示任何内容。移动一个文件后，如果屏幕上只多出一个空行，多半就是成功了。" } },
      ],
    },
    {
      id: "watch-an-agent",
      kind: "example",
      title: { en: "Watch an agent use it", zh: "观察 agent 怎样使用命令行" },
      blocks: [
        { type: "p", text: { en: "Ana asks an agent to tidy up the café folder. The first command fails. Watch what the agent does with the error.", zh: "Ana 让 agent 整理咖啡馆的文件夹。第一条命令失败了，注意它怎样处理报错。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Move the old menu away", zh: "移走旧菜单" },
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
              { title: { en: "Ana asks", zh: "提出要求" }, text: { en: "“Put `menu-old.txt` into the archive folder.” Plain words, no commands.", zh: "“把 `menu-old.txt` 放进 archive 文件夹。”用的是日常语言，没有命令。" }, on: ["ana", "agent"], flow: [{ from: "ana", to: "agent", label: { en: "tidy up", zh: "整理一下" } }] },
              {
                title: { en: "It writes a command", zh: "写出命令" },
                text: { en: "The agent turns the request into one line. `mv` is short for move.", zh: "agent 把要求变成一行命令。`mv` 是 move 的缩写，意思是移动。" },
                on: ["agent", "shell"],
                flow: [{ from: "agent", to: "shell", label: { en: "mv", zh: "mv" } }],
                panel: { title: { en: "Terminal", zh: "终端" }, code: "$ mv menu-old.txt archive/" },
              },
              {
                title: { en: "It fails", zh: "失败了" },
                text: { en: "The shell runs it. There is no folder called archive, so the program reports a problem. Nothing was moved.", zh: "shell 执行了它。由于没有名为 archive 的文件夹，程序报错，文件没有移动。" },
                on: ["shell", "agent", "files"],
                flow: [{ from: "shell", to: "agent", label: { en: "error", zh: "报错" }, bad: true }],
                panel: { title: { en: "Terminal", zh: "终端" }, code: "$ mv menu-old.txt archive/\nmv: rename menu-old.txt to archive/:\n    No such file or directory\n\nexit code: 1" },
              },
              {
                title: { en: "It reads the error", zh: "分析报错" },
                text: { en: "“No such file or directory” tells it what is missing. It makes the folder first (`mkdir`), then tries again.", zh: "“No such file or directory”意思是找不到这个文件或文件夹。于是它先用 `mkdir` 建好文件夹，再试一次。" },
                on: ["agent", "shell"],
                flow: [{ from: "agent", to: "shell", label: { en: "mkdir, then mv", zh: "先建再移" } }],
                panel: { title: { en: "Terminal", zh: "终端" }, code: "$ mkdir archive\n$ mv menu-old.txt archive/" },
              },
              {
                title: { en: "This time it works", zh: "这次成功了" },
                text: { en: "The file moves. No text comes back, and the exit code is 0.", zh: "文件已经移动。没有返回文字，退出码是 0。" },
                on: ["shell", "files"],
                flow: [{ from: "shell", to: "files", label: { en: "file moved", zh: "移动文件" } }],
                panel: { title: { en: "Terminal", zh: "终端" }, code: "$ mkdir archive\n$ mv menu-old.txt archive/\n\nexit code: 0" },
              },
              {
                title: { en: "It checks", zh: "检查一遍" },
                text: { en: "A careful agent looks at the folder before it says the job is done.", zh: "细心的 agent 会先查看文件夹，再报告任务完成。" },
                on: ["agent", "shell", "files"],
                flow: [{ from: "agent", to: "shell", label: { en: "ls archive", zh: "ls archive" } }],
                panel: { title: { en: "Terminal", zh: "终端" }, code: "$ ls archive\nmenu-old.txt" },
              },
              { title: { en: "It reports back", zh: "向你汇报" }, text: { en: "“Done. There was no archive folder, so I created one.” That second sentence matters: it tells Ana about something she did not ask for.", zh: "“好了。原来没有 archive 文件夹，我新建了一个。”第二句很重要，它让 Ana 知道 agent 做了一件她没有要求的事。" }, on: ["agent", "ana"], flow: [{ from: "agent", to: "ana", label: { en: "done", zh: "做完了" } }] },
            ],
          },
        },
        { type: "p", text: { en: "A red or strange line in the middle of a run is normal. What matters is whether the agent noticed it and dealt with it. If you are unsure, ask: “What did this error mean, and is it solved?”", zh: "运行过程中出现几行看不懂的报错很正常。重要的是 agent 有没有注意到、有没有解决。不确定时可以问：“这个报错是什么意思？解决了吗？”" } },
        {
          type: "table",
          head: [{ en: "Message", zh: "报错" }, { en: "In plain words", zh: "含义" }],
          rows: [
            [{ en: "`No such file or directory`", zh: "`No such file or directory`" }, { en: "Nothing exists at that address. Often a typing mistake or the wrong folder.", zh: "这个地址上没有任何内容。常见原因是输入有误，或者所在的文件夹不对。" }],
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
        { type: "p", text: { en: "Many agents stop and ask before they run a command that could change something. You do not have to understand every letter. Look for one thing: does this line only look, does it change, or does it delete?", zh: "很多 agent 在执行可能带来改动的命令之前，会停下来询问你。你不需要看懂每个字母，只需先分清一件事：这行命令只是查看，会改动内容，还是会删除内容？" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "An agent wants to run these commands in your café project. What do you do with each one?", zh: "agent 想在咖啡馆项目里运行下面这些命令，每一条你会怎么处理？" },
            bins: [
              { id: "fine", label: { en: "It only looks", zh: "只是查看" }, tone: "tool" },
              { id: "check", label: { en: "Changes things: check the names", zh: "会改动：核对名字" }, tone: "harness" },
              { id: "stop", label: { en: "Stop and ask why", zh: "先停下，问明原因" }, tone: "human" },
            ],
            items: [
              { label: { en: "ls photos", zh: "ls photos" }, bin: "fine", icon: "eye", why: { en: "It lists the names in a folder. Nothing changes.", zh: "只是列出文件夹里的名字，什么都不会变。" } },
              { label: { en: "rm -r photos", zh: "rm -r photos" }, bin: "stop", icon: "trash", why: { en: "`rm` removes and `-r` includes everything inside the folder. The files do not go to the bin, so ask what is in there and whether a copy exists.", zh: "`rm` 是删除，`-r` 表示连同里面的所有东西一起删，而且不进废纸篓。先问里面有什么，有没有备份。" } },
              { label: { en: "mv menu.txt menu-2026.txt", zh: "mv menu.txt menu-2026.txt" }, bin: "check", icon: "file", why: { en: "`mv` also renames. This is usually harmless, but if a file called `menu-2026.txt` already exists, it can be replaced.", zh: "`mv` 也用来改名。通常没有问题，但如果已经有一个 `menu-2026.txt`，它可能会被覆盖。" } },
              { label: { en: "cat menu.txt", zh: "cat menu.txt" }, bin: "fine", icon: "text", why: { en: "It shows the text in a file. Your file stays as it is. With a file full of passwords, though, looking is already a risk.", zh: "把文件里的文字显示出来，文件本身不变。不过，如果文件里存有密码，仅仅查看也有风险。" } },
              { label: { en: "sudo rm old.log", zh: "sudo rm old.log" }, bin: "stop", icon: "key", why: { en: "`sudo` runs a command with administrator power, past the usual limits. A small job in your own project rarely needs it.", zh: "`sudo` 表示用管理员身份执行，会越过平时的限制。在自己的项目里完成小任务，很少需要它。" } },
              { label: { en: "mkdir archive", zh: "mkdir archive" }, bin: "check", icon: "folder", why: { en: "It creates an empty folder. The risk is very low; just check that the name and place are right.", zh: "新建一个空文件夹，风险很低，确认名字和位置正确即可。" } },
            ],
          },
        },
        { type: "p", text: { en: "Slow down when you see any of these:", zh: "看到下面这些内容时，要多加留意：" } },
        {
          type: "list",
          items: [
            { en: "`rm`, above all with `-r` or `-f`. `-r` removes a whole folder, and `-f` means “do not ask me”.", zh: "`rm`，尤其是带 `-r` 或 `-f` 的。`-r` 会删掉整个文件夹，`-f` 的意思是“不要询问，直接删除”。" },
            { en: "`*`, which matches many names at once. `rm menu*` removes `menu.txt` and `menu-old.txt` together.", zh: "`*`，它能一次匹配很多名字。`rm menu*` 会把 `menu.txt` 和 `menu-old.txt` 一起删掉。" },
            { en: "`sudo`, which uses administrator power.", zh: "`sudo`，会使用管理员权限。" },
            { en: "`curl ... | bash`, which downloads a script and runs it at once. Some official installers work this way. Do it only if you trust the address.", zh: "`curl ... | bash`，从网上下载一段脚本并立即执行。有些官方安装方式就是这样，但前提是你信任那个网址。" },
            { en: "A path outside your project, such as `~` or `/`.", zh: "项目以外的路径，比如 `~` 或 `/`。" },
          ],
        },
        { type: "note", tone: "warn", title: { en: "Ask before you allow", zh: "先问，再同意" }, text: { en: "Try this: “Explain this command in one sentence. What will change, and can I undo it?” Also be careful with “do not ask again”. It covers later runs too, not only this one.", zh: "可以这样问：“用一句话解释这条命令。会改动什么？能撤销吗？”另外，“以后不再询问”要谨慎选择，它不只对这一次有效，以后再遇到也会直接放行。" } },
      ],
    },
    {
      id: "commands-worth-knowing",
      kind: "tools",
      title: { en: "Commands worth recognising", zh: "几条值得认识的命令" },
      blocks: [
        { type: "p", text: { en: "There is nothing to memorise. You only need to recognise these when an agent uses them. They are for Mac and Linux; Windows has its own set, and some names are the same.", zh: "你不需要背诵，agent 用到时能认出来即可。这些是 Mac 和 Linux 上的命令，Windows 有自己的一套，部分名字相同。" } },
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
        { type: "p", text: { en: "**Claude Code is itself a CLI.** You go to your project folder, type `claude`, press Enter, and then talk to it in plain words. While it works, it runs commands like the ones above.", zh: "**Claude Code 本身就是一个 CLI。**进入项目文件夹，输入 `claude`，按回车，之后就可以用日常语言和它对话。它工作时，执行的就是上面这类命令。" } },
        { type: "code", lang: "bash", title: { en: "Start Claude Code in the café project", zh: "在咖啡馆项目里启动 Claude Code" }, code: "cd ~/cafe\nclaude" },
        { type: "p", text: { en: "If you prefer not to use a terminal, Claude Code also comes as a desktop app, on the web, and inside code editors. The window looks different, but it still runs commands. What you learned here helps you read them there too.", zh: "如果不想使用终端，Claude Code 还有桌面版和网页版，也能装进代码编辑器。界面不同，但它仍然在执行命令，这一课的内容在那里同样适用。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude Code terminal guide", brand: "claude-code", url: "https://code.claude.com/docs/en/terminal-guide", text: { en: "Opening a terminal for the first time, step by step, for Mac, Linux and Windows.", zh: "分步说明怎样第一次打开终端，涵盖 Mac、Linux 和 Windows。" } },
    { name: "tldr pages", brand: "tldr", url: "https://tldr.sh/", text: { en: "Short explanations of common commands, each with a few examples. Good for looking up a line you do not know.", zh: "常用命令的简短说明，每条都配几个例子。遇到不认识的命令，可以在这里查询。" } },
  ],
  quiz: [
    { q: { en: "An agent runs `mkdir archive`. Nothing is printed and the exit code is 0. What happened?", zh: "Agent 执行了 `mkdir archive`，屏幕上没有显示任何内容，退出码是 0。结果怎样？" }, options: [{ en: "It worked: the folder was created", zh: "成功了，文件夹已经创建" }, { en: "It failed without showing an error", zh: "失败了，但没有显示报错" }, { en: "It is still waiting for an answer", zh: "还没有结束，正在等待回答" }], answer: 0, miss: { 1: { en: "A failed command ends with an exit code other than 0.", zh: "命令失败时，退出码不会是 0。" }, 2: { en: "An exit code appears only after a command has ended.", zh: "命令结束之后才会有退出码。" } }, why: { en: "Exit code 0 means success. Many commands print nothing when they succeed.", zh: "退出码 0 表示成功。很多命令成功时不显示任何内容。" } },
    { q: { en: "A file deleted with `rm` goes to the bin first.", zh: "用 `rm` 删除的文件会先进入废纸篓。" }, answer: false, why: { en: "`rm` deletes without using the bin. Before you approve it, ask what will be removed and whether a copy exists.", zh: "`rm` 直接删除，不经过废纸篓。同意之前，应先问明会删除什么、有没有备份。" } },
    { q: { en: "You start an agent, and it says it cannot find `menu.txt`. You know the file exists. What should you check first?", zh: "启动 agent 后，它说找不到 `menu.txt`，但你知道这个文件存在。应该先检查什么？" }, options: [{ en: "Whether the agent has administrator power", zh: "agent 有没有管理员权限" }, { en: "Which folder the agent was started in", zh: "agent 是在哪个文件夹里启动的" }, { en: "Whether the terminal needs to be updated", zh: "终端是否需要更新" }], answer: 1, miss: { 0: { en: "Missing rights give a different error, such as \u201cpermission denied\u201d.", zh: "权限不足时，报错会是“permission denied”（没有权限）之类的内容。" }, 2: { en: "The version of the terminal does not change which files a command can find.", zh: "终端的版本不影响命令能找到哪些文件。" } }, why: { en: "A short name like `menu.txt` is looked up from the current folder. In another folder, the same name leads nowhere.", zh: "`menu.txt` 这样的简短地址从当前文件夹算起。如果在别的文件夹里启动，就找不到它。" } },
    { q: { en: "The `cafe` folder contains `menu.txt` and `menu-old.txt`. Which of these commands could make you lose a file's content? Choose all that apply.", zh: "`cafe` 文件夹里有 `menu.txt` 和 `menu-old.txt`。下面哪些命令可能让你失去文件内容？" }, options: [{ en: "`cat menu-old.txt`", zh: "`cat menu-old.txt`" }, { en: "`rm menu*`", zh: "`rm menu*`" }, { en: "`mv menu.txt menu-old.txt`", zh: "`mv menu.txt menu-old.txt`" }, { en: "`ls -l photos`", zh: "`ls -l photos`" }], answer: [1, 2], miss: { 0: { en: "`cat` prints the text of a file and leaves the file as it is.", zh: "`cat` 只把文件内容显示出来，不会改动文件。" }, 3: { en: "`ls` lists names and details. It changes nothing.", zh: "`ls` 只列出文件名和相关信息，不会改动任何内容。" } }, why: { en: "`rm menu*` deletes both menus, and `mv` can replace the existing `menu-old.txt`. `cat` names a file too, but it only shows the text.", zh: "`rm menu*` 会删除两份菜单，`mv` 可能覆盖已有的 `menu-old.txt`。`cat` 虽然也指向一个文件，但只显示其中的文字。" } },
  ],
  sources: [
    { label: "MDN: Command line crash course", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line" },
    { label: "GNU Bash manual: Exit status", url: "https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html" },
    { label: "Claude Code docs: Overview", url: "https://code.claude.com/docs/en/overview" },
    { label: "Claude Code docs: Permissions", url: "https://code.claude.com/docs/en/permissions" },
  ],
};
