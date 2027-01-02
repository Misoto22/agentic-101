import type { LessonBody } from "../types";

export const longRunning: LessonBody | null = {
  essence: {
    en: "Save after every step, and make every step safe to repeat. Then a crash costs minutes, not the whole job.",
    zh: "每完成一步就保存进度，并让每一步都可以安全地重做。这样一次崩溃只损失几分钟，不会损失整个任务。",
  },
  sections: [
    {
      id: "press-pay-again",
      kind: "idea",
      title: { en: "The page froze. Do you press Pay again?", zh: "页面卡住了，要不要再点一次付款？" },
      blocks: [
        { type: "p", text: { en: "You fill in a long form. On page nine the browser crashes. If the site saved each page, you continue at page nine. If not, you start again. Then you press Pay and the screen freezes. Did it go through? Press again and you may pay twice. Do nothing and you may not have paid at all.", zh: "你在网上填写一份很长的表格，填到第九页时浏览器崩溃了。如果网站保存了每一页，你可以从第九页继续；如果没有，就要从头开始。之后你点了付款，页面又卡住了。这笔钱付出去了吗？再点一次，可能重复付款；不点，可能根本没有付款。" } },
        { type: "p", text: { en: "An agent that works for three hours meets both problems. Servers restart, networks fail, and new versions are installed while it works. On your laptop you notice and start it again. In **production**, where real users depend on it, the program has to handle this itself.", zh: "一个需要工作三小时的 agent，两个问题都会遇到。服务器会重启，网络会中断，工作期间还可能安装新版本。在自己的电脑上，你发现后可以重新启动它。在**生产环境**，也就是真实用户依赖它的地方，程序必须自己处理这些情况。" } },
        {
          type: "terms",
          items: [
            { term: { en: "State", zh: "状态" }, icon: "database", text: { en: "Everything needed to carry on: which steps are finished, what they returned, what comes next.", zh: "继续执行所需的一切：哪些步骤完成了、结果是什么、下一步做什么。" } },
            { term: { en: "Checkpoint", zh: "检查点（checkpoint）" }, icon: "flag", text: { en: "A saved copy of the state on disk or in a database, like a save point in a game.", zh: "把状态存到磁盘或数据库里的一份记录，就像游戏里的存档点。" } },
            { term: { en: "Retry", zh: "重试" }, icon: "loop", text: { en: "Trying a failed step again, usually after a short wait.", zh: "再次执行失败的步骤，通常会先等待片刻。" } },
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
        { type: "p", text: { en: "The job has four steps: collect customer reviews, group them by topic, write a report, email it. A **worker** is the running program that does the job. Look at what survives when the worker dies.", zh: "这个任务有四步：收集顾客评价、按主题分组、写报告、发邮件。正在运行、负责执行这个任务的程序叫 **worker**。请留意 worker 崩溃之后，哪些内容还在。" } },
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
              { title: { en: "Take a job", zh: "领取任务" }, text: { en: "The job waits in a queue, a list of work to do. Worker A takes it. The queue hides the job for now but does not delete it.", zh: "任务排在队列里，队列就是一份待办清单。Worker A 领取了它。队列暂时隐藏这个任务，但没有删除它。" }, on: ["queue", "a"], flow: [{ from: "queue", to: "a", label: { en: "job 12", zh: "任务 12" } }] },
              {
                title: { en: "Work, then save", zh: "每完成一步就保存" },
                text: { en: "Worker A collects, groups with the model's help, and writes the report. It saves after each step before starting the next.", zh: "Worker A 收集评价，借助模型分组，再写出报告。每完成一步，先保存，再开始下一步。" },
                on: ["a", "model", "store"],
                flow: [{ from: "a", to: "model", label: { en: "reviews", zh: "评价" } }, { from: "model", to: "a", label: { en: "report", zh: "报告" } }, { from: "a", to: "store", label: { en: "step 3 done", zh: "第 3 步完成" } }],
                card: { title: { en: "Saved so far for job 12", zh: "任务 12 已经存下的" }, by: "data", table: { head: [{ en: "Step", zh: "步骤" }, { en: "Status", zh: "状态" }, { en: "Result", zh: "结果" }], rows: [{ cells: [{ en: "1. Collect", zh: "1. 收集" }, { en: "done", zh: "完成" }, { en: "120 reviews", zh: "120 条评价" }] }, { cells: [{ en: "2. Group", zh: "2. 分组" }, { en: "done", zh: "完成" }, { en: "3 topics", zh: "3 个主题" }] }, { cells: [{ en: "3. Write", zh: "3. 撰写" }, { en: "done", zh: "完成" }, { en: "the report", zh: "报告" }] }, { cells: [{ en: "4. Email", zh: "4. 发邮件" }, { en: "not yet", zh: "未开始" }, { en: "none", zh: "无" }] }] } },
              },
              { title: { en: "The server restarts", zh: "服务器重启" }, text: { en: "Worker A is gone, with everything it held in memory. The checkpoints are in a database, so they are still there.", zh: "Worker A 停止运行，内存里的内容也随之消失。检查点存在数据库里，仍然保留。" }, on: ["store"] },
              { title: { en: "The job comes back", zh: "任务重新出现" }, text: { en: "Nobody reported the job as finished. After a set time the queue shows it again, and Worker B takes it.", zh: "没有收到任务完成的报告。过了设定的时间，队列让任务重新出现，由 Worker B 领取。" }, on: ["queue", "b"], flow: [{ from: "queue", to: "b", label: { en: "job 12 again", zh: "又是任务 12" } }] },
              { title: { en: "Read before working", zh: "执行前先读取检查点" }, text: { en: "Worker B first asks what is already done. Three steps are finished, so it skips them and pays for no model call twice.", zh: "Worker B 先查询哪些步骤已经完成。前三步都有记录，可以跳过，也不必为同样的模型调用再次付费。" }, on: ["store", "b"], flow: [{ from: "store", to: "b", label: { en: "3 steps done", zh: "已完成 3 步" } }] },
              {
                title: { en: "Continue at step 4", zh: "从第 4 步继续" },
                text: { en: "It sends the email with a key, saves, and reports the job as finished. Only now does the queue delete it.", zh: "它发出邮件，并附上一个 key（用处见下文），保存进度，然后报告任务完成。这时队列才删除任务。" },
                on: ["b", "mail", "store", "queue"],
                flow: [{ from: "b", to: "mail", label: { en: "report + key", zh: "报告和 key" } }, { from: "b", to: "store", label: { en: "step 4 done", zh: "第 4 步完成" } }, { from: "b", to: "queue", label: { en: "finished", zh: "已完成" } }],
              },
            ],
          },
        },
        { type: "p", text: { en: "This was the easy crash: step 3 was saved before the server restarted. The hard one falls in a small gap, after the email leaves and before “step 4 done” is saved. The next worker sees no record of step 4. A checkpoint alone cannot tell it whether the email went out.", zh: "这次崩溃比较容易处理：服务器重启之前，第 3 步已经保存。较难处理的崩溃发生在一个很短的间隙里：邮件已经发出，“第 4 步完成”却还没有保存。下一个 worker 查不到第 4 步的记录，仅凭检查点无法判断邮件是否已经发出。" } },
        { type: "p", text: { en: "The answer is an **idempotency key**: a fixed name for this one action, such as `job-12:email`. The worker sends it with the request. If the service has already seen the key, it does nothing new. The payment company Stripe, for example, accepts such keys. Its v1 API returns the first answer again when a request is repeated, but may forget a key after 24 hours. If a job resumes days later, check the real state first.", zh: "解决办法是**幂等键**（idempotency key）：为这一次动作指定一个固定的名字，例如 `job-12:email`，随请求一起发送。服务如果见过这个 key，就不会重复执行。支付公司 Stripe 就支持这种 key：在它的 v1 API 里，重复的请求会得到第一次的结果，不过 key 满 24 小时后就可能被清除。如果任务隔了几天才恢复，应先查清实际情况。" } },
        { type: "note", tone: "warn", title: { en: "Save the request before you send it", zh: "先保存请求，再发送" }, text: { en: "Ask a model twice and you may get two different emails. If you resume by asking again, the same key arrives with new content, or the model picks another action. So save the exact tool call first, then run it. When you resume, repeat the saved call.", zh: "同一个问题问模型两次，可能得到两封不同的邮件。如果恢复时重新询问，就会出现 key 相同、内容却变了的情况，模型甚至可能选择别的动作。所以要先原样保存这次工具调用，再执行；恢复时，重复已保存的调用。" } },
      ],
    },
    {
      id: "run-it-yourself",
      kind: "example",
      title: { en: "Crash it yourself", zh: "亲自模拟一次崩溃" },
      blocks: [
        { type: "p", text: { en: "One moment is worse than all the others: the email is sent, and the checkpoint is not saved yet. Watch what a key changes there. Then open the program below and crash it yourself.", zh: "有一个时刻比其他时候都糟糕：邮件已经发出，检查点还没有保存。看看 key 在这时起什么作用，然后可以展开下面的程序，亲自让它崩溃一次。" } },
        {
          type: "scene",
          scene: {
            title: { en: "The worst moment to crash", zh: "最糟糕的崩溃时刻" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "worker", label: { en: "Worker", zh: "Worker" }, icon: "robot", tone: "harness", col: 1, row: 1 },
              { id: "mail", label: { en: "Mail service", zh: "邮件服务" }, icon: "message", tone: "tool", col: 3, row: 1 },
              { id: "store", label: { en: "Checkpoints", zh: "检查点" }, icon: "database", tone: "data", col: 1, row: 2 },
              { id: "boss", label: { en: "Your boss", zh: "你的老板" }, icon: "user", tone: "human", col: 3, row: 2 },
            ],
            edges: [["worker", "mail"], ["worker", "store"], ["mail", "boss"]],
            steps: [
              { title: { en: "The email goes out with a key", zh: "邮件带着 key 发出" }, text: { en: "Three steps are saved. Step 4 sends the report. The key is made from the job and the step, so it is the same on every try.", zh: "前三步都已保存，第 4 步发送报告。key 由任务和步骤组成，所以每次尝试都一样。" }, on: ["worker", "mail", "boss"], flow: [{ from: "worker", to: "mail", label: { en: "email + key", zh: "邮件和 key" } }, { from: "mail", to: "boss", label: { en: "report", zh: "报告" } }], card: { title: { en: "The email", zh: "这封邮件" }, by: "harness", rows: [{ name: { en: "Key", zh: "key" }, value: { en: "reviews-2026-12:email", zh: "reviews-2026-12:email" } }, { name: { en: "Emails delivered", zh: "送达的邮件" }, value: { en: "1", zh: "1 封" } }] } },
              { title: { en: "It crashes before it can save", zh: "还没保存就崩溃了" }, text: { en: "The email is gone, but the checkpoint for step 4 was never written.", zh: "邮件已经发出，第 4 步的检查点却没有写下来。" }, on: ["worker", "store"], flow: [{ from: "worker", to: "store", label: { en: "never saved", zh: "没有存上" }, bad: true }], card: { title: { en: "Checkpoints", zh: "检查点" }, by: "data", rows: [{ name: { en: "Steps 1 to 3", zh: "第 1 至 3 步" }, value: { en: "done", zh: "完成" }, mark: "good" }, { name: { en: "Step 4: email", zh: "第 4 步：发邮件" }, value: { en: "nothing saved", zh: "没有记录" }, mark: "bad" }] } },
              { title: { en: "It starts again", zh: "重新启动" }, text: { en: "The worker reads the checkpoints and skips steps 1 to 3. Step 4 looks unfinished, so it will run again.", zh: "worker 读取检查点，跳过前三步。第 4 步看起来没有完成，所以会再执行一次。" }, on: ["store", "worker"], flow: [{ from: "store", to: "worker", label: { en: "steps 1-3 done", zh: "前 3 步已完成" } }], card: { title: { en: "What it believes", zh: "它看到的情况" }, by: "harness", rows: [{ name: { en: "Steps 1 to 3", zh: "第 1 至 3 步" }, value: { en: "skip", zh: "跳过" } }, { name: { en: "Step 4: email", zh: "第 4 步：发邮件" }, value: { en: "to do", zh: "待执行" }, mark: "bad" }] } },
              { title: { en: "Same key, no second email", zh: "key 相同，不会发第二封" }, text: { en: "The mail service has seen this key before. It ignores the copy, and the worker can save step 4.", zh: "邮件服务见过这个 key，于是忽略重复的请求，worker 可以保存第 4 步。" }, on: ["worker", "mail", "store"], flow: [{ from: "worker", to: "mail", label: { en: "same key", zh: "同一个 key" } }, { from: "mail", to: "worker", label: { en: "already sent", zh: "已经发过" } }, { from: "worker", to: "store", label: { en: "step 4 done", zh: "第 4 步完成" } }], card: { title: { en: "The email", zh: "这封邮件" }, by: "tool", rows: [{ name: { en: "Key", zh: "key" }, value: { en: "seen before", zh: "见过" } }, { name: { en: "Emails delivered", zh: "送达的邮件" }, value: { en: "1", zh: "1 封" }, mark: "good" }] } },
              { title: { en: "What if the key were new each time?", zh: "如果每次的 key 都不同" }, text: { en: "A key made from the clock is different on the second try. The service cannot tell that it is the same email, and your boss gets it twice.", zh: "如果用当前时间做 key，第二次就不一样了。邮件服务认不出这是同一封，你的老板会收到两封。" }, on: ["worker", "mail", "boss"], flow: [{ from: "worker", to: "mail", label: { en: "a new key", zh: "新的 key" }, bad: true }, { from: "mail", to: "boss", label: { en: "report again", zh: "又一份报告" }, bad: true }], card: { title: { en: "The email", zh: "这封邮件" }, by: "tool", rows: [{ name: { en: "Key", zh: "key" }, value: { en: "never seen", zh: "没见过" }, mark: "bad" }, { name: { en: "Emails delivered", zh: "送达的邮件" }, value: { en: "2", zh: "2 封" }, mark: "bad" }] } },
            ],
          },
        },
        { type: "fold", title: { en: "Crash it yourself: job.py", zh: "亲自模拟：job.py" }, blocks: [
          { type: "p", text: { en: "This runs with Python alone. SQLite is a small database that lives in one file. The steps are fake, so you need no model and no email account. The word `crash` stops the program in the worst place: email sent, checkpoint not saved.", zh: "这段代码只需要 Python。SQLite 是一个小型数据库，整个库就是一个文件。各个步骤都是模拟的，所以不需要模型，也不需要邮箱。加上 `crash`，程序会停在最不利的位置：邮件已发出，检查点没有保存。" } },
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
            lang: "console",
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
          { type: "p", text: { en: "The email step ran twice and one email exists. Now change the key to something new on each run, for example by adding `time.time()`. Delete both `.db` files, run it twice again, and you will count two emails.", zh: "发邮件这一步运行了两次，邮件只有一封。现在把 key 改成每次都不同，例如加上 `time.time()`，删除两个 `.db` 文件，再运行两次，就会得到两封邮件。" } },
          { type: "p", text: { en: "Saving is safe here because SQLite writes a **transaction** completely or not at all, even if the power fails halfway. A plain text file gives no such promise.", zh: "这里的保存之所以可靠，是因为 SQLite 的一个**事务**（transaction）要么全部写入，要么完全不写，中途断电也一样。普通的文本文件没有这种保证。" } },
        ] },
      ],
    },
    {
      id: "when-things-fail",
      kind: "practice",
      title: { en: "Decide in advance what to do", zh: "事先决定如何处理" },
      blocks: [
        { type: "p", text: { en: "Some failures pass if you wait. Others stay the same however often you try. Decide which is which before the agent runs at night.", zh: "有些故障等待片刻就会消失，有些无论重试多少次都一样。在 agent 夜间独自运行之前，应先区分这两类故障。" } },
        {
          type: "table",
          head: [{ en: "What fails", zh: "故障情况" }, { en: "What to do", zh: "处理方法" }],
          rows: [
            [{ en: "The model service is busy (HTTP errors 429 or 529)", zh: "模型服务繁忙（HTTP 错误 429 或 529）" }, { en: "Wait as long as the reply asks, or a little longer each time. Stop after a few tries. The Anthropic SDK retries twice by default.", zh: "按返回中要求的时间等待；如果没有注明，就逐次延长等待时间，几次之后停止。Anthropic 的 SDK 默认会重试两次。" }],
            [{ en: "The request is wrong (400), or access is refused (401, 403)", zh: "请求有误（400），或没有权限（401、403）" }, { en: "Do not repeat it unchanged. Fix the cause or tell a person.", zh: "不要原样重发。应修正原因，或通知相关人员。" }],
            [{ en: "A tool gives no answer", zh: "工具没有回应" }, { en: "Set a time limit for each call. After it, treat the result as unknown: the action may have happened.", zh: "给每次调用设时限。超时之后，结果按“不确定”处理，因为动作可能已经发生。" }],
            [{ en: "The worker dies", zh: "worker 崩溃" }, { en: "Another worker takes the job and continues from the last checkpoint.", zh: "由另一个 worker 接手，从最近的检查点继续。" }],
            [{ en: "The same job fails again and again", zh: "同一个任务反复失败" }, { en: "Move it to a separate list for a person to look at, so it does not block the others.", zh: "移到单独的清单里等人检查，避免阻塞其他任务。" }],
            [{ en: "The agent repeats itself without progress", zh: "agent 陷入循环" }, { en: "Give the whole job a budget: most steps, most time, most money. At the limit, save, stop and report.", zh: "为整个任务设定预算：步数、时间和金额的上限。达到上限就保存、停止并报告。" }],
            [{ en: "A person must approve", zh: "需要人来批准" }, { en: "Save the state and end the program. Start again when the answer arrives.", zh: "保存状态，结束程序，收到答复后再启动。" }],
          ],
        },
        { type: "p", text: { en: "The last row matters more than it seems. The manager may answer on Monday. A program that sits in memory all weekend will probably not live that long. A saved question will. When the answer comes, check that the situation is still the same before acting on it.", zh: "最后一行比看上去更重要。主管可能周一才答复，整个周末都留在内存里的程序很可能无法运行到那时，保存下来的问题则可以。收到答复后，先确认情况没有变化，再执行。" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "Each of these steps timed out, and you do not know if it worked. The service offers no idempotency key. Which ones can you simply try again?", zh: "下面这些步骤都超时了，不知道是否成功。服务也不支持幂等键。哪些可以直接重试？" },
            bins: [
              { id: "retry", label: { en: "Safe to retry", zh: "可以直接重试" }, tone: "tool" },
              { id: "check", label: { en: "Check first", zh: "需要先检查" }, tone: "human" },
            ],
            items: [
              { label: { en: "Read today's exchange rate", zh: "读取今天的汇率" }, bin: "retry", icon: "search", why: { en: "Reading changes nothing.", zh: "读取不会改变任何东西。" } },
              { label: { en: "Transfer $50 to a supplier", zh: "给供应商转 50 美元" }, bin: "check", icon: "money", why: { en: "A second transfer is a second $50. Look at the account first.", zh: "再转一次就是再付 50 美元，应先查看账户。" } },
              { label: { en: "Set order A1042 to “shipped”", zh: "把订单 A1042 设为“已发货”" }, bin: "retry", icon: "package", why: { en: "Setting the same value twice gives the same result, as long as nobody changes it in between.", zh: "同一个值设置两次，结果相同，前提是期间没有人改过。" } },
              { label: { en: "Add 10 to the number in stock", zh: "把库存数量加 10" }, bin: "check", icon: "chart", why: { en: "Each run adds 10 more. “Set stock to 60” would be safer.", zh: "每运行一次就多加 10。改成“把库存设为 60”更稳妥。" } },
              { label: { en: "Post a message in the team channel", zh: "在团队频道里发一条消息" }, bin: "check", icon: "chats", why: { en: "People may see it twice. Read the channel, then decide.", zh: "同事可能会看到两次。先查看频道，再决定。" } },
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
        { type: "p", text: { en: "Checkpoints save the program. The model needs something as well. A long job can fill its context window, the limited amount of text it can read at once. At some point you start a new session, and that session remembers nothing. It is like a night shift taking over from a day shift that has already gone home.", zh: "检查点保存的是程序的进度，模型也需要相应的记录。长任务可能会填满上下文窗口，也就是模型一次能读取的有限文字量。到某个时候就要开启新会话，而新会话不记得之前的任何内容，就像夜班来接班时，白班的人已经离开。" } },
        { type: "p", text: { en: "Anthropic's engineers describe a method for coding agents that work across many sessions. The first session prepares the ground: a list of features, all marked as not working yet, a script that starts the app, and a progress file. Each later session takes one feature, tests it as a user would, saves the code with a clear message, and updates the notes.", zh: "Anthropic 的工程师介绍过一种方法，适用于需要跨越多个会话的编程 agent。第一个会话先做准备：一份功能清单，全部标为尚未完成；一个能启动应用的脚本；一份进度文件。之后每个会话只做一项功能，像用户那样测试，保存代码并写清说明，再更新进度。" } },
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
        { type: "p", text: { en: "The last part is easy to forget. Notes can be wrong or out of date, so a new session should test the real state before it builds on them. For lists that a program also reads, such as `pages.json`, use a fixed format.", zh: "最后一段容易被忽略。笔记可能有错，也可能过时，新会话应该先验证真实的状态，再继续工作。像 `pages.json` 这样程序也要读取的清单，应使用固定的格式。" } },
      ],
    },
    {
      id: "release-slowly",
      kind: "practice",
      title: { en: "Release slowly, and keep the way back", zh: "逐步发布，保留退路" },
      blocks: [
        { type: "p", text: { en: "A changed prompt, a new model or a new tool can all make an agent worse in ways your tests missed. So do not switch everyone at once.", zh: "改一句提示词、换一个模型、加一个工具，都可能让 agent 在测试没覆盖到的地方变差。所以不要一次为所有用户切换。" } },
        {
          type: "list",
          ordered: true,
          items: [
            { en: "**Watch only.** The new version runs on real requests, but its actions are not carried out. Compare it with the current one.", zh: "**只观察。** 新版本处理真实请求，但它的动作不会执行，只用来和现有版本对比。" },
            { en: "**A small share.** Send a few percent of the jobs to it. This is called a **canary release**. A fault then reaches few people.", zh: "**小比例发布。** 把百分之几的任务分给它，这叫**金丝雀发布**（canary release）。即使有问题，受影响的人也很少。" },
            { en: "**Grow in steps.** Look at failures, cost and complaints before each step. Write down in advance which numbers mean stop.", zh: "**逐步扩大。** 每次扩大前，先检查失败情况、费用和投诉，并事先写明哪些数字意味着停止。" },
            { en: "**Roll back.** Keep the old version ready, so that going back takes one switch. Store the prompt, model and tools together as one version.", zh: "**可以回退。** 保留可用的旧版本，一次切换就能恢复。提示词、模型和工具要作为同一个版本一起保存。" },
          ],
        },
        { type: "p", text: { en: "Long jobs carry one more risk. When you install the new version, some jobs are halfway through with the old one. A checkpoint written by version 1 may make no sense to version 2. Save the version number with each job and let it finish on the version it started with.", zh: "长任务还有一个隐患：安装新版本时，有些任务正用旧版本执行到一半。版本 1 写下的检查点，版本 2 不一定能识别。所以每个任务都要记录版本号，并用开始时的版本完成。" } },
        { type: "p", text: { en: "**A real example.** Anthropic's research system uses many agents that run for a long time. The team moves traffic from the old version to the new one bit by bit and keeps both running, so an update does not break agents in the middle of their work. After an error, agents resume from where they were.", zh: "**真实的例子。** Anthropic 的研究系统由多个长时间运行的 agent 组成。更新时，团队让新旧两个版本同时运行，把流量逐步移到新版本，这样不会打断正在工作的 agent。出错之后，agent 也能从中断的地方继续。" } },
        { type: "note", tone: "key", title: { en: "Before you leave it alone", zh: "无人看管之前" }, text: { en: "Stop the worker in the middle of a test job, on purpose. Start it again. If the result is right and nothing happened twice, the job is ready for a server that restarts at night.", zh: "在测试任务执行到一半时，故意停止 worker，再重新启动。如果结果正确，也没有任何动作执行两次，就说明它能够应对服务器在夜间重启。" } },
      ],
    },
  ],
  tools: [
    { name: "Temporal", brand: "temporal", url: "https://docs.temporal.io/", text: { en: "Open-source platform that records each step and continues after a crash. Your steps still need to be idempotent.", zh: "开源平台，记录每一步，崩溃后继续运行。各个步骤仍然需要你自己做到幂等。" } },
    { name: "LangGraph checkpointers", brand: "langgraph", url: "https://docs.langchain.com/oss/python/langgraph/checkpointers", text: { en: "Saves an agent's state to SQLite or Postgres, resumes it, and can pause for a person.", zh: "把 agent 的状态存进 SQLite 或 Postgres，可以恢复，也可以暂停等待人的答复。" } },
    { name: "Claude Managed Agents", brand: "claude", url: "https://platform.claude.com/docs/en/managed-agents/overview", text: { en: "Anthropic runs the harness and keeps the session history. You can set a spending limit for each session. In beta.", zh: "由 Anthropic 运行 harness 并保存会话记录，可以给每个会话设花费上限。目前是测试版。" } },
    { name: "Amazon SQS", brand: "aws", url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html", text: { en: "A hosted queue. A job that nobody finishes in time becomes visible again for another worker.", zh: "托管的队列服务。任务在时限内没有完成，就会重新出现，由其他 worker 领取。" } },
  ],
  quiz: [
    { q: { en: "A worker sends an email and crashes before saving the checkpoint. What prevents a second email?", zh: "执行任务的 worker 发出了一封邮件，还没来得及保存检查点就崩溃了。怎样避免再发一封？" }, options: [{ en: "Starting the next worker sooner", zh: "更快启动下一个 worker" }, { en: "Sending the same idempotency key again", zh: "重试时带上同一个幂等键" }, { en: "Asking the model to write the email again", zh: "让模型重新写一遍邮件" }], answer: 1, miss: { 0: { en: "The new worker would find no record of the email and send it sooner.", zh: "新的 worker 找不到这封邮件的记录，只会更快地再发一封。" }, 2: { en: "A rewritten email is still a second email.", zh: "重新写一遍，仍然会发出第二封邮件。" } }, why: { en: "The checkpoint has no record of the email. The service recognises the key and does nothing new.", zh: "检查点里没有这封邮件的记录，但邮件服务能识别这个 key，不会再发一封。" } },
    { q: { en: "A request fails with error 400 because it is wrong. Waiting longer before sending the same request again will solve the problem.", zh: "一个请求因为内容有误而返回错误 400。多等一会儿再发送同样的请求，就能解决问题。" }, answer: false, why: { en: "Waiting helps when a service is busy. A wrong request stays wrong until someone fixes the cause.", zh: "等待只对服务繁忙这类故障有效。请求本身有误时，要先修正原因。" } },
    { q: { en: "An agent needs approval from someone who is away until Monday. What should the program do?", zh: "Agent 需要某人批准，而对方周一才回来。程序应该怎么做？" }, options: [{ en: "Save its state, stop, and continue when the answer comes", zh: "保存状态并停止，收到答复后再继续" }, { en: "Stay in memory and ask again every minute until Monday", zh: "留在内存里，每分钟询问一次，直到周一" }, { en: "Carry out the action now and report it on Monday", zh: "现在就执行，周一再向对方报告" }], answer: 0, miss: { 1: { en: "One restart over the weekend would lose the question and all progress.", zh: "周末只要重启一次，问题和进度就都会丢失。" }, 2: { en: "Approval is needed before the action. A report afterwards cannot replace it.", zh: "需要的是执行前的批准，事后报告不能代替。" } }, why: { en: "A saved question survives restarts. A program that waits in memory all weekend may not.", zh: "保存下来的问题不受重启影响，而整个周末都在内存里等待的程序可能会中断。" } },
    { q: { en: "A new session takes over a long coding job. What belongs in the progress file? Choose all that apply.", zh: "一个新会话要接手一项长时间的编程任务。哪些内容应该写进进度文件？" }, options: [{ en: "What is finished and what comes next", zh: "已完成的部分和下一步" }, { en: "Facts learned along the way", zh: "工作中了解到的事实" }, { en: "The full text of the earlier conversation", zh: "之前对话的全文" }, { en: "A check to run before starting", zh: "开始前要运行的检查" }], answer: [0, 1, 3], miss: { 2: { en: "It would fill the new window again. A short summary of the state is enough.", zh: "它会再次占满新的窗口，写清当前状态就够了。" } }, why: { en: "A new session needs the state, the lessons and a way to test them. The full conversation would fill the context window again, which is why a new session was needed.", zh: "新会话需要了解状态、已知的事实，以及验证它们的方法。对话全文会再次填满上下文窗口，而这正是需要开启新会话的原因。" } },
    { q: { en: "You release a new prompt while 30 long jobs are half done. What is the safest choice?", zh: "你要发布新的提示词，此时有 30 个长任务执行到一半。哪种做法最稳妥？" }, options: [{ en: "Switch all 30 to the new prompt at their next checkpoint", zh: "让 30 个任务在下一个检查点都换成新提示词" }, { en: "Delete the 30 jobs and start them again on the new version", zh: "删除这 30 个任务，用新版本重新开始" }, { en: "Let them finish on the old version and give new jobs to the new one", zh: "让它们用旧版本完成，新任务使用新版本" }], answer: 2, miss: { 0: { en: "Their saved state was written for the old prompt and may not fit the new one.", zh: "已保存的状态是按旧提示词生成的，可能与新版本不匹配。" }, 1: { en: "Finished work would be lost, and actions already taken could happen twice.", zh: "已完成的工作会丢失，做过的操作也可能重复执行。" } }, why: { en: "Their saved state was made by the old version. Mixing versions halfway can break them.", zh: "它们保存的状态出自旧版本，中途更换版本可能会出错。" } },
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
