import type { CollectionConfig } from "payload";

export const SEOMetadata: CollectionConfig = {
  slug: "seo-metadata",
  labels: { singular: "页面 SEO/GEO 元数据", plural: "页面 SEO/GEO 元数据" },
  admin: {
    useAsTitle: "path",
    group: "GEO 运营",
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
      name: "path",
      type: "text",
      label: "页面路径",
      required: true,
      unique: true,
      admin: {
        description: "例如: /, /about, /business/weak-current",
      },
    },
    {
      name: "title",
      type: "text",
      label: "Title 标签",
    },
    {
      name: "description",
      type: "textarea",
      label: "Meta Description",
    },
    {
      name: "keywords",
      type: "array",
      label: "关键词",
      fields: [
        {
          name: "keyword",
          type: "text",
          label: "关键词",
          required: true,
        },
      ],
    },
    {
      name: "ogTitle",
      type: "text",
      label: "OG 标题",
    },
    {
      name: "ogDescription",
      type: "textarea",
      label: "OG 描述",
    },
    {
      name: "ogImage",
      type: "upload",
      label: "OG 图片",
      relationTo: "media",
    },
    {
      name: "schemaJSON",
      type: "json",
      label: "Schema.org JSON-LD",
      admin: {
        description: "自定义页面结构化数据（JSON 格式）",
      },
    },
  ],
};
