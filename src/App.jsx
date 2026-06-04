import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Products from "./pages/Products";
import Signup from './pages/Signup';
import Login from './pages/Login';
import Settings from './pages/Settings';
import PageNotFound from './pages/PageNotFound';
import AppLayout from "./ui/AppLayout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Product from "./pages/Product";
import { Toaster } from "react-hot-toast";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import ProductDetails from "./features/Products/ProductDetails";
import ProtectedRoute from "./ui/ProtectedRoute";
import Account from "./pages/Account";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { SearchProvider } from "./context/SearchContext";
import { CartProvider } from "./context/CartContext";
import CartPage from "./pages/CartPage";
import ShopByCategory from './pages/ShopByCategory';
// import BeautyCategory from "./features/Categories/BeautyCategory";
import ProductCategory from "./features/Categories/ProductCategory";

function App() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000
      }
    }
  })

  const theme = createTheme({
    colorSchemes: {
      dark: true,
    },
  });


  return (
    <CartProvider>
      <SearchProvider>
        <QueryClientProvider client={queryClient}>
          <ReactQueryDevtools initialIsOpen={false}></ReactQueryDevtools>
          <ThemeProvider theme={theme}>
            <BrowserRouter>
              <Routes>
                <Route element={<ProtectedRoute>
                  <AppLayout></AppLayout>
                </ProtectedRoute>}>
                  <Route index element={<Navigate replace to="dashboard" />}></Route>
                  <Route path="dashboard" element={<Dashboard></Dashboard>}></Route>
                  <Route path="products" element={<Products></Products>}></Route>
                  <Route path="products/:productId" element={<Product></Product>}></Route>
                  <Route path="cart" element={<CartPage></CartPage>}></Route>
                  <Route path="settings" element={<Settings></Settings>}></Route>
                  <Route path="account" element={<Account></Account>}></Route>
                  <Route path="addProduct" element={<AddProduct></AddProduct>}></Route>
                  <Route path="editProduct" element={<EditProduct></EditProduct>}></Route>
                  <Route path="Shopbycategory" element={<ShopByCategory></ShopByCategory>}></Route>
                  <Route path="Shopbycategory/:category" element={<ProductCategory></ProductCategory>}></Route>
                </Route>

                <Route path="login" element={<Login></Login>}></Route>
                <Route path="signup" element={<Signup></Signup>}></Route>
                <Route path="*" element={<PageNotFound></PageNotFound>}></Route>
              </Routes>
            </BrowserRouter>
            <Toaster
              position="top-center"
              // gutter={12}
              containerStyle={{ margin: "2rem" }}
              toastOptions={{
                success: { duration: 3000 },
                error: {
                  duration: 3000
                },
                style: {
                  fontSize: "1rem",
                  maxWidth: "18rem",
                  padding: "1rem 3rem",
                  backgroundColor: "white",
                  color: "GrayText"
                }
              }}></Toaster>
          </ThemeProvider>
        </QueryClientProvider>
      </SearchProvider>
    </CartProvider>
  )
}

export default App
