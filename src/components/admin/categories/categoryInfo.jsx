import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { InputText, InputImg} from "../cards/input-card";
import { Label } from "@/components/ui/label"
import { updateCategory } from "../../../services/adminServices/categoryService";
import { useDispatch, useSelector } from "react-redux";


const CategoryInfo = ({name, codeImg, id}) =>{
  const [nameValue, setNameValue] = useState(name);
  const [codeImgValue, setCodeImgValue] = useState(codeImg);
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.categories);

  console.log('testttt from categoryinfo, ', codeImg);

  useEffect(() => {
    setNameValue(name);
    setCodeImgValue(codeImg);
  }, [name, codeImg]);

  const handleSave = () => {
    const updatedData = {
      name: nameValue,
      codeImg: codeImgValue,
    };
    dispatch(updateCategory({ category: updatedData, id }));
  };


  return(
    <div className="container5">
      <h2>Category Information</h2>

      {/* <Label>Category Name</Label> */}
      <InputText
        type="Category Name"
        value={nameValue}
        onChange={(e) => setNameValue(e.target.value)}
      />

      <Label>Image Code</Label>
      <InputText
        // type="Image Code"
        value={codeImgValue}
        onChange={(e) => setCodeImgValue(e.target.value)}
      />

      {/* Nếu bạn muốn upload ảnh mới thì InputImg sẽ set codeImgValue */}
      <InputImg onChange={(newCode) => setCodeImgValue(newCode)} />

      <div className="flex gap-2 mt-4">
        <Button variant="outline">Cancel</Button>
        <Button onClick={handleSave} disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </Button>
      </div>
    </div>
  )
}

export default CategoryInfo;