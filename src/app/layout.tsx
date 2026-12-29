export const metadata = {
  title: 'IFTech | Gestión de tareas para equipos',
  description: 'Gestión de tareas, calendario integrado y automatización de flujos de trabajo.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
