import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const sampleProducts = [
    { id: 1, name: "iPhone 14 Pro" },
    { id: 2, name: "Samsung Galaxy S23" },
    { id: 3, name: "Xiaomi 13" },
    { id: 4, name: "Oppo Reno 10" },
    { id: 5, name: "MacBook Air M2" },
];

const ProductList = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [keyword, setKeyword] = useState("");
    useEffect(() => {
        const searchValue = searchParams.get("search") || "";
        setKeyword(searchValue);
    }, [searchParams]);

    const handleSearch = () => {
        if (keyword.trim()) {
            setSearchParams({ search: keyword });
        } else {
            setSearchParams({});
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Danh sách sản phẩm</h1>
            <div style={{ marginBottom: "15px" }}>
                <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Nhập từ khóa..."
                    style={{ padding: "8px", marginRight: "8px" }}
                />
                <button onClick={handleSearch}>Search</button>
            </div>
            <ul>
                {sampleProducts.map((p) => (
                    <li key={p.id}>{p.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default ProductList;
