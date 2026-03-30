import React from 'react';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import styles from './shared.module.css';

export default function LienHe() {
    return (
        <Layout title="Liên hệ">
            <main className={clsx('container', styles.pageContainer)}>
                <h1 className={styles.pageTitle}>Liên Hệ Với Hảo Hảo</h1>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
                    <img
                        src="https://acecookvietnam.vn/wp-content/uploads/2017/11/Lien-he.jpg"
                        alt="Liên hệ Acecook"
                        style={{ borderRadius: '20px', width: '100%', maxWidth: '800px', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}
                    />

                    <div style={{ textAlign: 'left', maxWidth: '800px', width: '100%', padding: '2rem', background: 'var(--ifm-background-surface-color)', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ color: 'var(--ifm-color-primary)', fontSize: '1.5rem', marginBottom: '1rem' }}>
                            Công ty Cổ phần Acecook Việt Nam
                        </h3>
                        <p style={{ fontSize: '1.1rem' }}><strong>Hotline CSKH:</strong> <span style={{ color: 'var(--ifm-color-primary)', fontWeight: 'bold' }}>1900 2088</span></p>
                        <p style={{ fontSize: '1.1rem' }}><strong>Email:</strong> cskh@acecookvietnam.com</p>
                        <p style={{ fontSize: '1.1rem' }}><strong>Địa chỉ:</strong> Lô số II-3, Đường số 11, Nhóm CN II, KCN Tân Bình, Phường Tây Thạnh, Quận Tân Phú, TP. Hồ Chí Minh</p>
                        <button className={styles.buyButton} style={{ width: 'auto', marginTop: '1.5rem' }}>Gửi Yêu Cầu Hỗ Trợ</button>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
