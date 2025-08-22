import ProductsCategory from "../../components/admin/categories/products-category";
import CategoryInfo from "../../components/admin/categories/categoryInfo";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react"; // Import icon cho BackButton
import { Button } from "@/components/ui/button";
import { setSelectedCategory } from "../../features/categorySlice";

// Component BackButton tái sử dụng
const BackButton = ({
  onClick,
  className,
  variant = "ghost",
  size = "sm",
  label = "Back",
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(-1); // Quay lại trang trước đó theo lịch sử trình duyệt
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleBack}
      className={`text-gray-500 hover:text-gray-700 ${className || ""}`}
    >
      <ArrowLeft className="w-4 h-4 mr-2" />
      {label}
    </Button>
  );
};

const CategoryDetail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { name, codeImg, itemCount } = useSelector((state) => state.categories.selectedCategory || {});
  const categoryList = useSelector((state) => state.categories.categoryList);

  // Lấy và đặt selectedCategory khi component mount hoặc id thay đổi
  useEffect(() => {
    const selected = categoryList.find((category) => category.id === id);
    if (selected) dispatch(setSelectedCategory(selected));
  }, [id, dispatch, categoryList]);

  console.log("id: ", id, "name: ", name);

  return (
    <div className="p-6 bg-white min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <BackButton /> {/* Thêm nút Back ở đầu trang */}
          <h2 className="text-xl font-semibold text-gray-900">{name}</h2>
        </div>
        <div className="space-x-2">
          <Button variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-50">Cancel</Button>
          <Button variant="default" className="bg-blue-600 text-white hover:bg-blue-700">Save</Button>
        </div>
      </div>
      <div className="flex flex-row justify-between">
        <div className="w-2/3">
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <ProductsCategory id={id} />
          </div>
        </div>
        <div className="w-1/3 bg-gray-50 p-4 rounded-lg">
          <div className="mb-4">
            <label className="flex items-center space-x-2 mb-2">
              <span className="text-sm text-gray-600">Category Visibility</span>
              <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600" defaultChecked />
              <span className="text-sm text-gray-600">Visible on site</span>
            </label>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Category Info</p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600">Category Name</label>
                <input
                  type="text"
                  value={name || "Women Clothes"}
                  readOnly
                  className="w-full p-2 border border-gray-300 rounded-md bg-gray-100 text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600">Image</label>
                <div className="border-2 border-dashed border-gray-300 rounded-md p-4 text-center">
                  <input type="file" className="w-full text-sm text-gray-600" />
                  <p className="text-xs text-gray-500 mt-2">or drag and drop files</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryDetail;