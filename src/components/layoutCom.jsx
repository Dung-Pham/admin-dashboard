import { Button } from "@/components/ui/button"
import { IconShoppingCart, IconShoppingCartFilled } from "@tabler/icons-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar"
import { toast } from "sonner";
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../features/authSlice';
import { getCart } from '../services/cartService';
import { useEffect } from 'react';
export const Headers = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    const { items, loading, error } = useSelector((state) => state.cart);

    useEffect(() => {
      dispatch(getCart('mAoxNrZjyGbzsWB9ZDVLpITSX473')); // Replace 'uid' with the actual user ID
      console.log('Fetching cart data...');

    }, [dispatch]);
    // Function to handle showing more items in the cart
    const handleShowMore = () => {
        // Logic to show more items can be implemented here
        console.log("Show more items clicked");
        navigate('/cart'); // Navigate to the cart page
    };
    console.log('Cart Itemsssss Check from header:', items);

    const handleLogout = () => {
        dispatch(logout()); // Dispatch logout action to clear auth state
        // Clear the authentication state and redirect to login page
        navigate('/login');
    };

    if (loading) return <div>Loading cart...</div>;
    if (error) return <div>Error: {error}</div>;


    return (
        <header className="w-full p-5 fixed top-0 left-0 flex justify-between items-center bg-blue-50 shadow-md z-50">
            <Link to ='/'><h1 className="text-2xl font-bold">Shopping Cart</h1></Link>
            <nav className="flex items-center space-x-4">

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm" >
                      <IconShoppingCartFilled/> {items.length} Items
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent  align="end" className='w-80 p-0 max-h-100 overflow-hidden'>
                    <ScrollArea className="w-full rounded-md border bg-white overflow-auto h-80">
                      <div className="p-4 relative">
                        <h4 className="mb-4 text-sm leading-none font-medium " >Items</h4>
                        {items.map((tag,key) => (
                          <React.Fragment key={key}>
                            <div className="text-sm">Name: {tag.name}</div>
                            <div className="text-sm">Price: {tag.price}</div>
                            <div className="text-sm">Count: {tag.count}</div>
                            <Separator className="my-4" />
                          </React.Fragment>
                        ))}
                        <div className="w-full h-fit bg-blue-50 border fixed bottom-0 left-0 justify-end flex">
                          <Button variant="outline" size="sm" className="w-20" onClick={handleShowMore}>
                            Show more
                          </Button>
                        </div>
                      </div>
                    </ScrollArea>
                  </PopoverContent>
                </Popover>

              { isAuthenticated ?
                <>
                  <Avatar className="mr-4" onClick={() => toast("Avatar clicked")}>
                    <AvatarImage src="https://github.com/shadcn.png" alt="User Avatar" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <Button variant="outline" size="sm" onClick={handleLogout}>
                    Logout
                  </Button>
                </>
                : <Button variant="outline" size="sm" onClick={() => navigate('/login')}>
                  Login
                </Button>
              }
            </nav>
        </header>
    );
}
