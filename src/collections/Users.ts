import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "用户", plural: "用户" },
  auth: {
    // JWT + HTTP-Only Cookie
    tokenExpiration: 7200, // 2 hours
    maxLoginAttempts: 5, // Lock after 5 failed attempts
    lockTime: 15 * 60 * 1000, // 15 minute lockout
    cookies: {
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
    },
  },
  admin: {
    useAsTitle: "email",
    group: "系统管理",
  },
  access: {
    // Only admins can manage users
    create: ({ req: { user } }) => user?.role === "admin",
    read: ({ req: { user } }) => user?.role === "admin",
    update: ({ req: { user } }) => user?.role === "admin",
    delete: ({ req: { user } }) => user?.role === "admin",
  },
  fields: [
    {
      name: "role",
      type: "select",
      label: "角色",
      required: true,
      defaultValue: "operator",
      options: [
        { label: "超级管理员", value: "admin" },
        { label: "内容运营", value: "operator" },
        { label: "技术维护", value: "tech" },
      ],
      access: {
        // Only admin can change roles
        update: ({ req: { user } }) => user?.role === "admin",
      },
    },
    {
      name: "displayName",
      type: "text",
      label: "显示名称",
    },
  ],
};
