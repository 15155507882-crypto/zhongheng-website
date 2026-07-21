import type { CollectionConfig } from "payload";

export const IndustryCategories: CollectionConfig = {
  slug: "industry-categories",
  labels: { singular: "行业分类", plural: "行业分类" },
  admin: { useAsTitle: "name", group: "内容管理" },
  access: {
    read: () => true,
    create: ({ req: { user } }) => user?.role === "admin" || user?.role === "operator",
    update: ({ req: { user } }) => user?.role === "admin" || user?.role === "operator",
    delete: ({ req: { user } }) => user?.role === "admin",
  },
  fields: [
    { name: "name", type: "text", label: "分类名称", required: true, unique: true },
    { name: "slug", type: "text", label: "URL 标识", unique: true },
    { name: "order", type: "number", label: "排序", defaultValue: 0 },
  ],
};
