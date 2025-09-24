import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "styles/globals.css"
import 'bootstrap/dist/css/bootstrap.min.css';
import LoadingOverlay from "./[countryCode]/(main)/sustainability/component/LoadingOverlay";

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}



export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="light">
      <head>
        <link rel="preload" href="/styles/globals.css" as="style" />
        <link rel="preload" href="/bootstrap/dist/css/bootstrap.min.css" as="style" />
      </head>
      <body>
        <LoadingOverlay>
          {props.children}
        </LoadingOverlay>
      </body>
    </html>
  )
}
