import {useEffect, useState} from "react";

export default function FetchedData(){
    const [products, setProducts] = useState([]);

    async function fetchData() {
        const response = await fetch("https://dummyjson.com/products");
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            setProducts(data.products)
        }else {
            console.log(response)
        }
    }
    useEffect(()=>{
        fetchData()
    },[])


    const productList = products.map(item=>
        <div key={item.id} className="col-sm-4 col-md-3 text-center border p-2">
            <img src={item.thumbnail} alt=""/>
            <h5>{item.title}</h5>
            <p>{item.price}</p>
        </div>)


    return(<div className="container">
        <div className="row">
            {productList}
        </div>
    </div>)
}