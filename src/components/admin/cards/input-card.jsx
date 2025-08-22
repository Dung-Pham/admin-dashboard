import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useState, useEffect} from "react"

import { useForm, useFormContext } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { checkboxSchema } from "../../../schemas/productInfoSchema"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"


export const InputText = (props) =>{
  const [input, setInput] = useState(props.value)
  const handleChangeInput = (e) => {
    setInput(e.target.value);
    props.onChange?.(e); // gọi ra ngoài nếu có
  };
  useEffect(() => {
      setInput(props.value);
  }, [props.value]);

  return(
    <>
      <Label htmlFor="name">{props.type}</Label>
      <Input
        type="text"
        name={props.type}
        id=""
        placeholder ={props.type}
        value = {input}
        onChange = {handleChangeInput}
      />
    </>
  )
}

export const InputTextUseForm = ({ label, name, onChange, value}) => {
  const [input, setInput] = useState(value)
  const { register, formState: { errors } } = useFormContext()
  const handleChangeInput = (e) =>{
    setInput(e.target.value)
    onChange(name,e.target.value)
  }
  return (
    <>
      <Label htmlFor={name}>{label}</Label>
      <Input
        type="text"
        id={name}
        placeholder={label}
        {...register(name, )}
        value = {input}
        onChange = {handleChangeInput}
      />
      {errors[name] && (
        <p className="text-red-500 text-sm">{errors[name]?.message}</p>
      )}
    </>
  )
}
export const InputNumberUseForm = ({ label, name, value, onChange}) => {
  const [input, setInput] = useState(value)
  const { register, formState: { errors } } = useFormContext()
  const handleChangeInput = (e) =>{
    setInput(Number(e.target.value))
    onChange(name,Number(e.target.value))
  }
  return (
    <>
      <Label htmlFor={name}>{label}</Label>
      <Input
        type="text"
        id={name}
        placeholder={label}
        {...register(name, { valueAsNumber: true })}
        value = {input}
        onChange = {handleChangeInput}
      />
      {errors[name] && (
        <p className="text-red-500 text-sm">{errors[name]?.message}</p>
      )}
    </>
  )
}
export const InputImg = ({handleChangeImg}) =>{
  const [value, setValue] = useState(); // img value for showing
  return (
    <>
      <div className="grid w-full max-w-sm items-center gap-3">
      <Label htmlFor="picture">Picture</Label>
      <Input id="picture" type="file" onChange = {(e) => handleChangeImg(e.target.files[0])}/>
    </div>
    </>
  )
}

export const InputSearch = () =>{

  return (
    <div className="container2">
      Q
      <input type="search" name="" id=""/>
    </div>
  )
}

export const InputSelectBox = () =>{

  return (
    <div className="container4">
      {/* <label for="cars">Choose a car:</label> */}
      <select name="cars" id="cars">
          <option value="0">Filter</option>
          <option value="volvo">Volvo</option>
          <option value="saab">Saab</option>
      </select>
    </div>
  )
}


//------------------------------------------------------------------------------------
export const InputCheckBox = ({selectItems, onChange, categories}) =>{

  const form = useForm({
    // resolver: zodResolver(checkboxSchema),
    defaultValues: {
      items: categories || [],
    },
  })

  const onSubmit = (data) =>{
    toast("You submitted the following categories", {
    description: (
      <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
        <code className="text-white">{JSON.stringify(data, null, 2)}</code>
      </pre>
    ),
  })
  }


  return(
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="items"
          render={() => (
            <FormItem>
              <div className="mb-4">
                {/* <FormLabel className="text-base">Categories</FormLabel> */}
                {/* <FormDescription>
                  Select the categories for this product
                </FormDescription> */}
              </div>
              {selectItems.map((item) => (
                <FormField
                  key={item.id}
                  control={form.control}
                  name="items"
                  render={({ field }) => {
                     const handleChange = (checked) => {
                      const newValue = checked
                        ? [...field.value, item.id]
                        : field.value.filter((v) => v !== item.id);

                      field.onChange(newValue);
                      onChange?.("categories", newValue); // báo về cha
                    };
                    return (
                      <FormItem
                        key={item.id}
                        className="flex flex-row items-center gap-2"
                      >
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(item.id)}
                            onCheckedChange={handleChange}
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal">
                          {item.name}
                        </FormLabel>
                      </FormItem>
                    )
                  }}
                />
              ))}
              <FormMessage />
            </FormItem>
          )}
        />
        {/* <Button type="submit">Submit</Button> */}
      </form>
    </Form>
  )
}