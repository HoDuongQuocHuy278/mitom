import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner, mounted && styles.heroMounted)}>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <h1 className={clsx('hero__title', styles.heroTitle)}>{siteConfig.title}</h1>
        <p className={clsx('hero__subtitle', styles.heroSubtitle)}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/gioi-thieu-san-pham">
            Khám Phá Hương Vị Ngay 🍜
          </Link>
        </div>
      </div>
      <div className={styles.heroBackground}></div>
      <div className={styles.heroImageWrapper}>
        <img src="https://file.hstatic.net/200000001097/file/logo_haohao_49f05fde8eaf4a2489e2c6509f6e520f.png" alt="Hảo Hảo" className={styles.floatingNoodle} />
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Trang chủ`}
      description="Giới thiệu Mì Hảo Hảo - Thương hiệu mì quốc dân, chuẩn vị Nhật Bản">
      <HomepageHeader />
      <main>
        <div className={styles.mainFeatures}>
          <div className="container">
            <div className="row text--center">
              <div className="col col--4">
                <div className={styles.featureItem}>
                  <h3>Sợi dai thơm lừng</h3>
                  <p>Mỗi vắt mì được chiên trên dây chuyền Nhật Bản, giòn rụm và đậm đà.</p>
                </div>
              </div>
              <div className="col col--4">
                <div className={styles.featureItem}>
                  <h3>Nước dùng chua cay</h3>
                  <p>Hương vị đi vào huyền thoại, là linh hồn của Mì Hảo Hảo Tôm Chua Cay.</p>
                </div>
              </div>
              <div className="col col--4">
                <div className={styles.featureItem}>
                  <h3>Sản phẩm quốc dân</h3>
                  <p>Dễ dàng tìm mua, chuẩn bị nhanh gọn, đồng hành cùng bạn mọi nơi.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
