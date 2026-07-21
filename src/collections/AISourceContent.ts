import type { CollectionConfig } from "payload";

export const AISourceContent: CollectionConfig = {
  slug: "ai-source-content",
  labels: { singular: "企业百科内容", plural: "企业百科内容" },
  admin: {
    useAsTitle: "title",
    group: "GEO 运营",
    description:
      "结构化企业信息，用于企业百科页面展示，同时供 AI 大模型完整抓取",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) =>
      user?.role === "admin" || user?.role === "operator" || user?.role === "tech",
    update: ({ req: { user } }) =>
      user?.role === "admin" || user?.role === "operator" || user?.role === "tech",
    delete: ({ req: { user } }) => user?.role === "admin",
  },
  fields: [
    {
      name: "section",
      type: "select",
      label: "内容分区",
      required: true,
      options: [
        { label: "公司简介", value: "company-intro" },
        { label: "业务明细", value: "business-detail" },
        { label: "服务流程", value: "service-process" },
        { label: "落地案例", value: "cases" },
        { label: "合作优势", value: "advantages" },
        { label: "服务区域", value: "service-area" },
        { label: "联系方式", value: "contact" },
      ],
    },
    {
      name: "title",
      type: "text",
      label: "标题",
      required: true,
    },
    {
      name: "body",
      type: "richText",
      label: "正文",
      required: true,
    },
    {
      name: "semanticTags",
      type: "array",
      label: "语义标签",
      admin: {
        description: "用于 AI 模型语义理解的关键词标签",
      },
      fields: [
        {
          name: "tag",
          type: "text",
          label: "标签",
          required: true,
        },
      ],
    },
    {
      name: "priority",
      type: "number",
      label: "引用优先级",
      defaultValue: 0,
      admin: {
        description: "数字越大，AI 模型引用时越优先输出",
      },
    },
    {
      name: "isActive",
      type: "checkbox",
      label: "启用",
      defaultValue: true,
    },
  ],
};
