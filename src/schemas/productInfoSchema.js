import {z} from "zod"

export const infoSchema = z.object({
  name: z.string().nonempty({ message: "Product name is required" }),
  description: z.string().optional().default("") //Cách này cho phép productDesc nhận chuoi rong khi null
})

export const checkboxSchema = z.object({
  items: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one item.",
  }),
})

export const priceSchema = z.object({
  price: z.number().min(0, {message: "Giá phải lớn hơn hoặc bằng 0"}),
  discount: z.number().min(0).max(100).optional() //từ 0 đến 100%
})
{/* <input type="number" {...register("price", { valueAsNumber: true })} /> */}

export const optionSchema = z.object({
  name: z.string(),
  subOption: z.array(
    z.object({
      label: z.string().min(1, "Label is required"),
      price: z.number().min(0, "Price must be >= 0"),
    })
  ).min(1, "At least one subOption required"),
})

export const variantsSchema = z.array(optionSchema).min(1, "At least one option required");
