import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { addCategory } from "../../../services/adminServices/categoryService"
import { useDispatch } from "react-redux"
import { IconPlus } from "@tabler/icons-react";
import { InputImg } from "../cards/input-card"
import { useState } from "react"
export const AddCategoryCard = () =>{
  const [newName, setNewName] = useState("")
  const [newCodeImg, setNewCodeImg] = useState("")
  const [file, setFile] = useState()
  const dispatch = useDispatch()

  const handleChangeImg = (file) =>{
    setFile(file)
  }
  const handleAddCategory = (e) =>{
      e.preventDefault();

    const testCategory = {
      name: newName,
      codeImg: newCodeImg,
      itemCount: 0,
      file: file
    }
    try {
      dispatch(addCategory(testCategory))
    } catch (error) {
      console.log("error add category from categoriesPage", error);
    }

  }

  return(
    <Dialog>
        <DialogTrigger asChild>
          <Button ><IconPlus/> Add Category</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleAddCategory}>
          <DialogHeader>
            <DialogTitle>New Category</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" name="name" value={newName} onChange ={(e) => setNewName(e.target.value)}/>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Username</Label>
              <InputImg handleChangeImg={handleChangeImg}/>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type = "submit">Save changes</Button>
          </DialogFooter>
          </form>
        </DialogContent>

    </Dialog>
  )
}
