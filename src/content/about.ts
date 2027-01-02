import type { Text } from "./types";

/** A page of plain text. Paragraphs may hold `code`, **bold** and [links](url), as in a lesson. {count} and {date} are filled in from the job data. */
export type TextPage = { title: Text; lead: Text; sections: { id: string; title: Text; text: Text[] }[] };

export const about: TextPage = {
  title: { en: "About Agentic 101", zh: "关于 Agentic 101" },
  lead: {
    en: "Agentic 101 is a free, illustrated course on how AI agents work, made by Henry Chen. It is for people who write code and for people who do not.",
    zh: "Agentic 101 是一门免费的 AI agent 图解课程，作者是 Henry Chen。会写代码和不会写代码的人都可以学。",
  },
  sections: [
    {
      id: "author", title: { en: "Who makes it", zh: "作者是谁" },
      text: [
        {
          en: "Henry Chen is an agentic developer and fullstack engineer in Sydney, whose work includes agent harnesses and skills. Other projects include Revala, a fuel and charging map for iPhone, and ordering and ERP systems for businesses. They are described on [misoto22.com](https://www.misoto22.com/), and the code of this course is on [GitHub](https://github.com/Misoto22/agentic-101).",
          zh: "Henry Chen 是悉尼的 agent 开发者和全栈工程师，日常工作包括编写 agent harness 和 skill。其他项目有 iPhone 上的加油与充电地图 Revala，以及面向企业的订货和 ERP 系统，介绍见 [misoto22.com](https://www.misoto22.com/)。本课程的代码公开在 [GitHub](https://github.com/Misoto22/agentic-101)。",
        },
      ],
    },
    {
      id: "checked", title: { en: "How the lessons are checked", zh: "课程内容如何核对" },
      text: [
        {
          en: "Every lesson lists its sources at the end. Statements about products, limits and prices are checked against a source when they are written, and official documentation comes first. Each lesson shows the day its text last changed.",
          zh: "每节课的末尾都列出了参考来源。涉及产品、限制和价格的说法，写作时都要对照来源核对，并优先采用官方文档。每节课都标有内容最近一次修改的日期。",
        },
        {
          en: "AI products change quickly, so a lesson can fall behind. If you find a mistake, use the link at the end of the lesson or [open an issue](https://github.com/Misoto22/agentic-101/issues).",
          zh: "AI 产品变化很快，课程内容可能会过时。如果发现错误，请点击课程末尾的链接，或者[提交 issue](https://github.com/Misoto22/agentic-101/issues)。",
        },
      ],
    },
    {
      id: "data", title: { en: "Where the job data comes from", zh: "岗位数据从哪里来" },
      text: [
        {
          en: "The [country pages](/insights) use {count} public job postings from Australia, mainland China and Hong Kong, collected up to {date}, with duplicates removed. The collection is incomplete, so the shares describe these postings and not the whole market. Long-term trends come from Indeed Hiring Lab and other published studies.",
          zh: "[各市场页面](/insights)使用澳大利亚、中国大陆和中国香港的 {count} 条公开招聘信息，收集截至 {date}，并已去重。收集并不完整，所以比例只描述这些岗位，不代表整个市场。长期趋势来自 Indeed Hiring Lab 和其他公开研究。",
        },
      ],
    },
    {
      id: "reuse", title: { en: "Using the course elsewhere", zh: "转载与引用" },
      text: [
        {
          en: "The text and illustrations are under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): share and adapt them if you credit the course and keep the same licence. The illustrations were generated with AI. The [notice file](https://github.com/Misoto22/agentic-101/blob/main/NOTICE.md) says what each licence covers and how to credit the course.",
          zh: "课程文字和插图采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可：注明出处并沿用同一许可，就可以分享和改编。插图由 AI 生成。各项许可的范围和署名方式见[说明文件](https://github.com/Misoto22/agentic-101/blob/main/NOTICE.md)。",
        },
      ],
    },
  ],
};

/** Must agree with worker/waitlist.ts, infra/main.tf and what the components keep in the browser. */
export const privacy: TextPage = {
  title: { en: "Privacy", zh: "隐私说明" },
  lead: {
    en: "You can take the whole course without an account. The site stores your email only if you join the waiting list for the question bank.",
    zh: "学习全部课程都不需要注册。只有当你加入题库的候补名单时，本站才会保存你的邮箱。",
  },
  sections: [
    {
      id: "waitlist", title: { en: "The waiting list", zh: "候补名单" },
      text: [
        {
          en: "If you join the list on an [interview page](/interview), the site stores your email, the language of the page, your country and the time you joined. They are used only for the question bank and are not shared. To leave, type your email in the same form and choose “Remove my email”. That deletes the record.",
          zh: "如果你在[面试题页面](/interview)加入名单，本站会保存你的邮箱、页面语言、所在国家或地区，以及加入时间。这些信息只用于题库，不会提供给他人。想退出时，在同一个表单里输入邮箱，再点击“删除我的邮箱”，记录就会被删除。",
        },
      ],
    },
    {
      id: "browser", title: { en: "What stays in your browser", zh: "保存在你浏览器里的内容" },
      text: [
        {
          en: "The lessons you finished, the starting point you chose and your display settings are kept in your own browser and are not sent to the site. A cookie remembers the language you chose. Clearing the site’s data in your browser removes all of it.",
          zh: "已学完的课程、你选择的起点和显示设置，都只保存在你自己的浏览器里，不会发送给本站。语言选择由一个 cookie 记住。在浏览器中清除本站数据，就能全部删除。",
        },
      ],
    },
    {
      id: "visits", title: { en: "Visits", zh: "访问统计" },
      text: [
        {
          en: "The site is hosted by Cloudflare, which processes your IP address to deliver and protect the pages and keeps technical logs for a limited time. Cloudflare Web Analytics counts visits, countries, referring sites and loading times. It does not use cookies. There are no advertisements.",
          zh: "本站由 Cloudflare 托管。Cloudflare 会处理你的 IP 地址，用来传送和保护页面，并在有限时间内保留技术日志。Cloudflare Web Analytics 统计访问量、国家或地区、来源网站和加载时间，不使用 cookie。本站没有广告。",
        },
      ],
    },
    {
      id: "contact", title: { en: "Questions", zh: "联系方式" },
      text: [
        {
          en: "Henry Chen runs the site. For a question about your data, use the contact details on [misoto22.com](https://www.misoto22.com/). Issues on GitHub are public, so please do not put personal details there.",
          zh: "本站由 Henry Chen 运营。如果对你的数据有疑问，请通过 [misoto22.com](https://www.misoto22.com/) 上的联系方式询问。GitHub issue 是公开的，请不要在里面填写个人信息。",
        },
      ],
    },
  ],
};
