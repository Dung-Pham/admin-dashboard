import { getAllProducts } from "../../services/productService";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import imgTest from '../../assests/imgs/products/image Product.png';
import DataTable from '../../components/tableCom/data-table'
import { Checkbox } from "@/components/ui/checkbox"
import {RemoveProduct} from '../../components/admin/products/product-cards'
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
const ProductsPage = () =>{
const navigate = useNavigate();

  const columns = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "product",
      header: "PRODUCT",
      cell: ({ row }) => (
        <div
          onClick={() => navigate(`${row.original.id}`)}
          className="flex items-center space-x-2 hover:underline cursor-pointer"
        >
          <img src={imgTest} alt={row.original.name} className="h-30 w-30 rounded" />
          <span>{row.original.name}</span>
        </div>
      ),
    },

    // {
    //   accessorKey: "inventory",
    //   header: "Inventory",
    // },

    {
      accessorKey: "price",
      header: "Price",
    },
    // {
    //   accessorKey: "count",
    //   header: "Count",
    //   cell: ({ row }) => (
    //     <ChangeCount row={row} />
    //   ),
    // },
    // {
    //   accessorKey: "totalPrice",
    //   header: "Total Price",
    //   cell: ({ row }) => `$${(row.original.price * row.original.count).toFixed(2)}`,
    // },
    {
      accessorKey: "id",
      header: "Actions",
      cell: ({ row }) => <RemoveProduct product={row.original}/>
    }
  ]

  const {products, loading, error} = useSelector((state) => state.products)
  console.log("ALL PRODUCT FROM PRODUCTPAGE, ", products);

  const dispatch = useDispatch()
  useEffect(() =>{
    try {
      dispatch(getAllProducts())
    } catch (error) {
      console.log('error fetch products from ProductsPage', error);
    }

  },[dispatch])

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>Error: {error}</div>;
  console.log("DAY LA PRODUCT LIST IN PRODUCTPAGE, ", products);

  return(
    <>
      <div className="flex flex-row justify-between">
        <h1>Products</h1>
        <Button onClick = {() =>navigate('add')}>Add Product</Button>
      </div>
      <div className=" flex flex-row flex-wrap gap-5">
        {/* --------------------Products management-------------------- */}
        <DataTable
          data = {products} columnsData = {columns}
        />

      </div>
    </>
  )
}

export default ProductsPage;