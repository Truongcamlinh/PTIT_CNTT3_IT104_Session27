import { Link } from "react-router-dom";
export type Product = {
    id: number;
    name: string;
    price: number;
    description: string;
    detail: string;
    image: string;
};

export const products: Product[] = [
    {
        id: 1,
        name: "Laptop Dell XPS 13",
        price: 30000000,
        description: "Laptop mỏng nhẹ, hiệu năng cao.",
        detail: "Dell XPS 13 trang bị màn hình InfinityEdge, bộ vi xử lý Intel thế hệ 12, RAM 16GB. Phù hợp cho lập trình, thiết kế đồ họa và công việc văn phòng.",
        image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_2__5_2_1_1.jpg",
    },
    {
        id: 2,
        name: "iPhone 15 Pro",
        price: 28000000,
        description: "Smartphone cao cấp của Apple.",
        detail: "iPhone 15 Pro sở hữu chip A17 Bionic, camera cải tiến, màn hình Super Retina XDR. Mang lại trải nghiệm mượt mà và chụp ảnh sắc nét.",
        image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_2__5_2_1_1.jpg",
    },
    {
        id: 3,
        name: "Samsung Galaxy S23",
        price: 25000000,
        description: "Flagship Android mạnh mẽ.",
        detail: "Galaxy S23 có màn hình Dynamic AMOLED 2X, chip Snapdragon 8 Gen 2, camera zoom quang học 10x. Thiết kế hiện đại, pin bền bỉ.",
        image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_2__5_2_1_1.jpg",
    },
    {
        id: 4,
        name: "Sony WH-1000XM5",
        price: 9000000,
        description: "Tai nghe chống ồn hàng đầu.",
        detail: "Sony WH-1000XM5 mang lại trải nghiệm âm thanh Hi-Res, công nghệ chống ồn chủ động thế hệ mới, thời lượng pin lên đến 30 giờ.",
        image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_2__5_2_1_1.jpg",
    },
    {
        id: 5,
        name: "Apple Watch Series 9",
        price: 12000000,
        description: "Đồng hồ thông minh hiện đại.",
        detail: "Apple Watch Series 9 có cảm biến sức khỏe tiên tiến, hỗ trợ nhiều chế độ tập luyện, tích hợp Siri nhanh chóng và pin được tối ưu.",
        image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_2__5_2_1_1.jpg",
    },
];

const ProductList = () => {
    return (
        <div style={{ padding: "20px" }}>
            <h1>Danh sách sản phẩm</h1>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "20px",
                    marginTop: "20px",
                }}
            >
                {products.map((product) => (
                    <div
                        key={product.id}
                        style={{
                            border: "1px solid #ddd",
                            borderRadius: "8px",
                            padding: "15px",
                            textAlign: "center",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                        }}
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            style={{ width: "100%", borderRadius: "8px" }}
                        />
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                        <p style={{ fontWeight: "bold", color: "green" }}>
                            {product.price.toLocaleString()} VND
                        </p>
                        <Link to={`/products/${product.id}`}>Xem chi tiết</Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
