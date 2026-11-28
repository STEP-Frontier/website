import { defineCollection, z } from "astro:content";

const aboutCollection = defineCollection({
  type: "data",
  schema: z.object({
    representative_message: z.string(),
    members: z.array(
      z.object({
        name: z.string(),
        grade: z.number(),
        department: z.string(),
      }),
    ),
  }),
});

const sponsorsCollection = defineCollection({
  type: "data",
  schema: ({ image }) =>
    z.object({
      // ページ下部に出す文章（協賛のお願い・意気込みなど）。空なら表示しない
      message: z.string().optional(),
      sponsors: z.array(
        z.object({
          // 表示名
          name: z.string(),
          // ロゴ画像。src/content/sponsors/ からの相対パスで指定する
          logo: image(),
          // ロゴの下地。ロゴの色に合わせて選ぶ
          logo_background: z.enum(["light", "dark", "none"]).default("light"),
          // 公式サイトの URL。省略するとカードはリンクにならない
          url: z.string().url().optional(),
          // 紹介文。省略可
          description: z.string().optional(),
          // 表示を開始する日時。省略すると最初から表示される
          published_at: z.coerce.date().optional(),
        }),
      ),
    }),
});

const recruitCollection = defineCollection({
  type: "data",
  schema: z.object({
    // ヒーロー画像に重ねるキャッチコピー
    catchcopy: z.string(),
    // 冒頭のメッセージ
    message: z.string(),
    // 募集職種（班）
    jobs: z.array(
      z.object({
        name: z.string(),
        english: z.string(),
        summary: z.string(),
        tasks: z.array(z.string()),
        skills: z.array(z.string()),
        fit: z.string(),
      }),
    ),
    // 求める人物像
    wanted: z.array(z.object({ title: z.string(), description: z.string() })),
    // 募集要項
    requirements: z.array(z.object({ label: z.string(), value: z.string() })),
    // 入部までの流れ
    flow: z.array(z.object({ title: z.string(), description: z.string() })),
    // 1年の流れ
    schedule: z.array(
      z.object({
        month: z.string(),
        title: z.string(),
        description: z.string(),
      }),
    ),
    // メンバーの声。空なら表示しない
    voices: z
      .array(
        z.object({
          name: z.string(),
          grade: z.number(),
          department: z.string(),
          major: z.string().optional(),
          comment: z.string(),
        }),
      )
      .default([]),
    // よくある質問
    faq: z.array(z.object({ question: z.string(), answer: z.string() })),
  }),
});

export const collections = {
  about: aboutCollection,
  sponsors: sponsorsCollection,
  recruit: recruitCollection,
};
