import { z } from "zod";

const requiredString = z.string().min(1, { message: "Обязательное поле" });

const routineDetailsSchema = z.object({
  routineTitle: requiredString,
  periodicity: requiredString,
  description: requiredString,
});

export const taskSchema = z
  .object({
    context: z.string().min(3, { message: "Контекст задачи слишком короткий" }),
    assignToTeam: z.boolean(),
    executors: z
      .array(z.string())
      .min(1, { message: "Выберите хотя бы одного исполнителя" }),
    routineTask: z.boolean(),
    routineDetails: z.any().optional(),
    dueDate: requiredString,
    topic: requiredString,
    tags: z.array(z.string()).min(1, { message: "Выберите хотя бы один тег" }),
    files: z.any().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.routineTask) {
      const res = routineDetailsSchema.safeParse(data.routineDetails);
      if (!res.success) {
        res.error.issues.forEach((issue) => {
          ctx.addIssue({
            ...issue,
            path: ["routineDetails", ...issue.path],
          });
        });
      }
    }
  });

export type TaskFormSchema = z.infer<typeof taskSchema>;
