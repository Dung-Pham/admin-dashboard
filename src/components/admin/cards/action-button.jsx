
// import { useDispatch } from 'react-redux';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button";
import { IconTrashX } from "@tabler/icons-react";

import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export const RemoveButton = ({handleRemoveItem}) => {

  // const dispatch = useDispatch();

  return (
    // Using AlertDialog for confirmation before removing an item
        <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="inline"
          size="sm"

        >
          <IconTrashX />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the item from your cart.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleRemoveItem}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};




// Component BackButton tái sử dụng
export const BackButton = ({
  onClick, // Hàm tùy chỉnh khi nhấp (nếu có), ghi đè navigate(-1)
  className, // Lớp CSS tùy chỉnh (sử dụng Tailwind)
  variant = "ghost", // Biến thể của Button (mặc định là "ghost")
  size = "sm", // Kích thước của Button (mặc định là "sm")
  label = "Back", // Text hiển thị (mặc định là "Back")
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onClick) {
      onClick(); // Thực thi hàm tùy chỉnh nếu có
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