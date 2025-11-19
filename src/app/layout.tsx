import '@/styles/globals.css'

import type { Metadata } from 'next'
import { FC, PropsWithChildren } from 'react'

import QueryProvider from '@/providers/query.provider'

export const metadata: Metadata = {
	title: 'JStack - Better App',
	description: 'Created using JStack',
	icons: [{ rel: 'icon', url: '/favicon.ico' }]
}

const RootLayout: FC<PropsWithChildren> = ({ children }) => {
	return (
		<html lang='en'>
			<body className='antialiased'>
				<QueryProvider>{children}</QueryProvider>
			</body>
		</html>
	)
}

export default RootLayout
