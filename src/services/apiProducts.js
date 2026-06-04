import { PAGE_SIZE } from "../utils/constants";

export async function getProducts({ filter, sortBy, page }) {
    // console.log(sortBy)
    let query = await fetch('https://dummyjson.com/products?limit=100')
        .then(res => res.json())
    // .then(console.log);
    // console.log(query.limit)

    let { products, error, limit } = query;
    ///////////////////////            S E R V E R    S I D E     F I L T E R I N G                    ////////////////////

    if (filter !== null) products = products.filter(product => product[`${filter.field}`] === filter.value)
    // console.log(products)
    // console.log(products[8][`${filter.field}`])

    ///////////////////////            S E R V E R    S I D E     S O R T I N G                    ////////////////////

    if (sortBy !== null) products = products.sort((a, b) => (a[sortBy.field] - b[sortBy.field]) * sortBy.modifier);
    // console.log(products)

    if (page) products = products.slice(((page - 1) * PAGE_SIZE), (((page - 1) * PAGE_SIZE)) + PAGE_SIZE)
    // console.log(products)

    if (error) throw new Error("Products Can't be found");
    return { products, limit };
}

export async function deleteProduct(id) {
    await fetch(`https://dummyjson.com/products/${id}`, { method: 'DELETE', })
        .then(res => res.json())
        .then(console.log);
}

export async function addProductApi(newProduct) {
    // const { title, category, price,discount,description } = {newProduct};
    let query = fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
            // title: { title },
            // category:  {category} ,
            // price: { price },
            // discount: { discount },
            // description: { description }
            /* other product data */
            newProduct
        )
    })
        .then(res => res.json())
        .then(console.log);
    const { data, error } = query;
    if (error) throw new Error("Product Can't be added");
    // console.error(error);
    // return (data);
}

export async function editProduct(data) {
    // console.log(data)
    const id = data.id;

    /* updating title of product with id 1 */
    await fetch(`https://dummyjson.com/products/${id}`, {
        method: 'PUT', /* or PATCH */
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data })
    })
        .then(res => res.json())
        .then(console.log);
}

export async function getProduct(productId) {
    let product = await fetch(`https://dummyjson.com/products/${productId}`)
        .then(res => res.json())
    // .then(console.log);
    // console.log(product)

    return product;
}

export async function searchProduct(input) {
    if (!input) return;
    let {products} = await fetch(`https://dummyjson.com/products/search?q=${input}`)
    .then(res => res.json())
    // .then(console.log);
    // console.log(input)
    // console.log(products)
    return products;
}

export async function getAllProducts() {
    let query = await fetch('https://dummyjson.com/products?limit=100')
        .then(res => res.json())
    // .then(console.log);
    // console.log(query.limit)

    let { products, error, limit } = query;

    return { products, limit };
}

export async function getProductsByCategory(category) {
    let { products } = await fetch(`https://dummyjson.com/products/category/${category}`)
        .then(res => res.json())
    // .then(console.log);
    return products;
}