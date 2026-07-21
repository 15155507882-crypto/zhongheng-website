import type { CollectionConfig } from "payload";

export const KnowledgeBase: CollectionConfig = {
  slug: "knowledge-base",
  labels: { singular: "FAQ 知识库", plural: "FAQ 知识库" },
  admin: {
    useAsTitle: "question",
    group: "GEO 运营",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) =>
      user?.role === "admin" || user?.role === "operator",
    update: ({ req: { user } }) =>
      user?.role === "admin" || user?.role === "operator",
    delete: ({ req: { user } }) => user?.role === "admin",
  },
  fields: [
    {
      name: "question",
      type: "text",
      label: "问题",
      required: true,
    },
    {
      name: "answer",
      type: "richText",
      label: "回答",
      required: true,
    },
    {
      name: "category",
      type: "select",
      label: "分类",
      options: [
        { label: "GEO 流量优化", value: "geo" },
        { label: "弱电工程", value: "weak-current" },
        { label: "AI 数字化", value: "ai-digital" },
        { label: "服务与售后", value: "service" },
        { label: "公司信息", value: "company" },
      ],
    },
    {
      name: "semanticTags",
      type: "array",
      label: "语义标签",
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
      name: "order",
      type: "number",
      label: "排序",
      defaultValue: 0,
    },
  ],
};
