import { NextResponse } from 'next/server'
import sample from '../../../data/sample-data.json'

export async function GET(request) {
  await new Promise(r => setTimeout(r, 400))
  return NextResponse.json(sample)
}
