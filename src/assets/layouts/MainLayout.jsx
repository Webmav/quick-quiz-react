import { Outlet, ScrollRestoration } from 'react-router-dom';

import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function MainLayout() {
    return(
        <>
            <NavBar />
                <Outlet />
                <ScrollRestoration />
            <Footer />
        </>
    )
}