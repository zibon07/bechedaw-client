import "server-only";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { ObjectId } from "mongodb";
import { db } from "./db";
import { isDemoAccount } from "./demo-accounts";
import { getNameError, getPasswordError } from "./validation";

const PASSWORD_FIELDS = {
  "/sign-up/email": "password",
  "/change-password": "newPassword",
  "/reset-password": "newPassword",
};

export const hasGoogle = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
);

export const auth = betterAuth({
  database: mongodbAdapter(db),

  user: {
    modelName: "users",
    fields: { image: "profileImage" },
    // input: false means a sign-up or update request can never set these.
    additionalFields: {
      role: { type: "string", defaultValue: "user", input: false },
      sellerStatus: { type: "string", required: false, input: false },
      isBanned: { type: "boolean", defaultValue: false, input: false },
    },
  },

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: hasGoogle
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          prompt: "select_account",
        },
      }
    : {},

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      const passwordField = PASSWORD_FIELDS[ctx.path];
      if (passwordField) {
        const error = getPasswordError(ctx.body?.[passwordField]);
        if (error) throw new APIError("BAD_REQUEST", { message: error });
      }
      // The demo logins are public, so nobody may lock the others out.
      if (ctx.path === "/change-password") {
        const session = await getSessionFromCtx(ctx);
        if (isDemoAccount(session?.user.email)) {
          throw new APIError("FORBIDDEN", {
            message: "The password of a demo account cannot be changed.",
          });
        }
      }
      if (ctx.path === "/sign-up/email") {
        const error = getNameError(ctx.body?.name);
        if (error) throw new APIError("BAD_REQUEST", { message: error });
      }
    }),
  },

  databaseHooks: {
    user: {
      create: {
        // The only choice a visitor has is Buy or Sell. Sellers start as pending,
        // and there is no path to the admin role.
        before: async (user, ctx) => {
          const isSeller =
            ctx?.path === "/sign-up/email" && ctx.body?.accountType === "seller";
          return {
            data: {
              ...user,
              name: user.name.trim(),
              role: isSeller ? "seller" : "user",
              ...(isSeller && { sellerStatus: "pending" }),
              isBanned: false,
            },
          };
        },
      },
    },
    session: {
      create: {
        before: async (session) => {
          const user = await db
            .collection("users")
            .findOne({ _id: new ObjectId(session.userId) }, { projection: { isBanned: 1 } });
          if (user?.isBanned) {
            throw new APIError("FORBIDDEN", {
              message: "Your account has been banned. Please contact support.",
            });
          }
        },
      },
    },
  },

  plugins: [
    jwt({
      jwt: {
        expirationTime: "15m",
        // The API looks up everything else by ID, so no personal data is included.
        definePayload: ({ user }) => ({ role: user.role }),
      },
    }),
    nextCookies(), // must stay last
  ],
});
