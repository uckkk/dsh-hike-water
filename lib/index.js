import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "徒步饮水量";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "hike_water",
    description: "徒步饮水量：按参数精确计算，返回明确建议。",
    parameters: {"hours":{"type":"number","required":true,"description":"徒步小时数"},"temp":{"type":"string","description":"天气：常温/高温/寒冷，默认常温"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const hours = Number(a.hours), temp = a.temp || "常温";
  const factor = temp === "高温" ? 0.6 : temp === "寒冷" ? 1.0 : 0.75;
  const liters = hours * 0.75 * factor;
  return { output: { hours, temp, water_l: r2(liters), note: "徒步饮水参考：常温每小时约0.75L，高温天更多。2小时以上需带净水方式（滤水器/净水片）。" } };
})(args),
  }));
}

export { apply, inject, name };
