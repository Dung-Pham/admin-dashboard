import { ArrowLeft } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { resetDetailProduct } from "../../features/productSlice";
import { createProduct, getProductById, saveProductInfo } from "../../services/productService";
import { Separator } from "../../components/ui/separator";
import { Button } from "@/components/ui/button";
import { InformationCard, PriceCard, DifferentOptionCard, CategoriesCard } from "../../components/admin/products/productDetailCard";
import { InputImg } from "../../components/admin/cards/input-card";

// Component BackButton
const BackButton = ({ onClick, className, variant = "ghost", size = "sm", label = "Back" }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(-1);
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

const ProductDetailPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const categoryIdFromUrl = searchParams.get("categoryId");
  const isAddMode = isNaN(Number(id));
  const { detailProduct, loading, error } = useSelector((state) => state.products);

  const [changes, setChanges] = useState({});

  useEffect(() => {
    if (!isAddMode) {
      dispatch(getProductById(id));
    } else {
      dispatch(resetDetailProduct());
      if (categoryIdFromUrl) {
        setChanges((prev) => ({
          ...prev,
          categories: [categoryIdFromUrl],
        }));
      }
    }
  }, [dispatch, id, isAddMode, categoryIdFromUrl]);

  const handleFieldChange = (field, value) => {
    setChanges((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async () => {
    try {
      if (isAddMode) {
        const newProduct = {
          name: changes.name || "",
          description: changes.description || "",
          price: changes.price || 0,
          discount: changes.discount || 0,
          categories: changes.categories || [],
          options: changes.options || [],
          hasMultipleOptions: changes.hasMultipleOptions || false,
          createdAt: new Date().toISOString(),
        };
        const result = await dispatch(createProduct(newProduct));
        if (createProduct.fulfilled.match(result)) {
          navigate(`/dashboard/products/${result.payload.id}`);
        }
      } else {
        await dispatch(saveProductInfo({ id, changes }));
      }
      setChanges({});
    } catch (error) {
      console.error("Lỗi khi lưu:", error);
    }
  };

  if (loading) return <div>Đang tải...</div>;
  if (!isAddMode && error) return <div>Lỗi: {error}</div>;
  if (!isAddMode && !detailProduct) return <div>Không tìm thấy sản phẩm</div>;

  const productData = isAddMode
    ? {
        name: "",
        description: "",
        price: 0,
        discount: 0,
        categories: categoryIdFromUrl ? [categoryIdFromUrl] : [],
        options: [],
        hasMultipleOptions: false,
      }
    : detailProduct;

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <BackButton />
          <h2 className="text-2xl font-bold text-gray-900">{isAddMode ? "Add Product" : `Edit Product`}</h2>
        </div>
        <div className="space-x-2">
          <Button variant="outline" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button variant="default" className="bg-blue-600 text-white hover:bg-blue-700" onClick={handleSave}>
            Save
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-6">
          <InformationCard
            name={productData.name}
            desc={productData.description}
            onChange={handleFieldChange}
          />
          <Separator />
          <InputImg />
          <Separator />
          <PriceCard
            price={productData.price}
            discount={productData.discount}
            onChange={handleFieldChange}
          />
          <Separator />
          <DifferentOptionCard
            price={productData.price}
            options={productData.options}
            hasMultipleOptions={productData.hasMultipleOptions}
            onChange={handleFieldChange}
          />
        </div>
        <div className="space-y-6">
          <CategoriesCard
            categories={productData.categories}
            onChange={handleFieldChange}
          />
          <div className="p-4 bg-white rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">SEO Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                  type="text"
                  className="mt-1 block w-full border rounded p-2"
                  value={changes.title || ""}
                  onChange={(e) => handleFieldChange("title", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  className="mt-1 block w-full border rounded p-2"
                  value={changes.descriptionSEO || ""}
                  onChange={(e) => handleFieldChange("descriptionSEO", e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;