import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Mì Hảo Hảo',
  tagline: 'Thương hiệu mì quốc dân, chuẩn vị Nhật Bản',
  favicon: 'https://file.hstatic.net/200000001097/file/logo_haohao_49f05fde8eaf4a2489e2c6509f6e520f.png',
  url: 'https://hoduongquochuy278.github.io',
  baseUrl: '/GreenEduMap-DTUDZ-documents/',
  organizationName: 'HoDuongQuocHuy278',
  projectName: 'GreenEduMap-DTUDZ-documents',
  trailingSlash: true,
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  deploymentBranch: 'gh-pages',
  i18n: {
    defaultLocale: 'vi',
    locales: ['vi'],
  },
  presets: [
    [
      'classic',
      {
        docs: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    metadata: [{ name: 'keywords', content: 'smart city, urban monitoring, AI, IoT, city management' }],
    image: 'img/Banner.png',
    navbar: {
      title: 'Mì Hảo Hảo',
      logo: {
        alt: 'Hảo Hảo Logo',
        src: 'https://file.hstatic.net/200000001097/file/logo_haohao_49f05fde8eaf4a2489e2c6509f6e520f.png',
      },
      items: [
        { to: '/gioi-thieu-san-pham', label: 'Giới thiệu', position: 'left' },
        { to: '/thong-tin-san-pham', label: 'Sản phẩm', position: 'left' },
        { to: '/nhom-nha-san-xuat', label: 'Nhà sản xuất', position: 'left' },
        { to: '/danh-muc-ban', label: 'Danh mục bán', position: 'left' },
        { to: '/lien-he', label: 'Liên hệ', position: 'left' },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/HoDuongQuocHuy278/GreenEduMap-DTUDZ-documents',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Về Hảo Hảo',
          items: [
            {
              label: 'Giới thiệu sản phẩm',
              to: '/gioi-thieu-san-pham',
            },
            {
              label: 'Thông tin sản phẩm',
              to: '/thong-tin-san-pham',
            },
          ],
        },
        {
          title: 'Nơi Bán & Thông Tin Mua Hàng',
          items: [
            {
              label: 'Danh mục bán',
              to: '/danh-muc-ban',
            },
            {
              label: 'Liên hệ',
              to: '/lien-he',
            },
          ],
        },
        {
          title: 'Trụ Sở',
          items: [
            {
              label: 'Nhóm nhà sản xuất',
              to: '/nhom-nha-san-xuat',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Công ty Cổ phần Acecook Việt Nam. Dự án thiết kế giới thiệu.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
