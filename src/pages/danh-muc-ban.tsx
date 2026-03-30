import React from 'react';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import styles from './shared.module.css';

const products = [
    {
        id: 1,
        name: 'Mì Hảo Hảo Tôm Chua Cay',
        price: '4.500 VNĐ',
        image: 'https://file.hstatic.net/200000001097/file/hh_tom_chua_cay_1.png',
    },
    {
        id: 2,
        name: 'Mì Hảo Hảo Chay Hương Rau Nấm',
        price: '4.500 VNĐ',
        image: 'https://cdn.tgdd.vn/Products/Images/2565/304192/bhx/mi-chay-huong-vi-rau-nam-hao-hao-goi-74g-202303251717382604.jpg',
    },
    {
        id: 3,
        name: 'Mì Xào Hảo Hảo Tôm Hành',
        price: '5.000 VNĐ',
        image: 'https://cdn.tgdd.vn/Products/Images/2565/76536/bhx/thung-30-goi-mi-xao-hao-hao-huong-vi-tom-hanh-75g-202303031023249071.jpg',
    },
    {
        id: 4,
        name: 'Handy Hảo Hảo Tôm Chua Cay',
        price: '8.000 VNĐ',
        image: 'https://cdn.tgdd.vn/Products/Images/2565/76537/bhx/mi-ly-handy-hao-hao-tom-chua-cay-67g-202212081504266155.jpg',
    },
    {
        id: 5,
        name: 'Mì Hảo Hảo Sườn Heo Tỏi Phi',
        price: '4.500 VNĐ',
        image: 'https://cdn.tgdd.vn/Products/Images/2565/76508/bhx/mi-hao-hao-suon-heo-toi-phi-goi-73g-202403160824106560.png',
    },
    {
        id: 6,
        name: 'Mì Hảo Hảo Lẩu Kim Chi',
        price: '4.500 VNĐ',
        image: 'https://cdn.tgdd.vn/Products/Images/2565/304191/bhx/mi-hao-hao-lau-kim-chi-han-quoc-goi-75g-202303251717208929.jpg',
    }
];

export default function DanhMucBan() {
    return (
        <Layout title="Danh mục bán">
            <main className={clsx('container', styles.pageContainer)}>
                <h1 className={styles.pageTitle}>Danh Mục Sản Phẩm</h1>
                <div className={styles.productGrid}>
                    {products.map(p => (
                        <div key={p.id} className={styles.productCard}>
                            <div className={styles.productImageWrapper}>
                                <img src={p.image} alt={p.name} className={styles.productImage} />
                            </div>
                            <h3 className={styles.productName}>{p.name}</h3>
                            <p className={styles.productPrice}>{p.price}</p>
                            <button className={styles.buyButton}>Xem chi tiết</button>
                        </div>
                    ))}
                </div>
            </main>
        </Layout>
    );
}
