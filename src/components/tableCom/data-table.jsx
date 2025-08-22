import { useSelector } from "react-redux";
import React, { useState, useEffect } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import imgTest from "../../assests/imgs/products/image Product.png";
import { useDispatch } from "react-redux";
import { removeItem, removeQtyItem, changeQtyItem, addItem } from "../../features/cartSlice";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { RemoveButton } from "../admin/cards/action-button";

const TotalSelected = ({ rowSelections }) => {
  const rows = rowSelections.map((row) => row.original);
  if (rows.length === 0) {
    return (
      <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
        No items selected.
      </h4>
    );
  }
  const totalPrice = rows.reduce(
    (total, item) => total + (item.price * item.count || 0),
    0
  ).toFixed(2);
  return (
    <div className="text-sm text-muted-foreground">
      <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
        Total Selected: ${totalPrice}
      </h4>
    </div>
  );
};

const ChangeCountButton = ({ row, action, inputValue, setInputValue }) => {
  const dispatch = useDispatch();
  const handleChangeCount = () => {
    if (action === "increment") {
      dispatch(addItem(row.original));
      setInputValue(inputValue + 1);
    } else if (action === "decrement") {
      const afterDecrement = inputValue - 1;
      if (afterDecrement <= 0) return;
      dispatch(removeQtyItem(row.original));
      setInputValue(afterDecrement);
    }
  };
  return (
    <Button variant="outline" size="sm" onClick={handleChangeCount}>
      {action === "increment" ? "+" : "-"}
    </Button>
  );
};

const ChangeCountInput = ({ row, inputValue, setInputValue }) => {
  const dispatch = useDispatch();
  const handleChangeCount = (e) => {
    if (e.target.value === "") {
      setInputValue(0);
      return;
    }
    const newCount = parseInt(e.target.value);
    setInputValue(newCount);
  };

  return (
    <input
      type="text"
      value={inputValue}
      className="w-12 text-center border rounded"
      onChange={handleChangeCount}
      onBlur={(e) => {
        const newCount = parseInt(e.target.value);
        if (isNaN(newCount) || newCount < 1) {
          e.target.value = row.original.count;
          setInputValue(row.original.count);
        } else {
          setInputValue(newCount);
          dispatch(changeQtyItem({ ...row.original, count: newCount }));
        }
      }}
    />
  );
};

const ChangeCount = ({ row }) => {
  const [inputValue, setInputValue] = useState(row.original.count);

  return (
    <div className="flex items-center space-x-2">
      <ChangeCountButton
        row={row}
        action="decrement"
        inputValue={inputValue}
        setInputValue={setInputValue}
      />
      <ChangeCountInput
        row={row}
        inputValue={inputValue}
        setInputValue={setInputValue}
      />
      <ChangeCountButton
        row={row}
        action="increment"
        inputValue={inputValue}
        setInputValue={setInputValue}
      />
    </div>
  );
};

const RemoveCart = ({ row }) => {
  const dispatch = useDispatch();
  const handleRemoveItem = () => {
    dispatch(removeItem(row.original));
    toast("Item removed from cart", {
      description: `${row.original.name} has been removed from your cart.`,
      duration: 2000,
      icon: "🗑️",
    });
    console.log("Removing item:", row.original.id);
  };

  return <RemoveButton handleRemoveItem={handleRemoveItem} />;
};

const DataTable = ({ data, columnsData, expandedRowId, setExpandedRowId }) => {
  const dispatch = useDispatch();
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    data: data || [],
    columns: columnsData || [],
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      rowSelection,
    },
  });

  // Debug: Kiểm tra data và columns
  useEffect(() => {
    console.log("Data:", data);
    console.log("Columns:", columnsData);
  }, [data, columnsData]);

  return (
    <>
      <Table className="w-full table-auto">
        <TableHeader className="">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="bg-gray-50 border-b">
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} className="text-center">
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <>
              <TableRow
                key={row.id}
                className="hover:bg-gray-100 border-b last:border-0"
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="p-4">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
              {(row.getIsSelected() || expandedRowId === row.original.id) && (
                <TableRow>
                  <TableCell colSpan={columnsData.length}>
                    <div className="p-3 bg-gray-50 border rounded mt-2">
                      <h3 className="font-semibold mb-2">Order Items</h3>
                      {row.original.items && row.original.items.length > 0 ? (
                        <table className="w-full border">
                          <thead>
                            <tr className="bg-gray-200">
                              <th className="p-2 border">Số thứ tự</th>
                              <th className="p-2 border">Tên sản phẩm</th>
                              <th className="p-2 border">Số lượng</th>
                              <th className="p-2 border">Đơn giá</th>
                              <th className="p-2 border">Tổng tiền</th>
                            </tr>
                          </thead>
                          <tbody>
                            {row.original.items.map((item, index) => (
                              <tr key={item.id || index}>
                                <td className="p-2 border">{index + 1}</td>
                                <td className="p-2 border">{item.productName || "Unknown"}</td>
                                <td className="p-2 border">{item.count || 0}</td>
                                <td className="p-2 border">
                                  ${item.price?.toFixed(2) || "0.00"}
                                </td>
                                <td className="p-2 border">
                                  ${((item.price || 0) * (item.count || 0)).toFixed(2)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <p className="text-gray-500">No items in this order.</p>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </>
          ))}
        </TableBody>
      </Table>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2 flex flex-col gap-5">
          <TotalSelected rowSelections={table.getFilteredSelectedRowModel().rows} />
          <Button
            variant="destructive"
            size="sm"
            onClick={() => {
              toast("Đang làm, chờ xíu!");
            }}
          >
            Check Out
          </Button>
        </div>
      </div>
    </>
  );
};

export default DataTable;