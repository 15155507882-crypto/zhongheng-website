import type { CollectionConfig } from "payload";

export const Team: CollectionConfig = {
  slug: "team",
  labels: { singular: "团队成员", plural: "团队成员" },
  admin: {
    useAsTitle: "name",
    group: "内容管理",
    defaultColumns: ["name", "position", "order"],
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
      name: "name",
      type: "text",
      label: "姓名",
      required: true,
    },
    {
      name: "position",
      type: "text",
      label: "职位",
      required: true,
    },
    {
      name: "avatar",
      type: "upload",
      label: "头像",
      relationTo: "media",
    },
    {
      name: "bio",
      type: "textarea",
      label: "个人简介",
    },
    {
      name: "order",
      type: "number",
      label: "排序",
      defaultValue: 0,
    },
  ],
};
