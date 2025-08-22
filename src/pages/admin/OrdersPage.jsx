import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrders, updateOrderField } from "../../services/adminServices/orderService";
import DataTable from "../../components/tableCom/data-table"; // Assuming this is a custom table component
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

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
      <ArrowLeft className="w-5 h-5 mr-2" />
      {label}
    </Button>
  );
};

const OrdersPage = () => {
  const { listOrder, loading, error } = useSelector((state) => state.orders);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [expandedRowId, setExpandedRowId] = useState(null);

  useEffect(() => {
    dispatch(getAllOrders());
  }, [dispatch]);

  const handleUpdateField = (orderId, field, value) => {
    dispatch(updateOrderField({ orderId, field, value }));
  };

  const columns = [
    {
      id: "expand",
      header: ({ table }) => (
        <button
          onClick={() => {
            const allSelected = table.getIsAllRowsSelected();
            table.toggleAllRowsSelected(!allSelected);
          }}
          className="px-2 text-blue-600"
        >
          {expandedRowId ? "−" : "+"}
        </button>
      ),
      cell: ({ row }) => (
        <button
          onClick={() => setExpandedRowId(expandedRowId === row.original.id ? null : row.original.id)}
          className="px-2 text-blue-600"
        >
          {expandedRowId === row.original.id ? "−" : "+"}
        </button>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      id: "select",
      header: ({ table }) => (
        <input
          type="checkbox"
          checked={table.getIsAllRowsSelected()}
          onChange={table.getToggleAllRowsSelectedHandler()}
          className="cursor-pointer"
        />
      ),
      cell: ({ row }) => (
        <input
          type="checkbox"
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
          className="cursor-pointer"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "orderId",
      header: "Order",
      cell: ({ row }) => row.original.id || "N/A",
    },
    {
      accessorKey: "date",
      header: "Date",
      cell: ({ row }) => row.original.date || "N/A",
    },
    {
      accessorKey: "customerName",
      header: "Customer",
      cell: ({ row }) => row.original.customerName || "Unknown",
    },
    {
      accessorKey: "paymentStatus",
      header: "Payment status",
      cell: ({ row }) => (
        <span className={`px-2 py-1 rounded ${row.original.paymentStatus === "Paid" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
          {row.original.paymentStatus || "Pending"}
        </span>
      ),
    },
    {
      accessorKey: "orderStatus",
      header: "Order status",
      cell: ({ row }) => (
        <span className={`px-2 py-1 rounded ${row.original.orderStatus === "Shipped" ? "bg-gray-500 text-white" : row.original.orderStatus === "Ready" ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-800"}`}>
          {row.original.orderStatus || "Received"}
        </span>
      ),
    },
    {
      accessorKey: "totalPrice",
      header: "Total",
      cell: ({ row }) => `$${row.original.totalPrice?.toFixed(2) || "0.00"}`,
    },
  ];

  if (loading) return <div>Loading orders...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <BackButton />
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        </div>
        <div className="flex items-center space-x-4">
          <select className="border rounded p-1">
            <option>Filter</option>
            {/* Add filter options as needed */}
          </select>
          <input
            type="text"
            placeholder="Search..."
            className="border rounded p-1 w-64"
          />
          <Button variant="outline" className="bg-blue-600 text-white hover:bg-blue-700">
            Export
          </Button>
          <Button variant="outline" className="bg-blue-600 text-white hover:bg-blue-700">
            Add
          </Button>
        </div>
      </div>
      <DataTable
        data={listOrder || []}
        columnsData={columns}
        expandedRowId={expandedRowId}
        setExpandedRowId={setExpandedRowId}
        className="shadow-md rounded-lg overflow-hidden"
      />
    </div>
  );
};

export default OrdersPage;