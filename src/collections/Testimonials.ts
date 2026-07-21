import type { CollectionConfig } from "payload";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  labels: { singular: "客户评价", plural: "客户评价" },
  admin: { useAsTitle: "author", group: "内容管理" },
  access: {
    read: () => true,
    create: ({ req: { user } }) => user?.role === "admin" || user?.role === "operator",
    update: ({ req: { user } }) => user?.role === "admin" || user?.role === "operator",
    delete: ({ req: { user } }) => user?.role === "admin",
  },
  fields: [
    { name: "author", type: "text", label: "客户名称", required: true },
    { name: "role", type: "text", label: "职位/公司" },
    { name: "content", type: "richText", label: "评价内容", required: true },
    { name: "stars", type: "number", label: "星级", min: 1, max: 5, defaultValue: 5 },
    { name: "isFeatured", type: "checkbox", label: "首页推荐", defaultValue: false },
    { name: "order", type: "number", label: "排序", defaultValue: 0 },
  ],
};
