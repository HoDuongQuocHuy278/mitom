import React from 'react';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import styles from './shared.module.css';

export default function GioiThieuSanPham() {
    return (
        <Layout title="Giới thiệu sản phẩm">
            <main className={clsx('container', styles.pageContainer)}>
                <h1 className={styles.pageTitle}>Về Mì Hảo Hảo</h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '3rem' }}>
                    Ra đời từ năm 2000, Mì Hảo Hảo với thông điệp "Phục vụ hạnh phúc" không ngừng mang tới những bữa ăn đậm đà, an toàn và đầy yêu thương cho hàng triệu gia đình Việt Nam.
                </p>

                <div className={styles.imageGrid}>
                    <div className={styles.imageCard}>
                        <img src="https://acecookvietnam.vn/wp-content/uploads/2017/07/Lich-_Su_Phat_Trien_1_2.jpg" alt="Lịch Sử Hình Thành" />
                        <div className={styles.imageCardContent}>
                            <h3>Khai sinh huyền thoại (2000)</h3>
                            <p>Chính thức tung gói mì Tôm chua cay huyền thoại, chiếm lĩnh vị giác người Việt.</p>
                        </div>
                    </div>
                    <div className={styles.imageCard}>
                        <img src="https://acecookvietnam.vn/wp-content/uploads/2017/07/Tam-nhin-Su-menh.jpg" alt="Sứ mệnh" />
                        <div className={styles.imageCardContent}>
                            <h3>Sứ mệnh vì cộng đồng</h3>
                            <p>Cung cấp bữa ăn tiện lợi, chất lượng cao mang lại sự tiện ích và an tâm tối đa.</p>
                        </div>
                    </div>
                    <div className={styles.imageCard}>
                        <img src="https://acecookvietnam.vn/wp-content/uploads/2017/07/korea.jpg" alt="Thương hiệu toàn cầu" />
                        <div className={styles.imageCardContent}>
                            <h3>Vươn tầm thế giới</h3>
                            <p>Xác lập danh tiếng vang dội và xuất khẩu đi hàng chục quốc gia khắp năm châu.</p>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
