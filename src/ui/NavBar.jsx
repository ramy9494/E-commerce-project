import * as React from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Avatar from '@mui/material/Avatar';
import AdbIcon from '@mui/icons-material/Adb';
import Search from './Search';
import Typography from '@mui/material/Typography';
import Logo from './Logo';
import { red } from '@mui/material/colors';
import { HiArrowLeftOnRectangle, HiCurrencyDollar, HiMiniUser, HiOutlineCurrencyDollar, HiOutlineShoppingCart, HiOutlineTableCells, HiShoppingCart, HiTableCells } from 'react-icons/hi2';
import { Link, NavLink, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useLogout } from '../features/Authentication/useLogout';
import { useUser } from '../features/Authentication/useUser';
import { HiChartPie } from 'react-icons/hi2';
// import DarkModeToogle from './DarkModeToogle';
import ToggleColorMode from './ToggleColorMode';
import { HiMiniShoppingCart } from 'react-icons/hi2';

function NavBar() {
    const pages = ['Products', 'Pricing', 'Blog'];
    const settings = ['Account', 'Dashboard', 'Logout'];
    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);  
    const [currentPage, setCurrentPage] = React.useState("");
    // const [searchParams] = useSearchParams();
    // const page = searchParams.get('key');
    // console.log(Object.fromEntries(searchParams.entries()))
    const location = useLocation();
    // console.log(location.pathname); // Path only
    const navigate = useNavigate();

    const { logout, isLoggingOut } = useLogout();
    const { user } = useUser();
    const {  user_metadata: { avatar } } = user;
    // console.log(user)
    
    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseNavMenu = (page) => {
        // setCurrentPage(page);
        setAnchorElNav(null);
        // console.log(currentPage)
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    return (
        <>
            {/* <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} /> */}
            {/* <Typography
                variant="h6"
                noWrap
                component="a"
                href="#app-bar-with-responsive-menu"
                sx={{
                    mr: 2,
                    display: { xs: 'none', md: 'flex' },
                    fontFamily: 'monospace',
                    fontWeight: 700,
                    letterSpacing: '.3rem',
                    color: 'inherit',
                    textDecoration: 'none',
                }}
            >
                LOGO
            </Typography> */}
            <Logo></Logo>

            {/* <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                <IconButton
                    size="large"
                    aria-label="account of current user"
                    aria-controls="menu-appbar"
                    aria-haspopup="true"
                    onClick={handleOpenNavMenu}
                    color="inherit"
                >
                    <MenuIcon />
                </IconButton>
                <Menu
                    id="menu-appbar"
                    anchorEl={anchorElNav}
                    anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'left',
                    }}
                    keepMounted
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'left',
                    }}
                    open={Boolean(anchorElNav)}
                    onClose={handleCloseNavMenu}
                    sx={{ display: { xs: 'block', md: 'none' } }}
                >
                    {pages.map((page) => (
                        <MenuItem key={page} onClick={handleCloseNavMenu}>
                            <Typography sx={{ textAlign: 'center' }}>{page}</Typography>
                        </MenuItem>
                    ))}
                </Menu>
            </Box> 
            
            <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
            <Typography
                variant="h5"
                noWrap
                component="a"
                href="#app-bar-with-responsive-menu"
                sx={{
                    mr: 2,
                    display: { xs: 'flex', md: 'none' },
                    flexGrow: 1,
                    fontFamily: 'monospace',
                    fontWeight: 700,
                    letterSpacing: '.3rem',
                    color: 'inherit',
                    textDecoration: 'none',
                }}
            >
                LOGO
            </Typography> */}
            
            {/* <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }}}>
                {pages.map((page) => (
                    <Button
                        key={page}
                        onClick={() => {
                            handleCloseNavMenu(page);
                            setCurrentPage(page);
                            navigate(`/${page}`)
                            // console.log(page)
                        }}
                        // href={`/${page}`}
                        onBlur={() => setCurrentPage("")}
                        sx={{
                        my: 2,
                        mx: 1,
                        color: 'white',
                        bgcolor: page === currentPage ? 'white' : 'transparent',
                        color: page === currentPage ? 'info.main' : 'white',
                        display: 'block',
                        "&:hover": { bgcolor: 'white', color: 'info.main' },
                        alignItems: "center",
                        fontSize: "1rem"
                        }}
                    >
                        {page}
                    </Button>
                ))}
            </Box> */}

            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            </Box>
            {/* <DarkModeToogle></DarkModeToogle> */}

            {/* <IconButton onClick={() => navigate("/cart")}>
                <HiMiniShoppingCart size={"1.3rem"} color="white"></HiMiniShoppingCart>
                </IconButton> */}


            <Box sx={{ flexGrow: 0, display: { xs: 'flex', md: 'flex' } }}>
                {location.pathname === "/Products" ? <Search></Search> : ""}

                <ToggleColorMode></ToggleColorMode>

                <Tooltip title="Open settings">
                    <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                        {!avatar ? <Avatar alt={user.email} src="/static/images/avatar/2.jpg" /> :
                            <Avatar alt={user.email} src={`${avatar}`} />}
                    </IconButton>
                </Tooltip>
                <Menu
                    sx={{ mt: '45px' }}
                    id="menu-appbar"
                    anchorEl={anchorElUser}
                    anchorOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                    keepMounted
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                    open={Boolean(anchorElUser)}
                    onClose={handleCloseUserMenu}
                >
                    {settings.map((setting) => (
                        <MenuItem key={setting} onClick={handleCloseUserMenu}>
                            {/* <Typography sx={{ textAlign: 'center' }}>{setting}</Typography> */}
                            {setting === "Logout" ? <Button onClick={() => logout()} disabled={isLoggingOut}><HiArrowLeftOnRectangle size={25}></HiArrowLeftOnRectangle>&nbsp;&nbsp;{setting}</Button> :
                                setting === "Account" ? <Button onClick={() => navigate('/account')}><HiMiniUser size={25}></HiMiniUser>&nbsp;&nbsp;{setting}</Button> :
                                    setting === "Dashboard" ? <Button onClick={() => navigate('/')}><HiChartPie size={25}></HiChartPie>&nbsp;&nbsp;{setting}</Button>:
                                    <Button>{setting}</Button>}
                        </MenuItem>
                        
                    ))}
                </Menu>
            </Box>
        </>
    )
}

export default NavBar
