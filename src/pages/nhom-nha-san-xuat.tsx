import React from 'react';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import styles from './shared.module.css';

const facilities = [
    {
        id: 1,
        name: 'Trụ sở & Nhà máy Hồ Chí Minh',
        desc: 'Lô số II-3, Đường số 11, Nhóm CN II, KCN Tân Bình, Phường Tây Thạnh, Quận Tân Phú.',
        image: 'https://acecookvietnam.vn/wp-content/uploads/2017/07/HCM-scaled.jpg'
    },
    {
        id: 2,
        name: 'Nhà máy Bắc Ninh',
        desc: 'Khu công nghiệp Tiên Sơn, Tỉnh Bắc Ninh. Phụ trách sản xuất và cung ứng khu vực miền Bắc.',
        image: 'https://acecookvietnam.vn/wp-content/uploads/2017/11/Bac-ninh-2.jpg'
    },
    {
        id: 3,
        name: 'Nhà máy Đà Nẵng',
        desc: 'KCN Liên Chiểu, Đà Nẵng. Cung cấp hàng hóa nội địa cho miền Trung năng động.',
        image: 'https://acecookvietnam.vn/wp-content/uploads/2017/11/Da-nang-scaled.jpg'
    },
    {
        id: 4,
        name: 'Nhà máy Vĩnh Long',
        desc: 'Cụm công nghiệp Phú An, Tỉnh Vĩnh Long. Nhà máy hiện đại đạt tiêu chuẩn Nhật Bản.',
        image: 'https://acecookvietnam.vn/wp-content/uploads/2017/11/Vinh-Long-scaled.jpg'
    }
];

export default function NhomNhaSanXuat() {
    return (
        <Layout title="Nhóm nhà sản xuất">
            <main className={clsx('container', styles.pageContainer)}>
                <h1 className={styles.pageTitle}>Nhóm Nhà Sản Xuất</h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                    Acecook Việt Nam tự hào sở hữu hệ thống nhà máy trải dài từ Bắc chí Nam,
                    luôn đảm bảo công nghệ sản xuất hiện đại bậc nhất, mang đến sợi mì tuyệt hảo.
                </p>
                <div className={styles.imageGrid}>
                    {facilities.map(f => (
                        <div key={f.id} className={styles.imageCard}>
                            <div style={{ overflow: 'hidden' }}>
                                <img src={f.image} alt={f.name} />
                            </div>
                            <div className={styles.imageCardContent}>
                                <h3>{f.name}</h3>
                                <p>{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </Layout>
    );
}
