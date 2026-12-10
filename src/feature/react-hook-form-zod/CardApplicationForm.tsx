import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// 1. Описываем правила валидации через Zod
const applicationSchema = z.object({
  fullName: z
    .string()
    .min(2, "Имя должно содержать минимум 2 символа")
    .max(50, "Слишком длинное имя"),
  email: z.email("Введите корректный email"), // или z.string().email(...) в зависимости от версии Zod
  phone: z.string().regex(/^\+?[0-9]{10,15}$/, "Некорректный формат телефона"),
  cardType: z.enum(["debit", "credit", "travel"]),
  age: z
    .number({ message: "Введите возраст числом" })
    .min(18, "Карта доступна только с 18 лет")
    .max(100, "Проверьте корректность возраста"),
  agreeRules: z.boolean().refine((val) => val === true, {
    message: "Необходимо принять условия договора",
  }),
});

// 2. Автоматически выводим TypeScript-тип из схемы!
type ApplicationFormData = z.infer<typeof applicationSchema>;

export default function CardApplicationForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      cardType: "travel",
      agreeRules: false,
    },
  });

  // 3. Эта функция запустится ТОЛЬКО если все поля прошли проверку Zod
  const onSubmit = (data: ApplicationFormData) => {
    console.log("Валидные данные для отправки на бэкенд:", data);
    reset(); // очищает форму после успешной отправки
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Оформление банковской карты</h3>

      <div>
        <input placeholder="ФИО" {...register("fullName")} />
        {errors.fullName && (
          <p style={{ color: "red" }}>{errors.fullName.message}</p>
        )}
      </div>

      <div>
        <input placeholder="Email" {...register("email")} />
        {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
      </div>

      <div>
        {/* valueAsNumber: true превращает строку из input type="number" в число для Zod */}
        <input
          type="number"
          placeholder="Возраст"
          {...register("age", { valueAsNumber: true })}
        />
        {errors.age && <p style={{ color: "red" }}>{errors.age.message}</p>}
      </div>

      <div>
        <input type="tel" placeholder="+375331111111" {...register("phone")} />
        {errors.phone && <p style={{ color: "red" }}>{errors.phone.message}</p>}
      </div>

      <div>
        <select {...register("cardType")}>
          <option value="debit">Дебетовая</option>
          <option value="credit">Кредитная</option>
          <option value="travel">Для путешествий</option>
        </select>
        {errors.cardType && (
          <p style={{ color: "red" }}>{errors.cardType.message}</p>
        )}
      </div>

      <div>
        <label>
          <input type="checkbox" {...register("agreeRules")} />
          Согласен с условиями
        </label>
        {errors.agreeRules && (
          <p style={{ color: "red" }}>{errors.agreeRules.message}</p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting}>
        Оформить карту
      </button>
    </form>
  );
}
