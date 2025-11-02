export const metadata = {
  title: 'Английский для работы в UK - 3 месяца до B2',
  description: 'Интенсивный курс английского языка для работы в строительстве и на складе',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body style={{ margin: 0, fontFamily: 'Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
