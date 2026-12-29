import type { LessonBody } from "../types";

export const longRunning: LessonBody | null = {
  essence: {
    en: "Save after every step, and make every step safe to repeat. Then a crash costs minutes, not the whole job.",
    zh: "每做完一步就存档，并让每一步都经得起重做。这样崩溃一次只损失几分钟，不会赔上整个任务。",
  },
  sections: [
    {
      id: "press-pay-again",
      kind: "idea",
      title: { en: "The page froze. Do you press Pay again?", zh: "页面卡住了，要不要再点一次付款？" },
      blocks: [
        { type: "p", text: { en: "You fill in a long form. On page nine the browser crashes. If the site saved each page, you continue at page nine. If not, you start again. Then you press Pay and the screen freezes. Did it go through? Press again and you may pay twice. Do nothing and you may not have paid at all.", zh: "你在网上填一份很长的表，填到第九页，浏览器崩了。网站要是每页都存，你就从第九页接着填；没存，就得从头再来。好不容易点了付款，页面又卡住。钱付出去了吗？再点一次，可能付两遍；不点，可能根本没付。" } },
        { type: "p", text: { en: "An agent that works for three hours meets both problems. Servers restart, networks fail, and new versions are installed while it works. On your laptop you notice and start it again. In **production**, where real users depend on it, the program has to handle this itself.", zh: "一个要干三小时的 agent，两个问题都会碰上。服务器会重启，网络会断，它干活的时候还可能赶上版本更新。在自己电脑上，你看见了，重新跑一次就是。到了**生产环境**，也就是真实用户依赖它的地方，程序得自己应付这些事。" } },
        {
          type: "terms",
          items: [
            { term: { en: "State", zh: "状态" }, icon: "database", text: { en: "Everything needed to carry on: which steps are finished, what they returned, what comes next.", zh: "接着往下做所需的一切：哪些步骤完成了、结果是什么、下一步做什么。" } },
            { term: { en: "Checkpoint", zh: "检查点（checkpoint）" }, icon: "flag", text: { en: "A saved copy of the state on disk or in a database, like a save point in a game.", zh: "把状态存到磁盘或数据库里的一份记录，就像游戏里的存档点。" } },
            { term: { en: "Retry", zh: "重试" }, icon: "loop", text: { en: "Trying a failed step again, usually after a short wait.", zh: "失败的步骤再做一次，通常会先等一小会儿。" } },
            { term: { en: "Idempotent", zh: "幂等（idempotent）" }, icon: "check", text: { en: "Doing it twice has the effect of doing it once. Pressing a lift button is idempotent. Pouring a cup of tea is not.", zh: "做两次和做一次效果相同。按电梯按钮是幂等的，往杯子里倒茶就不是。" } },
          ],
        },
      ],
    },
    {
      id: "crash-and-resume",
      kind: "mechanism",
      title: { en: "Crash after step 3, continue at step 4", zh: "第 3 步后崩溃，从第 4 步继续" },
      blocks: [
        { type: "p", text: { en: "The job has four steps: collect customer reviews, group them by topic, write a report, email it. A **worker** is the running program that does the job. Look at what survives when the worker dies.", zh: "这个任务有四步：收集顾客评价、按主题分组、写报告、发邮件。负责干活的那个运行中的程序叫 **worker**。留意 worker 倒下之后，什么还在。" } },
        {
          type: "scene",
          scene: {
            title: { en: "A review report, interrupted", zh: "写到一半被打断的评价报告" },
            cols: 3,
            rows: 3,
            nodes: [
              { id: "queue", label: { en: "Queue", zh: "队列" }, icon: "stack", tone: "data", col: 1, row: 2 },
              { id: "a", label: { en: "Worker A", zh: "Worker A" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "b", label: { en: "Worker B", zh: "Worker B" }, icon: "harness", tone: "harness", col: 2, row: 3 },
              { id: "store", label: { en: "Checkpoints", zh: "检查点" }, icon: "database", tone: "data", col: 2, row: 2 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 3, row: 1 },
              { id: "mail", label: { en: "Email service", zh: "邮件服务" }, icon: "message", tone: "tool", col: 3, row: 3 },
            ],
            edges: [["queue", "a"], ["queue", "b"], ["a", "store"], ["b", "store"], ["a", "model"], ["b", "mail"]],
            steps: [
              { title: { en: "Take a job", zh: "领取任务" }, text: { en: "The job waits in a queue, a list of work to do. Worker A takes it. The queue hides the job for now but does not delete it.", zh: "任务排在队列里，队列就是一份待办清单。Worker A 领走了它。队列只是暂时把它藏起来，并没有删掉。" }, on: ["queue", "a"], flow: [{ from: "queue", to: "a", label: { en: "job 12", zh: "任务 12" } }] },
              {
                title: { en: "Work, then save", zh: "做一步，存一步" },
                text: { en: "Worker A collects, groups with the model's help, and writes the report. It saves after each step before starting the next.", zh: "Worker A 收集评价，借助模型分组，再写出报告。每做完一步，先存档，再开始下一步。" },
                on: ["a", "model", "store"],
                flow: [{ from: "a", to: "model", label: { en: "reviews", zh: "评价" } }, { from: "model", to: "a", label: { en: "report", zh: "报告" } }, { from: "a", to: "store", label: { en: "step 3 done", zh: "第 3 步完成" } }],
                panel: { title: { en: "Saved so far", zh: "已经存下的" }, code: { en: "job  step     status  result\n12   collect  done    120 reviews\n12   group    done    3 topics\n12   write    done    report.md", zh: "任务  步骤     状态    结果\n12    collect  完成    120 条评价\n12    group    完成    3 个主题\n12    write    完成    report.md" } },
              },
              { title: { en: "The server restarts", zh: "服务器重启" }, text: { en: "Worker A is gone, with everything it held in memory. The checkpoints are in a database, so they are still there.", zh: "Worker A 没了，内存里的东西也跟着没了。检查点存在数据库里，还在。" }, on: ["store"] },
              { title: { en: "The job comes back", zh: "任务重新出现" }, text: { en: "Nobody reported the job as finished. After a set time the queue shows it again, and Worker B takes it.", zh: "一直没人报告任务完成。过了设定的时间，队列让它重新出现，由 Worker B 领走。" }, on: ["queue", "b"], flow: [{ from: "queue", to: "b", label: { en: "job 12 again", zh: "又是任务 12" } }] },
              { title: { en: "Read before working", zh: "动手前先读档" }, text: { en: "Worker B first asks what is already done. Three steps are finished, so it skips them and pays for no model call twice.", zh: "Worker B 先查哪些已经做完。前三步都有记录，直接跳过，模型调用的钱也不用再花一遍。" }, on: ["store", "b"], flow: [{ from: "store", to: "b", label: { en: "3 steps done", zh: "已完成 3 步" } }] },
              {
                title: { en: "Continue at step 4", zh: "从第 4 步继续" },
                text: { en: "It sends the email with a key, saves, and reports the job as finished. Only now does the queue delete it.", zh: "它带着一个 key 发出邮件，存档，然后报告任务完成。这时队列才真正删掉任务。" },
                on: ["b", "mail", "store", "queue"],
                flow: [{ from: "b", to: "mail", label: { en: "report + key", zh: "报告和 key" } }, { from: "b", to: "store", label: { en: "step 4 done", zh: "第 4 步完成" } }, { from: "b", to: "queue", label: { en: "finished", zh: "已完成" } }],
              },
            ],
          },
        },
        { type: "p", text: { en: "This was the easy crash: step 3 was saved before the power went. The hard one falls in a small gap, after the email leaves and before “step 4 done” is saved. The next worker sees no record of step 4. A checkpoint alone cannot tell it whether the email went out.", zh: "这次崩得还算幸运：断电之前，第 3 步已经存好。麻烦的是另一种，正好崩在缝隙里：邮件已经发出，“第 4 步完成”却还没存。下一个 worker 查不到第 4 步的记录，光靠检查点，它不知道邮件到底发没发。" } },
        { type: "p", text: { en: "The answer is an **idempotency key**: a fixed name for this one action, such as `job-12:email`. The worker sends it with the request. If the service has already seen the key, it does nothing new. The payment company Stripe, for example, accepts such keys. Its v1 API returns the first answer again when a request is repeated, but may forget a key after 24 hours. If a job resumes days later, check the real state first.", zh: "解决办法是**幂等键**（idempotency key）：给这一次动作起个固定的名字，比如 `job-12:email`，随请求一起发出。对方发现这个 key 见过，就不会再做一遍。支付公司 Stripe 就支持这种 key：在它的 v1 API 里，重复的请求会得到第一次的结果，不过 key 满 24 小时后就可能被清除。任务要是隔了几天才恢复，还是先查清实际情况。" } },
        { type: "note", tone: "warn", title: { en: "Save the request before you send it", zh: "先存请求，再发出去" }, text: { en: "Ask a model twice and you may get two different emails. If you resume by asking again, the same key arrives with new content, or the model picks another action. So save the exact tool call first, then run it. When you resume, repeat the saved call.", zh: "同一个问题问模型两遍，可能得到两封不同的邮件。如果恢复时重新去问，就会出现 key 相同、内容却变了的情况，模型甚至可能改做别的事。所以先把这次工具调用原样存下来，再去执行；恢复时，重复存好的那一次。" } },
      ],
    },
    {
      id: "run-it-yourself",
      kind: "example",
      title: { en: "Crash it yourself", zh: "亲手让它崩一次" },
      blocks: [
        { type: "p", text: { en: "This runs with Python alone. SQLite is a small database that lives in one file. The steps are fake, so you need no model and no email account. The word `crash` stops the program in the worst place: email sent, checkpoint not saved.", zh: "这段代码只需要 Python。SQLite 是一个小型数据库，整个库就是一个文件。各个步骤都是假的，所以不用模型，也不用邮箱。加上 `crash`，程序会停在最糟的位置：邮件已发出，检查点没存。" } },
        {
          type: "code",
          lang: "python",
          title: { en: "job.py", zh: "job.py" },
          code: `import sqlite3, sys

STEPS = ["collect", "group", "write", "email"]
JOB = "reviews-2026-12"

db = sqlite3.connect("job.db")     # our checkpoints
mail = sqlite3.connect("mail.db")  # stands in for an email service
db.execute("CREATE TABLE IF NOT EXISTS done"
           " (job TEXT, step TEXT, result TEXT, PRIMARY KEY (job, step))")
mail.execute("CREATE TABLE IF NOT EXISTS sent (key TEXT PRIMARY KEY, body TEXT)")

def send_email(key, body):
    with mail:  # the service ignores a key it has already seen
        cur = mail.execute("INSERT OR IGNORE INTO sent VALUES (?, ?)", (key, body))
    return "sent" if cur.rowcount else "already sent, ignored"

def run_step(step, results, key):
    if step == "collect":
        return "120 reviews"
    if step == "group":
        return "3 topics from " + results["collect"]
    if step == "write":
        return "Report on " + results["group"]
    return send_email(key, results["write"])

results = dict(db.execute("SELECT step, result FROM done WHERE job = ?", (JOB,)))
for step in STEPS:
    if step in results:
        print("skip", step)
        continue
    results[step] = run_step(step, results, key=f"{JOB}:{step}")
    print("run ", step, "->", results[step])
    if step == "email" and "crash" in sys.argv:
        sys.exit("CRASH: email sent, checkpoint not saved")
    with db:  # save before moving on
        db.execute("INSERT INTO done VALUES (?, ?, ?)", (JOB, step, results[step]))

print("emails sent:", mail.execute("SELECT COUNT(*) FROM sent").fetchone()[0])`,
        },
        {
          type: "code",
          lang: "bash",
          title: { en: "Run it twice", zh: "运行两次" },
          code: `$ python3 job.py crash
run  collect -> 120 reviews
run  group -> 3 topics from 120 reviews
run  write -> Report on 3 topics from 120 reviews
run  email -> sent
CRASH: email sent, checkpoint not saved

$ python3 job.py
skip collect
skip group
skip write
run  email -> already sent, ignored
emails sent: 1`,
        },
        { type: "p", text: { en: "The email step ran twice and one email exists. Now change the key to something new on each run, for example by adding `time.time()`. Delete both `.db` files, run it twice again, and you will count two emails.", zh: "发邮件这一步跑了两遍，邮件只有一封。现在把 key 改成每次都不同，比如加上 `time.time()`，删掉两个 `.db` 文件，再跑两次，你会数出两封邮件。" } },
        { type: "p", text: { en: "Saving is safe here because SQLite writes a **transaction** completely or not at all, even if the power fails halfway. A plain text file gives no such promise.", zh: "这里存档之所以可靠，是因为 SQLite 的一个**事务**（transaction）要么全部写入，要么完全不写，中途断电也一样。普通的文本文件没有这种保证。" } },
      ],
    },
    {
      id: "when-things-fail",
      kind: "practice",
      title: { en: "Decide in advance what to do", zh: "事先想好怎么办" },
      blocks: [
        { type: "p", text: { en: "Some failures pass if you wait. Others stay the same however often you try. Decide which is which before the agent runs at night.", zh: "有些故障等一等就好，有些试多少遍都一样。趁 agent 还没在半夜独自干活，先把它们分清。" } },
        {
          type: "table",
          head: [{ en: "What fails", zh: "出了什么事" }, { en: "What to do", zh: "怎么办" }],
          rows: [
            [{ en: "The model service is busy (HTTP errors 429 or 529)", zh: "模型服务繁忙（HTTP 错误 429 或 529）" }, { en: "Wait as long as the reply asks, or a little longer each time. Stop after a few tries. The Anthropic SDK retries twice by default.", zh: "按返回里要求的时间等，没写就一次比一次多等一会儿，试几次后停下。Anthropic 的 SDK 默认会重试两次。" }],
            [{ en: "The request is wrong (400), or access is refused (401, 403)", zh: "请求有误（400），或没有权限（401、403）" }, { en: "Do not repeat it unchanged. Fix the cause or tell a person.", zh: "别原样重发。找出原因改好，或者通知人。" }],
            [{ en: "A tool gives no answer", zh: "工具没有回应" }, { en: "Set a time limit for each call. After it, treat the result as unknown: the action may have happened.", zh: "给每次调用设时限。超时之后，结果按“不确定”处理，因为动作可能已经发生。" }],
            [{ en: "The worker dies", zh: "worker 崩溃" }, { en: "Another worker takes the job and continues from the last checkpoint.", zh: "由另一个 worker 接手，从最近的检查点继续。" }],
            [{ en: "The same job fails again and again", zh: "同一个任务反复失败" }, { en: "Move it to a separate list for a person to look at, so it does not block the others.", zh: "移到单独的清单里等人来看，免得挡住别的任务。" }],
            [{ en: "The agent goes in circles", zh: "agent 原地打转" }, { en: "Give the whole job a budget: most steps, most time, most money. At the limit, save, stop and report.", zh: "给整个任务设预算：最多多少步、多久、多少钱。到了上限就存档、停下、报告。" }],
            [{ en: "A person must approve", zh: "需要人来批准" }, { en: "Save the state and end the program. Start again when the answer arrives.", zh: "存好状态，结束程序，等有了答复再启动。" }],
          ],
        },
        { type: "p", text: { en: "The last row matters more than it seems. The manager may answer on Monday. A program that sits in memory all weekend will probably not live that long. A saved question will. When the answer comes, check that the situation is still the same before acting on it.", zh: "最后一行比看上去更重要。主管可能周一才答复，一个整个周末都守在内存里的程序，多半撑不到那时候，存下来的问题却可以。等到了答复，动手之前先确认情况没有变。" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "A step timed out and you do not know if it worked. The service offers no idempotency key. Can you simply try again?", zh: "某一步超时了，不知道成没成。对方也不支持幂等键。能直接再试一次吗？" },
            bins: [
              { id: "retry", label: { en: "Safe to retry", zh: "可以直接重试" }, tone: "tool" },
              { id: "check", label: { en: "Check first", zh: "必须先查清" }, tone: "human" },
            ],
            items: [
              { label: { en: "Read today's exchange rate", zh: "读取今天的汇率" }, bin: "retry", icon: "search", why: { en: "Reading changes nothing.", zh: "读取不会改变任何东西。" } },
              { label: { en: "Transfer $50 to a supplier", zh: "给供应商转 50 美元" }, bin: "check", icon: "money", why: { en: "A second transfer is a second $50. Look at the account first.", zh: "再转一次就是再付 50 美元，先查账户。" } },
              { label: { en: "Set order A1042 to “shipped”", zh: "把订单 A1042 设为“已发货”" }, bin: "retry", icon: "package", why: { en: "Setting the same value twice gives the same result, as long as nobody changes it in between.", zh: "同一个值设两遍，结果一样，前提是中间没有别人改过。" } },
              { label: { en: "Add 10 to the number in stock", zh: "把库存数量加 10" }, bin: "check", icon: "chart", why: { en: "Each run adds 10 more. “Set stock to 60” would be safer.", zh: "每跑一次就多加 10。改成“把库存设为 60”会更稳妥。" } },
              { label: { en: "Post a message in the team channel", zh: "在团队频道里发一条消息" }, bin: "check", icon: "chats", why: { en: "People may see it twice. Read the channel, then decide.", zh: "大家可能看到两遍。先翻一下频道再决定。" } },
              { label: { en: "Write the report to report.md, replacing the old file", zh: "把报告写入 report.md，覆盖旧文件" }, bin: "retry", icon: "file", why: { en: "The second write replaces the first. One file remains.", zh: "第二次写入会覆盖第一次，最后还是一个文件。" } },
            ],
          },
        },
      ],
    },
    {
      id: "a-fresh-session",
      kind: "practice",
      title: { en: "Hand the work to a fresh session", zh: "把工作交给新的会话" },
      blocks: [
        { type: "p", text: { en: "Checkpoints save the program. The model needs something as well. A long job can fill its context window, the limited amount of text it can read at once. At some point you start a new session, and that session remembers nothing. It is like a night shift taking over from a day shift that has already gone home.", zh: "检查点保住的是程序，模型这边也得有所准备。任务一长，上下文窗口，也就是模型一次能读的文字量，可能会被填满。到某个时候就得开一个新会话，而新会话什么都不记得，好比夜班来接班，白班的人已经走光了。" } },
        { type: "p", text: { en: "Anthropic's engineers describe a method for coding agents that work across many sessions. The first session prepares the ground: a list of features, all marked as not working yet, a script that starts the app, and a progress file. Each later session takes one feature, tests it as a user would, saves the code with a clear message, and updates the notes.", zh: "Anthropic 的工程师介绍过一种做法，给需要跨很多个会话的编程 agent 用。第一个会话先打基础：一份功能清单，全部标为尚未完成；一个能启动应用的脚本；一份进度文件。之后每个会话只做一项功能，像用户那样测试，保存代码并写清说明，再更新进度。" } },
        {
          type: "code",
          lang: "markdown",
          title: { en: "progress.md (example)", zh: "progress.md（示例）" },
          code: `# Goal
Move 40 help pages to the new site. Full list: pages.json

# Done
Pages 1 to 18. All links checked on each page.

# Next
Page 19. It has a video, and the new site has no video block yet.

# Learned
- The old site returns an error above 5 requests a second.
- Page titles must stay the same. Other sites link to them.

# Check before you start
Run ./check.sh. It should report 18 pages and 0 broken links.`,
        },
        { type: "p", text: { en: "The last part is easy to forget. Notes can be wrong or out of date, so a new session should test the real state before it builds on them. For lists that a program also reads, such as `pages.json`, use a fixed format.", zh: "最后一段最容易忘。笔记可能有错，也可能过时，新会话应该先验证真实的状态，再往下做。像 `pages.json` 这种程序也要读的清单，用固定的格式来存。" } },
      ],
    },
    {
      id: "release-slowly",
      kind: "practice",
      title: { en: "Release slowly, and keep the way back", zh: "慢慢放开，留好退路" },
      blocks: [
        { type: "p", text: { en: "A changed prompt, a new model or a new tool can all make an agent worse in ways your tests missed. So do not switch everyone at once.", zh: "改一句提示词、换一个模型、加一个工具，都可能让 agent 在测试没覆盖到的地方变差。所以别一下子给所有人换上。" } },
        {
          type: "list",
          ordered: true,
          items: [
            { en: "**Watch only.** The new version runs on real requests, but its actions are not carried out. Compare it with the current one.", zh: "**只看不做。** 新版本处理真实请求，但它的动作不会真正执行，拿来和现有版本对比。" },
            { en: "**A small share.** Send a few percent of the jobs to it. This is called a **canary release**. A fault then reaches few people.", zh: "**先放一小部分。** 分给它百分之几的任务，这叫**金丝雀发布**（canary release）。就算有问题，受影响的人也很少。" },
            { en: "**Grow in steps.** Look at failures, cost and complaints before each step. Write down in advance which numbers mean stop.", zh: "**逐步扩大。** 每次扩大前，先看失败率、费用和投诉。哪些数字出现就要停，事先写下来。" },
            { en: "**Roll back.** Keep the old version ready, so that going back takes one switch. Store the prompt, model and tools together as one version.", zh: "**随时退回。** 旧版本一直备着，一个开关就能切回去。提示词、模型和工具要作为同一个版本存在一起。" },
          ],
        },
        { type: "p", text: { en: "Long jobs add one more trap. When you install the new version, some jobs are halfway through with the old one. A checkpoint written by version 1 may make no sense to version 2. Save the version number with each job and let it finish on the version it started with.", zh: "长任务还多一个坑：装上新版本的时候，有些任务正用旧版本做到一半。版本 1 写下的检查点，版本 2 不一定看得懂。所以每个任务都要记下版本号，用哪个版本开始，就用哪个版本做完。" } },
        { type: "p", text: { en: "**A real example.** Anthropic's research system uses many agents that run for a long time. The team moves traffic from the old version to the new one bit by bit and keeps both running, so an update does not break agents in the middle of their work. After an error, agents resume from where they were.", zh: "**真实的例子。** Anthropic 的研究系统由多个长时间运行的 agent 组成。更新时，团队让新旧两个版本同时运行，把流量一点点移到新版本，这样不会打断做到一半的 agent。出错之后，agent 也能从出错的地方接着做。" } },
        { type: "note", tone: "key", title: { en: "Before you leave it alone", zh: "放手之前" }, text: { en: "Stop the worker in the middle of a test job, on purpose. Start it again. If the result is right and nothing happened twice, you are ready for the night the server does it for you.", zh: "拿一个测试任务，做到一半时故意把 worker 停掉，再启动。如果结果正确，也没有哪件事做了两遍，那么哪天夜里服务器真的重启，你也不用慌。" } },
      ],
    },
  ],
  tools: [
    { name: "Temporal", url: "https://docs.temporal.io/", text: { en: "Open-source platform that records each step and continues after a crash. Your steps still need to be idempotent.", zh: "开源平台，记录每一步，崩溃后接着运行。各个步骤仍然需要你自己做到幂等。" } },
    { name: "LangGraph checkpointers", brand: "langgraph", url: "https://docs.langchain.com/oss/python/langgraph/checkpointers", text: { en: "Saves an agent's state to SQLite or Postgres, resumes it, and can pause for a person.", zh: "把 agent 的状态存进 SQLite 或 Postgres，可以恢复，也可以停下来等人答复。" } },
    { name: "Claude Managed Agents", brand: "claude", url: "https://platform.claude.com/docs/en/managed-agents/overview", text: { en: "Anthropic runs the harness and keeps the session history. You can set a spending limit for each session. In beta.", zh: "由 Anthropic 运行 harness 并保存会话记录，可以给每个会话设花费上限。目前是测试版。" } },
    { name: "Amazon SQS", brand: "aws", url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html", text: { en: "A hosted queue. A job that nobody finishes in time becomes visible again for another worker.", zh: "托管的队列服务。任务在时限内没人完成，就会重新出现，交给别的 worker。" } },
  ],
  quiz: [
    { q: { en: "A worker sends an email and crashes before saving the checkpoint. What prevents a second email?", zh: "worker 发出邮件，还没存检查点就崩溃了。靠什么避免再发一封？" }, options: [{ en: "A larger context window", zh: "更大的上下文窗口" }, { en: "Sending the same idempotency key again", zh: "重试时带上同一个幂等键" }, { en: "Retrying faster", zh: "重试得更快" }], answer: 1, why: { en: "The checkpoint has no record of the email. The service recognises the key and does nothing new.", zh: "检查点里没有这封邮件的记录，但邮件服务认得这个 key，不会再发一封。" } },
    { q: { en: "An agent needs approval from someone who is away until Monday. What should the program do?", zh: "agent 需要某人批准，而对方周一才回来。程序该怎么做？" }, options: [{ en: "Save its state, stop, and continue when the answer comes", zh: "存好状态，停下来，等有答复再继续" }, { en: "Keep running and ask every minute", zh: "一直运行，每分钟问一次" }, { en: "Go ahead and mention it later", zh: "先做了再说" }], answer: 0, why: { en: "A saved question survives restarts and costs nothing while it waits.", zh: "存下来的问题不怕重启，等待期间也不占用运行中的程序。" } },
    { q: { en: "You release a new prompt while 30 long jobs are half done. What is the safest choice?", zh: "你要发布新的提示词，此时有 30 个长任务做到一半。怎样最稳妥？" }, options: [{ en: "Switch them all to the new prompt at once", zh: "全部立刻换成新提示词" }, { en: "Delete them and start again", zh: "删掉重来" }, { en: "Let them finish on the old version and give new jobs to the new one", zh: "让它们用旧版本做完，新任务再用新版本" }], answer: 2, why: { en: "Their saved state was made by the old version. Mixing versions halfway can break them.", zh: "它们的存档出自旧版本，中途换版本可能会出错。" } },
  ],
  sources: [
    { label: "Anthropic: Effective harnesses for long-running agents", url: "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents" },
    { label: "Anthropic: How we built our multi-agent research system", url: "https://www.anthropic.com/engineering/multi-agent-research-system" },
    { label: "Anthropic: Managed Agents (engineering post)", url: "https://www.anthropic.com/engineering/managed-agents" },
    { label: "Claude docs: Prompting best practices (long tasks and state)", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices" },
    { label: "Claude docs: API errors and retries", url: "https://platform.claude.com/docs/en/api/errors" },
    { label: "Claude docs: Session budgets", url: "https://platform.claude.com/docs/en/managed-agents/budgets" },
    { label: "Stripe: Idempotent requests", url: "https://docs.stripe.com/api/idempotent_requests" },
    { label: "Temporal: Activity definition", url: "https://docs.temporal.io/activity-definition" },
    { label: "Amazon SQS: Visibility timeout", url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html" },
    { label: "SQLite: Transactional", url: "https://www.sqlite.org/transactional.html" },
    { label: "Google SRE Workbook: Canarying releases", url: "https://sre.google/workbook/canarying-releases/" },
  ],
};
