import { InputText, InputTextUseForm, InputNumberUseForm, InputImg} from "../cards/input-card"
import {Switch} from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { TypographyH4 } from "../cards/typography"
import { InputCheckBox } from "../cards/input-card"
import { useSelector } from "react-redux"
import { useForm,FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { infoSchema, priceSchema} from "../../../schemas/productInfoSchema"
import { toast } from "sonner"
import { useState,useEffect } from "react"

// import { zodResolver } from "@hookform/resolvers/zod"
// import { useForm } from "react-hook-form"
// import { toast } from "sonner"
// import { z } from "zod"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

// import {Lable}
export const InformationCard = (props) =>{
  const form = useForm({
    resolver: zodResolver(infoSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  })
  const onSubmit = (data) =>{
    console.log("DAY LA CAI DA NHAP, ", data);

    toast("You submitted the following categories", {
      description: (
        <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    })
  }

  return(
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <TypographyH4 text ="Information"/>
        <InputTextUseForm label="Product Name" name="name" onChange = {props.onChange} value = {props.name}/>
        <InputTextUseForm label="Product Description" name="description" onChange = {props.onChange} value = {props.desc}/>
        {/* <Button type="submit">Submit</Button> */}
      </form>
    </FormProvider>
  )
}

export const CategoriesCard = (props) =>{
  const {categoryList, loading, error} = useSelector((state) => state.categories)
  console.log("THIS IS CATEGORYLIST, ", categoryList);
  console.log("THIS IS CATEGORYLIST OF PRODUCT, ", props.categories);
  if (loading) return <div>Loading products...</div>;
  if (error) return <div>Error: {error}</div>;
  return (
    <div>
     <TypographyH4 text ={"Categories"}/>
      {/* {categoryList.map((category) => <Checkbox/>)} */}
      <InputCheckBox selectItems = {categoryList} categories={props.categories} onChange={props.onChange}/>
    </div>
  )
}


export const PriceCard = (props) =>{
  const form = useForm({
    resolver: zodResolver(priceSchema),
    defaultValues: {
      price: "",
      discount: "",
    },
  })
  const onSubmit = (data) =>{
    console.log("DAY LA CAI DA NHAP, ", data);

    toast("You submitted the following categories", {
      description: (
        <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    })
  }
  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex, flex-row">
          <TypographyH4 text ={"Price"}/>
          <InputNumberUseForm label ="Product Price" name = "price" onChange = {props.onChange} value = {props.price}/>
          <InputNumberUseForm label ="Discount Price" name ="discount" onChange = {props.onChange} value = {props.discount}/>
        </div>
        {/* <Button type="submit">Submit</Button> */}
    </form>
    </FormProvider>
  )
}


export const OptionCard = ({ option, handleAddType, handleUpdateType }) =>{
  return (
    <div className="">
      <InputText type ={`option ${option.id}`} value ={ option.name }
        onChange={(e) =>
          handleUpdateType(option.id, null, "name", e.target.value)
        }
      />
      {option.subOption.map((sub, i) =>
        <div key= {i} className="flex flex-row">
          <InputText
            type = "Value"
            value = {sub.type}
            onChange={(e) =>
              handleUpdateType(option.id, i, 'type', e.target.value)
            }
          />
          <InputText
            type ="Price"
            value ={sub.price}
            onChange={(e) =>
              handleUpdateType(option.id, i, 'price', e.target.value)
            }
          />
        </div>
      )}
      <Button onClick ={() => handleAddType(option.id)}>+ new type</Button>
    </div>
  )
}
export const DifferentOptionCard = (props) => {
  const [showOptions, setShowOptions] = useState(props.hasMultipleOptions || false);
  const [localOptions, setLocalOptions] = useState(props.options || []);

  // useEffect(() => {
  //   setShowOptions(props.hasMultipleOptions || false);
  //   setLocalOptions(props.options || []);
  // }, [showOptions, localOptions]);

  const handleAddType = (optionId) => {
    setLocalOptions((prev) =>
      prev.map((opt) =>
        opt.id === optionId
          ? { ...opt, subOption: [...opt.subOption, { type: '', price: '' }] }
          : opt
      )
    );
  };

  const handleUpdateType = (optionId, subIndex, field, value) => {
    setLocalOptions((prev) => {
      const updated = prev.map((opt) => {
        if (opt.id === optionId) {
          if (subIndex === null) {
            return { ...opt, [field]: value };
          }
          return {
            ...opt,
            subOption: opt.subOption.map((sub, i) =>
              i === subIndex ? { ...sub, [field]: value } : sub
            ),
          };
        }
        return opt;
      })
      props.onChange?.("options", updated);

      return updated;
    });
  };

  const handleAddOption = () => {
    setLocalOptions((prev) => {
      const maxId = prev.length > 0 ? Math.max(...prev.map((opt) => opt.id)) : 0;
      return [...prev, { id: maxId + 1, name: '', subOption: [] }];
    });
  };

  const toggleOptions = (checked) => {
    console.log('HAS CHANGR TOGGLE, ', checked);

    props.onChange?.("hasMultipleOptions", checked);
    setShowOptions(checked); // chỉ local
  };

  // Hàm này cha sẽ gọi khi bấm Save All
  // const pushChangesToParent = () => {
  //   props.onChange?.("hasMultipleOptions", showOptions);
  //   props.onChange?.("options", localOptions);
  // };

  return (
    <div>
      <div className="Label items-center space-x-2 flex flex-col">
        <div className="flex flex-row">
          <Switch
            id="multiple-options"
            checked={showOptions}
            onCheckedChange={toggleOptions}
          />
          <Label htmlFor="multiple-options">This product has multiple options</Label>
        </div>

        {showOptions && (
          <>
            {localOptions.map((option, i) => (
              <OptionCard
                key={i}
                option={option}
                defaultPrice={props.price}
                handleAddType={handleAddType}
                handleUpdateType={handleUpdateType}
              />
            ))}
            <Button onClick={handleAddOption}>Add More</Button>
          </>
        )}
      </div>
    </div>
  );
};