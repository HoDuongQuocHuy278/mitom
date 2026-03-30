import React from 'react';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import styles from './shared.module.css';

export default function ThongTinSanPham() {
    return (
        <Layout title="Thông tin sản phẩm">
            <main className={clsx('container', styles.pageContainer)}>
                <h1 className={styles.pageTitle}>Hương Vị Đặc Trưng</h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '3rem' }}>
                    Điều gì tạo nên sự khác biệt của Mì Hảo Hảo? Đó chính là sự kết hợp hoàn hảo giữa công nghệ Nhật Bản, sợi mì dai ngon và nước súp đậm đà trọn vị.
                </p>

                <div className={styles.imageGrid}>
                    <div className={styles.imageCard}>
                        <img src="https://acecookvietnam.vn/wp-content/uploads/2021/04/Bui-bui-soi-mi-Hao-Hao.jpg" alt="Sợi mì dai" />
                        <div className={styles.imageCardContent}>
                            <h3>Sợi Mì Dai Mướt</h3>
                            <p>Sợi mì được chiên trên hệ thống dầu hiện đại khép kín đạt tiêu chuẩn cao nhất.</p>
                        </div>
                    </div>
                    <div className={styles.imageCard}>
                        <img src="https://acecookvietnam.vn/wp-content/uploads/2017/07/Cong-nghe-nhat.jpg" alt="Thành phần gia vị" />
                        <div className={styles.imageCardContent}>
                            <h3>Công nghệ Nhật Bản</h3>
                            <p>Bảo chứng chất lượng an toàn tuyệt đối từ tập đoàn mẹ Nhật Bản.</p>
                        </div>
                    </div>
                    <div className={styles.imageCard}>
                        <img src="https://acecookvietnam.vn/wp-content/uploads/2021/04/Banner_TomChuaCay.jpg" alt="Nước dùng tôm" />
                        <div className={styles.imageCardContent}>
                            <h3>Nước dùng Tôm Chua Cay</h3>
                            <p>Chiết xuất từ hải sản tươi và các loại thảo mộc chua cay đặc trưng tạo ra thứ nước lẩu cực cuốn.</p>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
