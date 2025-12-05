import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from 'antd';
import { AuthProvider } from '@/contexts/AuthContext';
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "CUI Inspection PWA",
    description: "Universal CUI Inspection Progressive Web App",
    manifest: "/manifest.json",
    themeColor: "#1677ff",
    viewport: {
        width: "device-width",
        initialScale: 1,
        maximumScale: 1,
        userScalable: false,
    },
    appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: "CUI Inspection",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <AntdRegistry>
                    <ConfigProvider
                        theme={{
                            token: {
                                colorPrimary: '#1677ff',
                                borderRadius: 8,
                                fontFamily: inter.style.fontFamily,
                            },
                            components: {
                                Button: {
                                    controlHeight: 40,
                                },
                                Input: {
                                    controlHeight: 40,
                                },
                            },
                        }}
                    >
                        <AuthProvider>
                            {children}
                        </AuthProvider>
                    </ConfigProvider>
                </AntdRegistry>
            </body>
        </html>
    );
}
