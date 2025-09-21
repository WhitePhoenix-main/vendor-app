import './globals.css';
import { Providers } from '../store/store';
import MachineLease from '../components/MachineLease';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Providers>
          <MachineLease />
          <main className="container">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
