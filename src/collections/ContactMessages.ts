import type { CollectionConfig } from "payload";

export const ContactMessages: CollectionConfig = {
  slug: "contact-messages",
  labels: { singular: "咨询留言", plural: "咨询留言" },
  admin: {
    group: "内容管理",
    defaultColumns: ["name", "phone", "createdAt"],
  },
  access: {
    create: () => true, // 公开提交
    read: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => user?.role === "admin",
  },
  fields: [
    { name: "name", type: "text", label: "姓名", required: true },
    { name: "company", type: "text", label: "公司名称" },
    { name: "phone", type: "text", label: "手机号码", required: true },
    { name: "requirement", type: "textarea", label: "需求描述" },
    { name: "status", type: "select", label: "处理状态", defaultValue: "new",
      options: [
        { label: "新留言", value: "new" },
        { label: "已联系", value: "contacted" },
        { label: "已处理", value: "done" },
      ],
    },
    { name: "note", type: "textarea", label: "处理备注" },
  ],
};
