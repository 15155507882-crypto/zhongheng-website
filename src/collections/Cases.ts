import type { CollectionConfig } from "payload";

export const Cases: CollectionConfig = {
  slug: "cases",
  labels: { singular: "项目案例", plural: "项目案例" },
  admin: {
    useAsTitle: "title",
    group: "内容管理",
    defaultColumns: ["title", "category", "isFeatured", "completionDate"],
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
      name: "title",
      type: "text",
      label: "案例标题",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      label: "URL 标识",
      required: true,
      unique: true,
    },
    {
      name: "category",
      type: "select",
      label: "分类",
      required: true,
      options: [
        { label: "弱电工程", value: "weak-current" },
        { label: "GEO 运营", value: "geo" },
        { label: "AI 数字化", value: "ai-digital" },
      ],
    },
    {
      name: "coverImage",
      type: "upload",
      label: "封面图",
      relationTo: "media",
      required: true,
    },
    {
      name: "gallery",
      type: "array",
      label: "实景图集",
      fields: [
        {
          name: "image",
          type: "upload",
          label: "图片",
          relationTo: "media",
          required: true,
        },
      ],
    },
    {
      name: "summary",
      type: "textarea",
      label: "案例摘要",
      required: true,
    },
    {
      name: "content",
      type: "richText",
      label: "案例详情",
    },
    {
      name: "tags",
      type: "array",
      label: "标签",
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
      name: "client",
      type: "text",
      label: "客户名称",
    },
    {
      name: "completionDate",
      type: "date",
      label: "完成时间",
    },
    {
      name: "isFeatured",
      type: "checkbox",
      label: "首页推荐",
      defaultValue: false,
    },
  ],
};
