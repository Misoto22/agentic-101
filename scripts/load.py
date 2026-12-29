import csv,re,sys,collections as C,unicodedata
csv.field_size_limit(10**9)
R=[r for r in csv.DictReader(open(__import__('os').environ['JOBS_CSV']))]
for r in R:
    r['title']=unicodedata.normalize('NFKC',r['title']); r['d']=unicodedata.normalize('NFKC',r['d'])
AG=re.compile(r'agentic|智能体|\bai[- ]agents?\b|\bllm[- ]agents?\b|multi[- ]?agents?\b|多\s?agent|autonomous agents?|\bagents? (?:framework|orchestrat|workflow|architecture|system|develop|platform|loop|harness)|agent\s?(?:开发|应用|框架|系统|平台|架构|算法|能力|产品|编排|工程|研发|工作流)',re.I)
LLM=re.compile(r'\bllms?\b|large language model|\bgen(?:erative)?[- ]?ai\b|大模型|大语言模型|aigc|生成式',re.I)
STACK=re.compile(r'tool[- ]?(?:call|us(?:e|ing)\b)|function[- ]?call|工具调用|\bmcp\b|model context protocol|\brag\b|retrieval[- ]augmented|检索增强|langchain|langgraph|llamaindex|crewai|autogen|semantic kernel|prompt engineering|提示词|vector (?:db|database|store|search)|向量',re.I)
TA=re.compile(r'(?<!estate )(?<!sales )(?<!service )(?<!support )(?<!leasing )\bagent(?:s|ic)?\b|agent(?=[\u4e00-\u9fff])|(?<=[\u4e00-\u9fff])agent|智能体',re.I)
TL=re.compile(r'\bllms?\b|gen(?:erative)?[- ]?ai|大模型|大语言模型|\bai\b|(?<![a-z])ai(?![a-z])|人工智能|applied scientist|machine learning|\bml\b|\bnlp\b',re.I)
ENG=re.compile(r'engineer|develop(?:er|ment)|architect|programmer|scientist|\bsde\b|\bswe\b|full[- ]?stack|back[- ]?end|front[- ]?end|devops|technical (?:lead|staff)|tech lead|research(?:er)?\b|engineering|ingenj|utvecklare|utvikler|udvikler|kehittäjä|arkitekt|insinööri|consultant|工程|开发|研发|算法|架构|程序|技术专家|全栈|后端|前端|科学家|研究员|运维|测试|実装|エンジニア',re.I)
NON=re.compile(r'product manager|产品经理|产品负责人|产品实习|product owner|sales|account (?:exec|manag)|销售|marketing|运营|recruit|招聘|标注|annotat|expert - llm|designer|设计师|writer|counsel|lawyer|\bhr\b|business develop|商务|市场|real estate|customer service|客服|售前|teacher|讲师|project manager|项目经理|legal|audit',re.I)
