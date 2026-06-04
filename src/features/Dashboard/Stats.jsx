import { HiOutlineComputerDesktop, HiOutlineDevicePhoneMobile, HiOutlineShoppingBag, HiOutlineSparkles, HiOutlineWrenchScrewdriver } from "react-icons/hi2"
import Stat from "./Stat"
import { useProducts } from "../Products/useProducts";
import { useAllProducts } from "../Products/useAllProducts";

function Stats() {
    const { isLoading, products, limit } = useAllProducts();
    // console.log(products)
    const groceries = products?.filter(product => product.category === "groceries").length;
    const beatuies= products?.filter(product => product.category === "beauty").length;
    const kitchenAccessories = products?.filter(product => product.category === "kitchen-accessories").length;
    const laptops = products?.filter(product => product.category === "laptops").length;
    // console.log(beautyNum)

    return (
        <>
            <Stat icon={<HiOutlineSparkles />} color='sienna' title='Beauty' value={beatuies}></Stat>
            <Stat icon={<HiOutlineShoppingBag />} color='#c68af2' title='Groceries' value={groceries}></Stat>
            <Stat icon={<HiOutlineWrenchScrewdriver />} color='red' title='kitchen-accessories' value={kitchenAccessories}></Stat>
            <Stat icon={<HiOutlineComputerDesktop />} color='green' title='Laptops' value={laptops}></Stat>
        </>
    )
}

export default Stats
