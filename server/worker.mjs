import './index.mjs'
import { httpServerHandler } from 'cloudflare:node'

export default httpServerHandler({ port: 3000 })