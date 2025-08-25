import { Outlet} from "react-router-dom"
import Navigation from "./Navigation"
import { Footer } from "./Footer"



export const SharedLayout=()=>{
    return(<>
        <Navigation/>
        <Outlet/>
        <Footer/>
        </>
    )
}