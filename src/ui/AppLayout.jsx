import { Outlet } from "react-router-dom"
import DrawerAndAppBar from "./DrawerAndAppBar"
import ToggleColorMode from "./ToggleColorMode"

function AppLayout() {
    return (
        <div>
            <DrawerAndAppBar>
                <Outlet></Outlet>
            </DrawerAndAppBar>
        </div>
    )
}

export default AppLayout
