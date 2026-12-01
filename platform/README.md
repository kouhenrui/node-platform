# node-platform
## 项目结构
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   │
│   ├── common/                 # 公共组件
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── pipes/
│   │
│   ├── config/                 # 配置管理
│   │
│   ├── database/               # 数据库
│   │
│   ├── modules/
│   │   ├── auth/               # 身份认证
│   │   ├── users/              # 用户管理
│   │   ├── models/             # AI 模型管理
│   │   ├── providers/          # 模型供应商
│   │   ├── chat/               # AI 对话
│   │   ├── prompts/            # 提示词管理
│   │   ├── knowledge/          # 知识库
│   │   ├── embeddings/         # 向量化
│   │   ├── agents/             # Agent
│   │   ├── tools/              # 工具调用
│   │   ├── workflows/          # 工作流
│   │   ├── tasks/              # 异步任务
│   │   └── usage/              # 使用量统计
│   │
│   └── shared/                 # 共享服务
│
├── prisma/
│   └── schema.prisma
│
├── test/
├── docker/
├── .env
├── .env.example
├── package.json
└── tsconfig.json


## AI 核心技术选型
这里有几个重要的技术决策。
功能	推荐技术	用途
大模型接入	OpenAI SDK	调用模型
多模型适配	自定义 Provider	统一不同厂商接口
AI 流式输出	SSE	实时返回生成内容
Agent	LangGraph.js（后续引入）	Agent 状态与流程管理
向量数据库	pgvector / Qdrant	知识检索
文档处理	专用解析器	PDF、Word、Markdown
异步任务	BullMQ	文档解析、向量化
工作流	自定义执行引擎	AI 节点编排

一个重要的架构原则：

不要让 ChatService 直接依赖某一个大模型厂商。

建议设计统一的模型调用接口：
             ChatService
                  |
             AI Service
                  |
           Model Provider
                  |
       ┌──────────┼──────────┐
       |          |          |
    OpenAI      Claude     Gemini
       |          |          |
     Model      Model      Model


这样后续增加模型供应商时，不需要重写对话业务。
## 分阶段开发计划
建议不要一开始就实现所有功能。
阶段	开发内容	目标
第一阶段	项目初始化、配置、数据库、日志	基础工程
第二阶段	用户、认证、权限	用户体系
第三阶段	模型供应商、模型配置	统一模型管理
第四阶段	AI 对话、上下文、SSE	完整聊天功能
第五阶段	Prompt 管理、Token 统计	AI 基础能力
第六阶段	知识库、文档解析、RAG	企业知识问答
第七阶段	Agent、Tools	智能任务执行
第八阶段	工作流、任务队列	AI 自动化
第九阶段	监控、部署、性能优化	生产环境
