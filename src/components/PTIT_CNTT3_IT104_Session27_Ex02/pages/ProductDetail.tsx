import { useParams, Link } from "react-router-dom";
import { products } from "./ProductList";

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find((p) => p.id === Number(id));

    if (!product) {
        return (
            <div style={{ padding: "20px" }}>
                <h1>Sản phẩm không tồn tại.</h1>
                <Link to="/products">Quay lại danh sách sản phẩm</Link>
            </div>
        );
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>{product.name}</h1>
            <img
                src={product.image}
                alt={product.name}
                style={{ width: "400px", borderRadius: "8px" }}
            />
            <p style={{ fontSize: "18px", color: "green", fontWeight: "bold" }}>
                {product.price.toLocaleString()} VND
            </p>
            <p>{product.detail}</p>
            <br />
            <Link to="/products">⬅ Quay lại danh sách sản phẩm</Link>
        </div>
    );
};

export default ProductDetail;
