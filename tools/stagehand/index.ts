import { localBrowser, Stagehand, type ClientLLM } from "@browserbasehq/stagehand";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { z } from "zod/v4";

type DeepSeekGenerateParams = Parameters<ClientLLM["generate"]>[0];
type DeepSeekContent = DeepSeekGenerateParams["messages"][number]["content"];

function toInputParts(
  content: DeepSeekContent,
) {
  const blocks = content == null ? [] : Array.isArray(content) ? content : [content];
  return blocks.map((block) => {
    if (block.type === "text") return { type: "input_text", text: block.text };
    if (block.type === "image") return {
      type: "input_image",
      image_url: `data:${block.mimeType};base64,${block.data}`,
      detail: "auto",
    };
    throw new Error(`DeepSeek adapter của demo chưa hỗ trợ content ${block.type}`);
  });
}

export async function generateWithDeepSeek(params: DeepSeekGenerateParams) {
  const apiKey = process.env.DEEPSEEK_API_KEY ?? process.env.MIDSCENE_MODEL_API_KEY;
  if (!apiKey) {
    throw new Error("Thiếu biến môi trường DEEPSEEK_API_KEY");
  }

  const responseFormat = params.responseFormat ?? { type: "text" as const };
  const response = await fetch("https://api.deepseek.com/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "deepseek-flash",
      instructions: params.systemPrompt,
      input: params.messages.map((message) => ({
        role: message.role,
        content: toInputParts(message.content),
      })),
      temperature: params.temperature,
      text:
        responseFormat.type === "json_schema"
          ? {
              format: {
                type: "json_schema",
                name: responseFormat.name,
                schema: responseFormat.schema,
              },
            }
          : { format: { type: "text" } },
    }),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(`DeepSeek API error (${response.status}): ${JSON.stringify(result)}`);
  }

  const text =
    result.output_text ??
    result.output
      ?.flatMap((item: { content?: Array<{ type: string; text?: string }> }) =>
        item.content ?? [],
      )
      .filter((item: { type: string }) => item.type === "output_text")
      .map((item: { text?: string }) => item.text ?? "")
      .join("");

  if (!text) {
    throw new Error("DeepSeek trả về nội dung rỗng");
  }

  if (responseFormat.type === "json_schema") {
    return {
      role: "assistant" as const,
      content: { type: "text" as const, text },
      outputFormat: "json_schema" as const,
      structuredContent: JSON.parse(text),
    };
  }

  return {
    role: "assistant" as const,
    content: { type: "text" as const, text },
    outputFormat: "text" as const,
  };
}

const projectDir = dirname(fileURLToPath(import.meta.url));
const stagehandEnv = resolve(projectDir, ".env");
const midsceneEnv = resolve(projectDir, "../midscene/.env");
if (existsSync(stagehandEnv)) {
  process.loadEnvFile(stagehandEnv);
} else if (existsSync(midsceneEnv)) {
  process.loadEnvFile(midsceneEnv);
}

async function main() {
  const browser = await localBrowser.launch();
  try {
    const stagehand = await Stagehand.create({
      browser,
      model: {
        generate: generateWithDeepSeek,
      },
    });
    try {
      const [page] = await browser.context.pages();
      await page.goto("https://todomvc.com/examples/react/dist/#/");
      await page.evaluate(() => localStorage.clear());
      await page.reload();

      const getVisibleTodos = async () => {
        const result = await stagehand.extract(
          "List every visible todo with its exact title and whether its checkbox is checked.",
          z.object({
            todos: z.array(
              z.object({ title: z.string(), completed: z.boolean() }),
            ),
          }),
        );
        return result.data.todos;
      };

      const assertTitles = async (expected: string[], step: string) => {
        const todos = await getVisibleTodos();
        const actual = todos.map((todo) => todo.title);
        if (JSON.stringify(actual) !== JSON.stringify(expected)) {
          throw new Error(
            `${step}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
          );
        }
        console.log(`✓ ${step}: ${actual.join(", ") || "empty list"}`);
        return todos;
      };

      console.log("1. Tạo ba todo");
      for (const title of ["Buy coffee", "Write test plan", "Review checkout"]) {
        await stagehand.act(
          `Click the new todo input and type exactly "${title}". Do not submit it yet.`,
        );
        await stagehand.act("Press Enter to add the todo currently in the input.");
        const addedTodos = await getVisibleTodos();
        if (!addedTodos.some((todo) => todo.title === title)) {
          throw new Error(`Không thêm được todo: "${title}"`);
        }
        console.log(`✓ Đã thêm: ${title}`);
      }
      await assertTitles(
        ["Buy coffee", "Write test plan", "Review checkout"],
        "Thêm todo",
      );

      console.log("2. Đánh dấu một todo hoàn thành");
      await stagehand.act(
        'Mark the "Write test plan" todo as completed by clicking its checkbox.',
      );
      const completedTodos = await getVisibleTodos();
      const completedPlan = completedTodos.find(
        (todo) => todo.title === "Write test plan",
      );
      if (!completedPlan?.completed) {
        throw new Error('Todo "Write test plan" chưa được đánh dấu hoàn thành');
      }
      console.log("✓ Đánh dấu hoàn thành");

      console.log("3. Sửa tên todo");
      await stagehand.act(
        'Double-click the "Review checkout" todo title, replace it with "Review checkout flow", then press Enter.',
      );
      await assertTitles(
        ["Buy coffee", "Write test plan", "Review checkout flow"],
        "Sửa todo",
      );

      console.log("4. Lọc todo đang thực hiện");
      await stagehand.act('Click the "Active" filter link.');
      await assertTitles(
        ["Buy coffee", "Review checkout flow"],
        "Lọc Active",
      );

      console.log("5. Lọc todo đã hoàn thành");
      await stagehand.act('Click the "Completed" filter link.');
      await assertTitles(["Write test plan"], "Lọc Completed");

      console.log("6. Xóa các todo đã hoàn thành");
      await stagehand.act('Click the "Clear completed" button.');
      await stagehand.act('Click the "All" filter link.');
      await assertTitles(["Buy coffee", "Review checkout flow"], "Clear completed");

      console.log("7. Xóa một todo bằng nút delete");
      await stagehand.act(
        'Hover over "Buy coffee" and click the delete button on that todo row.',
      );
      await assertTitles(["Review checkout flow"], "Xóa todo");

      console.log("Passed: toàn bộ thao tác TodoMVC đã chạy đúng");
    } finally {
      await stagehand.close();
    }
  } finally {
    await browser.close();
  }
}

// Reuse the model adapter from other demos without starting TodoMVC on import.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
