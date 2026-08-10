import { Outfit } from "next/font/google";
import StoreProvider from '@/app/StoreProvider';
import NoSSRToaster from '@/components/NoSSRToaster';
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata = {
    title: "GoCart. - Shop smarter",
    description: "GoCart. - Shop smarter",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${outfit.className} antialiased`}>
                <script dangerouslySetInnerHTML={{ __html: `(function(){try{var html=document.documentElement;if(html){Array.prototype.slice.call(html.attributes).forEach(function(a){if(/^rtrvr-/.test(a.name))html.removeAttribute(a.name)})}}catch(e){}})();` }} />
                <StoreProvider>
                    <NoSSRToaster />
                    {children}
                </StoreProvider>
            </body>
        </html>
    );
}
