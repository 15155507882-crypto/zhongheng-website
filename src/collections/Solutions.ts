import type { CollectionConfig } from "payload";

export const Solutions: CollectionConfig = {
  slug: "solutions",
  labels: { singular: "解决方案", plural: "解决方案" },
  admin: {
    useAsTitle: "title",
    group: "内容管理",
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
      label: "方案标题",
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
      name: "industry",
      type: "text",
      label: "行业分类",
      required: true,
      admin: { description: "自由输入，如：教育校园、医疗健康、政务等" },
    },
    {
      name: "coverImage",
      type: "upload",
      label: "封面图",
      relationTo: "media",
    },
    {
      name: "description",
      type: "textarea",
      label: "方案简述",
      required: true,
    },
    {
      name: "content",
      type: "richText",
      label: "详细方案",
    },
    {
      name: "businessLines",
      type: "relationship",
      label: "关联业务线",
      relationTo: "business-lines",
      hasMany: true,
      admin: {
        description: "选择该方案涉及的业务线（体现组合打包）",
      },
    },
    {
      name: "relatedCases",
      type: "relationship",
      label: "关联案例",
      relationTo: "cases",
      hasMany: true,
    },
  ],
};
