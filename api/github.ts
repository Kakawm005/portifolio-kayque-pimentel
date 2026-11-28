import type { IncomingMessage, ServerResponse } from 'node:http'
import { githubResponse } from '../src/services/github.js'

export default async function handler(request: IncomingMessage, response: ServerResponse) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    response.writeHead(405).end()
    return
  }
  const result = await githubResponse(process.env.GITHUB_TOKEN)
  response.writeHead(result.status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': result.cache })
  response.end(JSON.stringify(result.body))
}
