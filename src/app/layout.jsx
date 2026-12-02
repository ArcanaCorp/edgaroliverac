import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
    variable: '--font-base',
    weight: ["200", "400", "600", "800"],
    subsets: ["latin"],
})

export const metadata = {
    title: 'Edgar'
}

export default function RootLayout ({ children }) {
    return (
        <html lang="es" className={`${montserrat.className}`}>
            <body>{children}</body>
        </html>
    )
}