import axios from "axios"
export async function getAllProducts() {
    try {
        const { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/products');
        return data.data;
    } catch (error) {
        return [];
    }
}

//Categories
export async function getAllCategories() {
    try {
        const { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/categories');
        return data.data;
    } catch (error) {
        return [];
    }
}

//Brands
export async function getAllBrands() {
    try {
        const { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/brands');
        return data.data;
    } catch (error) {
        return [];
    }
}



// جلب تفاصيل منتج واحد بناءً على الـ ID
export async function getProductDetails(id: string) {
    try {
        const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
        return data.data;
    } catch (error) {
        console.error("Error fetching product details:", error);
        return null;
    }
}



export async function getFilteredProducts(filterType: 'category' | 'brand', id: string) {
    try {
        
        const url = `https://ecommerce.routemisr.com/api/v1/products?${filterType}=${id}`;
        const { data } = await axios.get(url);
        return data.data;
    } catch (error) {
        console.error("Filter error:", error);
        return [];
    }
}