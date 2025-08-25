import axios from "axios";

const BASE_URL="https://api.oneshop.click/api"

axios.defaults.baseURL=BASE_URL;

export const getProducts=async()=>{
    const response=await axios.get("/products")
    console.log("response",response.data)
    return response.data    
}